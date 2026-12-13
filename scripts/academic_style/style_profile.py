"""English stylometry from the original scratch benchmark, with explicit units."""

from collections import Counter
import math
import re
import statistics

from corpus import PROSE_UNITS, split_sentences

FUNC_WORDS = set("""
the of and to a in is that for it as was with be by on not he i this are or his from at which but have an had they you were their one all we can her has there been if more when will would who so no she other into them some could him time only than its may then now do any these such over also after most must through where much before should well while between under because although however therefore thus since whereas
""".split())
PREPS = {"of", "in", "to", "for", "with", "on", "at", "from", "by", "about", "as", "into", "through", "during", "before", "after", "above", "below", "between", "under", "within", "without", "across", "among"}
SUBORDINATORS = {"that", "which", "who", "whom", "whose", "because", "although", "though", "while", "whereas", "since", "unless", "until", "whether"}
COORDINATORS = {"and", "but", "or", "nor", "so"}
MODALS_HEDGE = {"may", "might", "could", "would", "should", "suggest", "suggests", "appear", "appears", "seem", "seems", "tend", "tends", "likely", "possibly", "arguably"}
REPORTING_V = {"argue", "argues", "argued", "show", "shows", "showed", "shown", "find", "finds", "found", "note", "notes", "noted", "claim", "claims", "observe", "observes", "observed", "contend", "contends", "demonstrate", "demonstrates", "report", "reports"}
DISCOURSE_M = {"however", "therefore", "thus", "moreover", "furthermore", "additionally", "instead", "still", "yet", "nevertheless", "nonetheless", "consequently", "meanwhile", "specifically", "indeed"}

def shannon_entropy(counter):
    tot = sum(counter.values())
    return -sum((c / tot) * math.log2(c / tot) for c in counter.values() if c > 0) if tot else 0.0

def yules_k(words):
    n = len(words)
    if n < 2:
        return 0.0
    freq = Counter(words)
    m2 = sum(c * c for c in freq.values())
    return 1e4 * (m2 - n) / (n * n)

def zipf_slope(words):
    freq = Counter(words)
    if len(freq) < 20:
        return 0.0
    counts = sorted(freq.values(), reverse=True)[:150]
    ranks = [math.log(rank) for rank in range(1, len(counts) + 1)]
    return statistics.linear_regression(ranks, [math.log(count) for count in counts]).slope

