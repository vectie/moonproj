// Multi-Dimension Academic Auto-Review Metrics Engine for MoonProj.
// Evaluates a Chinese management/organization manuscript across 6 objective dimensions:
// 1. Shared Community Language vs. Novelty Balance (target: 70-82% shared)
// 2. Community Bridge Coverage (key anchor concepts present)
// 3. Theory-Building vs. Method-Testing Verb Balance
// 4. Defensive / Negation / Translationese Restraint (vs. 6-paper top-journal benchmark)
// 5. Sentence Structure & Rhythm (avg length, choppy/run-on ratios)
// 6. Citation & Concept Discipline

export const ZH_BENCHMARK = {
  sharedRatioMin: 0.70,
  sharedRatioMax: 0.85,
  baPer10k: 0.33,
  ruoZePer10k: 0.11,
  budengPer10k: 0.00,
  bunengPer10k: 2.33,
  bushiPer10k: 2.66,
  erfeiPer10k: 2.77,
  keAdjPer10k: 5.32,
  kenengPer10k: 13.52,
  theoryVerbPer10k: 12.0,
  avgSentMin: 30,
  avgSentMax: 55,
  runOnRatioMax: 0.08,
  choppyRatioMax: 0.15,
};

const SHARED_PATTERNS = [
  /组织/g, /机制/g, /能力/g, /绩效/g, /情境/g, /边界/g, /成本/g, /治理/g,
  /知识/g, /学习/g, /(协同|协调)/g, /决策/g, /创新/g, /创业/g, /主体/g,
  /算法/g, /数据/g, /演化/g, /韧性/g, /资源/g, /信任/g, /惯例/g,
  /价值创造/g, /(人机协同|人机协作|人机协调)/g, /数字创业/g,
];

const BRIDGE_ANCHORS = [
  ['数字创业', /数字创业/g],
  ['人机协同/协作', /(人机协同|人机协作|人机协调)/g],
  ['治理', /治理/g],
  ['价值创造', /价值创造/g],
  ['创新', /创新/g],
  ['主体', /主体/g],
  ['惯例', /惯例/g],
  ['韧性', /韧性/g],
];

const NEW_CONCEPT_PATTERNS = [
  /(OPC|一人公司)/g, /智能体/g, /创始人/g, /协调质量/g, /智能体密度/g,
  /(组织杠杆|TOL)/g, /记忆资产/g, /学习资产/g, /结构资产/g,
  /OPC-MM/g, /OPEM/g, /控制前移/g, /约束工程/g, /分形同构/g, /PMTE/g,
  /认知杠杆/g, /自举能力/g,
];

const THEORY_VERBS = [
  ['构建', /构建/g],
  ['揭示', /揭示/g],
  ['探讨', /探讨/g],
  ['梳理', /梳理/g],
  ['阐明', /阐明/g],
  ['厘清', /厘清/g],
];

const METHOD_VERBS = [/检验/g, /测量/g, /评估/g, /验证/g];

