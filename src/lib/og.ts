import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

/**
 * Shared pieces for the generated OG cards (`opengraph-image.tsx`). They render through
 * Satori, which sees none of our CSS: no Tailwind, no custom properties, flexbox only, and
 * fonts as buffers. So this is the ONE place where token values are repeated as literals —
 * keep them in sync with `ui-tokens.md` by hand.
 */

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = 'image/png';

/** Mirrors ui-tokens.md → Token definitions. */
export const OG_COLOR = {
  bg: '#0a0a0a',
  surface: '#121212',
  textPrimary: '#f2f0eb',
  textMuted: '#8f8d87',
  accent: '#e5392d',
} as const;

const FONT_DIR = join(process.cwd(), 'public', 'fonts');

/** Loaded once per build (`pnpm og:fonts` puts the files there). */
export async function ogFonts() {
  const [display, mono] = await Promise.all([
    readFile(join(FONT_DIR, 'inter-tight-600.woff')),
    readFile(join(FONT_DIR, 'jetbrains-mono-400.woff')),
  ]);
  return [
    { name: 'Inter Tight', data: display, style: 'normal' as const, weight: 600 as const },
    { name: 'JetBrains Mono', data: mono, style: 'normal' as const, weight: 400 as const },
  ];
}

/**
 * A `public/` image as a data URI — Satori resolves no relative paths. Returns null when
 * the file is missing so a card can still render on black instead of failing the build.
 */
export async function publicImageDataUri(publicPath: string): Promise<string | null> {
  try {
    const file = await readFile(join(process.cwd(), 'public', publicPath));
    return `data:image/jpeg;base64,${file.toString('base64')}`;
  } catch {
    console.warn(`[og] background image missing, rendering on black: ${publicPath}`);
    return null;
  }
}
