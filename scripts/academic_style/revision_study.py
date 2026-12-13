"""Compare previous submission text and Word revisions with the current proposals."""
import argparse
from collections import Counter, defaultdict
import hashlib
import json
from pathlib import Path
from statistics import correlation, median

from benchmark import (collect_values, compare_references, metrics, window_rows,
                       write_csv, write_json)
from corpus import Section


# Predeclared metrics with a direct editorial interpretation. The complete legacy
# and expanded metric tables are still emitted independently of this shortlist.
EDITORIAL = {
    "style.sentence_median_units": "Typical sentence length",
    "style.sentence_iqr_units": "Sentence length variation",
    "style.paragraph_median_units": "Typical paragraph length",
    "style.max_opener_share": "Repeated sentence openings",
    "style.paragraph_opener_reuse_share": "Repeated paragraph openings",
    "style.adjacent_token_overlap": "Word overlap between neighboring sentences",
    "style.citation_sentences_share": "Sentences with citations",
    "style.clause_marks_mean_per_sentence": "Clause punctuation per sentence",
    "style.first_person_markers_per_100_units": "Author-voice markers",
    "style.passive_markers_per_100_units": "Passive-voice markers",
    "style.number_sentences_share": "Sentences with numbers",
    "english.MATTR100": "Vocabulary diversity in 100-word windows",
    "english.modal/100": "Hedges and modal words",
    "english.report/100": "Reporting verbs",
    "english.nominal%": "Nominalizations",
    "moonproj.defensiveRestraint.per10k.ba": "把 constructions",
    "moonproj.defensiveRestraint.per10k.erfei": "Contrastive negation",
    "moonproj.defensiveRestraint.per10k.bushi": "Negation",
    "moonproj.defensiveRestraint.per10k.keneng": "Possibility and tentative wording",
    "neural.neural_PPL": "Qwen base perplexity",
}
PDF_SENSITIVE = {"style.paragraph_median_units", "style.paragraph_opener_reuse_share"}


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def repeated_block(section):
    long_paragraphs = Counter(" ".join(p.split()) for p in section["paragraphs"] if len(p) > 500)
    return max(long_paragraphs.values(), default=0) >= 3


def normalize_gap(row):
    """Distance outside the central band in units of the band's width."""
    width = row["p90"] - row["p10"]
    if width <= 0:
        return None
    offset = max(0, row["p10"] - row["target"], row["target"] - row["p90"])
    return min(3.0, offset / width)


def match_key(row):
    return tuple(row[name] for name in ("language", "role", "dataset", "band", "metric"))


def condense(values):
    # Equal weight to corpora, regardless of the number of bands they contribute.
    groups = defaultdict(list)
    for corpus, value in values:
        groups[corpus].append(value)
    return median(median(values) for values in groups.values())


def priority(rows):
    """Rank persistent deviations and revision changes within each section role."""
    current, historical = {}, defaultdict(dict)
    for row in rows:
        if row["metric"] not in EDITORIAL or row["status"] == "insufficient_references":
            continue
        key = match_key(row)
        gap = normalize_gap(row)
        if gap is None or row["format"] != "docx" or row["repeated_block"]:
            continue
        if row["current"]:
            current[key] = (row, gap)
        else:
            historical[key][row["section_text_sha256"]] = gap
    estimates = defaultdict(list)
    for key, (row, gap) in current.items():
        language, role, dataset, band, metric = key
        older = historical.get(key, {})
        if len(older) < 2:
            continue
        estimates[(language, role, metric)].append({
            "dataset": dataset, "band": band, "current": gap,
            "movement": median(older.values()) - gap, "older": set(older),
            "side": row["status"], "value": row["target"],
        })
    for (language, role, metric), evidence in estimates.items():
        current_gap = condense((r["dataset"], r["current"]) for r in evidence)
        movement = condense((r["dataset"], r["movement"]) for r in evidence)
        yield {
            "language": language, "role": role, "metric": metric, "label": EDITORIAL[metric],
            "reference_corpora": len({r["dataset"] for r in evidence}),
            "distinct_old_chapter_texts": len(set().union(*(r["older"] for r in evidence))),
            "matched_cells": len(evidence),
            "current_outside_cells": sum(r["current"] > 0 for r in evidence),
            "current_below_cells": sum(r["side"] == "below" for r in evidence),
            "current_above_cells": sum(r["side"] == "above" for r in evidence),
            "improved_cells": sum(r["movement"] > 0 for r in evidence),
            "worsened_cells": sum(r["movement"] < 0 for r in evidence),
            "current_tail_widths": round(current_gap, 5),
            "movement_toward_range": round(movement, 5),
        }


