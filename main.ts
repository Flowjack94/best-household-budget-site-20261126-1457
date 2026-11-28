// Ruang Anggaran — program penyerahan entry.
// Menyalin app/ dan screenshots/ dari repo ke direktori output, lalu menulis
// /output/dossier.json dengan buildDossier dari vendor/makefun-frontend.ts.
// Dijalankan dua kali oleh grader; kedua lari harus menulis byte yang sama.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Menyalin satu direktori entry (app/ atau screenshots/) dari repo ke output.
function copyEntryDir(name: string): void {
  cpSync(join(repoRoot, name), join(outDir, name), { recursive: true });
}

mkdirSync(outDir, { recursive: true });
for (const dir of ['app', 'screenshots']) {
  if (!existsSync(join(repoRoot, dir))) {
    throw new Error(`direktori entry tidak ditemukan: ${dir}`);
  }
  copyEntryDir(dir);
}

// Batas gate kompetisi untuk dossier: teks, screenshot, dan ukuran app/.
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
};

writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, DOSSIER_LIMITS),
);
