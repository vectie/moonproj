"""Extract section-labelled prose with document-level provenance."""

from dataclasses import dataclass
import hashlib
import json
import re
from subprocess import check_output
from xml.etree import ElementTree as ET
from zipfile import ZipFile


HAN = re.compile(r"[\u3400-\u4dbf\u4e00-\u9fff]")
WORD = re.compile(r"[A-Za-z]+(?:['’][A-Za-z]+)?")
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
PROSE_UNITS = {"zh": HAN, "en": WORD}
CHINESE_COLUMN_EXTRACT = "p1-column-ordered.txt"
ABBREVIATION = re.compile(r"(?:\b(?:Mr|Mrs|Ms|Dr|Prof|Fig|Eq|Sec|Vol|No|vs|et al|e\.g|i\.e)|\b[A-Z])\.", re.I)
NON_PROSE = re.compile(r"^(?:keywords?\b|关键词|(?:figure|table)\s+\d|[图表]\s*\d)", re.I)
ROLE_PATTERNS = (
    ("abstract", r"^(?:abstract|摘要)$"),
    ("other", r"^(?:references|bibliography|appendix|acknowledg[e]?ments|supporting information|参考文献|主要参考文献|附录|致谢)\b"),
    ("introduction", r"^(?:introduction|background|绪论|引\s*言|研究背景|问题背景)(?:\b|(?=[\u4e00-\u9fff]))"),
    ("literature_review", r"^(?:literature review|review of (?:the )?literature|文献综述|文献述评|文献回顾)\b"),
    ("theory", r"^(?:theor(?:etical|y)\b|conceptual (?:framework|model)|research (?:hypotheses|model)|hypotheses\b|理论框架|理论基础|研究假设)"),
    ("methods", r"^(?:materials? and methods?|methods?\b|methodology|research (?:design|method)|data and (?:method|material)|研究方法|研究设计|数据与方法|文献收集)"),
    ("results", r"^(?:results?|findings?|empirical results|结果|实证结果|研究结果)\b"),
    ("discussion", r"^(?:discussion|general discussion|讨论|研究讨论)\b"),
    ("conclusion", r"^(?:conclusions?|concluding|结论|研究结论)"),
)


@dataclass
class Section:
    group: str
    document: str
    language: str
    role: str
    title: str
    key: str
    paragraphs: list[str]
    level: int = 1


def curated_sections(path):
    records = json.loads(path.read_text(encoding="utf-8"))
    seen = set()
    for value in records["sections"]:
        section = Section(**value)
        key = section.group, section.document, section.key
        if key in seen:
            raise ValueError(f"Duplicate curated section: {key}")
        if section.language not in PROSE_UNITS or not section.paragraphs:
            raise ValueError(f"Invalid curated section: {key}")
        seen.add(key)
        yield section


def identify_role(title):
    clean = re.sub(r"^(?:chapter\s+\d+|第\s*[\d一二三四五六七八九十]+\s*章|\d+(?:\.\d+)*[.)]?)\s*", "", title, flags=re.I)
    clean = re.sub(r"\s+", " ", clean).strip()
    # Mixed sections are kept intact until a reviewer can label their subsections.
    if re.search(r"(?:results?|findings)\s+(?:and|&)\s+discussion|"
                 r"literature review\s+(?:and|&)\s+(?:hypothes|theor)|理论与假设及方法", clean, re.I):
        return "mixed"
    for role, pattern in ROLE_PATTERNS:
        if re.search(pattern, clean, re.I) or (
            HAN.match(clean) and re.search(pattern.replace(r"\b", ""), clean, re.I)
        ):
            return role
    return None


def split_sentences(text, language):
    text = re.sub(r"\s+", " ", text).strip()
    if language == "zh":
        return [s.strip() for s in re.findall(r"[^。！？!?]+[。！？!?]*[”’」』]*", text) if s.strip()]
    protected = re.sub(r"(?<=\d)\.(?=\d)", "\x00", text)
    protected = ABBREVIATION.sub(lambda match: match[0].replace(".", "\x00"), protected)
    return [s.strip().replace("\x00", ".") for s in re.split(r"(?<=[.!?])\s+|(?<=[.!?][”\"])\s+", protected) if s.strip()]