def english_profile(paragraphs):
    paras = [p.strip() for p in paragraphs if p.strip()]
    sents = []
    per_paragraph = []
    for p in paras:
        ps = [s.strip() for s in split_sentences(p, "en")
              if len(s.split()) >= 4 and not s.startswith(("[", "Table ", "Figure ", "Chapter "))]
        sents.extend(ps)
        if ps:
            per_paragraph.append(len(ps))
    n = len(sents)
    if n < 2:
        return None

    lens = [len(s.split()) for s in sents]
    mean_l = statistics.mean(lens)
    med_l = statistics.median(lens)
    sd_l = statistics.stdev(lens)
    cv_l = sd_l / mean_l
    skew_l = sum(((l - mean_l) / sd_l) ** 3 for l in lens) / n if sd_l > 0 else 0.0
    consec_unif = sum(1 for i in range(n - 1) if abs(lens[i + 1] - lens[i]) / max(lens[i], 1) <= 0.25) / (n - 1)
    long29 = 100 * sum(1 for l in lens if l >= 29) / n

    words = [w.lower() for w in re.findall(r"[A-Za-z]+", " ".join(sents))]
    nw = len(words)
    if not nw:
        return None
    wc = Counter(words)
    mattr50 = statistics.mean(len(set(words[i:i + 50])) / 50 for i in range(0, nw - 50 + 1, 25)) if nw >= 50 else None
    mattr100 = statistics.mean(len(set(words[i:i + 100])) / 100 for i in range(0, nw - 100 + 1, 50)) if nw >= 100 else None
    hapax = sum(1 for _, c in wc.items() if c == 1) / len(wc)
    yk = yules_k(words)
    w_ent = shannon_entropy(wc)
    func_r = 100 * sum(1 for w in words if w in FUNC_WORDS) / nw
    mean_wl = statistics.mean(len(w) for w in words)
    z_slope = zipf_slope(words)

    nominal = 100 * sum(1 for w in words if re.search(r"(tion|sion|ment|ness|ity|ance|ence)$", w) and len(w) >= 7) / nw
    adv_ly = 100 * sum(1 for w in words if w.endswith("ly") and len(w) >= 5) / nw
    prep_d = 100 * sum(1 for w in words if w in PREPS) / nw
    p1st = 100 * sum(1 for s in sents if re.search(r"\b(I|my|me|we|our|us)\b", s)) / n
    p3rd = 100 * sum(1 for s in sents if re.search(r"\b(they|their|them|he|she|its)\b", s, re.I)) / n
    digits = 100 * sum(1 for s in sents if re.search(r"\d", s)) / n

    subord = 100 * sum(1 for w in words if w in SUBORDINATORS) / n
    coord = 100 * sum(1 for w in words if w in COORDINATORS) / n
    modals = 100 * sum(1 for w in words if w in MODALS_HEDGE) / n
    report = 100 * sum(1 for w in words if w in REPORTING_V) / n
    passive = 100 * sum(1 for s in sents if re.search(r"\b(is|are|was|were|be|been|being)\s+[a-z]+(ed|en)\b", s, re.I)) / n
    triads = 100 * sum(1 for s in sents if re.search(r",\s+[^,]+,\s+and\s+", s)) / n
    ptail = 100 * sum(1 for s in sents if re.search(r",\s+(thereby|enabling|creating|producing|turning|leaving|making|allowing|suggesting|resulting|showing|highlighting)\b", s, re.I)) / n

    op1 = Counter(s.split()[0].lower() for s in sents)
    op2 = Counter(" ".join(s.split()[:2]).lower() for s in sents)
    op1_h = shannon_entropy(op1)
    op2_h = shannon_entropy(op2)
    disc_m = 100 * sum(1 for w in words if w in DISCOURSE_M) / n
    sent_sets = [set(w.lower() for w in re.findall(r"[A-Za-z]{4,}", s) if w.lower() not in FUNC_WORDS) for s in sents]
    ovs = [len(sent_sets[i] & sent_sets[i + 1]) / len(sent_sets[i] | sent_sets[i + 1]) for i in range(n - 1) if (sent_sets[i] | sent_sets[i + 1])]
    adj_j = statistics.mean(ovs) if ovs else 0.0

    comma = sum(s.count(",") for s in sents) / n
    semi = 100 * sum(s.count(";") for s in sents) / n
    colon = 100 * sum(s.count(":") for s in sents) / n
    paren = 100 * sum(s.count("(") for s in sents) / n
    quote = 100 * sum(s.count('"') + s.count("“") for s in sents) / n
    paragraph_mean = statistics.mean(per_paragraph)
    paragraph_cv = statistics.stdev(per_paragraph) / paragraph_mean if len(per_paragraph) > 1 else 0.0

    return {
        "sents": n, "words": nw,
        "mean_w": round(mean_l, 2), "med_w": round(med_l, 1), "sd_w": round(sd_l, 2), "cv": round(cv_l, 3),
        "skew": round(skew_l, 2), "consec_unif": round(consec_unif, 3), "long29%": round(long29, 1),
        "MATTR50": round(mattr50, 3) if mattr50 is not None else None, "MATTR100": round(mattr100, 3) if mattr100 is not None else None, "hapax": round(hapax, 3),
        "yule_K": round(yk, 1), "word_H": round(w_ent, 2), "func_w%": round(func_r, 1),
        "mean_wl": round(mean_wl, 2), "zipf_slope": round(z_slope, 3),
        "nominal%": round(nominal, 2), "adv_ly%": round(adv_ly, 2), "prep%": round(prep_d, 1),
        "1stP/100": round(p1st, 1), "3rdP/100": round(p3rd, 1), "digit/100": round(digits, 1),
        "subord/100": round(subord, 1), "coord/100": round(coord, 1), "modal/100": round(modals, 1),
        "report/100": round(report, 1), "passive/100": round(passive, 1), "triad/100": round(triads, 1),
        "ptail/100": round(ptail, 1),
        "opener1_H": round(op1_h, 2), "opener2_H": round(op2_h, 2), "disc_m/100": round(disc_m, 1),
        "adj_jacc": round(adj_j, 4),
        "comma/s": round(comma, 2), "semi/100": round(semi, 1), "colon/100": round(colon, 1), "paren/100": round(paren, 1),
        "para_s_mean": round(paragraph_mean, 1), "para_s_cv": round(paragraph_cv, 2), "quote/100": round(quote, 1),
    }