def rankdata(values):
    groups = defaultdict(list)
    for i, value in enumerate(values):
        groups[value].append(i)
    ranks = [0.0] * len(values)
    first = 1
    for value in sorted(groups):
        indices = groups[value]
        middle = first + (len(indices) - 1) / 2
        for i in indices:
            ranks[i] = middle
        first += len(indices)
    return ranks


def rho(x, y):
    if len(set(x)) < 2 or len(set(y)) < 2:
        return None
    return correlation(rankdata(x), rankdata(y))


def vendor_associations(features, revisions):
    """Relate measurements only to scores printed on the same historical report."""
    runs = {r["name"]: (r["run"], r["vendor_score"]) for r in revisions
            if r["format"] == "pdf" and r["duplicate_of"] is None}
    keys = defaultdict(dict)
    for row in features:
        if row["revision"] not in runs or row["band"] != 192 or row["metric"] not in EDITORIAL or row["metric"] in PDF_SENSITIVE:
            continue
        keys[(row["role"], row["metric"])][row["revision"]] = row["value"]
    for (role, metric), values in keys.items():
        if len(values) < 7:
            continue
        observations = [(measure, runs[name][1]) for name, measure in sorted(values.items())]
        later = [(measure, runs[name][1]) for name, measure in sorted(values.items()) if runs[name][0] >= 3]
        score = rho(*(list(col) for col in zip(*observations)))
        if score is None:
            continue
        sensitivity = []
        for i in range(len(observations)):
            sample = observations[:i] + observations[i+1:]
            leave_one_out = rho(*(list(col) for col in zip(*sample)))
            if leave_one_out is not None:
                sensitivity.append(leave_one_out)
        if not sensitivity:
            continue
        later_score = rho(*(list(col) for col in zip(*later))) if len(later) >= 4 else None
        yield {"role": role, "metric": metric, "label": EDITORIAL[metric],
               "unique_reports": len(observations), "spearman": round(score, 4),
               "later_reports": len(later),
               "later_only_spearman": round(later_score, 4) if later_score is not None else None,
               "leave_one_out_min": round(min(sensitivity), 4),
               "leave_one_out_max": round(max(sensitivity), 4)}


def score_revisions(revisions, strata, node, neural):
    rows, feature_rows, profiles = [], [], []
    for revision in revisions:
        if revision.get("duplicate_of") is not None:
            continue
        source = [Section(**section) for section in revision["sections"]]
        scans = window_rows(source, include_full=True)
        metrics(scans, node)
        repeated = {s["key"] for s in revision["sections"] if repeated_block(s)}
        hashes = {s.key: hashlib.sha256(" ".join(" ".join(p.split()) for p in s.paragraphs)
                                       .encode("utf-8")).hexdigest() for s in source}
        values = defaultdict(lambda: defaultdict(list))
        for scan in scans:
            neural_key = json.dumps(
                [scan[k] for k in ("group", "document", "key", "band", "window")], separators=(",", ":")
            )
            scan["neural"].update(neural.get(neural_key, {}))
            key = tuple(scan[k] for k in ("group", "language", "role", "band", "document", "key"))
            for metric, value in collect_values(scan).items():
                values[key][metric].append(value)
        tags = {"revision": revision["name"], "format": revision["format"], "current": revision["current"]}
        for key, features in values.items():
            _, lang, role, band, _, section = key
            for name, observations in features.items():
                feature_rows.append({**tags, "language": lang, "role": role, "band": band,
                                     "section": section, "metric": name, "value": median(observations),
                                     "windows": len(observations), "repeated_block": section in repeated})
        for row in compare_references(values, strata):
            rows.append({**tags, **row, "repeated_block": row["section"] in repeated,
                         "section_text_sha256": hashes[row["section"]]})
        for scan in scans:
            if scan["band"] is None:
                profiles.append({**tags, **scan, "repeated_block": scan["key"] in repeated})
    return rows, feature_rows, profiles


