import assert from 'node:assert/strict';
import test from 'node:test';
import { evaluateAcademicText, evaluateEnglishAcademicText } from '../opc_public/academic_review_metrics.js';

test('evaluateAcademicText flags defensive phrasing, triads, and missing community bridges', () => {
  const weak = [
    '本研究把智能体密度当作核心变量，进行系统分析、开展深度调查、实现全面提升。',
    '这不等于模型能力，也不代表必然成功，并非传统理论；A、B和C；D、E和F；G、H和I。',
    '若数据不足，则不能得出结论。',
    'OPC通过可观测、可重复、可校验、可定位、可复用的方式运行。',
  ].join('\n');
  const report = evaluateAcademicText(weak);
  assert.ok(report.dimensions.defensiveRestraint.score < 70);
  assert.ok(report.dimensions.bridgeCoverage.score < 30);
  assert.ok(report.dimensions.antiAiStyle.score < 70);
});

test('evaluateAcademicText rewards balanced community bridges, theory verbs, epistemic rigor, and clean anti-AI rhythm', () => {
  const strong = [
    '首先，在数字创业情境下，人机协同与组织治理成为企业价值创造与创新演化的关键机制（张志学等，2024）[1]。',
    '然而，既有文献尚未梳理组织记忆与组织惯例如何作用于单人主体；因此，本研究构建组织杠杆理论框架，探讨协调质量如何提升组织韧性[2]。',
    '进一步地，本研究揭示数字创业中资源整合与算法治理的内在机制，阐明边界条件与证伪标准，并厘清核心构念（Walsh & Ungson, 1991）[3]。',
    '2025年调研覆盖30家样本，实证部分通过稳健性检验排查替代解释与内生性，检验组织惯例对持续价值创造的作用[4]。',
  ].join('\n');
  const report = evaluateAcademicText(strong);
  assert.equal(report.dimensions.defensiveRestraint.score, 100);
  assert.equal(report.dimensions.bridgeCoverage.score, 100);
  assert.equal(report.dimensions.epistemicRigor.score, 100);
  assert.equal(report.dimensions.cohesionVariety.score, 100);
  assert.ok(report.dimensions.discourseVerbs.score >= 80);
  assert.ok(report.overall >= 85);
});

test('evaluateEnglishAcademicText flags semicolon chains, passive bloat, and AI transition openers', () => {
  const weak = [
    'This chapter examines coordination; it further explores memory; it also evaluates performance; it finally reviews resilience.',
    'This chapter shows that AI is not merely a tool; Moreover, it serves as a comprehensive and robust framework.',
    'This chapter argues that founders face limits; Additionally, it plays a pivotal role in terms of governance.',
    'This chapter concludes with empirical tests; Ultimately, it provides a framework for future studies.',
    'This chapter summarizes the key takeaways for practitioners and scholars alike.',
  ].join('\n');
  const report = evaluateEnglishAcademicText(weak);
  assert.ok(report.dimensions.antiAiStyle.score < 70);
  assert.ok(report.dimensions.antiAiStyle.maxOpenerRepeat >= 3);
  assert.equal(typeof report.dimensions.voiceClarity.passiveRatio, 'number');
  assert.equal(typeof report.dimensions.epistemicRigor.score, 'number');
});
