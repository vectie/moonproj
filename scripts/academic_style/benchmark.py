"""Score proposal chapters and subsections against section-matched references."""

import argparse
from collections import Counter, defaultdict
import csv
from dataclasses import asdict
import hashlib
import json
import math
from pathlib import Path
import platform
import statistics
import subprocess
import time

from corpus import (CHINESE_COLUMN_EXTRACT, PROSE_UNITS, abstract_sections, chinese_sections,
                    curated_sections, docx_sections, plos_sections, prose_windows)
from style_profile import english_profile, quantile, structural_profile


BANDS = {"en": (96, 192, 384), "zh": (160, 320, 640)}
MIN_DOCUMENTS = 5
NEURAL_KEYS = ("neural_PPL", "neural_Bino", "neural_top10%", "neural_top100%",
               "neural_above1000%", "neural_FastDetectGPT", "base_top10%",
               "instruct_PPL", "model_tokens")
VALIDATION_KEYS = ("style.sentence_median_units", "style.sentence_iqr_units",
                   "style.max_opener_share", "style.first_person_markers_per_100_units",
                   "style.passive_markers_per_100_units", "style.citation_sentences_share")


def numeric_fields(obj, prefix=""):
    for key, value in obj.items():
        if isinstance(value, dict):
            yield from numeric_fields(value, prefix + key + ".")
        elif isinstance(value, (int, float)) and not isinstance(value, bool) and math.isfinite(value):
            yield prefix + key, value


def metrics(rows, node):
    payload = [{"language": r["language"], "paragraphs": r["paragraphs"]} for r in rows]
    runner = Path(__file__).with_name("moonproj_metrics.mjs")
    js = json.loads(subprocess.check_output([node, runner], input=json.dumps(payload), text=True))
    if len(js) != len(rows):
        raise ValueError("MoonProj returned an incomplete batch")
    for row, review in zip(rows, js):
        language, paragraphs = row.pop("language"), row.pop("paragraphs")
        row["language"] = language
        row["style"] = structural_profile(paragraphs, language)
        row["moonproj"] = review
        row["english"] = (english_profile(paragraphs) or {}) if language == "en" else {}
        row["neural"] = {name: None for name in NEURAL_KEYS}


def window_rows(sections, include_full=False):
    rows = []
    for sec in sections:
        source = asdict(sec)
        source.pop("paragraphs")
        if include_full:
            length = sum(len(PROSE_UNITS[sec.language].findall(p)) for p in sec.paragraphs)
            rows.append({**source, "band": None, "units": length, "window": 0,
                         "paragraphs": sec.paragraphs})
        for length in BANDS[sec.language]:
            windows = prose_windows(sec.paragraphs, sec.language, length)
            for i, (size, paragraphs) in enumerate(windows, 1):
                rows.append({**source, "band": length, "units": size, "window": i,
                             "paragraphs": paragraphs})
    return rows


def collect_values(row):
    fields = {key: row[key] for key in ("style", "english", "neural")}
    fields["moonproj"] = row["moonproj"]["review"]["dimensions"]
    return dict(numeric_fields(fields))


def aggregate(rows):
    by_doc = defaultdict(lambda: defaultdict(list))
    for row in rows:
        k = row["group"], row["language"], row["role"], row["band"], row["document"]
        for name, value in collect_values(row).items():
            by_doc[k][name].append(value)
    strata = defaultdict(dict)
    for (*stratum, document), fields in by_doc.items():
        strata[tuple(stratum)][document] = {name: statistics.median(values)
                                             for name, values in fields.items()}
    return strata


def reference_values(strata, group, language, role, band, key, exclude):
    return [fields[key] for doc, fields in strata.get((group, language, role, band), {}).items()
            if doc != exclude and key in fields]


def compare_references(targets, strata):
    for (group, language, role, band, document, section), fields in targets.items():
        if band is None:
            continue
        datasets = sorted({k[0] for k in strata if k[1] == language})
        for dataset in datasets:
            corpus = strata.get((dataset, language, role, band), {})
            n_docs = len(set(corpus) - {document})
            for key, observations in fields.items():
                target = statistics.median(observations)
                reference = reference_values(strata, dataset, language, role, band, key, document)
                row = {"language": language, "role": role, "section": section,
                       "band": band, "dataset": dataset, "metric": key,
                       "target_windows": len(observations), "target": target,
                       "reference_documents": n_docs, "metric_documents": len(reference),
                       "status": "insufficient_references"}
                if len(reference) >= MIN_DOCUMENTS:
                    low, median, high = (quantile(reference, p) for p in (.10, .50, .90))
                    less = sum(x < target for x in reference)
                    equal = sum(x == target for x in reference)
                    mad = statistics.median(abs(x - median) for x in reference)
                    row.update({
                        "p10": low, "median": median, "p90": high,
                        "percentile": 100 * (less + .5 * equal) / len(reference),
                        "robust_z": (target - median) / (1.4826 * mad) if mad else None,
                        "status": "below" if target < low else "above" if target > high else "within",
                    })
                yield row


