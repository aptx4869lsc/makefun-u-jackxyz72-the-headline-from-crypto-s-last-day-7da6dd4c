import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = '/output';

const headline =
  'You called it a revolution; the ledger called it a spreadsheet, and the spreadsheet just called in its chips.';

const lines: string[] = [];

const read = (name: string): string | null => {
  try {
    return readFileSync(join(inputDir, name), 'utf8').trim();
  } catch {
    return null;
  }
};

const prompt = read('prompt.txt') ?? read('input.txt') ?? '';
const context = read('context.txt') ?? '';

lines.push('# The Headline From Crypto\'s Last Day');
lines.push('');
lines.push(headline);
lines.push('');
if (prompt) {
  lines.push('## Prompt');
  lines.push(prompt);
  lines.push('');
}
if (context) {
  lines.push('## Context');
  lines.push(context);
  lines.push('');
}
lines.push('## Entry');
lines.push(headline);
lines.push('');

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'headline.txt'), lines.join('\n') + '\n', 'utf8');
writeFileSync(join(outputDir, 'headline.json'), JSON.stringify({ headline }, null, 2) + '\n', 'utf8');
