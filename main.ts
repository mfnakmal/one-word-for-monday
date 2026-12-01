import { mkdir, writeFile } from 'node:fs/promises';

const word = 'Startday';
// Startday is name-like, brisk, and directly signals the first working day.
if (word.length < 1 || word.length > 20 || /\s/.test(word)) {
  throw new Error('Word must be 1-20 characters with no spaces');
}

const outputDir = process.env.OUTPUT_DIR || '/output';
await mkdir(outputDir, { recursive: true });
await writeFile(`${outputDir}/entry.txt`, word, 'utf8');