def held_out_checks(strata):
    results = []
    for (dataset, lang, role, band), docs in sorted(strata.items()):
        for key in VALIDATION_KEYS:
            estimates = [(doc, values[key]) for doc, values in docs.items() if key in values]
            if len(estimates) <= MIN_DOCUMENTS:
                continue
            covered = 0
            for document, target in estimates:
                refs = reference_values(strata, dataset, lang, role, band, key, document)
                covered += quantile(refs, .10) <= target <= quantile(refs, .90)
            results.append({"dataset": dataset, "language": lang, "role": role, "band": band,
                            "metric": key, "documents": len(estimates), "inside_p10_p90": covered})
    return results


def wrong_role_checks(strata):
    """Compare held-out coverage with an equally sized wrong-role reference."""
    results = []
    for (dataset, lang, role, band), documents in sorted(strata.items()):
        alternatives = sorted(key[2] for key in strata
                              if key[:2] == (dataset, lang) and key[3] == band and key[2] != role)
        for wrong_role in alternatives:
            for metric in VALIDATION_KEYS:
                eligible = matched_hits = wrong_hits = 0
                for document, fields in documents.items():
                    if metric not in fields:
                        continue
                    matched = reference_values(strata, dataset, lang, role, band, metric, document)
                    wrong = reference_values(strata, dataset, lang, wrong_role, band, metric, document)
                    n = min(len(matched), len(wrong))
                    if n < MIN_DOCUMENTS:
                        continue
                    # Sort by a stable per-document hash to sample without ordering bias.
                    def sample(values):
                        key = lambda item: hashlib.sha256(f"{document}/{item[0]}".encode()).digest()
                        return [value for _, value in sorted(enumerate(values), key=key)[:n]]
                    expected, alternative = sample(matched), sample(wrong)
                    target = fields[metric]
                    matched_hits += quantile(expected, .10) <= target <= quantile(expected, .90)
                    wrong_hits += quantile(alternative, .10) <= target <= quantile(alternative, .90)
                    eligible += 1
                if eligible:
                    results.append({"dataset": dataset, "language": lang, "role": role,
                                    "wrong_role": wrong_role, "band": band, "metric": metric,
                                    "documents": eligible, "matched_inside": matched_hits, "wrong_inside": wrong_hits})
    return results


def write_csv(path, rows):
    if not rows:
        return
    columns = list(dict.fromkeys(key for row in rows for key in row))
    with path.open("w", newline="", encoding="utf-8") as stream:
        writer = csv.DictWriter(stream, fieldnames=columns)
        writer.writeheader()
        writer.writerows(rows)


def write_json(path, obj):
    path.write_text(json.dumps(obj, ensure_ascii=False, indent=2, allow_nan=False) + "\n", encoding="utf-8")


def section_coverage(targets, strata):
    samples = Counter((r["language"], r["key"], r["band"]) for r in targets)
    for section in (row for row in targets if row["band"] is None):
        lang, role, key, document = (section[k] for k in ("language", "role", "key", "document"))
        datasets = sorted({dataset for dataset, lang_i, _, _ in strata if lang_i == lang})
        for band in BANDS[lang]:
            for dataset in datasets:
                target_count = samples[(lang, key, band)]
                docs = strata.get((dataset, lang, role, band), {})
                reference_count = len(set(docs) - {document})
                if not target_count:
                    status = "no_target_window"
                elif reference_count < MIN_DOCUMENTS:
                    status = "insufficient_references"
                else:
                    status = "exploratory_range"
                yield {
                    "language": lang, "role": role, "section": key, "title": section["title"],
                    "band": band, "dataset": dataset, "target_windows": target_count,
                    "reference_documents": reference_count, "status": status,
                }


