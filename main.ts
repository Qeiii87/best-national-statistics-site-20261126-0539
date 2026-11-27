// Statistik Indonesia — program penyerahan (Node 22, pustaka standar saja).
// Situsnya adalah folder app/ di sebelah berkas ini: berkas statis biasa yang
// dibuka browser di app/index.html (modul ES, CSS, tanpa langkah build), isinya
// tersimpan di berkasnya sendiri: tidak ada yang dimuat lewat jaringan.
// Program ini menyerahkan situs itu: menyalin app/ dan screenshots/ dari
// sebelah berkas ini ke /output lalu menulis /output/dossier.json, ringkasan
// yang dibaca juri (tangkapan layar, berkas dan byte pada pemuatan pertama,
// dan sumber situs), dengan pustaka make.fun yang divendorkan. Biarkan
// vendor/makefun-frontend.ts apa adanya: penilai mengharuskan dossier.json
// sama persis dengan yang ditulis salinannya sendiri.
//
// Jalankan situs secara lokal dengan `node serve.ts`, lalu buka
// http://localhost:8080. Di luar kontainer penilai, MAKEFUN_OUTPUT_DIR
// menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Tangkapan layar adalah bukti situsnya berjalan: tolak dengan lantang bila
// foldernya kurang dari 3 atau lebih dari 4 gambar, atau ada yang melewati
// batas 256 KiB — daripada menyerahkan entri yang penilainya tolak.
const shots = readdirSync(join(out, 'screenshots')).filter((n) => !n.startsWith('.'));
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`expected 3 or 4 screenshots, found ${shots.length}`);
}
for (const shot of shots) {
  const { size } = statSync(join(out, 'screenshots', shot));
  if (size > 262144) throw new Error(`screenshot ${shot} is ${size} bytes, over the 256 KiB cap`);
}

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
