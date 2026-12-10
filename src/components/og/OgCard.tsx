import { OG_COLOR, OG_SIZE } from '@/lib/og';

type OgCardProps = {
  /** Small mono line above the title (`SELECTED WORK`, the role line…). */
  eyebrow: string;
  title: string;
  /** Mono line under the accent rule (`client · year`, roles…). */
  meta: string;
  /** Background frame as a data URI, or null for plain black. */
  background: string | null;
};

/**
 * The shared 1200×630 card layout for every generated OG image. Rendered by Satori:
 * flexbox only, inline styles only, literal colors from `@/lib/og` — no Tailwind, no
 * custom properties, no `display: grid`.
 */
export function OgCard({ eyebrow, title, meta, background }: OgCardProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        position: 'relative',
        backgroundColor: OG_COLOR.bg,
        fontFamily: 'Inter Tight',
      }}
    >
      {background && (
        // eslint-disable-next-line @next/next/no-img-element -- Satori renders plain HTML; next/image does not exist inside ImageResponse
        <img
          src={background}
          width={OG_SIZE.width}
          height={OG_SIZE.height}
          style={{ position: 'absolute', top: 0, left: 0, objectFit: 'cover', opacity: 0.75 }}
          alt=""
        />
      )}
      {/* Scrim so the type keeps its contrast over a bright frame: solid where the text
          sits, fading up. Satori only reads gradients from `backgroundImage`, and does not
          understand the `inset` shorthand — hence the explicit offsets and size. */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: OG_SIZE.width,
          height: OG_SIZE.height,
          backgroundImage: `linear-gradient(to top, ${OG_COLOR.bg} 18%, rgba(10,10,10,0.75) 45%, rgba(10,10,10,0) 85%)`,
        }}
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          width: '100%',
          padding: 72,
        }}
      >
        <div
          style={{
            fontFamily: 'JetBrains Mono',
            fontSize: 22,
            letterSpacing: 2.6,
            textTransform: 'uppercase',
            color: OG_COLOR.textMuted,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            fontSize: 84,
            lineHeight: 1.05,
            letterSpacing: -1.6,
            color: OG_COLOR.textPrimary,
            marginTop: 18,
          }}
        >
          {title}
        </div>
        <div
          style={{ width: 96, height: 2, backgroundColor: OG_COLOR.accent, margin: '28px 0 22px' }}
        />
        <div
          style={{
            fontFamily: 'JetBrains Mono',
            fontSize: 26,
            letterSpacing: 1.4,
            textTransform: 'uppercase',
            color: OG_COLOR.textMuted,
          }}
        >
          {meta}
        </div>
      </div>
    </div>
  );
}
