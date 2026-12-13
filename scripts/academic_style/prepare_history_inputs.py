"""Prepare audited, role-labelled reference excerpts and exact submission snapshots."""
import argparse
from collections import Counter
from dataclasses import asdict
import hashlib
import json
from pathlib import Path
import re
import subprocess

from corpus import PROSE_UNITS, Section, docx_sections, identify_role


# PDF page positions, verified against the body chapter headings.
THESIS_RANGES = {
    "wr-11825": (("literature_review", 17, 65),),
    "wr-21478": (("literature_review", 24, 72),),
    "wr-22466": (("introduction", 10, 16), ("literature_review", 17, 32), ("theory", 33, 46), ("methods", 47, 68)),
    "wr-22513": (("introduction", 11, 25), ("literature_review", 26, 84), ("methods", 85, 122)),
    "wr-23073": (("introduction", 12, 41), ("literature_review", 42, 127), ("methods", 128, 177)),
    "wr-26660": (("literature_review", 43, 159), ("methods", 160, 193)),
    "wr-26940": (("theory", 30, 46), ("methods", 95, 124)),
    "wr-28151": (("literature_review", 30, 51), ("theory", 52, 73), ("methods", 74, 106)),
    "wr-28665": (("introduction", 14, 21), ("literature_review", 22, 68), ("methods", 69, 85)),
}
CHINESE_ROLES = (
    ("references", r"^(?:参考文献|主要参考文献)"),
    ("methods", r"(?:研究设计|研究方法|数据与方法|方法与数据|变量与模型|实证设计|样本与数据|模型设定|数据来源与)"),
    ("theory", r"(?:理论分析|理论基础|理论框架|理论回顾|理论模型|理论推导|理论与假设|模型构建|研究假设|假设提出|假设发展)"),
    ("literature_review", r"(?:文献回顾|文献述评|文献综述|文献评述)"),
    ("introduction", r"^(?:引言|绪论|问题提出)"),
    ("results", r"^(?:实证结果|结果与分析|研究结果|实证分析)"),
    ("discussion", r"^(?:讨论|结果讨论)"),
    ("conclusion", r"^(?:结论|研究结论)"),
)
EXISTING_ZH = ("人工智能赋能创业：理论框架比较", "从数字技术到数字创业：内涵、特征与内在联系",
               "数字创业生态系统研究述评与展望", "数智时代人机协同的研究现状与未来方向",
               "人与人工智能的研究及其对组织管理的意义", "组织管理中的人工智能决策：述评与展望")
PDF_MARK = re.compile(r"^(?:Page\s+\d+\s+of\s+\d+|Submission ID|trn:oid|(?:Figure|Table)\s+\d|"
                      r"Joe Bloggs|Research Proposal:?$|PG Research Prospectus)", re.I)
PDF_HEADING = re.compile(r"^(?:Chapter\s+\w+|\d+(?:\.\d+)*[.)]?)\s*[:.–-]?\s+[A-Z]")
CURRENT = {"en": "proposal-en-run6-calibrated-revision.docx", "zh": "proposal.docx"}
ROLES = ("abstract", "introduction", "literature_review", "theory", "methods")


def sha(payload):
    return hashlib.sha256(payload).hexdigest()


def extract_pdf(path):
    return subprocess.check_output(["pdftotext", "-layout", str(path), "-"], text=True).split("\f")


def prose_blocks(lines, headers=()):
    """Keep paragraph boundaries while dropping tables, running titles and short display lines."""
    paragraphs, pending = [], []
    skip_table = False
    for line in list(lines) + [""]:
        clean = line.strip().replace("\u00ad", "")
        if PDF_MARK.match(clean) or re.fullmatch(r"[—–\- ]*\d+[—–\- ]*", clean):
            if re.match(r"^(?:Figure|Table)\s+\d", clean, re.I):
                skip_table = True
            clean = ""
        elif clean in headers or re.search(r"\.{5,}", clean):
            clean = ""
        columns = len(re.split(r"\s{5,}", clean))
        if columns >= 3 or (columns >= 2 and len(clean.split()) < 15):
            skip_table = True
            clean = ""
        if skip_table and clean:
            if len(clean.split()) < 10 or columns > 1:
                clean = ""
            else:
                skip_table = False
        if not clean or (len(clean) < 105 and PDF_HEADING.match(clean) and not clean.endswith((".", "!", "?"))):
            if pending:
                text = " ".join(pending)
                text = re.sub(r"(?<=\w)- (?=[a-z])", "", text)
                if len(text.split()) >= 8:
                    paragraphs.append(text)
                pending = []
        else:
            pending.append(clean)
    return paragraphs


