# Academic style benchmark test plan

The benchmark should show where prose departs from prior human-written reports doing the same job and give a reviewer a specific excerpt and comparison. Establish authorship through provenance, style and comprehension through blinded reader judgments, and vendor behavior through paired detector reports.

## Corpus and labels

| Corpus | Use and acceptance checks |
| --- | --- |
| Previous human-written proposals and dissertations | Primary style reference. Collect consented reports with documented authorship and revision history. Cover both languages and the major section roles. |
| Six original Chinese papers | Retain the existing literature and theory references. Check PDF column order, heading boundaries, extraction quality, and genre. Code bibliometric and primary empirical methods separately. |
| Pre-2022 English full-text papers | Expand the same-role English sample. Preserve DOI, year, title, URL, JATS file and digest. Record genre and source. [PLOS text and data mining](https://plos.org/text-and-data-mining/) |
| Historical OpenAlex and arXiv abstracts | Keep the original abstract comparisons and exported statistics. Deduplicate and recover provenance where possible. Keep source and abstract eligibility visible. |
| Proposal drafts, dissertation excerpt and Run 6 | Freeze exact revisions and retain original scores and annotation granularity. Group revisions under one manuscript ID. Check PDF-to-text span alignment and separately track detector agreement. |
| Human-edited and AI-assisted pairs | Collect permission, a human original and an edit log. Include strong and weak examples from each workflow and unchanged controls. Use these to test if labels help the editor. |

Record language, genre, discipline, author group, venue, year, document, heading path and passage offsets. Use roles for abstract, introduction, literature review, theory or hypotheses, methods, results, discussion and conclusion. Distinguish planned methods from completed methods, and literature synthesis from theoretical derivation. Review mixed sections before assigning their subsections a role.

Use at least five independent reference documents for exploratory ranges and aim for at least 30 independently authored examples per primary language and role, from at least three venues or collections. Review all contested labels. Double-code a stratified sample for heading accuracy, prose boundaries, genre and role.

## Metric and extraction tests

| Family | Coverage and test behavior |
| --- | --- |
| Existing MoonProj scores | Replay all Chinese and English dimensions, intermediate counts and simulator fixtures. Check empty and short inputs and expected window coverage for five through ten eligible sentences. Preserve legacy outputs for comparison. |
| Rhythm and repetition | Retain sentence length, coefficient of variation, adjacent uniformity, opener entropy, paragraph balance, punctuation and triad proxies. Add sentence IQR and p90, opener concentration, paragraph opener reuse, clause marks and longest-paragraph share. Reorder equal-content sentences and move paragraph breaks to test expected changes. |
| Vocabulary and voice | Keep MATTR, entropy, Yule’s K, hapax, Zipf slope, function words, hedges, reporting verbs and syntactic proxies. Hand-count fixtures, test the exact MATTR window boundary, and verify which rates use sentences, words or Han characters. Check sensitivity to core terminology, first person and passive voice by role. |
| Cohesion and argument | Keep connector use, adjacent overlap and rigor cues. Add citation-bearing sentence share, then test claim-to-evidence links, actor clarity, term continuity, and boundary conditions with readers. Include supported and unsupported claims with the same keywords. |
| Neural | Keep base and instruct perplexity, the historical base/instruct ratio, rank fractions and analytic discrepancy. Retain old variance output with its original definition. Pin each model revision, tokenizer, dtype and token budget. Check score direction against diverse, held-out human prose. |

For every signal, register the unit, denominator, segmentation rule, expected range, minimum sample and intended use. Test DOCX heading levels, repeated contents pages, formula and caption exclusions, JATS nested roles, Chinese PDF footnotes and column order, abbreviations, decimal numbers and malformed inputs. Check original-file hashes after scoring. Missing and flat features should remain visible with an explicit status.

## Statistical validation

1. Group by manuscript, author and near-duplicate cluster before making development, calibration and sealed test splits. Keep translations and revisions together. Run a separate leave-one-venue-out test.
2. Match by language and rhetorical role, then genre, discipline and time where the data support it. Use sentence-bounded excerpts near 96, 192 and 384 English words or 160, 320 and 640 Han characters. Report actual lengths and repeat with nearest-length matching.
3. Give each reference document one vote. Compare same-role ranges to equal-sized wrong-role and pooled baselines. Predeclare introduction versus literature review as a key contrast. Bootstrap at the document or author level and publish intervals for differences in coverage.
4. Check central-80% coverage, false flags on prior human drafts, abstention, metric redundancy, near-flat features and rank stability across lengths, languages and venues. Investigate persistent coverage outside 70–90% in sufficiently sampled held-out strata. Apply false-discovery control to confirmatory metric comparisons.
5. Repeat with citations masked and with document-specific terms masked. Run ablations for the original scorer, added writing measures and neural measures. Compare improvements by role and check for regressions in well-written prior reports.

## Blinded reader test

Recruit at least three readers per language who regularly evaluate management proposals. Calibrate the rubric on 20 unrelated passages. Readers score clarity, natural author voice, organization, evidence traceability and section fit on a five-point scale. Give each reader the section and necessary context. Hide author, version, editing workflow, corpus origin and detector output.

Randomize order and balance which revision appears first. Ask comprehension questions about who did what, what claim the author makes and what supports it. For methods, ask readers to identify the sample, measure and identification plan. Include deliberate factual, numeric and citation errors to test whether style gains conceal changes in meaning. Report weighted agreement, paired preference and clustered confidence intervals. Check every changed claim, numeral, formula, construct and citation before approving an edit.

## End-to-end and release checks

- Rerun from the same manifest locally and on .177. Confirm identical section inventories, support counts, score tables within documented numerical tolerance, and source hashes. Record wall time, peak memory, model revisions and window counts.
- Exercise absent cohorts, mixed roles, low document counts, constant features, failed model loading and recovery from an interrupted run.
- Show the exact passage, metric, comparable cohort, sample size and reason for each editorial label. Save review decisions independently of the body. Give the author final approval and record feedback on misleading or helpful labels.
- Release section-specific thresholds only after a sealed reference evaluation and the blinded reader study find useful agreement. Require factual fidelity and review the results by language, role and genre before pooling.

The initial .177 run covers technical regressions, section profiles, leave-one-document-out coverage and wrong-role controls. Independent author-grouped validation and the blinded reader study require the primary proposal corpus above.

## Reproduce the pilot

From the project root, use Node 22 or newer, Python 3.12, and Poppler. Prepare the publisher cache with `python3 scripts/academic_style/fetch_plos.py PATH_TO_PLOS_CACHE`. The Chinese dataset directory takes the six original PDF and text pairs. The English abstract argument takes the historical topic-to-text JSON.

Freeze the first Chinese paper's column-ordered text as `p1-column-ordered.txt` in the Chinese dataset directory. Create it once with `pdftotext -raw FIRST_CHINESE_PDF p1-column-ordered.txt` and reuse its exact bytes across machines. Poppler versions can wrap the same PDF differently and affect paragraph metrics.

```sh
node --test frontend/opc_tests/academic_review_metrics.test.mjs
python3 -m unittest discover -s scripts/academic_style -v

python3 scripts/academic_style/benchmark.py \
  --en PATH_TO_ENGLISH_DOCX --zh PATH_TO_CHINESE_DOCX \
  --plos PATH_TO_PLOS_CACHE --chinese PATH_TO_CHINESE_DIRECTORY \
  --abstracts PATH_TO_HISTORICAL_ABSTRACTS --output PATH_TO_RESULTS
```

For neural sampling, invoke `neural_sample.py` with the same English proposal and corpus paths, plus local pinned Qwen2.5 base and instruct models. Pass the resulting cache to the benchmark with `--neural-cache`. Use a fresh cache whenever the models, token budget, corpus manifest, or sampling code changes. Compare scores only across windows with the same configuration. The CPU stage uses a stratified English sample and publishes which windows actually received model estimates.

Use `section-metrics.csv` for chapter and subsection measurements, `section-coverage.csv` for every comparison cohort, and `matched-comparisons.csv` for metric-specific reference ranges and percentiles. The held-out and wrong-role tables record the validation counts. The full JSON preserves the original review dimensions and simulator fields.
