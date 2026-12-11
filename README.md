# Reelframe

Cinematic portfolio template for a filmmaker who directs, edits and color-grades. The home page plays like a short film: a quiet opening, a statement, selected works that play as you scroll, a showreel and a closing contact card. Each project gets its own case-study page.

**Live demo:** [filmaker-portafolio.vercel.app](https://filmaker-portafolio.vercel.app)

> **Status: in progress.** The home page and the case-study pages work end to end. The prologue, the Craft scenes and the final performance and accessibility passes are still to come.
>
> **Demo content:** the filmmaker ("Adriana Villates"), clients and credits are fictional. The demo footage is my own or CC0. A real filmmaker adopts the template by replacing `src/data/*` and `public/`.

## What is built

**Home page (`/`)**, one scroll-driven sequence:

- **Opening**: full-bleed muted loop, name reveal, scroll cue, then a push-in and dim as you leave.
- **Statement**: a pinned sentence whose words light up as you scroll.
- **Selected Work**: cards that fill the viewport one by one; each loop plays on entry and pauses on exit.
- **Showreel**: poster with a single play button; the Vimeo player loads only on click.
- **Clients** marquee, **About** and **Contact** with footer.

**Case study (`/work/[slug]`)**, prerendered for every project: title card, hero, credits table, stills gallery with a lightbox, and a "next project" link that dissolves into the next page with native View Transitions.

**Across the site:**

- Smooth scrolling with Lenis, kept in sync with GSAP ScrollTrigger.
- `prefers-reduced-motion` turns off smooth scrolling and scroll-driven motion.
- OpenGraph cards generated at build time for the site and for each project.
- Metadata, `sitemap.xml`, `robots.txt` and a 404 page in the same visual language.
- Vercel Web Analytics with typed custom events.

## Technical decisions

- **Static output, content as typed data.** Projects, clients and site identity live in `src/data/*.ts`. There is no CMS or database, so every page can be prerendered and the template is adopted by editing data, not code.
- **Self-hosted loops, Vimeo for long video.** Short muted loops ship as MP4 and WebM with poster frames, so they autoplay on mobile. Full-length video comes from Vimeo and loads only when the visitor asks for it.
- **A decode budget for video.** Loops load and play through IntersectionObserver, and a small registry caps how many decode at once: when a new loop starts and the budget is full, the oldest one pauses.
- **One owner per external system.** The Lenis instance is published with `useSyncExternalStore` instead of being copied into React state. The analytics event names live in a single typed module.
- **An asset pipeline in scripts.** Videos, stills and the portrait are encoded by `pnpm asset:*` scripts, and `pnpm content:check` validates the data files.

## Stack

Next.js 16 (App Router, static) · React 19 · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger · Lenis · Vercel Analytics · Vercel

## Run locally

Requirements: Node.js 20.9 or newer and [pnpm](https://pnpm.io).

```bash
git clone https://github.com/JairoGlez43/filmaker-portafolio.git
cd filmaker-portafolio
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

`SITE_URL` (in `.env.example`) sets the absolute URL for metadata, the sitemap and `robots.txt`. Local builds fall back to localhost.

## Scripts

| Command              | What it does                                         |
| -------------------- | ---------------------------------------------------- |
| `pnpm dev`           | Start the development server                         |
| `pnpm build`         | Create a production build                            |
| `pnpm lint`          | Run ESLint                                           |
| `pnpm typecheck`     | Run `tsc`                                            |
| `pnpm format`        | Format with Prettier (`format:check` only checks)    |
| `pnpm content:check` | Validate the content data files                      |
| `pnpm asset:video`   | Encode a loop to MP4 + WebM with a poster frame      |
| `pnpm asset:still`   | Encode a still image                                 |
| `pnpm asset:portrait`| Encode the About portrait                            |
| `pnpm og:fonts`      | Download the fonts used by the OpenGraph cards       |

## Project structure

```
src/
├── app/                 # home, /work/[slug], OG images, sitemap, robots, 404
├── components/
│   ├── scenes/          # one file per scene of the film, in order
│   ├── motion/          # Lenis provider, Pin, Reveal, ScrubWords, Marquee
│   ├── media/           # VideoLoop, LazyVimeo, Lightbox, StillsGallery
│   ├── layout/          # Nav, Footer, Section, SkipLink
│   └── ui/              # small shared pieces
├── data/                # all content: site, projects, clients
├── lib/                 # analytics, OG helpers, motion constants, formatting
└── types/               # content types
scripts/                 # asset encoding, content check, OG fonts
context/                 # project spec: architecture, build plan, motion and UI rules
```

## How I work on it

The `context/` folder holds the spec for the project: what each scene must feel like, the build plan, and the motion and UI rules. I build it with an AI coding agent (Claude Code) that reads that spec. Every feature is checked against its "Done" criteria in the browser, including its reduced-motion variant, before the next one starts.

## Author

**Jairo González**, frontend developer

[Portfolio](https://jairo-dev-portafolio.vercel.app) · [LinkedIn](https://www.linkedin.com/in/jairo-gonz%C3%A1lez-dev) · jairo.front.dev@gmail.com
