// pnpm og:fonts
//
// One-off: downloads the two font files the OG image generator needs into public/fonts/.
// `ImageResponse` renders with Satori, which takes fonts as ArrayBuffers — it cannot read
// next/font's internal build cache — so the files have to exist on disk and are committed
// (~30 KB each). Re-run only to change weights or families; the build never fetches.
//
// Source: Fontsource's static per-weight files on jsDelivr. Google's CSS API was tried
// first and rejected: with an old user agent it serves EOT (Content-Type: font/eot), which
// Satori cannot parse, and with a modern one WOFF2, which it does not support either.

import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'public', 'fonts');
const CDN = 'https://cdn.jsdelivr.net/npm/@fontsource';

const FONTS = [
  { out: 'inter-tight-600.woff', pkg: 'inter-tight', file: 'inter-tight-latin-600-normal.woff' },
  {
    out: 'jetbrains-mono-400.woff',
    pkg: 'jetbrains-mono',
    file: 'jetbrains-mono-latin-400-normal.woff',
  },
];

await mkdir(OUT_DIR, { recursive: true });

for (const { out, pkg, file } of FONTS) {
  const url = `${CDN}/${pkg}@latest/files/${file}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${response.statusText} for ${url}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  const signature = buffer.subarray(0, 4).toString('ascii');
  if (signature !== 'wOFF') throw new Error(`${url} is not WOFF (signature "${signature}")`);
  await writeFile(join(OUT_DIR, out), buffer);
  console.log(`  ${out}  ${Math.round(buffer.byteLength / 1024)} KB`);
}

console.log('\n✓ OG fonts in public/fonts (commit them; src/lib/og.ts reads them at build)');
