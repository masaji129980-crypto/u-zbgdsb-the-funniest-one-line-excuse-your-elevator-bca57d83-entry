// The Funniest One-Line Excuse Your Elevator Gave for Stopping Between Floors
//
// A tiny Node 22 program (standard library only) that writes exactly one
// line — the elevator's own first-person excuse — to /output/entry.txt.
// For local testing the output path can be overridden with MAKEFUN_OUTPUT.
//
// The line: first-person elevator voice, one concrete petty detail (the man
// in 6A who slaps my door-close button like it owes him money), and the
// punchline landing at the very end: today I hold the doors open on purpose,
// to watch him wait. 154 characters, inside the 160-character gate with
// margin; one line, no quotes around it.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const line =
  'I stopped between 3 and 4 because the man in 6A slaps my door-close button like it owes him money, so today I am holding the doors open to watch him wait.';

const out = process.env.MAKEFUN_OUTPUT ?? '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + '\n');