def chinese_role(text):
    clean = re.sub(r"^[（(]?[一二三四五六七八九十\d]+[、).）．\s]*", "", re.sub(r"\s+", "", text))
    matches = [role for role, pattern in CHINESE_ROLES if re.search(pattern, clean)]
    return matches[0] if len(matches) == 1 else None


def publisher_sections(record, path):
    from lxml import html
    if record["title"] in EXISTING_ZH:
        return []
    body = html.fromstring(path.read_bytes()).find("body")
    if body is None:
        return []
    parts = []
    role, parent_role = None, None
    for node in body.iter():
        if node.tag not in ("h3", "h4", "p") or any(p.tag in ("table", "figure") for p in node.iterancestors()):
            continue
        text = " ".join(node.text_content().split())
        if node.tag == "h3":
            if "参考文献" == re.sub(r"\s+", "", text):
                break
            parent_role = role = chinese_role(text)
            if role:
                parts.append((role, text, []))
        elif node.tag == "h4":
            sub_role = chinese_role(text)
            role = sub_role or parent_role
            if role and (not parts or parts[-1][0] != role):
                parts.append((role, text, []))
        elif role and parts and len(PROSE_UNITS["zh"].findall(text)) >= 24:
            if not re.match(r"^(?:注[：:]|资料来源|表\s*\d|图\s*\d)", text):
                parts[-1][2].append(text)
    return [Section(record["group"], record["id"].lower(), "zh", role, title, f"h{i}", blocks)
            for i, (role, title, blocks) in enumerate(parts, 1) if blocks and role != "references"]


def public_sections(record, path):
    name, group = record["id"], record["group"]
    if group == "zh_management_articles":
        return publisher_sections(record, path)
    pages = extract_pdf(path)
    if name in THESIS_RANGES:
        output = []
        for role, first, last in THESIS_RANGES[name]:
            # Sample full role regions and strip recurrent wide running heads.
            lines = [line for page in pages[first - 1:last] for line in page.splitlines()]
            counts = Counter(line.strip() for line in lines if len(line.strip()) < 100)
            headers = {line for line, n in counts.items() if n >= 3 and line}
            blocks = prose_blocks(lines, headers)
            if blocks:
                output.append(Section(group, name, "en", role, f"{role} pages {first}–{last}", f"p{first}", blocks))
        return output
    if name == "st-andrews-proposal":
        # This humanities proposal combines review and argument without a labelled boundary.
        blocks = prose_blocks(line for page in pages[:4] for line in page.splitlines())
        return [Section(group, name, "en", "mixed", "Research proposal narrative", "p1", blocks)]
    if name == "ubc-proposal":
        layout = [line for page in pages[:2] for line in page.splitlines()]
        start = next(i for i, line in enumerate(layout) if line.strip().startswith("Methods."))
        stop = next(i for i, line in enumerate(layout[start + 1:], start + 1)
                    if line.strip().startswith("Program of Work."))
        return [Section(group, name, "en", "methods", "Methods", "methods", prose_blocks(layout[start:stop]))]
    if name == "uow-proposal":
        layout = [line for page in pages[3:8] for line in page.splitlines()]
        boundaries = [(i, int(match[1]), match[2]) for i, line in enumerate(layout)
                      if (match := re.match(r"^(\d)\.\s+([A-Za-z][^.!?]{2,40})$", line.strip()))]
        sections = []
        for index, (line, number, title) in enumerate(boundaries):
            if number not in (3, 6):
                continue
            stop = boundaries[index + 1][0] if index + 1 < len(boundaries) else len(layout)
            role = "literature_review" if number == 3 else "methods"
            sections.append(Section(group, name, "en", role, title, f"l{line}", prose_blocks(layout[line+1:stop])))
        return sections
    if name == "ucl-proposal":
        roles = {"background": "literature_review", "research methodology": "methods",
                 "methodology": "methods", "research methods": "methods"}
        layout = [line for page in pages[:5] for line in page.splitlines()]
        sections = []
        for i, line in enumerate(layout):
            heading = re.sub(r"^\d+(?:\.\d+)*\s*", "", line.strip()).lower()
            if heading not in roles:
                continue
            stop = next((j for j in range(i + 1, len(layout))
                         if re.match(r"^\d+\s+[A-Z]", layout[j].strip())), len(layout))
            blocks = prose_blocks(layout[i+1:stop])
            if blocks:
                sections.append(Section(group, name, "en", roles[heading], heading, f"l{i}", blocks))
        if not sections:
            return [Section(group, name, "en", "mixed", "Institutional proposal example", "p1",
                            prose_blocks(layout))]
        return sections
    return []


