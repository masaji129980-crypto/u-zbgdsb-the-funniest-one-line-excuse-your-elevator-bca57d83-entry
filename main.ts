// The Funniest One-Line Excuse Your Elevator Gave for Stopping Between Floors
//
// A tiny Node 22 program (standard library only) that writes exactly one
// line — the elevator's own first-person excuse — to /output/entry.txt.
// For local testing the output path can be overridden with MAKEFUN_OUTPUT.
//
// The line: first-person elevator voice, one concrete petty detail (the man
// in 4B who jabs the button with his elbow every morning), and the punchline
// landing late: today the elevator makes him wait with it. 131 characters,
// inside the 160-character gate; one line, no quotes around it.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const line =
  'I stopped between 4 and 5 because the man in 4B jabs my button with his elbow every morning, so today I am making him wait with me.';

const out = process.env.MAKEFUN_OUTPUT ?? '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + '\n');
