import assert from 'node:assert/strict';
import test from 'node:test';
import { evaluateAcademicText } from '../opc_public/academic_review_metrics.js';

test('evaluateAcademicText flags defensive phrasing and missing community bridges', () => {
  const weak = [
    '本研究把智能体密度当作核心变量。',
    '这不等于模型能力，也不代表必然成功，并非传统理论。',
    '若数据不足，则不能得出结论。',
    'OPC通过可观测、可重复、可校验、可定位、可复用的方式运行。',
  ].join('\n');
  const report = evaluateAcademicText(weak);
  assert.ok(report.dimensions.defensiveRestraint.score < 70);
  assert.ok(report.dimensions.bridgeCoverage.score < 30);
});

test('evaluateAcademicText rewards balanced community bridges, theory verbs, and clean rhythm', () => {
  const strong = [
    '在数字创业情境下，人机协同与组织治理成为企业价值创造与创新演化的关键机制（张志学等，2024）[1]。',
    '本研究梳理组织记忆与组织惯例文献，构建组织杠杆理论框架，探讨单一主体如何依托协调质量实现组织韧性提升[2]。',
    '进一步地，本研究揭示数字创业中资源整合与算法治理的内在机制，阐明内部能力与外部绩效的因果边界，并厘清核心构念（Walsh & Ungson, 1991）[3]。',
    '实证部分围绕协调质量、知识学习与组织韧性展开系统检验与评估，以验证组织惯例与治理结构对持续价值创造的作用[4]。',
  ].join('\n');
  const report = evaluateAcademicText(strong);
  assert.equal(report.dimensions.defensiveRestraint.score, 100);
  assert.equal(report.dimensions.bridgeCoverage.score, 100);
  assert.ok(report.dimensions.discourseVerbs.score >= 80);
  assert.ok(report.overall >= 85);
});
