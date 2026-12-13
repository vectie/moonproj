// 14-Dimension Bilingual (ZH + EN) Academic Auto-Review & Anti-AI Metrics Engine for MoonProj.
// Evaluates both Chinese and English manuscripts across 14 objective dimensions:
// 1. Shared Community Language vs. Novelty Balance
// 2. Community Bridge Coverage
// 3. Theory vs. Method Verb Balance
// 4. Defensive / Negation / Translationese Restraint
// 5. Sentence Structure, Rhythm & Burstiness (CV = SD / mean)
// 6. Anti-AI Structural Naturalness (Triad lists, Semicolon chains, Shell verbs, Opener repetition)
// 7. Lexical Diversity (Moving-Average Type-Token Ratio / MATTR)
// 8. Concrete Grounding vs. Abstract Filler
// 9. Inline Citation & Evidence Density
// 10. Paragraph Balance (mean length, wall-of-text ratio)
// 11. Voice & Agency Clarity (active scholarly agency vs. passive/impersonal bloat)
// 12. Transition & Cohesion Variety (diversity of logical connectors)
// 13. Epistemic Rigor (explicit falsifiability, boundary, robustness, endogeneity signals)
// 14. Sentence-Initial Diversity (unique sentence openers across manuscript)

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
  triadPer10kMax: 65.0,
  semicolonPer10kMax: 28.0,
  shellVerbPer10kMax: 10.0,
  maxOpenerRepeat: 4,
  passivePer10kMax: 14.0,
};