def report_sections(path, group):
    pages = extract_pdf(path)
    match = re.search(r"(\d{1,3})%\s+detected as AI", "\n".join(pages[:2]), re.I)
    if not match:
        raise ValueError(f"No vendor score on the cover of {path.name}")
    headings = []
    active = None
    for page_number, page in enumerate(pages[5:], 6):
        for line in page.splitlines() + [""]:
            clean = line.strip()
            if clean.lower() == "references":
                active = None
                break
            if clean == "Abstract" or re.match(r"^Chapter [1-4] [A-Z]", clean):
                role = identify_role(clean)
                if role in ROLES and not any(r[0] == role for r in headings):
                    active = (role, clean, page_number, [])
                    headings.append(active)
                    continue
            if active is not None:
                active[3].append(line)
        if active is None and len(headings) == len(ROLES):
            break
    if [h[0] for h in headings] != list(ROLES):
        raise ValueError(f"Unexpected body headings in {path.name}: {headings}")
    sections = [Section(group, sha(path.read_bytes()), "en", role, title, f"p{start}",
                        prose_blocks(lines)) for role, title, start, lines in headings]
    return sections, int(match[1])


def write_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def prepare(public, history, output):
    records = json.loads((public/"download-manifest.json").read_text(encoding="utf-8"))
    refs = []
    for record in records:
        if "source_file" not in record:
            continue
        path = public/record["source_file"]
        if sha(path.read_bytes()) != record["sha256"]:
            raise ValueError(f"Source hash changed: {path.name}")
        sections = public_sections(record, path)
        record["used_roles"] = sorted({s.role for s in sections if s.paragraphs})
        refs.extend(s for s in sections if s.paragraphs)
    revisions = []
    for path in sorted(history.rglob("*.docx")):
        language = "en" if "-en" in path.name else "zh"
        digest = sha(path.read_bytes())
        if not path.name.endswith("讲稿.docx"):
            sections = [s for s in docx_sections(path, language) if s.level == 1 and s.role in ROLES]
            if len(sections) < 4:
                raise ValueError(f"Incomplete section extraction: {path.name}")
            revisions.append({"name": path.name, "language": language, "format": "docx", "sha256": digest,
                              "current": path.name == CURRENT[language], "sections": [asdict(s) for s in sections]})
    known = {}
    for path in sorted(history.glob("proposal-en-Ai*.pdf"), key=lambda item: int(re.search(r"\((\d+)\)",item.name)[1]) if "(" in item.name else 0):
        match = re.search(r"\((\d+)\)", path.name)
        run = int(match[1]) if match else 0
        sections, score = report_sections(path, f"run{run}")
        normalized = " ".join(" ".join(p.split()) for s in sections for p in s.paragraphs)
        body = sha(normalized.encode())
        revisions.append({"name": path.name, "language": "en", "format": "pdf", "run": run,
                          "sha256": sections[0].document, "body_sha256": body, "vendor_score": score,
                          "duplicate_of": known.get(body), "current": False, "sections": [asdict(s) for s in sections]})
        known.setdefault(body, run)
    output.mkdir(parents=True, exist_ok=True)
    write_json(output/"reference-bundle.json", {"manifest": records, "sections": [asdict(s) for s in refs]})
    write_json(output/"revision-inputs.json", revisions)
    print("Reference documents by group and role", Counter((g, r) for g, r, _ in
          {(s.group, s.role, s.document) for s in refs}))
    print("Revision files", len(revisions), "unique PDF prose versions", len(known))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("public", "history", "output"):
        parser.add_argument("--"+name, required=True, type=Path)
    args = parser.parse_args()
    prepare(args.public,args.history,args.output)
