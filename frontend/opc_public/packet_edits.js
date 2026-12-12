// Only word/document.xml changes. Reuse the original compressed local records
// for images, styles, relationships and every other part, including descriptors.
const utf8 = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
const encode = text => new TextEncoder().encode(text);
const view = bytes => new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
const u16 = (b, i) => view(b).getUint16(i, true);
const u32 = (b, i) => view(b).getUint32(i, true);
const set = (b, i, n) => view(b).setUint32(i, n, true);
const join = async parts => new Uint8Array(await new Blob(parts).arrayBuffer());

function crc32(bytes) {
  let c = -1;
  for (const byte of bytes) {
    c ^= byte;
    for (let n = 8; n; n--) c = (c >>> 1) ^ ((c & 1) ? 0xedb88320 : 0);
  }
  return ~c >>> 0;
}

async function deflate(bytes, compress) {
  const Stream = compress ? CompressionStream : DecompressionStream;
  const stream = new Blob([bytes]).stream().pipeThrough(new Stream('deflate-raw'));
  const chunks = [];
  let size = 0;
  const reader = stream.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return join(chunks);
    if ((size += value.length) > 32 * 1024 * 1024) {
      await reader.cancel();
      throw new Error('正文过大，请使用 MoonDesk 编辑副本。');
    }
    chunks.push(value);
  }
}

function check(ok) {
  if (!ok) throw new Error('无法无损处理这份 Word，请在 MoonDesk 编辑副本。');
}

