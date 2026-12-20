// LANTERN LINE — submission assembler (resubmission build).
//
// The game itself is static: game/ holds the playable pages and
// screenshots/ the four renders. This entry point gathers both trees
// into the output folder the scorer collects, then asks the vendored
// dossier builder to describe exactly those gathered files, so the
// dossier can never drift from the hand-in. MAKEFUN_OUTPUT_DIR picks
// the folder for local runs; the scorer's mount, /output, is default.
//
// Caps mirror the bounty gate: text_max_bytes bounds the dossier,
// the rest simply refuse an over-size entry here instead of there.

import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

mkdirSync(out, { recursive: true });

// Copy fresh each run; stale files from an older build must not ride
// along. Pointing output at the repo itself needs no copying at all.
if (out !== here) {
  for (const tree of ['game', 'screenshots']) {
    const target = join(out, tree);
    rmSync(target, { recursive: true, force: true });
    cpSync(join(here, tree), target, { recursive: true });
  }
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});

writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`LANTERN LINE ready: dossier ${dossier.length} bytes at ${join(out, 'dossier.json')}`);