def write_summary(path, revisions, priorities, vendor):
    lines = [
        "# Proposal revision and metric review", "",
        "The chapter comparisons use the same language, rhetorical role, length band and frozen reference corpus for every revision. "
        "The current Word proposals have no vendor scores assigned. PDF scores below are the labels printed in those exports.", "",
        "| Historical English export | Reported score | Included as a distinct text |",
        "| --- | ---: | --- |",
    ]
    for rev in revisions:
        if rev["format"] != "pdf":
            continue
        status = "yes" if rev["duplicate_of"] is None else f"same prose as export {rev['duplicate_of']}"
        lines.append(f"| {rev['run']} | {rev['vendor_score']}% | {status} |")
    lines += [
        "", "Ranked measurements use prior Word versions, with two or more distinct older chapter texts for each comparison cell. "
        "A cell is one reference corpus and one length band. "
        "Tail distance measures how far the value falls outside the central 80% range relative to its width. "
        "Positive movement means the current value is closer to that range than the median previous value.", "",
        "| Language and section | Persistent differences | Largest movements toward the reference range |",
        "| --- | --- | --- |",
    ]
    groups = defaultdict(list)
    for row in priorities:
        groups[(row["language"], row["role"])].append(row)
    for (lang, role), items in sorted(groups.items()):
        remaining = [r for r in sorted(items, key=lambda r: -r["current_tail_widths"]) if r["current_tail_widths"] > 0][:3]
        improving = [r for r in sorted(items, key=lambda r: -r["movement_toward_range"]) if r["movement_toward_range"] > 0][:3]
        fmt = lambda candidates: ", ".join(r["label"] for r in candidates) or "No supported change"
        lines.append(f"| {lang} {role.replace('_', ' ')} | {fmt(remaining)} | {fmt(improving)} |")
    lines += [
        "", "The full metric tables include weak or unstable signals and both document formats. "
        "The four repeated long equation explanations in one archived Word copy are flagged and excluded from prioritization.",
        "", f"The separate vendor analysis contains {len(vendor)} exploratory associations. "
        "It uses one observation per distinct historical PDF and reports leave-one-out sensitivity and the correlation in exports 3–8 alone. "
        "These are related revisions of one manuscript, so reader judgments and independent proposals are required to validate importance.",
    ]
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main():
    p = argparse.ArgumentParser(description=__doc__)
    for name in ("revision-inputs", "reference-strata", "output", "neural-cache"):
        p.add_argument("--" + name, required=True, type=Path)
    p.add_argument("--node", default="node")
    args = p.parse_args()
    revisions = read(args.revision_inputs)
    strata = {tuple(row[k] for k in ("dataset", "language", "role", "band")): row["documents"]
              for row in read(args.reference_strata)}
    rows, features, profiles = score_revisions(revisions, strata, args.node, read(args.neural_cache))
    priorities = list(priority(rows))
    priorities.sort(key=lambda r: (r["language"], r["role"], -r["current_tail_widths"], -r["movement_toward_range"]))
    vendor = sorted(vendor_associations(features, revisions), key=lambda r: (-abs(r["spearman"]), r["role"], r["metric"]))
    args.output.mkdir(parents=True, exist_ok=True)
    write_csv(args.output/"revision-comparisons.csv", rows)
    write_csv(args.output/"revision-metrics.csv", features)
    write_csv(args.output/"metric-priority.csv", priorities)
    write_csv(args.output/"vendor-associations.csv", vendor)
    write_json(args.output/"revision-profiles.json", profiles)
    write_json(args.output/"revision-manifest.json", [{k: v for k, v in r.items() if k != "sections"}
                                                     for r in revisions])
    write_summary(args.output/"revision-summary.md", revisions, priorities, vendor)
    print(f"{len(revisions)} files, {len(profiles)} chapter profiles, {len(priorities)} metric priorities, "
          f"{len(vendor)} exploratory report associations")


if __name__ == "__main__":
    main()