def write_summary(path, targets, strata, comparisons, metadata):
    titles = {(r["language"], r["key"]): r["title"] for r in targets if r["level"] == 1}
    by_section = Counter((r["language"], r["key"]) for r in targets
                         if r["band"] is not None)
    lines = [
        "# Section style benchmark", "",
        f"Run on `{metadata['host']}`. Baselines use one vote per reference document, matched on language, section and length band.", "",
        "Chapter and subsection metrics are in `section-metrics.csv`, with full profiles in `proposal-profiles.json`. "
        "Ranges require five independent reference documents and are exploratory at that sample size.", "",
        "| Language | Chapter | Target windows | Reference documents by band |",
        "| --- | --- | ---: | --- |",
    ]
    for (lang, key), title in titles.items():
        role = next(r["role"] for r in targets if (r["language"], r["key"]) == (lang, key))
        datasets = sorted({dataset for dataset, lang_i, _, _ in strata if lang_i == lang})
        coverage = ", ".join(f"{dataset} " + "/".join(
            str(len(strata.get((dataset, lang, role, band), {}))) for band in BANDS[lang])
            for dataset in datasets)
        lines.append(f"| {lang} | {title} | {by_section[(lang, key)]} | {coverage} |")
    available = sum(row["status"] != "insufficient_references" for row in comparisons)
    lines += [
        "", f"Bands are {BANDS['en']} English words and {BANDS['zh']} Han characters.",
        f"The run contains {available:,} supported metric comparisons out of {len(comparisons):,}.",
        "", "`section-coverage.csv` accounts for every section, length band and corpus, including gaps. "
        "`matched-comparisons.csv` contains the individual ranges and sample sizes. "
        "`held-out-coverage.csv` records how often a held-out reference fell within the same-role ranges. "
        "`wrong-role-controls.csv` repeats the coverage check using equally sized cohorts from a different role.",
        "", "The PLOS papers and the six Chinese papers are journal-article proxies for proposal sections. "
        "The historical abstract cache contributes only to abstract comparisons. "
        "The vendor-named outputs remain local heuristics. The report assigns no authorship labels.",
        "", "Qwen fields use local-model estimates when available. Missing estimates are recorded as null.",
    ]
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for option in ("en", "zh", "plos", "chinese", "abstracts", "output"):
        parser.add_argument("--" + option, required=True, type=Path)
    parser.add_argument("--node", default="node")
    parser.add_argument("--neural-cache", type=Path)
    parser.add_argument("--reference-bundle", type=Path)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    start = time.monotonic()
    sections = docx_sections(args.en, "en") + docx_sections(args.zh, "zh")
    refs = list(plos_sections(args.plos)) + list(chinese_sections(args.chinese)) + list(abstract_sections(args.abstracts))
    if args.reference_bundle:
        refs.extend(curated_sections(args.reference_bundle))
    targets = window_rows(sections, include_full=True)
    references = window_rows(refs)
    metrics(targets + references, args.node)
    if args.neural_cache:
        neural_scores = json.loads(args.neural_cache.read_text(encoding="utf-8"))
        for row in targets + references:
            key = [row[k] for k in ("group", "document", "key", "band", "window")]
            row["neural"].update(neural_scores.get(json.dumps(key, separators=(",", ":")), {}))
    strata = aggregate(references)
    target_values = defaultdict(lambda: defaultdict(list))
    for row in targets:
        key = tuple(row[k] for k in ("group", "language", "role", "band", "document", "key"))
        for metric, value in collect_values(row).items():
            target_values[key][metric].append(value)
    comparisons = list(compare_references(target_values, strata))
    validation = held_out_checks(strata)
    controls = wrong_role_checks(strata)
    metadata = {
        "host": platform.node(), "elapsed_seconds": round(time.monotonic() - start, 3),
        "target_sections": Counter(s.language for s in sections),
        "reference_documents": {group: len({s.document for s in refs if s.group == group})
                                for group in sorted({s.group for s in refs})},
        "windows": {"reference": len(references), "target": sum(r["band"] is not None for r in targets)},
        "neural_scored_rows": sum(r["neural"]["neural_PPL"] is not None for r in targets + references),
        "bands": BANDS, "minimum_reference_documents": MIN_DOCUMENTS,
        "input_sha256": {label: hashlib.sha256(path.read_bytes()).hexdigest() for label, path in {
            "proposal_en": args.en, "proposal_zh": args.zh, "abstract_cache": args.abstracts,
            "plos_manifest": args.plos / "manifest.json",
        }.items()},
    }
    column_extract = args.chinese / CHINESE_COLUMN_EXTRACT
    if column_extract.is_file():
        metadata["input_sha256"]["chinese_column_extract"] = hashlib.sha256(column_extract.read_bytes()).hexdigest()
    if args.reference_bundle:
        metadata["input_sha256"]["curated_reference_bundle"] = hashlib.sha256(args.reference_bundle.read_bytes()).hexdigest()
    write_json(args.output / "run.json", metadata)
    write_json(args.output / "proposal-profiles.json", targets)
    write_csv(args.output / "section-metrics.csv", [
        {
            "language": row["language"], "section": row["key"], "role": row["role"],
            "level": row["level"], "title": row["title"], "units": row["units"],
            **collect_values(row),
        }
        for row in targets if row["band"] is None
    ])
    write_json(args.output / "reference-strata.json", [
        {"dataset": key[0], "language": key[1], "role": key[2], "band": key[3], "documents": docs}
        for key, docs in sorted(strata.items())
    ])
    write_csv(args.output / "matched-comparisons.csv", comparisons)
    write_csv(args.output / "section-coverage.csv", list(section_coverage(targets, strata)))
    write_csv(args.output / "held-out-coverage.csv", validation)
    write_csv(args.output / "wrong-role-controls.csv", controls)
    write_summary(args.output / "summary.md", targets, strata, comparisons, metadata)
    print(json.dumps(metadata, ensure_ascii=False))


if __name__ == "__main__":
    main()