def prose_windows(paragraphs, language, length, limit=4):
    if limit < 1 or length < 1:
        raise ValueError("Window length and limit must be positive")
    unit = PROSE_UNITS[language]
    # Match at sentence boundaries within 10%; retain paragraph breaks within windows.
    units = [(index, sentence, len(unit.findall(sentence)))
             for index, paragraph in enumerate(paragraphs)
             for sentence in split_sentences(paragraph, language)]
    units = [item for item in units if item[2]]
    minimum, maximum = round(length * .90), round(length * 1.10)
    windows = []
    start = end = total = 0
    while start < len(units):
        while end < len(units) and total < minimum:
            total += units[end][2]
            end += 1
        if minimum <= total <= maximum:
            # Continue while adding a sentence improves the match.
            while end < len(units) and total + units[end][2] <= maximum and abs(total + units[end][2] - length) < abs(total - length):
                total += units[end][2]
                end += 1
            blocks = []
            previous = None
            for index, sentence, _ in units[start:end]:
                if index != previous:
                    blocks.append(sentence)
                    previous = index
                else:
                    blocks[-1] += " " + sentence
            windows.append((total, blocks))
            start, total = end, 0
        else:
            total -= units[start][2]
            start += 1
    if len(windows) > limit:
        if limit == 1:
            return [windows[len(windows) // 2]]
        return [windows[round(i * (len(windows) - 1) / (limit - 1))] for i in range(limit)]
    return windows


def docx_sections(path, language):
    document = hashlib.sha256(path.read_bytes()).hexdigest()
    with ZipFile(path) as archive:
        body = ET.fromstring(archive.read("word/document.xml")).find(W + "body")
    levels = {"Heading1": 1, "Heading2": 2, "Heading3": 3, "2": 1, "3": 2, "4": 3}
    sections, active = [], []
    for index, paragraph in enumerate(body.findall(W + "p"), 1):
        text = "".join(word.text or "" for word in paragraph.iter(W + "t")).strip()
        prop = paragraph.find(f"{W}pPr/{W}pStyle")
        style = prop.get(W + "val") if prop is not None else ""
        level = levels.get(style)
        if level and text:
            del active[next((i for i, sec in enumerate(active) if sec.level >= level), len(active)):]
            role = identify_role(text)
            if level == 1 and role == "other":
                break
            if level == 1 and not role:
                continue
            if level > 1 and not active:
                continue
            role = role or active[-1].role
            sec = Section("proposal", document, language, role, text, f"p{index}", [], level)
            sections.append(sec)
            active.append(sec)
        elif text and not NON_PROSE.match(text):
            for sec in active:
                sec.paragraphs.append(text)
    return [section for section in sections if section.paragraphs]


def jats_paragraph(node):
    # Preserve citation markers as bracketed references across JATS and DOCX.
    parts = [node.text or ""]
    for child in node:
        text = jats_paragraph(child)
        if child.tag == "xref" and child.get("ref-type") == "bibr":
            text = text if text.startswith("[") else "[" + text + "]"
        if child.tag not in {"disp-formula", "fig", "table-wrap", "supplementary-material"}:
            parts.append(text)
        parts.append(child.tail or "")
    return "".join(parts)


def plos_sections(folder):
    manifest = json.loads((folder / "manifest.json").read_text(encoding="utf-8"))
    for record in manifest["records"]:
        if "file" not in record:
            continue
        payload = (folder / record["file"]).read_bytes()
        if hashlib.sha256(payload).hexdigest() != record["sha256"]:
            raise ValueError(f"Checksum mismatch for {record['doi']}")
        root = ET.fromstring(payload)
        doi = record["doi"]
        abstract = root.find("./front/article-meta/abstract")
        if abstract is not None:
            yield Section("plos", doi, "en", "abstract", "Abstract", "abstract",
                          [jats_paragraph(p) for p in abstract.iter("p")])
        for index, sec in enumerate(root.find("body").iter("sec"), 1):
            title_node = sec.find("title")
            title = jats_paragraph(title_node) if title_node is not None else ""
            role = identify_role(title) or (identify_role(sec.get("sec-type", "")) if not title else None)
            if role and role not in {"other", "mixed"}:
                # Descendants of a labelled role with their own role go in that role.
                def paragraphs(node):
                    result = [jats_paragraph(p) for p in node.findall("p")]
                    for child in node.findall("sec"):
                        sub_title = child.find("title")
                        sub_role = identify_role(jats_paragraph(sub_title)) if sub_title is not None else None
                        if sub_role is None:
                            result.extend(paragraphs(child))
                    return result
                layout = paragraphs(sec)
                if layout:
                    yield Section("plos", doi, "en", role, title, f"sec{index}", layout)


def abstract_sections(path):
    groups = json.loads(path.read_text(encoding="utf-8"))
    seen = set()
    for group, abstracts in groups.items():
        for i, text in enumerate(abstracts, 1):
            digest = hashlib.sha256(" ".join(text.casefold().split()).encode()).hexdigest()
            if digest in seen:
                continue
            seen.add(digest)
            yield Section("legacy_abstracts", digest, "en", "abstract", f"{group} {i}", "abstract", [text])


# Reading labels for the numbered sections of the six original Chinese papers.
# A mixed literature/theory section is excluded until its subsections are reviewed.
CHINESE_ROLES = (
    ("introduction", "literature_review", "literature_review", None, "discussion"),
    ("introduction", "literature_review", None, "discussion"),
    ("introduction", "methods", "literature_review", "literature_review", "literature_review", "theory", "conclusion"),
    ("introduction", None, "theory", "discussion", "conclusion"),
    ("introduction", "methods", "literature_review", "literature_review", "theory", "conclusion"),
    ("introduction", "literature_review", "methods", "literature_review", "conclusion"),
)


def chinese_sections(folder):
    paths = sorted(folder.glob("0[1-6]_*.txt"))
    if [p.name[:2] for p in paths] != [f"{i:02}" for i in range(1, 7)]:
        raise ValueError(f"Expected the six numbered Chinese source extracts under {folder}")
    for number, (path, roles) in enumerate(zip(paths, CHINESE_ROLES), 1):
        raw = path.read_text(encoding="utf-8")
        if number == 1:  # The layout extract interleaves the two columns.
            pdf = next(folder.glob("01_*.pdf"))
            column_extract = folder / CHINESE_COLUMN_EXTRACT
            raw = (column_extract.read_text(encoding="utf-8") if column_extract.is_file()
                   else check_output(["pdftotext", "-raw", str(pdf), "-"], text=True))
            document = hashlib.sha256(pdf.read_bytes()).hexdigest()
            marker = re.compile(r"^\s*[0-4] (?=[^\sA-Za-z0-9])")
        else:
            document = hashlib.sha256(path.read_bytes()).hexdigest()
            marker = re.compile(r"^\s*[一二三四五六七八九十]+、")
        # Keep blank lines and paragraph indentation. Remove obvious running matter.
        lines = raw.replace("\f", "\n\n").splitlines()
        end = next(i for i, line in enumerate(lines) if "".join(line.split()) in {"主要参考文献", "参考文献"})
        starts = [i for i, line in enumerate(lines[:end]) if marker.match(line) and len(line.strip()) < 48]
        if len(starts) != len(roles):
            raise ValueError(f"Unexpected headings in {path.name}: {len(starts)}")
        abstract_start = next((i for i, line in enumerate(lines[:starts[0]])
                               if re.match(r"^\s*摘\s*要\s*[：:]", line)), None)
        if abstract_start is not None:
            keyword = next((i for i in range(abstract_start + 1, starts[0])
                            if re.match(r"^\s*关键\s*词\s*[：:]", lines[i])), starts[0])
            abstract = re.sub(r"^\s*摘\s*要\s*[：:]\s*", "", "".join(line.strip() for line in lines[abstract_start:keyword]))
            yield Section("chinese_papers", document, "zh", "abstract", "摘要", f"paper{number}-abstract", [abstract])
        for i, (start, stop, role) in enumerate(zip(starts, starts[1:] + [end], roles), 1):
            if role is None:
                continue
            blocks, pending = [], []
            for line in lines[start + 1:stop]:
                t = line.strip()
                if re.match(r"^(?:收稿|基金项目|作者简介|DOI\b|[图表]\s*\d|[（(][一二三四五六七八九十]+[）)]|[①②③④⑤])", t, re.I) or not HAN.search(t):
                    t = ""
                if pending and (not t or (pending[-1][-1] in "。！？" and re.match(r"^\s{3,}\S", line))):
                    blocks.append("".join(pending))
                    pending = []
                if t:
                    pending.append(t)
            if pending:
                blocks.append("".join(pending))
            yield Section("chinese_papers", document, "zh", role, lines[start].strip(),
                          f"paper{number}-section{i}", blocks)
