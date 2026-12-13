"""Evaluate the legacy Qwen signals on a reproducible English window sample."""

import argparse
from collections import defaultdict
import hashlib
import json
import math
from pathlib import Path

import torch
from transformers import AutoModelForCausalLM, AutoTokenizer

from benchmark import window_rows
from corpus import Section, abstract_sections, curated_sections, docx_sections, plos_sections


def scorer(base_path, instruct_path, max_tokens):
    tokenizer = AutoTokenizer.from_pretrained(base_path, local_files_only=True)
    device = "cuda" if torch.cuda.is_available() else "cpu"
    dtype = torch.bfloat16 if device == "cuda" else torch.float32
    base = AutoModelForCausalLM.from_pretrained(
        base_path, local_files_only=True, torch_dtype=dtype).to(device).eval()
    instruct = AutoModelForCausalLM.from_pretrained(
        instruct_path, local_files_only=True, torch_dtype=dtype).to(device).eval()
    if base.config.vocab_size != instruct.config.vocab_size:
        raise ValueError("Compatible Qwen vocabularies are required")

    @torch.inference_mode()
    def score(text):
        tokens = tokenizer(text, return_tensors="pt", truncation=True, max_length=max_tokens).input_ids.to(device)
        if tokens.shape[1] < 16:
            return {}
        target = tokens[:, 1:].unsqueeze(-1)
        base_logp = base(tokens, use_cache=False).logits[:, :-1, :].float().log_softmax(dim=-1)
        inst_logp = instruct(tokens, use_cache=False).logits[:, :-1, :].float().log_softmax(dim=-1)
        base_observed = base_logp.gather(-1, target)
        inst_observed = inst_logp.gather(-1, target)
        inst_prob = inst_logp.exp()
        base_nll = -float(base_observed.mean())
        inst_nll = -float(inst_observed.mean())
        cross_entropy = -float((inst_prob * base_logp).sum(-1).mean())
        expected = (inst_prob * inst_logp).sum(-1)
        variance = ((inst_prob * inst_logp.square()).sum(-1) - expected.square()).clamp_min(1e-6)
        discrepancy = (inst_observed.sum() - expected.sum()) / variance.sum().sqrt()
        ranks = (inst_logp > inst_observed).sum(-1)
        base_ranks = (base_logp > base_observed).sum(-1)
        return {
            "neural_PPL": math.exp(base_nll),
            "neural_Bino": base_nll / cross_entropy,
            "neural_top10%": 100 * float((ranks < 10).float().mean()),
            "neural_top100%": 100 * float((ranks < 100).float().mean()),
            "neural_above1000%": 100 * float((ranks >= 1000).float().mean()),
            "neural_FastDetectGPT": float(discrepancy),
            "base_top10%": 100 * float((base_ranks < 10).float().mean()),
            "instruct_PPL": math.exp(inst_nll),
            "model_tokens": tokens.shape[1],
        }

    return score


def stable_order(row):
    return hashlib.sha256("|".join(str(row[k]) for k in ("document", "key", "window")).encode()).hexdigest()


def choose_windows(rows, group_keys, limit, unique_documents):
    buckets = defaultdict(list)
    for row in rows:
        buckets[tuple(row[name] for name in group_keys)].append(row)
    for rows_in_bucket in buckets.values():
        seen = set()
        selected = 0
        for row in sorted(rows_in_bucket, key=stable_order):
            if unique_documents and row["document"] in seen:
                continue
            yield row
            seen.add(row["document"])
            selected += 1
            if selected >= limit:
                break


def main():
    p = argparse.ArgumentParser(description=__doc__)
    for option in ("en", "plos", "abstracts", "base", "instruct", "output"):
        p.add_argument("--" + option, required=True, type=Path)
    p.add_argument("--reference-documents", type=int, default=8)
    p.add_argument("--max-tokens", type=int, default=256)
    p.add_argument("--threads", type=int, default=6)
    p.add_argument("--reference-bundle", type=Path)
    p.add_argument("--revision-inputs", type=Path)
    args = p.parse_args()
    if min(args.reference_documents, args.threads) < 1 or args.max_tokens < 16:
        p.error("Invalid neural sample settings")
    torch.set_num_threads(args.threads)
    targets = window_rows(docx_sections(args.en, "en"))
    reference_sections = list(plos_sections(args.plos)) + list(abstract_sections(args.abstracts))
    if args.reference_bundle:
        reference_sections.extend(s for s in curated_sections(args.reference_bundle) if s.language == "en")
    refs = window_rows(reference_sections)
    required = {(r["role"], r["band"]) for r in targets}
    refs = [r for r in refs if (r["role"], r["band"]) in required]
    selected = list(choose_windows(targets, ("key", "band"), 1, False))
    selected += list(choose_windows(refs, ("group", "role", "band"), args.reference_documents, True))
    if args.revision_inputs:
        historical = [
            Section(**sec) for rev in json.loads(args.revision_inputs.read_text(encoding="utf-8"))
            if rev["language"] == "en" and not rev["current"] and rev.get("duplicate_of") is None
            for sec in rev["sections"]
        ]
        windows = [r for r in window_rows(historical) if r["band"] == 192]
        selected += list(choose_windows(windows, ("document", "role", "band"), 1, False))
    scores = json.loads(args.output.read_text()) if args.output.exists() else {}
    print(f"{len(selected)} window scores planned, {len(scores)} cached", flush=True)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    score = scorer(args.base, args.instruct, args.max_tokens)
    pending = args.output.with_suffix(".tmp")
    for index, row in enumerate(selected, 1):
        key = json.dumps([row[k] for k in ("group", "document", "key", "band", "window")], separators=(",", ":"))
        if key not in scores:
            scores[key] = score("\n\n".join(row["paragraphs"]))
        if index % 10 == 0 or index == len(selected):
            pending.write_text(json.dumps(scores, allow_nan=False), encoding="utf-8")
            pending.replace(args.output)
            print(f"{index}/{len(selected)} window scores complete", flush=True)


if __name__ == "__main__":
    main()
