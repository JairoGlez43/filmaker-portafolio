import { ImageResponse } from 'next/og';
import { OgCard } from '@/components/og/OgCard';
import { getSite } from '@/lib/content';
import { OG_CONTENT_TYPE, OG_SIZE, ogFonts, publicImageDataUri } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Portfolio card';

/** The site-wide card: same layout as the case studies, over the hero frame. */
export default async function OpengraphImage() {
  const site = getSite();
  const background = await publicImageDataUri(site.assets.heroLoop.poster);

  return new ImageResponse(
    <OgCard
      eyebrow={site.roleLine}
      title={site.name}
      meta={`${site.city} · Selected work`}
      background={background}
    />,
    { ...size, fonts: await ogFonts() },
  );
}
