import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = '/output';

const headline =
  'You called it a revolution; the ledger called it a spreadsheet, and the spreadsheet just called in its chips.';

const lines: string[] = [];

const read = (name: string): string | null => {
  const p = join(inputDir, name);
  if (!existsSync(p)) return null;
  return readFileSync(p, 'utf8');
};

const raw = read('headline.txt') ?? read('input.txt') ?? read('story.txt');
if (raw !== null) {
  const text = raw.trim();
  if (text.length > 0) {
    const first = text.split(/\r?\n/).map((l) => l.trim()).find((l) => l.length > 0);
    if (first !== undefined) {
      lines.push(first);
    } else {
      lines.push(headline);
    }
  } else {
    lines.push(headline);
  }
} else {
  lines.push(headline);
}

lines.push('');
lines.push('— the last line of the last whitepaper, signed by nobody.');

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'headline.txt'), lines.join('\n'), 'utf8');
writeFileSync(join(outputDir, 'headline.json'), JSON.stringify({ headline: lines[0] }, null, 2) + '\n', 'utf8');
