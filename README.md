# Healthcare professional portfolio

Single-page site, Bangla first with an English version at `/en`, built with Next.js (App Router), TypeScript, Tailwind CSS and shadcn/ui-style components.
Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

## Replacing the sample data

All content is in `src/data/profile.ts` (shape defined in `src/data/types.ts`).

1. Replace every field with verified details.
2. Photo: add it to `public/` (a 4:5 portrait, at least 900 x 1125 px), set `portrait.src` to `"/portrait.jpg"`,
   update `alt`, and adjust `position` if the face is cropped. Then remove `images.remotePatterns` from `next.config.ts`.
3. Set `siteUrl` to the live domain.
4. Keep `experienceYears`, `careerStartYear` and the `experience` dates consistent (they draw the career bar).
5. Set `isSampleData: false`. This removes the sample notices and allows search engines to index the site.

Colours are defined at the top of `src/app/globals.css`. The same teal is repeated in `icon.tsx`,
`src/lib/og.tsx`, `scripts/make-og.mjs` and the `themeColor` in `src/lib/root-layout.tsx`.

## Languages

Bangla is the default (`/`); English is at `/en`. Every text in `src/data/profile.ts` has a `bn` and an `en` value,
and interface wording lives in `src/data/ui.ts`. The header link switches language and keeps the reader on the same section.

The Bangla sharing image is a static PNG made by `scripts/make-og.mjs` (the on-the-fly renderer cannot shape Bengali text).
Re-run that script after changing the name or designation. The English one updates automatically.
