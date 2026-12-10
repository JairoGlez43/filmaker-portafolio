import { ImageResponse } from 'next/og';
import { OgCard } from '@/components/og/OgCard';
import { getProject, getProjects, getSite } from '@/lib/content';
import { OG_CONTENT_TYPE, OG_SIZE, ogFonts, publicImageDataUri } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Case study card';

/** One card per project, generated at build like the pages themselves. */
export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const result = getProject(slug);
  const site = getSite();

  if (!result.ok) {
    return new ImageResponse(
      <OgCard eyebrow={site.roleLine} title={site.name} meta={site.city} background={null} />,
      { ...size, fonts: await ogFonts() },
    );
  }

  const project = result.data;
  const background = await publicImageDataUri(project.loop.poster);

  return new ImageResponse(
    <OgCard
      eyebrow={site.name}
      title={project.title}
      meta={`${project.client} · ${project.year} · ${project.roles.join(' · ')}`}
      background={background}
    />,
    { ...size, fonts: await ogFonts() },
  );
}
