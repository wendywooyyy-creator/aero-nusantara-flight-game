// Aero Nusantara — deterministic packaging entry point.
// Copies game/ and screenshots/ into the output directory and writes the
// make.fun dossier next to them. Output depends only on the input files:
// no clocks, no randomness, no environment reads beyond MAKEFUN_OUTPUT_DIR.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'dist');

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(here, {
  text_max_bytes: 512 * 1024,
  screenshots: { max: 4, max_bytes: 262144 },
});
writeFileSync(join(outDir, 'dossier.bin'), dossier);
console.log(`aero-nusantara: wrote game, screenshots, dossier (${dossier.length} bytes) to ${outDir}`);
