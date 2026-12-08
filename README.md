# Fatin Sharhad — Developer Portfolio

Single-page dark editorial portfolio built with Vite, React, TypeScript, Tailwind CSS, GSAP 3 + ScrollTrigger, and HTML Canvas 2D.

## Install, run & build

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Replacing content and media

- **Content:** Edit [`src/content.ts`](src/content.ts). Unfilled fields are stored as `""` (or empty arrays) and automatically hidden from the UI.
- **Media assets:** Place your assets in `public/media/` using these paths:
  - `public/media/fatin-cutout.png` — transparent portrait PNG (falls back to a mosaic of `FATIN` when absent)
  - `public/media/jurisnova-cover.jpg` — 16:10 project cover
  - `public/media/aidgrid-cover.jpg` — 16:10 project cover
  - `public/media/landsentry-cover.jpg` — 16:10 project cover
  - `public/media/contact-loop.mp4` — optional muted looping background video for Contact (falls back to a slow animated espresso gradient when absent)
