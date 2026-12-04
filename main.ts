// Starward Survey — hand-in program for the make.fun space exploration game competition.
//
// The game itself is the static site in game/ (a single self-contained index.html: inline CSS and
// JavaScript, no libraries, no network requests, playable offline from file:// or any static host).
// This program copies game/ and screenshots/ from beside itself into the output directory
// (MAKEFUN_OUTPUT_DIR when set, otherwise /output) and writes dossier.json there with the vendored
// make.fun library, so the judge receives exactly the summary the scorer recomputes.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Then open game/index.html in a desktop browser to play.

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps for this competition. Only text_max_bytes shapes the dossier bytes; the rest
// make this program refuse exactly what the scorer would refuse (too many or too large
// screenshots, too many or too large game files, an over-long game path).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Pre-flight checks with plain-language errors, so a broken entry fails here with the reason
// named instead of surfacing later as an opaque dossier refusal: the page must exist, and the
// screenshots must be 3 or 4 images, each within the per-image byte cap.
const problems: string[] = [];
if (!existsSync(join(here, 'game', 'index.html'))) {
  problems.push('game/index.html is missing (the page a browser opens, at the root of game/)');
}
const shotNames = existsSync(join(here, 'screenshots'))
  ? readdirSync(join(here, 'screenshots')).filter((n) => !n.startsWith('.')).sort()
  : [];
if (shotNames.length < 3 || shotNames.length > caps.screenshots.max) {
  problems.push(`screenshots/ holds ${shotNames.length} files (want 3 or ${caps.screenshots.max}: ${shotNames.join(', ') || 'none'})`);
}
for (const name of shotNames) {
  const bytes = statSync(join(here, 'screenshots', name)).size;
  if (bytes > caps.screenshots.max_bytes) {
    problems.push(`screenshots/${name} is ${bytes} bytes (max ${caps.screenshots.max_bytes})`);
  }
}
// shots.json (beside screenshots/, never inside it) must list exactly the images handed in,
// in order, so the cover the judge sees first is the one the manifest promises.
try {
  const manifest = JSON.parse(readFileSync(join(here, 'shots.json'), 'utf8')) as { name: string }[];
  const listed = manifest.map((s) => s.name);
  if (JSON.stringify(listed) !== JSON.stringify(shotNames)) {
    problems.push(`shots.json lists [${listed.join(', ')}] but screenshots/ holds [${shotNames.join(', ')}]`);
  }
} catch {
  problems.push('shots.json is missing or not valid JSON (it lists the screenshots in order)');
}
if (problems.length > 0) {
  console.error('main.ts: entry is not ready to hand in:');
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const shotSummary = shotNames
    .map((n) => `${n} (${statSync(join(here, 'screenshots', n)).size} bytes)`)
    .join(', ');
  console.log(`main.ts: handed in game/ and screenshots/ to ${out}`);
  console.log(`main.ts: screenshots: ${shotSummary}`);
  console.log(`main.ts: dossier.json written (${dossier.length} bytes)`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: buildDossier refuses this entry: ${err.message}`);
  console.error('main.ts: fix the named cap or file, then run again — nothing was handed in.');
  process.exitCode = 1;
}
