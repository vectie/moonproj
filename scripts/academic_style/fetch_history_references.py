"""Cache public proposal and same-role scholarly references for the revision study."""
from concurrent.futures import ThreadPoolExecutor
import argparse
import hashlib
import json
from pathlib import Path
import re
from urllib.parse import urljoin
from urllib.request import Request, urlopen

from lxml import html


PUBLISHER = "https://qks.sufe.edu.cn"
TOPICS = re.compile("创业|组织|领导|知识共享|知识转移|组织学习|数字化|商业模式|协同创新|团队|平台|企业创新")
PDFS = [
    ("ou-proposals", "en_proposals", "https://fass.open.ac.uk/sites/fass.open.ac.uk/files/files/research/sample-research-proposal.pdf"),
    ("ucl-proposal", "en_proposals", "https://www.ucl.ac.uk/bartlett/sites/bartlett/files/research_proposal_full_proposal.pdf"),
    ("st-andrews-proposal", "en_proposals", "https://www.st-andrews.ac.uk/assets/university/schools/school-of-english/documents/prospective-students/sample-academic-research-proposal.pdf"),
    ("ccu-proposal", "en_proposals", "https://connect.calcoast.edu/assets/client_files/presentation/resources/sample-dissertations/Sample-2-Empirical-Research.pdf"),
    ("ubc-proposal", "en_proposals", "https://isgp2.sites.olt.ubc.ca/files/2013/07/Sample-Proposal-1-Vanier-1.pdf"),
    ("uow-proposal", "en_proposals", "https://documents.uow.edu.au/content/groups/public/%40web/%40stsv/%40ld/documents/doc/uow195623.pdf"),
    ("wr-11825", "en_dissertations", "https://etheses.whiterose.ac.uk/id/eprint/11825/1/PhD%20Thesis%20on%20Configurations%20of%20Innovation%20Patterns%20in%20Small%20Family%20Controlled%20Firms%20in%20the%20UK.pdf"),
    ("wr-22466", "en_dissertations", "https://etheses.whiterose.ac.uk/id/eprint/22466/1/Phd%20Thesis%20%28December%202018%29.pdf"),
    ("wr-23073", "en_dissertations", "https://etheses.whiterose.ac.uk/id/eprint/23073/1/SWEENY%20PhD%20thesis.pdf"),
    ("wr-26660", "en_dissertations", "https://etheses.whiterose.ac.uk/id/eprint/26660/7/PhD%20Dissertation%20Danimir%20Ljepava%20-%202020-03-02%20%28reading%29.pdf"),
    ("wr-26940", "en_dissertations", "https://etheses.whiterose.ac.uk/id/eprint/26940/1/Brown_AC_LUBS_PhD_2020.pdf"),
    ("wr-28151", "en_dissertations", "https://etheses.whiterose.ac.uk/id/eprint/28151/1/APPLETON_SWA_BUSINESS_PHD_2020.pdf"),
    ("wr-22513", "en_dissertations", "https://etheses.whiterose.ac.uk/id/eprint/22513/1/AJF%20Sept%202018%20Thesis%20TYMS.pdf"),
    ("wr-21478", "en_dissertations", "https://etheses.whiterose.ac.uk/id/eprint/21478/1/Rajasinghe_DR_Business_PhD_2018.pdf"),
    ("wr-28665", "en_dissertations", "https://etheses.whiterose.ac.uk/id/eprint/28665/1/Uhrdin_NA_Leeds%20University%20Business%20School_PhD_2021.pdf"),
    ("city-19294", "en_dissertations", "https://openaccess.city.ac.uk/id/eprint/19294/1/Yacoub%2C%20Ghassan.pdf"),
]
ISSUES = [(year, month) for year in (2020, 2021) for month in (1, 3, 4, 5, 7, 9, 11, 12)]


def get(url):
    req = Request(url, headers={"User-Agent": "MoonProj academic corpus research"})
    with urlopen(req, timeout=18) as response:
        return response.read()


def issue_rows(issue):
    year, month = issue
    url = f"{PUBLISHER}/J/WJGL/Article/{year}/{month:02d}/CN"
    try:
        tree = html.fromstring(get(url))
    except (OSError, ValueError) as error:
        print("issue unavailable", url, error, flush=True)
        return []
    rows = {}
    for a in tree.xpath("//a[contains(@href,'/Article/Details/')]"):
        title = " ".join(a.text_content().split())
        if len(title) < 8 or not TOPICS.search(title):
            continue
        href = a.get("href")
        identifier = href.rsplit("/", 1)[-1]
        if not re.fullmatch(r"[a-zA-Z0-9-]+", identifier):
            continue
        rows[identifier] = (identifier, "zh_management_articles", urljoin(url, href.replace("/Details/", "/Html/")), title, year)
    return list(rows.values())


def download(root, row):
    identifier, group, url, *context = row
    kind = "html" if group == "zh_management_articles" else "pdf"
    filename = f"{identifier}.{kind}"
    path = root / filename
    item = {"id": identifier, "group": group, "url": url}
    if context:
        item.update(title=context[0], year=context[1])
    try:
        payload = path.read_bytes() if path.exists() else get(url)
        if (kind == "pdf" and not payload.startswith(b"%PDF")) or len(payload) < 3000:
            raise ValueError("Incomplete or unexpected payload")
        path.write_bytes(payload)
        item.update(source_file=filename, sha256=hashlib.sha256(payload).hexdigest())
    except (OSError, ValueError) as error:
        item["error"] = str(error)
    return item


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    parser.add_argument("--zh-limit", type=int, default=64)
    args = parser.parse_args()
    args.folder.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(max_workers=4) as pool:
        chinese = {row[0]: row for records in pool.map(issue_rows, ISSUES) for row in records}
        rows = PDFS + list(chinese.values())[:args.zh_limit]
        manifest = list(pool.map(lambda row: download(args.folder, row), rows))
    (args.folder / "download-manifest.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"{sum('source_file' in r for r in manifest)}/{len(manifest)} sources cached")


if __name__ == "__main__":
    main()
