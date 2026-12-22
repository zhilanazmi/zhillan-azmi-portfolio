# Zhillan Azmi Portfolio

Personal portfolio website for Zhillan Azmi, fullstack developer in Bandung.
Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide.

## Design

- Light mode: Stone, Ink, and Burnt Orange
- Dark mode: Deep Teal, Sand, and Amber
- IBM Plex Sans for headings and body, IBM Plex Mono for metadata
- Transparent glassmorphism over flat color fields, with solid soft cards
  for project content
- English by default, with an Indonesian toggle
- Split editorial hero, proof bento, large case studies, then a filterable
  project grid

See `DESIGN.md` for the full design direction and the reasons behind it.

## Content

All editable content lives in `src/data/content.ts`: profile links, UI copy
in English and Indonesian, projects, experience, organization, skills, and
certifications. Edit that file to update the site without touching components.

The downloadable CV is `public/ZhillanAzmi-CV.pdf`.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

Deploy the `dist` output to any static host, for example Vercel, Netlify,
or GitHub Pages.