function countMatches(text, regex) {
  const m = text.match(regex);
  return m ? m.length : 0;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

export function evaluateAcademicText(text) {
  const clean = String(text || '');
  const cnChars = countMatches(clean, /[\u4e00-\u9fff]/g);
  const scale = 10000 / Math.max(1, cnChars);

  // 1. Shared vs Novelty
  const sharedCount = SHARED_PATTERNS.reduce((acc, r) => acc + countMatches(clean, r), 0);
  const newCount = NEW_CONCEPT_PATTERNS.reduce((acc, r) => acc + countMatches(clean, r), 0);
  const totalConcept = Math.max(1, sharedCount + newCount);
  const sharedRatio = sharedCount / totalConcept;
  const noveltyRatio = newCount / totalConcept;
  let sharedScore = 100;
  if (sharedRatio < ZH_BENCHMARK.sharedRatioMin) {
    sharedScore = Math.max(40, Math.round(100 - (ZH_BENCHMARK.sharedRatioMin - sharedRatio) * 400));
  } else if (sharedRatio > ZH_BENCHMARK.sharedRatioMax) {
    sharedScore = Math.max(50, Math.round(100 - (sharedRatio - ZH_BENCHMARK.sharedRatioMax) * 300));
  }

  // 2. Bridge coverage
  const minBridge = cnChars > 3000 ? 2 : 1;
  const bridges = BRIDGE_ANCHORS.map(([label, rx]) => {
    const count = countMatches(clean, rx);
    return { label, count, per10k: round2(count * scale), present: count >= minBridge };
  });
  const bridgesPresent = bridges.filter(b => b.present).length;
  const bridgeScore = Math.round((bridgesPresent / bridges.length) * 100);

  // 3. Theory vs Method verb balance
  const theoryBreakdown = THEORY_VERBS.map(([label, rx]) => {
    const count = countMatches(clean, rx);
    return { label, count, per10k: round2(count * scale) };
  });
  const theoryTotal = theoryBreakdown.reduce((a, b) => a + b.count, 0);
  const methodTotal = METHOD_VERBS.reduce((a, r) => a + countMatches(clean, r), 0);
  const theoryPer10k = round2(theoryTotal * scale);
  const verbScore = Math.min(100, Math.round((theoryPer10k / ZH_BENCHMARK.theoryVerbPer10k) * 100));

  // 4. Defensive / Negation / Translationese restraint
  const keAll = clean.match(/可[\u4e00-\u9fff]{1,3}/g) || [];
  const keAdjCount = keAll.filter(w => !/^(可以|可能|可是|可见|可知)/.test(w)).length;
  const defensive = {
    ba: round2(countMatches(clean, /把(?!握)/g) * scale),
    ruoZe: round2(countMatches(clean, /若[^。；\n]{1,30}(则|就)/g) * scale),
    budeng: round2(countMatches(clean, /(不等于|不代表|不意味着|不构成|不作为|不预设|不以)/g) * scale),
    buneng: round2(countMatches(clean, /(不能|不会|不再)/g) * scale),
    bushi: round2(countMatches(clean, /(不是|并非)/g) * scale),
    erfei: round2(countMatches(clean, /(而不是|而非)/g) * scale),
    keAdj: round2(keAdjCount * scale),
    keneng: round2(countMatches(clean, /(可能|尝试|试图)/g) * scale),
  };
  let defPenalty = 0;
  if (defensive.ba > ZH_BENCHMARK.baPer10k) defPenalty += 12;
  if (defensive.ruoZe > ZH_BENCHMARK.ruoZePer10k) defPenalty += 12;
  if (defensive.budeng > 0.5) defPenalty += 14;
  if (defensive.buneng > ZH_BENCHMARK.bunengPer10k) defPenalty += 12;
  if (defensive.bushi > ZH_BENCHMARK.bushiPer10k) defPenalty += 10;
  if (defensive.erfei > ZH_BENCHMARK.erfeiPer10k) defPenalty += 10;
  if (defensive.keAdj > ZH_BENCHMARK.keAdjPer10k) defPenalty += 16;
  if (defensive.keneng > ZH_BENCHMARK.kenengPer10k) defPenalty += 14;
  const defensiveScore = Math.max(0, 100 - defPenalty);

  // 5. Sentence structure & rhythm (split at the final References heading, not TOC)
  const refHeadingIdx = clean.lastIndexOf('\n参考文献');
  const bodyOnly = refHeadingIdx > clean.length * 0.5 ? clean.slice(0, refHeadingIdx) : clean;
  const sents = bodyOnly
    .split(/[。！？]/)
    .map(s => s.replace(/\s+/g, '').trim())
    .filter(s => s.length >= 6 && !/^[\d.\-表图第#\[\]]/.test(s));
  const avgSentLen = sents.length
    ? round2(sents.reduce((a, s) => a + s.length, 0) / sents.length)
    : 0;
  const choppyCount = sents.filter(s => s.length < 16).length;
  const runOnCount = sents.filter(s => s.length > 90).length;
  const choppyRatio = sents.length ? round2(choppyCount / sents.length) : 0;
  const runOnRatio = sents.length ? round2(runOnCount / sents.length) : 0;
  let rhythmPenalty = 0;
  if (avgSentLen < ZH_BENCHMARK.avgSentMin || avgSentLen > ZH_BENCHMARK.avgSentMax) rhythmPenalty += 15;
  if (choppyRatio > ZH_BENCHMARK.choppyRatioMax) rhythmPenalty += 15;
  if (runOnRatio > ZH_BENCHMARK.runOnRatioMax) rhythmPenalty += 20;
  const rhythmScore = Math.max(0, 100 - rhythmPenalty);

  // 6. Citation & concept discipline
  const citationCount = countMatches(bodyOnly, /\[\d+(?:[-–,]\d+)*\]/g) + countMatches(bodyOnly, /[（(][A-Za-z\u4e00-\u9fff]+[^）)]{0,24}(?:19|20)\d\d[）)]/g);
  const citationPer10k = round2(citationCount * scale);
  const rigorScore = Math.min(100, Math.round(50 + Math.min(50, citationPer10k * 1.2)));

  const overall = Math.round(
    sharedScore * 0.20 +
    bridgeScore * 0.15 +
    verbScore * 0.15 +
    defensiveScore * 0.25 +
    rhythmScore * 0.15 +
    rigorScore * 0.10,
  );

  return {
    cnChars,
    overall,
    dimensions: {
      sharedLanguage: { score: sharedScore, sharedRatio: round2(sharedRatio * 100), noveltyRatio: round2(noveltyRatio * 100), sharedCount, newCount },
      bridgeCoverage: { score: bridgeScore, present: bridgesPresent, total: bridges.length, bridges },
      discourseVerbs: { score: verbScore, theoryPer10k, theoryTotal, methodTotal, breakdown: theoryBreakdown },
      defensiveRestraint: { score: defensiveScore, per10k: defensive },
      sentenceRhythm: { score: rhythmScore, sentenceCount: sents.length, avgSentLen, choppyCount, choppyRatio, runOnCount, runOnRatio },
      rigorSignals: { score: rigorScore, citationCount, citationPer10k },
    },
  };
}
