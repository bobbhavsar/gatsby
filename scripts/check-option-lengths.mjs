// Report option-length bias for every question that has answer choices.
// Usage: node scripts/check-option-lengths.mjs
import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'gatsby-len-'));
const outfile = join(dir, 'examQuestions.mjs');

await build({
  entryPoints: ['src/data/examQuestions.ts'],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile,
  logLevel: 'silent'
});

const { allExamQuestions } = await import(pathToFileURL(outfile).href);

let checked = 0;
let correctIsLongest = 0;
let correctIsShortest = 0;
const rows = [];

for (const q of allExamQuestions) {
  if (!('options' in q) || !q.options) continue;
  checked += 1;
  const lens = q.options.map((o) => o.trim().length);
  const correctLen = lens[q.correctIndex];
  const maxLen = Math.max(...lens);
  const minLen = Math.min(...lens);
  const rank = lens.filter((l) => l > correctLen).length + 1; // 1 = longest
  if (correctLen === maxLen && lens.filter((l) => l === maxLen).length === 1) correctIsLongest += 1;
  if (correctLen === minLen && lens.filter((l) => l === minLen).length === 1) correctIsShortest += 1;
  const spread = maxLen - minLen;
  // A tell only exists when the length gap is big enough to notice.
  rows.push({ id: q.id, rank, correctLen, maxLen, spread, ok: spread <= 15 || rank !== 1 });
}

rows.sort((a, b) => b.correctLen - a.correctLen);
const flagged = rows.filter((r) => !r.ok);
console.log(`questions with options: ${checked}`);
console.log(`correct answer is the single longest: ${correctIsLongest} (${Math.round((correctIsLongest / checked) * 100)}%)`);
console.log(`correct answer is the single shortest: ${correctIsShortest}`);
console.log(`flagged (longest answer or spread > 25 chars): ${flagged.length}`);
console.log('--- flagged ---');
for (const r of flagged) {
  console.log(`${r.id}: rank ${r.rank} of 4, len ${r.correctLen}, max ${r.maxLen}, spread ${r.spread}`);
}
writeFileSync(join('scripts', 'option-length-report.json'), JSON.stringify(rows, null, 2));
