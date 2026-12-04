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

const prompt = read('prompt.txt') ?? read('input.txt') ?? '';
if (prompt) lines.push(prompt.trim());

lines.push(headline);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'headline.txt'), lines.join('\n') + '\n');