export const EN_BENCHMARK = {
  avgSentMin: 16,
  avgSentMax: 28,
  burstinessMin: 0.40,
  semicolonPer10kMax: 16.0,
  emDashPer10kMax: 5.0,
  ratherThanPer10kMax: 5.0,
  transitionPer10kMax: 4.0,
  shellPhrasePer10kMax: 4.0,
  fillerAdjPer10kMax: 3.0,
  maxOpenerRepeat: 4,
  passiveRatioMax: 0.35,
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

function calcMattr(tokens, windowSize = 100) {
  if (!tokens.length) return 0;
  if (tokens.length <= windowSize) return round2(new Set(tokens).size / tokens.length);
  let sum = 0;
  let windows = 0;
  const step = Math.max(1, Math.floor(windowSize / 4));
  for (let i = 0; i <= tokens.length - windowSize; i += step) {
    sum += new Set(tokens.slice(i, i + windowSize)).size / windowSize;
    windows += 1;
  }
  return round2(sum / Math.max(1, windows));
}

function calcSd(values, mean) {
  if (!values.length) return 0;
  const variance = values.reduce((a, v) => a + (v - mean) ** 2, 0) / values.length;
  return Math.sqrt(variance);
}

export function evaluateAcademicText(text) {
  const clean = String(text || '');
  const refHeadingIdx = clean.lastIndexOf('\n参考文献');
  const bodyOnly = refHeadingIdx > clean.length * 0.5 ? clean.slice(0, refHeadingIdx) : clean;
  const cnChars = countMatches(bodyOnly, /[\u4e00-\u9fff]/g);
  const scale = 10000 / Math.max(1, cnChars);

  // 1. Shared vs Novelty
  const sharedCount = SHARED_PATTERNS.reduce((acc, r) => acc + countMatches(bodyOnly, r), 0);
  const newCount = NEW_CONCEPT_PATTERNS.reduce((acc, r) => acc + countMatches(bodyOnly, r), 0);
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
    const count = countMatches(bodyOnly, rx);
    return { label, count, per10k: round2(count * scale), present: count >= minBridge };
  });
  const bridgesPresent = bridges.filter(b => b.present).length;
  const bridgeScore = Math.round((bridgesPresent / bridges.length) * 100);

  // 3. Theory vs Method verb balance
  const theoryBreakdown = THEORY_VERBS.map(([label, rx]) => {
    const count = countMatches(bodyOnly, rx);
    return { label, count, per10k: round2(count * scale) };
  });
  const theoryTotal = theoryBreakdown.reduce((a, b) => a + b.count, 0);
  const methodTotal = METHOD_VERBS.reduce((a, r) => a + countMatches(bodyOnly, r), 0);
  const theoryPer10k = round2(theoryTotal * scale);
  const verbScore = Math.min(100, Math.round((theoryPer10k / ZH_BENCHMARK.theoryVerbPer10k) * 100));

  // 4. Defensive / Negation / Translationese restraint
  const keAll = bodyOnly.match(/可[\u4e00-\u9fff]{1,3}/g) || [];
  const keAdjCount = keAll.filter(w => !/^(可以|可能|可是|可见|可知)/.test(w)).length;
  const defensive = {
    ba: round2(countMatches(bodyOnly, /把(?!握)/g) * scale),
    ruoZe: round2(countMatches(bodyOnly, /若[^。；\n]{1,30}(则|就)/g) * scale),
    budeng: round2(countMatches(bodyOnly, /(不等于|不代表|不意味着|不构成|不作为|不预设|不以)/g) * scale),
    buneng: round2(countMatches(bodyOnly, /(不能|不会|不再)/g) * scale),
    bushi: round2(countMatches(bodyOnly, /(不是|并非)/g) * scale),
    erfei: round2(countMatches(bodyOnly, /(而不是|而非)/g) * scale),
    keAdj: round2(keAdjCount * scale),
    keneng: round2(countMatches(bodyOnly, /(可能|尝试|试图)/g) * scale),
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

  // 5. Sentence structure, rhythm & burstiness
  const sents = bodyOnly
    .split(/[。！？]/)
    .map(s => s.replace(/\s+/g, '').trim())
    .filter(s => s.length >= 6 && !/^[\d.\-表图第#\[\]]/.test(s));
  const sentLens = sents.map(s => s.length);
  const avgSentLen = sentLens.length ? round2(sentLens.reduce((a, b) => a + b, 0) / sentLens.length) : 0;
  const sentSd = round2(calcSd(sentLens, avgSentLen));
  const burstinessCv = avgSentLen ? round2(sentSd / avgSentLen) : 0;
  const choppyCount = sents.filter(s => s.length < 16).length;
  const runOnCount = sents.filter(s => s.length > 90).length;
  const choppyRatio = sents.length ? round2(choppyCount / sents.length) : 0;
  const runOnRatio = sents.length ? round2(runOnCount / sents.length) : 0;
  let rhythmPenalty = 0;
  if (avgSentLen < ZH_BENCHMARK.avgSentMin || avgSentLen > ZH_BENCHMARK.avgSentMax) rhythmPenalty += 15;
  if (choppyRatio > ZH_BENCHMARK.choppyRatioMax) rhythmPenalty += 15;
  if (runOnRatio > ZH_BENCHMARK.runOnRatioMax) rhythmPenalty += 20;
  if (burstinessCv < 0.30 && sents.length > 10) rhythmPenalty += 15;
  const rhythmScore = Math.max(0, 100 - rhythmPenalty);

  // 6. Anti-AI structural naturalness
  const triadCount = countMatches(bodyOnly, /[\u4e00-\u9fff]{2,6}、[\u4e00-\u9fff]{2,6}[和与][\u4e00-\u9fff]{2,6}/g);
  const semicolonCount = countMatches(bodyOnly, /；/g);
  const shellVerbCount = countMatches(bodyOnly, /(进行|开展|实现|提供)[\u4e00-\u9fff]{2,6}/g);
  const triadPer10k = round2(triadCount * scale);
  const semicolonPer10k = round2(semicolonCount * scale);
  const shellVerbPer10k = round2(shellVerbCount * scale);
  const paras = bodyOnly.split(/\n+/).map(p => p.trim()).filter(p => p.length > 40);
  const openerCounts = new Map();
  for (const p of paras) {
    const key = p.slice(0, 4);
    openerCounts.set(key, (openerCounts.get(key) || 0) + 1);
  }
  const maxOpenerRepeat = openerCounts.size ? Math.max(...openerCounts.values()) : 0;
  let antiAiPenalty = 0;
  if (triadPer10k > ZH_BENCHMARK.triadPer10kMax) antiAiPenalty += Math.min(35, Math.round((triadPer10k - ZH_BENCHMARK.triadPer10kMax) * 0.6));
  if (semicolonPer10k > ZH_BENCHMARK.semicolonPer10kMax) antiAiPenalty += Math.min(30, Math.round((semicolonPer10k - ZH_BENCHMARK.semicolonPer10kMax) * 1.1));
  if (shellVerbPer10k > ZH_BENCHMARK.shellVerbPer10kMax) antiAiPenalty += Math.min(20, Math.round((shellVerbPer10k - ZH_BENCHMARK.shellVerbPer10kMax) * 1.8));
  if (maxOpenerRepeat > ZH_BENCHMARK.maxOpenerRepeat) antiAiPenalty += 15;
  const antiAiScore = Math.max(0, 100 - antiAiPenalty);

  // 7. Lexical diversity (Chinese bigram MATTR)
  const cnOnly = (bodyOnly.match(/[\u4e00-\u9fff]/g) || []);
  const bigrams = [];
  for (let i = 0; i < cnOnly.length - 1; i += 1) bigrams.push(cnOnly[i] + cnOnly[i + 1]);
  const mattr = calcMattr(bigrams, 200);
  const lexicalScore = Math.min(100, Math.round(mattr * 115));

  // 8. Concrete grounding vs abstract filler
  const concreteCount = countMatches(bodyOnly, /(\d+(?:\.\d+)?%|\d{4}年|\d+[—–-]\d+|\d+家|\d+份|\d+周|\d+小时)/g);
  const fillerCount = countMatches(bodyOnly, /(在一定程度上|总体来看|值得注意的是|显而易见|毫无疑问)/g);
  const concretePer10k = round2(concreteCount * scale);
  const fillerPer10k = round2(fillerCount * scale);
  const groundingScore = Math.max(40, Math.min(100, Math.round(65 + Math.min(35, concretePer10k * 1.4) - fillerPer10k * 5)));

  // 9. Inline citations
  const citationCount = countMatches(bodyOnly, /\[\d+(?:[-–,]\d+)*\]/g) + countMatches(bodyOnly, /[（(][A-Za-z\u4e00-\u9fff]+[^）)]{0,24}(?:19|20)\d\d[）)]/g);
  const citationPer10k = round2(citationCount * scale);
  const rigorScore = Math.min(100, Math.round(50 + Math.min(50, citationPer10k * 1.4)));

  // 10. Paragraph balance
  const paraLens = paras.map(p => p.length);
  const avgParaLen = paraLens.length ? round2(paraLens.reduce((a, b) => a + b, 0) / paraLens.length) : 0;
  const wallCount = paraLens.filter(l => l > 450).length;
  const wallRatio = paraLens.length ? round2(wallCount / paraLens.length) : 0;
  const paragraphScore = Math.max(50, Math.round(100 - wallRatio * 100));

  // 11. Voice & agency clarity (passive / impersonal bloat)
  const passiveCount = countMatches(bodyOnly, /(被用于|被视为|被界定|被赋予|得到检验|加以处理|加以检验|加以分析)/g);
  const passivePer10k = round2(passiveCount * scale);
  const voiceScore = passivePer10k <= ZH_BENCHMARK.passivePer10kMax
    ? 100
    : Math.max(50, Math.round(100 - (passivePer10k - ZH_BENCHMARK.passivePer10kMax) * 3));

  // 12. Transition & cohesion variety
  const cohesionFamilies = [
    countMatches(bodyOnly, /(因此|因而|据此|由此)/g),
    countMatches(bodyOnly, /(然而|但是|但|相反|相比之下)/g),
    countMatches(bodyOnly, /(同时|此外|进一步|在此基础上)/g),
    countMatches(bodyOnly, /(首先|其次|最后|第一|第二|第三)/g),
  ];
  const activeFamilies = cohesionFamilies.filter(c => c > 0).length;
  const cohesionScore = Math.round((activeFamilies / 4) * 100);

  // 13. Epistemic rigor (falsifiability, boundary, robustness, endogeneity/rival)
  const epistemicChecks = [
    countMatches(bodyOnly, /证伪/g) > 0,
    countMatches(bodyOnly, /边界条件|适用边界/g) > 0,
    countMatches(bodyOnly, /稳健性/g) > 0,
    countMatches(bodyOnly, /(替代解释|备选解释|内生性|反向因果)/g) > 0,
  ];
  const epistemicScore = Math.round((epistemicChecks.filter(Boolean).length / 4) * 100);

  // 14. Sentence-initial diversity
  const sentOpeners = sents.map(s => s.slice(0, 2));
  const uniqueOpenerRatio = sentOpeners.length ? round2(new Set(sentOpeners).size / sentOpeners.length) : 1;
  const sentenceOpenerScore = Math.min(100, Math.round(uniqueOpenerRatio * 150));

  // 15. Information-theoretic & statistical AI-detection signals (Entropy, Yule's K, Hapax, 4-gram rep, Consecutive Uniformity, Comma/Period)
  const u1 = new Map();
  for (const ch of cnOnly) u1.set(ch, (u1.get(ch) || 0) + 1);
  const u2 = new Map();
  for (const bg of bigrams) u2.set(bg, (u2.get(bg) || 0) + 1);
  const n1 = Math.max(1, cnOnly.length);
  const n2 = Math.max(1, bigrams.length);
  let h1 = 0;
  for (const v of u1.values()) h1 -= (v / n1) * Math.log2(v / n1);
  let h2 = 0;
  let m2 = 0;
  let hapaxCount = 0;
  for (const v of u2.values()) {
    h2 -= (v / n2) * Math.log2(v / n2);
    m2 += v * v;
    if (v === 1) hapaxCount += 1;
  }
  const condEntropy = round2(h2 - h1);
  const yulesK = round2((10000 * (m2 - n2)) / Math.max(1, n2 * n2));
  const hapaxRatio = round2(hapaxCount / Math.max(1, u2.size));
  const consecUniform = sentLens.length > 1
    ? round2(sentLens.slice(1).filter((len, i) => Math.abs(len - sentLens[i]) <= 8).length / (sentLens.length - 1))
    : 0;
  const commaPeriodRatio = round2(countMatches(bodyOnly, /，/g) / Math.max(1, countMatches(bodyOnly, /。/g)));
  let statPenalty = 0;
  if (consecUniform > 0.28) statPenalty += 20;
  if (burstinessCv < 0.45 && sents.length > 20) statPenalty += 15;
  if (yulesK > 45) statPenalty += 15;
  if (hapaxRatio < 0.55 && n2 > 500) statPenalty += 15;
  const statAiScore = Math.max(0, 100 - statPenalty);

  const overall = Math.round(
    sharedScore * 0.11 +
    bridgeScore * 0.08 +
    verbScore * 0.08 +
    defensiveScore * 0.13 +
    rhythmScore * 0.08 +
    antiAiScore * 0.13 +
    lexicalScore * 0.05 +
    groundingScore * 0.05 +
    rigorScore * 0.06 +
    paragraphScore * 0.05 +
    voiceScore * 0.05 +
    cohesionScore * 0.04 +
    epistemicScore * 0.05 +
    sentenceOpenerScore * 0.04,
  );

  return {
    language: 'zh',
    cnChars,
    overall,
    dimensions: {
      sharedLanguage: { score: sharedScore, sharedRatio: round2(sharedRatio * 100), noveltyRatio: round2(noveltyRatio * 100), sharedCount, newCount },
      bridgeCoverage: { score: bridgeScore, present: bridgesPresent, total: bridges.length, bridges },
      discourseVerbs: { score: verbScore, theoryPer10k, theoryTotal, methodTotal, breakdown: theoryBreakdown },
      defensiveRestraint: { score: defensiveScore, per10k: defensive },
      sentenceRhythm: { score: rhythmScore, sentenceCount: sents.length, avgSentLen, sentSd, burstinessCv, choppyCount, choppyRatio, runOnCount, runOnRatio },
      antiAiStyle: { score: antiAiScore, triadCount, triadPer10k, semicolonCount, semicolonPer10k, shellVerbCount, shellVerbPer10k, maxOpenerRepeat },
      lexicalDiversity: { score: lexicalScore, mattr },
      concreteGrounding: { score: groundingScore, concreteCount, concretePer10k, fillerCount, fillerPer10k },
      rigorSignals: { score: rigorScore, citationCount, citationPer10k },
      paragraphBalance: { score: paragraphScore, paragraphCount: paras.length, avgParaLen, wallCount, wallRatio },
      voiceClarity: { score: voiceScore, passiveCount, passivePer10k },
      cohesionVariety: { score: cohesionScore, activeFamilies, families: cohesionFamilies },
      epistemicRigor: { score: epistemicScore, checksPassed: epistemicChecks.filter(Boolean).length, totalChecks: 4 },
      sentenceOpenerDiversity: { score: sentenceOpenerScore, uniqueOpenerRatio },
      statisticalAiSignals: { score: statAiScore, condEntropy, yulesK, hapaxRatio, consecUniform, commaPeriodRatio },
    },
  };
}

export function evaluateEnglishAcademicText(text) {
  const clean = String(text || '');
  const refIdx = clean.lastIndexOf('\nReferences');
  const bodyOnly = refIdx > clean.length * 0.4 ? clean.slice(0, refIdx) : clean;
  const words = (bodyOnly.match(/[A-Za-z]+/g) || []).map(w => w.toLowerCase());
  const wordCount = words.length;
  const scale = 10000 / Math.max(1, wordCount);

  const sents = bodyOnly
    .split(/[.!?]+/)
    .map(s => s.trim())
    .filter(s => (s.match(/[A-Za-z]+/g) || []).length >= 5);
  const sentLens = sents.map(s => (s.match(/[A-Za-z]+/g) || []).length);
  const avgSentLen = sentLens.length ? round2(sentLens.reduce((a, b) => a + b, 0) / sentLens.length) : 0;
  const sentSd = round2(calcSd(sentLens, avgSentLen));
  const burstinessCv = avgSentLen ? round2(sentSd / avgSentLen) : 0;
  let rhythmPenalty = 0;
  if (avgSentLen < EN_BENCHMARK.avgSentMin || avgSentLen > EN_BENCHMARK.avgSentMax) rhythmPenalty += 15;
  if (burstinessCv < EN_BENCHMARK.burstinessMin && sents.length > 10) rhythmPenalty += 20;
  const rhythmScore = Math.max(0, 100 - rhythmPenalty);

  const semicolonCount = countMatches(bodyOnly, /;/g);
  const emDashCount = countMatches(bodyOnly, /—/g);
  const ratherThanCount = countMatches(bodyOnly, /\brather than\b/gi);
  const transitionCount = countMatches(bodyOnly, /\b(Furthermore|Moreover|Additionally|Notably|Importantly|Specifically|Ultimately|Fundamentally),/gi);
  const shellPhraseCount = countMatches(bodyOnly, /\b(serves as|plays a [a-z]+ role|in terms of|with respect to|provides a framework)\b/gi);
  const fillerAdjCount = countMatches(bodyOnly, /\b(comprehensive|robust|systematic|multifaceted|pivotal|crucial|paramount)\b/gi);
  const notMerelyCount = countMatches(bodyOnly, /\bnot (merely|simply|just)\b/gi);

  const semicolonPer10k = round2(semicolonCount * scale);
  const emDashPer10k = round2(emDashCount * scale);
  const ratherThanPer10k = round2(ratherThanCount * scale);
  const transitionPer10k = round2(transitionCount * scale);
  const shellPhrasePer10k = round2(shellPhraseCount * scale);
  const fillerAdjPer10k = round2(fillerAdjCount * scale);

  const paras = bodyOnly.split(/\n+/).map(p => p.trim()).filter(p => p.split(/\s+/).length > 15);
  const openerCounts = new Map();
  for (const p of paras) {
    const key = p.split(/\s+/).slice(0, 2).join(' ');
    openerCounts.set(key, (openerCounts.get(key) || 0) + 1);
  }
  const maxOpenerRepeat = openerCounts.size ? Math.max(...openerCounts.values()) : 0;

  let antiAiPenalty = 0;
  if (semicolonPer10k > EN_BENCHMARK.semicolonPer10kMax) antiAiPenalty += Math.min(30, Math.round((semicolonPer10k - EN_BENCHMARK.semicolonPer10kMax) * 1.5));
  if (emDashPer10k > EN_BENCHMARK.emDashPer10kMax) antiAiPenalty += 12;
  if (ratherThanPer10k > EN_BENCHMARK.ratherThanPer10kMax) antiAiPenalty += 12;
  if (transitionPer10k > EN_BENCHMARK.transitionPer10kMax) antiAiPenalty += 12;
  if (shellPhrasePer10k > EN_BENCHMARK.shellPhrasePer10kMax) antiAiPenalty += 12;
  if (fillerAdjPer10k > EN_BENCHMARK.fillerAdjPer10kMax) antiAiPenalty += 10;
  if (notMerelyCount > 0) antiAiPenalty += 10;
  if (maxOpenerRepeat > EN_BENCHMARK.maxOpenerRepeat) antiAiPenalty += Math.min(20, (maxOpenerRepeat - EN_BENCHMARK.maxOpenerRepeat) * 4);
  const antiAiScore = Math.max(0, 100 - antiAiPenalty);

  const mattr = calcMattr(words, 100);
  const lexicalScore = Math.min(100, Math.round(mattr * 135));
  const citationCount = countMatches(bodyOnly, /\([A-Z][A-Za-z\s&.,-]+(?:19|20)\d\d[a-z]?\)/g);
  const citationPer10k = round2(citationCount * scale);
  const rigorScore = Math.min(100, Math.round(50 + Math.min(50, citationPer10k * 1.2)));

  // 11. English voice clarity (passive voice ratio)
  const passiveSents = sents.filter(s => /\b(is|are|was|were|be|been)\s+[a-z]+ed\b/i.test(s)).length;
  const passiveRatio = sents.length ? round2(passiveSents / sents.length) : 0;
  const voiceScore = passiveRatio <= EN_BENCHMARK.passiveRatioMax
    ? 100
    : Math.max(50, Math.round(100 - (passiveRatio - EN_BENCHMARK.passiveRatioMax) * 150));

  // 12. Cohesion variety
  const enFamilies = [
    countMatches(bodyOnly, /\b(therefore|thus|consequently|hence)\b/gi),
    countMatches(bodyOnly, /\b(however|yet|whereas|nevertheless|conversely)\b/gi),
    countMatches(bodyOnly, /\b(in addition|moreover|further|likewise)\b/gi),
    countMatches(bodyOnly, /\b(first|second|third|finally)\b/gi),
  ];
  const cohesionScore = Math.round((enFamilies.filter(c => c > 0).length / 4) * 100);

  // 13. Epistemic rigor
  const epistemicChecks = [
    countMatches(bodyOnly, /\bfalsif/gi) > 0,
    countMatches(bodyOnly, /\bboundary condition/gi) > 0,
    countMatches(bodyOnly, /\brobustness/gi) > 0,
    countMatches(bodyOnly, /\b(alternative explanation|endogeneity|reverse causality)\b/gi) > 0,
  ];
  const epistemicScore = Math.round((epistemicChecks.filter(Boolean).length / 4) * 100);

  // 14. Sentence-initial diversity
  const sentOpeners = sents.map(s => s.split(/\s+/).slice(0, 2).join(' ').toLowerCase());
  const uniqueOpenerRatio = sentOpeners.length ? round2(new Set(sentOpeners).size / sentOpeners.length) : 1;
  const sentenceOpenerScore = Math.min(100, Math.round(uniqueOpenerRatio * 145));

  const overall = Math.round(
    antiAiScore * 0.30 +
    rhythmScore * 0.16 +
    lexicalScore * 0.10 +
    rigorScore * 0.12 +
    voiceScore * 0.10 +
    cohesionScore * 0.06 +
    epistemicScore * 0.10 +
    sentenceOpenerScore * 0.06,
  );

  return {
    language: 'en',
    wordCount,
    overall,
    dimensions: {
      antiAiStyle: { score: antiAiScore, semicolonCount, semicolonPer10k, emDashCount, emDashPer10k, ratherThanCount, ratherThanPer10k, transitionCount, shellPhraseCount, fillerAdjCount, notMerelyCount, maxOpenerRepeat },
      sentenceRhythm: { score: rhythmScore, sentenceCount: sents.length, avgSentLen, sentSd, burstinessCv },
      lexicalDiversity: { score: lexicalScore, mattr },
      rigorSignals: { score: rigorScore, citationCount, citationPer10k },
      voiceClarity: { score: voiceScore, passiveSents, passiveRatio },
      cohesionVariety: { score: cohesionScore, activeFamilies: enFamilies.filter(c => c > 0).length, families: enFamilies },
      epistemicRigor: { score: epistemicScore, checksPassed: epistemicChecks.filter(Boolean).length, totalChecks: 4 },
      sentenceOpenerDiversity: { score: sentenceOpenerScore, uniqueOpenerRatio },
    },
  };
}

/**
 * Turnitin-primary overlapping sliding-window multi-detector simulator (ZH + EN).
 * Models:
 *   1. Turnitin (Primary): overlapping 6-sentence windows (stride 3) -> Raw AI % + AI-Paraphrased % + exact flagged spans
 *   2. GPTZero: 4-way sentence distribution (Human / AI-Polished / AI-Paraphrased / Pure AI)
 *   3. Copyleaks: syntactic & cadence regularity index
 *   4. Originality.ai: strict local entropy & burstiness sensitivity
 *   5. CNKI (知网): Chinese structural uniformity & formulaic transition index
 */
export function evaluateSlidingWindowDetectors(text, lang = 'auto') {
  const clean = String(text || '');
  const detectedLang = lang === 'auto'
    ? (countMatches(clean, /[\u4e00-\u9fff]/g) > countMatches(clean, /[A-Za-z]+/g) ? 'zh' : 'en')
    : lang;

  const refMarker = detectedLang === 'zh' ? '\n参考文献' : '\nReferences';
  const refIdx = clean.lastIndexOf(refMarker);
  const bodyOnly = refIdx > clean.length * 0.4 ? clean.slice(0, refIdx) : clean;

  const rawSents = detectedLang === 'zh'
    ? bodyOnly.split(/[。！？]/).map(s => s.replace(/\s+/g, '').trim()).filter(s => countMatches(s, /[\u4e00-\u9fff]/g) >= 6)
    : bodyOnly.split(/[.!?]+/).map(s => s.trim()).filter(s => (s.match(/[A-Za-z]+/g) || []).length >= 5);

  if (rawSents.length < 6) {
    return {
      language: detectedLang,
      sentenceCount: rawSents.length,
      evaluatedSentenceCount: 0,
      windowCount: 0,
      turnitin: { totalRiskPct: null, rawAiPct: null, paraphrasedPct: null, flaggedWindowCount: 0, flaggedWindows: [] },
      gptzero: { humanPct: null, aiPolishedPct: null, aiParaphrasedPct: null, pureAiPct: null },
      copyleaks: { regularityRisk: null },
      originality: { strictRisk: null },
      cnki: { structuralRisk: null },
    };
  }

  const winSize = 6;
  const stride = 3;
  const sentRawAccum = Array.from({ length: rawSents.length }, () => []);
  const sentParaAccum = Array.from({ length: rawSents.length }, () => []);
  const windows = [];

  const lastStart = rawSents.length - winSize;
  const starts = [];
  for (let start = 0; start < lastStart; start += stride) starts.push(start);
  starts.push(lastStart);
  for (const start of starts) {
    const slice = rawSents.slice(start, start + winSize);
    const joined = slice.join(detectedLang === 'zh' ? '。' : '. ');
    const lens = slice.map(s => (detectedLang === 'zh' ? countMatches(s, /[\u4e00-\u9fff]/g) : (s.match(/[A-Za-z]+/g) || []).length));
    const mu = lens.reduce((a, b) => a + b, 0) / lens.length;
    const sd = calcSd(lens, mu);
    const cv = mu > 0 ? sd / mu : 0;
    const tol = detectedLang === 'zh' ? 8 : 4;
    const consecUnif = lens.slice(1).filter((l, i) => Math.abs(l - lens[i]) <= tol).length / (lens.length - 1);

    // Local lexical/bigram uniqueness (low = repetitive AI texture)
    const toks = detectedLang === 'zh'
      ? (joined.match(/[\u4e00-\u9fff]/g) || []).map((_, i, a) => (i < a.length - 1 ? a[i] + a[i + 1] : '')).filter(Boolean)
      : (joined.toLowerCase().match(/[a-z]+/g) || []);
    const uniqRatio = toks.length ? new Set(toks).size / toks.length : 1;

    // Formulaic / defensive / AI-paraphrase skeleton markers
    const rawMarkers = detectedLang === 'zh'
      ? countMatches(joined, /(并非|不等于|不代表|不意味着|把(?!握)|若[^。；]{1,20}(则|就)|值得注意的是|综上所述)/g)
      : countMatches(joined, /\b(not merely|not simply|delve|underscore|pivotal|crucial|tapestry|Furthermore,|Moreover,|Additionally,|It is worth noting)\b/gi);
    const paraMarkers = detectedLang === 'zh'
      ? countMatches(joined, /(进行[\u4e00-\u9fff]{2,4}|开展[\u4e00-\u9fff]{2,4}|实现[\u4e00-\u9fff]{2,4}|；)/g)
      : countMatches(joined, /(\brather than\b|;|serves as|in terms of|with respect to)/gi);

    // Raw AI probability (0..1) combining low burstiness + high uniformity + raw markers + low entropy
    let rawProb = 0.05;
    if (cv < 0.28) rawProb += 0.35;
    else if (cv < 0.36) rawProb += 0.18;
    if (consecUnif >= 0.60) rawProb += 0.30;
    else if (consecUnif >= 0.40) rawProb += 0.14;
    if (rawMarkers >= 2) rawProb += 0.25;
    else if (rawMarkers === 1) rawProb += 0.10;
    if ((detectedLang === 'zh' && uniqRatio < 0.72) || (detectedLang === 'en' && uniqRatio < 0.55)) rawProb += 0.18;
    rawProb = Math.min(0.99, round2(rawProb));

    // AI-Paraphrased probability (0..1): suppressed cadence + skeleton markers even when raw words look clean
    let paraProb = 0.04;
    if (cv < 0.32 && consecUnif >= 0.40) paraProb += 0.32;
    if (paraMarkers >= 4) paraProb += 0.30;
    else if (paraMarkers >= 2) paraProb += 0.14;
    if (rawProb < 0.55 && cv < 0.35 && uniqRatio >= (detectedLang === 'zh' ? 0.78 : 0.60)) paraProb += 0.16;
    paraProb = Math.min(0.99, round2(paraProb));

    for (let i = start; i < start + winSize; i += 1) {
      sentRawAccum[i].push(rawProb);
      sentParaAccum[i].push(paraProb);
    }
    windows.push({
      startSent: start + 1,
      endSent: start + winSize,
      cv: round2(cv),
      consecUnif: round2(consecUnif),
      rawProb,
      paraProb,
      excerpt: slice[0].slice(0, 72),
    });
  }

  // Per-sentence averaged Turnitin overlapping window scores
  let rawFlagged = 0;
  let paraFlagged = 0;
  let polishedFlagged = 0;
  let totalFlagged = 0;
  for (let i = 0; i < rawSents.length; i += 1) {
    const rArr = sentRawAccum[i];
    const pArr = sentParaAccum[i];
    const rScore = rArr.length ? rArr.reduce((a, b) => a + b, 0) / rArr.length : 0;
    const pScore = pArr.length ? pArr.reduce((a, b) => a + b, 0) / pArr.length : 0;
    const isRaw = rScore >= 0.55;
    const isPara = !isRaw && pScore >= 0.50;
    const isPolished = !isRaw && !isPara && (rScore >= 0.38 || pScore >= 0.38);
    if (isRaw) rawFlagged += 1;
    if (isPara) paraFlagged += 1;
    if (isPolished) polishedFlagged += 1;
    if (isRaw || isPara) totalFlagged += 1;
  }

  const n = rawSents.length;
  const turnitinRawAiPct = round2((rawFlagged / n) * 100);
  const turnitinParaphrasedPct = round2((paraFlagged / n) * 100);
  const turnitinTotalPct = round2((totalFlagged / n) * 100);

  const gptPureAiPct = turnitinRawAiPct;
  const gptParaPct = turnitinParaphrasedPct;
  const gptPolishedPct = round2((polishedFlagged / n) * 100);
  const gptHumanPct = round2(Math.max(0, 100 - gptPureAiPct - gptParaPct - gptPolishedPct));

  const avgWinRaw = windows.reduce((a, w) => a + w.rawProb, 0) / Math.max(1, windows.length);
  const avgWinPara = windows.reduce((a, w) => a + w.paraProb, 0) / Math.max(1, windows.length);
  const lowCvWindows = windows.filter(w => w.cv < 0.35).length / Math.max(1, windows.length);

  const copyleaksRisk = Math.min(100, Math.round((avgWinRaw * 0.6 + lowCvWindows * 0.4) * 100));
  const originalityRisk = Math.min(100, Math.round((avgWinRaw * 0.7 + avgWinPara * 0.3) * 115));
  const cnkiFormula = countMatches(bodyOnly, /(综上所述|总而言之|值得注意的是|显而易见|不仅如此|由此可见)/g);
  const cnkiRisk = Math.min(100, Math.round(turnitinTotalPct * 0.6 + lowCvWindows * 35 + Math.min(20, cnkiFormula * 4)));

  const flaggedWindows = windows
    .filter(w => w.rawProb >= 0.55 || w.paraProb >= 0.50)
    .sort((a, b) => Math.max(b.rawProb, b.paraProb) - Math.max(a.rawProb, a.paraProb))
    .slice(0, 6);

  return {
    language: detectedLang,
    sentenceCount: n,
    evaluatedSentenceCount: n,
    windowCount: windows.length,
    turnitin: {
      totalRiskPct: turnitinTotalPct,
      rawAiPct: turnitinRawAiPct,
      paraphrasedPct: turnitinParaphrasedPct,
      flaggedWindowCount: windows.filter(w => w.rawProb >= 0.55 || w.paraProb >= 0.50).length,
      flaggedWindows,
    },
    gptzero: {
      humanPct: gptHumanPct,
      aiPolishedPct: gptPolishedPct,
      aiParaphrasedPct: gptParaPct,
      pureAiPct: gptPureAiPct,
    },
    copyleaks: { regularityRisk: copyleaksRisk },
    originality: { strictRisk: originalityRisk },
    cnki: { structuralRisk: cnkiRisk, formulaicTransitions: cnkiFormula },
  };
}
