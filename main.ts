// The Easiest Bounty in the World: one word.
// Apricity — the warmth of the sun on a cold winter's day. A rare,
// beautiful word that lands in one breath and needs no explanation.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = `Apricity`;

if ([...ENTRY].length > 280) throw new Error('entry over 280 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');
if (ENTRY !== ENTRY.trim()) throw new Error('entry must not have leading or trailing whitespace');
if (ENTRY.includes('\n')) throw new Error('entry must be a single line');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
// Read back and verify: the file must hold exactly what we wrote.
if (readFileSync(join(OUT, 'entry.txt'), 'utf8') !== ENTRY) throw new Error('entry.txt mismatch after write');
console.log(ENTRY);
