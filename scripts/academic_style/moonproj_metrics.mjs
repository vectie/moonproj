import { readFileSync } from 'node:fs';
import {
  evaluateAcademicText,
  evaluateEnglishAcademicText,
  evaluateSlidingWindowDetectors,
} from '../../frontend/opc_public/academic_review_metrics.js';

const inputs = JSON.parse(readFileSync(0, 'utf8'));
const output = inputs.map(({ language, paragraphs }) => {
  const text = paragraphs.join('\n\n');
  return {
    review: language === 'zh' ? evaluateAcademicText(text) : evaluateEnglishAcademicText(text),
    simulators: evaluateSlidingWindowDetectors(text, language),
  };
});
process.stdout.write(JSON.stringify(output));
