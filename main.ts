import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = '/output';

const headline =
  'You called it a revolution; the ledger called it a spreadsheet, and the spreadsheet just called in its chips.';

const lines: string[] = [];

const read = (name: string): string | null => {
  try {
    return readFileSync(join(inputDir, name), 'utf8');
  } catch {
    return null;
  }
};

const input = read('input.txt') ?? read('headline.txt') ?? '';

if (input.trim()) {
  lines.push(input.trim());
}

lines.push(headline);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'headline.txt'), lines.join('\n') + '\n');
writeFileSync(join(outputDir, 'headline.json'), JSON.stringify({ headline, input: input.trim() }, null, 2) + '\n');