export async function wordBody(bytes, transform, slides = false) {
  const end = bytes.length - 22;
  check(end > 0 && u32(bytes, end) === 0x06054b50);
  const dir = u32(bytes, end + 16);
  const parts = [];
  let pos = dir;
  for (let n = u16(bytes, end + 10); n; n--) {
    check(u32(bytes, pos) === 0x02014b50 && !(u16(bytes, pos + 8) & 1));
    const nameLen = u16(bytes, pos + 28);
    const name = utf8.decode(bytes.subarray(pos + 46, pos + 46 + nameLen));
    check(!/^_xmlsignatures\//i.test(name));
    parts.push({ name, pos, offset: u32(bytes, pos + 42) });
    pos += 46 + nameLen + u16(bytes, pos + 30) + u16(bytes, pos + 32);
  }
  check(pos === end);
  if (slides) {
    const pages = parts.filter(p => /^ppt\/slides\/slide\d+\.xml$/.test(p.name))
      .sort((a,b) => a.name.localeCompare(b.name, 'en', {numeric:true}));
    check(pages.length > 0);
    for (const page of pages) await officePart(bytes, dir, end, parts, page, transform);
    return bytes;
  }
  const docs = parts.filter(p => p.name === 'word/document.xml');
  check(docs.length === 1);
  return officePart(bytes, dir, end, parts, docs[0], transform);
}

async function officePart(bytes, dir, end, parts, { offset, pos: central }, transform) {
  check(u32(bytes, offset) === 0x04034b50);
  const start = offset + 30 + u16(bytes, offset + 26) + u16(bytes, offset + 28);
  const finish = start + u32(bytes, central + 20);
  const next = Math.min(dir, ...parts.filter(p => p.offset > offset).map(p => p.offset));
  const method = u16(bytes, central + 10);
  check([0, 8].includes(method) && finish <= next);
  const src = bytes.subarray(start, finish);
  const raw = method ? await deflate(src, false) : src;
  check(crc32(raw) === u32(bytes, central + 16));
  const xml = transform(utf8.decode(raw));
  if (xml == null) return bytes;
  const changed = encode(xml);
  const data = method ? await deflate(changed, true) : changed;
  const header = new Uint8Array(bytes.subarray(offset, start));
  const footer = new Uint8Array(bytes.subarray(dir));
  const diff = start + data.length - next;
  const crc = crc32(changed);
  // The new part has inline sizes and needs no trailing data descriptor.
  header[6] &= ~8;
  footer[central - dir + 8] &= ~8;
  for (const [block, i] of [[header, 14], [footer, central - dir + 16]]) {
    set(block, i, crc);
    set(block, i + 4, data.length);
    set(block, i + 8, changed.length);
  }
  for (const p of parts) {
    if (p.offset > offset) set(footer, p.pos - dir + 42, p.offset + diff);
  }
  set(footer, end - dir + 16, dir + diff);
  return join([bytes.subarray(0, offset), header, data, bytes.subarray(next, dir), footer]);
}

export function unique(lines, quote) {
  if (!quote.trim()) throw new Error('请先填写要修改的原文。');
  let match;
  for (const [index, line] of lines.entries()) {
    const at = line.indexOf(quote);
    if (at < 0) continue;
    if (match || line.indexOf(quote, at + 1) >= 0) {
      throw new Error('有多处相同原文，请多选几个字。');
    }
    match = { index, at };
  }
  if (!match) throw new Error('未找到这段原文，请核对文字和标点。');
  return match;
}

export function replaceRuns(nodes, start, length, after) {
  let pos = 0;
  const end = start + length;
  for (const node of nodes) {
    const text = node.textContent;
    const next = pos + text.length;
    if (pos < end && next > start) {
      node.textContent = (pos <= start ? text.slice(0, start - pos) + after : '') +
        (next > end ? text.slice(end - pos) : '');
      node.setAttributeNS('http://www.w3.org/XML/1998/namespace', 'xml:space', 'preserve');
    }
    pos = next;
  }
}

function reviseXml(xml, before, after) {
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  const w = doc.documentElement.namespaceURI;
  check(doc.documentElement.localName === 'document' && w && !/[\r\n\t]/.test(after));
  const paragraphs = Array.from(doc.getElementsByTagNameNS(w, 'p'));
  const nodes = paragraphs.map(p => Array.from(p.getElementsByTagNameNS(w, 't')));
  const { index, at } = unique(nodes.map(row => row.map(n => n.textContent).join('')), before);
  const complex = ['br', 'tab', 'fldChar', 'del', 'ins', 'p', 'drawing', 'instrText', 'cr'];
  check(!complex.some(tag => paragraphs[index].getElementsByTagNameNS(w, tag).length));
  replaceRuns(nodes[index], at, before.length, after);
  return new XMLSerializer().serializeToString(doc);
}

export function b64(bytes) {
  let text = '';
  for (let i = 0; i < bytes.length; i += 16384) {
    text += String.fromCharCode(...bytes.subarray(i, i + 16384));
  }
  return btoa(text);
}

async function revise(name, bytes, before, after) {
  if (!after.trim()) throw new Error('请填写改后文字。');
  if (/\.docx$/i.test(name)) {
    return wordBody(bytes, xml => reviseXml(xml, before, after));
  }
  if (!/\.(md|txt|csv|tsv|markdown)$/i.test(name)) {
    throw new Error('此格式请在 MoonDesk 编辑副本。');
  }
  const text = utf8.decode(bytes);
  const { at } = unique([text], before);
  return encode(text.slice(0, at) + after + text.slice(at + before.length));
}

// Return only a fresh user draft. Worker, verification and approval claims belong
// exclusively to the archived version, even when a file was carried verbatim.
export async function revisePacket({ files, report, reply }) {
  const result = [];
  let total = 0;
  const append = async (file, bytes) => {
    total += bytes.length;
    if (total > 10 * 1024 * 1024 || result.length >= 12) {
      throw new Error('整套成果限 12 份、10 MiB。请缩小文件后重试。');
    }
    const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
    result.push({ ...file, data: b64(bytes),
      sha256: Array.from(hash, b => b.toString(16).padStart(2, '0')).join('') });
  };
  let changed = false;
  for (const { name, data, fulfills, sha256, edit } of files) {
    let bytes = Uint8Array.from(atob(data), ch => ch.charCodeAt(0));
    if (edit && edit.before !== edit.after) {
      try {
        bytes = await revise(name, bytes, edit.before, edit.after);
        changed = true;
      } catch (e) {
        throw new Error(name + '：' + (e.name === 'Error' ? e.message : '无法读取，请使用 MoonDesk 编辑副本。'));
      }
    }
    await append({ name, fulfills, base_report: report, base_sha256: sha256 }, bytes);
  }
  if (reply.trim()) {
    let name = '回复.txt';
    for (let n = 2; files.some(f => f.name === name); n++) name = '回复-' + n + '.txt';
    await append({ name }, encode(reply));
  } else if (!changed) {
    throw new Error('文件没有变化。请改写一处或补充回复，也可以直接验收当前版本。');
  }
  return result;
}

// Read the exact archived bytes only on demand. Never infer a paragraph
// from a chapter label, a duplicate quotation or a different revision.
export async function archiveLines(name, data, digest) {
  const bytes = Uint8Array.from(atob(data), ch => ch.charCodeAt(0));
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  if (Array.from(hash, b => b.toString(16).padStart(2, '0')).join('') !== digest) {
    throw new Error('无法核对该版本，请重试。');
  }
  let lines;
  if (/\.docx$/i.test(name)) {
    await wordBody(bytes, xml => {
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      const w = doc.documentElement.namespaceURI;
      check(doc.documentElement.localName === 'document' && w);
      lines = Array.from(doc.getElementsByTagNameNS(w, 'p'), p =>
        Array.from(p.getElementsByTagNameNS(w, 't'), n => n.textContent).join(''));
    });
  } else if (/\.(md|markdown|txt|tsv|csv)$/i.test(name)) {
    lines = utf8.decode(bytes).split(/\r\n?|\n/);
  } else {
    throw new Error('此文件请下载后查看。');
  }
  return lines;
}

export async function locatePassage(name, data, digest, quote) {
  const lines = await archiveLines(name, data, digest);
  const { index, at } = unique(lines, quote);
  return { number: index + 1, before: lines[index].slice(Math.max(0, at - 100), at),
    quote, after: lines[index].slice(at + quote.length, at + quote.length + 100) };
}
