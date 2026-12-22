# Design Direction

Reading this as: recruiter-first developer portfolio for technical hiring
managers, split editorial layout with transparent glass over real project
material, dial ENERGY 2 / RHYTHM 2 / MOTION 2.

Decided with the owner during brainstorming on 2026-12-23.

## Identity

- Light mode E: Stone `#F4F2EE`, Ink `#22262B`, Burnt Orange `#CF6536`,
  Slate `#66727E`, Blue-grey `#D9E1E7`. Reason: clean and professional
  for recruiters, with one warm accent used sparingly.
- Dark mode F: Deep Teal `#10201E`, Sand `#DEC9A3`, Amber `#D9A44A`.
  Reason: dark mode with character, not plain black. Orange and amber are
  one warm family, so switching modes does not feel like a different site.
- IBM Plex Sans for headings and body, IBM Plex Mono only for labels,
  stack, numbers, and metadata. Reason: technical and honest, matching a
  backend, DevOps, and security profile without terminal cosplay.
- Rejected: mint plus neon lime plus gradient blobs. The owner judged that
  combination AI-generated looking for a personal portfolio.

## Material

- Glass is a primary material by owner direction: navbar, hero panel,
  proof tiles, skill cards, and contact panel. Light glass is white at
  about 24% opacity, dark glass about 13%, both with 20px blur and
  saturated backdrop so the layer behind reads clearly.
- Soft cards stay mostly solid for project and long-form content, so text
  remains comfortable to read.
- Backgrounds are editorial slabs: flat rectangular color panels and one
  thin accent band, over a fine grid with a ZA watermark. Large circles
  were tried first and rejected by the owner as template-like.
  The layer behind the glass is real project material and proof numbers,
  not abstract decoration.
- Owner overrides recorded against generic anti-slop defaults: glass on
  more than two elements, proof bento below the hero, grid texture,
  Lucide icons, and mono metadata labels were all explicitly chosen.

## Layout and motion

- Split editorial hero: text left, work snapshot right, proof bento below.
  Reason: a recruiter understands who, what proof, and where to click
  within seconds.
- Four large case studies alternate sides, then a filterable soft-card
  grid covers all 14 documented projects. Reason: depth for the strongest
  work, breadth without sixteen identical cards.
- Motion tokens: 150 to 250ms for micro interactions, 500ms ease-out
  reveals, stagger on lists, layout animation on filter changes.
  Reason: motion explains state changes and guides attention. Reduced
  motion is respected globally.

## Content rules

- Every number comes from the CV or portfolio document. No invented
  statistics, testimonials, or claims.
- Every project states the role and what was actually built.
- English is the default language, Indonesian is one toggle away. Both
  versions live in `src/data/content.ts`.
