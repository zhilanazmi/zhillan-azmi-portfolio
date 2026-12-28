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

## Analytics

Visitor statistics use self-hosted [Umami](https://umami.is) at
`https://analytics.zhillanazmi.id` (cookieless, aggregate only, mainly to see
where visitors come from: referrer and UTM source). The tracker in
`src/lib/umami.ts` loads only when `VITE_UMAMI_WEBSITE_ID` is set at build
time; without it nothing is loaded, so local dev is unaffected. The optional
`VITE_UMAMI_HOST` overrides the Umami host.

Setup:

1. In the Umami dashboard, **Settings > Websites > Add website** with domain
   `zhillanazmi.id`, then copy the **Website ID** (public, not a secret).
2. Netlify: set `VITE_UMAMI_WEBSITE_ID` in the site's environment variables,
   then redeploy.
3. VPS: put `VITE_UMAMI_WEBSITE_ID=<website-id>` in `.env.production.local`
   in the repo root (gitignored via `*.local`), then `npm run build`.

Share the site with UTM tags so the source is recorded precisely, even when
the referrer is stripped (for example from the Instagram app):

- LinkedIn: `https://zhillanazmi.id/?utm_source=linkedin&utm_medium=social&utm_campaign=portfolio`
- Instagram bio: `https://zhillanazmi.id/?utm_source=instagram&utm_medium=social&utm_campaign=portfolio`
- GitHub: `https://zhillanazmi.id/?utm_source=github&utm_medium=referral&utm_campaign=portfolio`
