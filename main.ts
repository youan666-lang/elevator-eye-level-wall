// The elevator explains itself, first person, in 160 characters or fewer.
// Concrete petty detail: the passenger who pressed both arrows.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'I stopped between 4 and 5 because the man from 7 pressed both arrows again, and I wanted him to sit with his choices at eye level with a concrete wall.';

if (line.includes('\n')) throw new Error('the excuse must be one line');
if (line.length > 160) throw new Error(`the excuse rambled: ${line.length} characters, gate is 160`);
if (line.length < 80) throw new Error('the excuse ended before the grudge landed');
if (!line.startsWith('I ')) throw new Error('the elevator must speak in first person');
if (!/between 4 and 5/.test(line)) throw new Error('the elevator forgot where it stopped');
if (!/both arrows/.test(line)) throw new Error('the elevator forgot the petty detail');
if (/https?:|www\.|#/.test(line)) throw new Error('plain text only: no URLs or hashtags');
if (line !== line.trim()) throw new Error('the line left stray spaces at the edges');
if (line.includes('  ')) throw new Error('the line stumbled over a double space');
if (!line.endsWith('concrete wall.')) throw new Error('the punchline must land late, on the wall');
if (line.split(' ').length > 34) throw new Error('the elevator used more words than the grudge needed');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`elevator excuse handed in (${line.length}/160 characters):`);
console.log(line);
