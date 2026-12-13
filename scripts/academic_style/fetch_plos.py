"""Cache an auditable sample of pre-2022 PLOS management-related JATS articles."""

import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from xml.etree import ElementTree as ET


SEARCH = (
    '(title:"entrepreneurship" OR title:"organizational performance" OR '
    'title:"organizational innovation" OR title:"knowledge sharing" OR '
    'title:"organizational culture" OR title:"organizational learning" OR '
    'title:"knowledge management" OR title:"organizational commitment" OR '
    'title:"firm performance" OR title:"absorptive capacity") '
    'AND publication_date:[2015-01-01T00:00:00Z TO 2021-12-31T23:59:59Z] '
    'AND article_type:"Research Article" AND journal:"PLOS ONE" AND -title:"correction"'
)


def fetch(url):
    request = Request(url, headers={"User-Agent": "MoonProj academic style benchmark"})
    with urlopen(request, timeout=20) as response:
        return response.read()


def download(output, row):
    doi = row["id"]
    identifier = doi.partition("/")[2]
    if not identifier.startswith("journal.pone.") or not identifier.rsplit(".", 1)[1].isdigit():
        raise ValueError(f"Unexpected PLOS DOI: {doi}")
    path = output / f"{identifier}.xml"
    url = "https://journals.plos.org/plosone/article/file?" + urlencode(
        {"id": doi, "type": "manuscript"}
    )
    try:
        payload = path.read_bytes() if path.exists() else fetch(url)
        article = ET.fromstring(payload)
        actual = article.findtext(".//article-id[@pub-id-type='doi']")
        if actual != doi or article.find("body") is None:
            raise ValueError(f"Expected full JATS body for {doi}")
        if not path.exists():
            path.write_bytes(payload)
    except (OSError, ET.ParseError, ValueError) as error:
        return {"doi": doi, "url": url, "error": str(error)}
    return {
        "doi": doi, "title": row["title"], "year": int(row["publication_date"][:4]),
        "journal": row["journal"], "url": url, "file": path.name,
        "sha256": hashlib.sha256(payload).hexdigest(),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("--limit", type=int, default=60, choices=range(1, 101), metavar="1–100")
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    params = {"q": SEARCH, "fl": "id,title,publication_date,journal", "sort": "id asc",
              "rows": args.limit, "wt": "json"}
    search_url = "https://api.plos.org/search?" + urlencode(params)
    response = json.loads(fetch(search_url))["response"]
    with ThreadPoolExecutor(max_workers=4) as pool:
        records = list(pool.map(lambda row: download(args.output, row), response["docs"]))
    manifest = {"query": SEARCH, "search_url": search_url, "matches": response["numFound"],
                "records": records}
    (args.output / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    downloaded = sum("file" in record for record in records)
    print(f"{downloaded}/{len(records)} full articles cached, {response['numFound']} search matches")
    if not downloaded:
        raise SystemExit("No full text was retrieved")


if __name__ == "__main__":
    main()
