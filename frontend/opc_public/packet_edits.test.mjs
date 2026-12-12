import { test } from 'node:test';
import assert from 'node:assert/strict';
import { locatePassage, replaceRuns, revisePacket, wordBody } from './packet_edits.js';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

function file(name, text, before = '', after = '') {
  return { name, data: Buffer.from(text).toString('base64'),
    sha256: createHash('sha256').update(text).digest('hex'),
    edit: { before, after }, worker_id: 'internal' };
}
const decode = f => Buffer.from(f.data, 'base64').toString();

test('customer objection becomes two changed outputs and one reply, notes stay intact', async () => {
  const files = [file('简报.md', '\ufeff结论：A。\r\n', 'A。', 'A，因 B 超期。'),
    file('对照.tsv', 'B\t未知\n', '未知', '超期'),
    file('内部.txt', '勿对外'), file('回复.txt', '旧答复')];
  const revised = await revisePacket({ files, report: 'v2', reply: 'B 不满足期限。' });
  assert.equal(decode(revised[0]), '\ufeff结论：A，因 B 超期。\r\n');
  assert.equal(decode(revised[1]), 'B\t超期\n');
  assert.equal(revised[2].data, files[2].data);
  assert.equal(revised[4].name, '回复-2.txt');
  assert.equal(decode(revised[4]), 'B 不满足期限。');
  assert.ok(revised.every(f => !f.worker_id));
  assert.equal(revised[0].base_report, 'v2');
  assert.equal(revised[0].base_sha256, files[0].sha256);
  assert.equal(decode(files[0]), '\ufeff结论：A。\r\n');
});

test('one unmatched or ambiguous excerpt prevents a partial revision', async () => {
  for (const body of ['none', 'aaa']) {
    await assert.rejects(revisePacket({ files: [
      file('a.md', 'abc', 'a', 'b'), file('b.txt', body, 'aa', 'c')
    ], reply: 'reply' }), /b.txt/);
  }
});

test('cross-run edits preserve the surrounding text and run boundaries', () => {
  const nodes = ['第 3 章：计划', '30', '人，已复核。'].map(textContent =>
    ({ textContent, setAttributeNS() {} }));
  replaceRuns(nodes, 6, 5, '实际24人');
  assert.deepEqual(nodes.map(n => n.textContent), ['第 3 章：实际24人', '', '，已复核。']);
});

test('reopen real compressed Word package after replacing only document.xml',
  { skip: process.platform !== 'darwin' }, async () => {
    const convert = (input, from, to) => execFileSync('/usr/bin/textutil',
      ['-convert', to, '-format', from, '-stdin', '-stdout'], { input });
    const original = convert('Intro\n30 interviews\nAppendix', 'txt', 'docx');
    const revised = await wordBody(original, xml => xml.replace('30 interviews', '24 interviews'));
    assert.match(convert(revised, 'docx', 'txt').toString(), /Intro\s+24 interviews\s+Appendix/);
    assert.match(convert(original, 'docx', 'txt').toString(), /30 interviews/);
    await wordBody(revised, xml => { assert.match(xml, /24 interviews/); });
  });

test('passage lookup identifies exactly one quotation in the immutable version', async () => {
  const { name, data, sha256 } = file('论文.md', '正文\n依据：原始记录。\n正文');
  assert.deepEqual(await locatePassage(name, data, sha256, '原始记录'), {
    number: 2, before: '依据：', quote: '原始记录', after: '。',
  });
  await assert.rejects(locatePassage(name, data, sha256, '正文'), /多处/);
  await assert.rejects(locatePassage(name, data, sha256, '缺失'), /未找到/);
  await assert.rejects(locatePassage(name, data, 'old', '正文'), /版本/);
});