def structural_profile(paragraphs, language):
    """Bilingual features whose normalization stays fixed across section types."""
    unit = PROSE_UNITS[language]
    sentences = [s for p in paragraphs for s in split_sentences(p, language) if unit.search(s)]
    sentence_lengths = [len(unit.findall(s)) for s in sentences]
    paragraph_lengths = [len(unit.findall(p)) for p in paragraphs if unit.search(p)]
    text = "\n".join(paragraphs)
    n = sum(sentence_lengths)
    if not n:
        return {}
    tokens = [unit.findall(s.lower()) for s in sentences]
    unique_sets = [set(row) - (FUNC_WORDS if language == "en" else set()) for row in tokens]
    adjacent_overlap = [
        len(left & right) / len(left | right)
        for left, right in zip(unique_sets, unique_sets[1:]) if left or right
    ]
    clause_counts = [1 + len(re.findall(r"[,，;；:：]", sentence)) for sentence in sentences]
    openers = Counter(tuple(row[:(2 if language == "en" else 3)]) for row in tokens)
    paragraph_openers = [tuple(unit.findall(p.lower())[:3]) for p in paragraphs if unit.search(p)]
    first_person = (r"\b(?:i|my|we|our|us|me)\b" if language == "en" else r"我们|本文|本研究|笔者")
    passive = (r"\b(?:is|are|was|were|be|been|being)\s+[a-z]+(?:ed|en)\b"
               if language == "en" else r"被[\u4e00-\u9fff]{1,3}")
    citations = r"\[\s*\d[\d\s,;–—-]*\]|[（(][^()（）\n]{1,90}\b(?:19|20)\d\d[a-z]?[）)]"
    quote_count = sum(text.count(mark) for mark in '\"“”「」')
    return {
        "units": n,
        "sentences": len(sentences),
        "paragraphs": len(paragraph_lengths),
        "sentence_median_units": statistics.median(sentence_lengths),
        "sentence_iqr_units": quantile(sentence_lengths, .75) - quantile(sentence_lengths, .25),
        "sentence_p90_units": quantile(sentence_lengths, .90),
        "paragraph_median_units": statistics.median(paragraph_lengths),
        "paragraph_max_share": max(paragraph_lengths) / n,
        "clause_marks_mean_per_sentence": statistics.mean(clause_counts) - 1,
        "max_opener_share": max(openers.values()) / len(sentences),
        "paragraph_opener_reuse_share": 1 - len(set(paragraph_openers)) / len(paragraph_openers),
        "adjacent_token_overlap": statistics.mean(adjacent_overlap) if adjacent_overlap else None,
        "opener_H": shannon_entropy(openers),
        "quote_marks_per_100_sentences": 100 * quote_count / len(sentences),
        "citation_sentences_share": sum(bool(re.search(citations, s)) for s in sentences) / len(sentences),
        "first_person_markers_per_100_units": 100 * len(re.findall(first_person, text.lower())) / n,
        "passive_markers_per_100_units": 100 * len(re.findall(passive, text.lower())) / n,
        "number_sentences_share": sum(bool(re.search(r"\d", s)) for s in sentences) / len(sentences),
    }


def quantile(values, p):
    ordered = sorted(values)
    if not ordered:
        raise ValueError("Quantile requires at least one observation")
    index = p * (len(ordered) - 1)
    low, high = math.floor(index), math.ceil(index)
    return ordered[low] + (ordered[high] - ordered[low]) * (index - low)
