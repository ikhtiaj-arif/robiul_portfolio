# Healthcare professional portfolio

Single-page site, Bangla first with an English version at `/en`, built with Next.js (App Router), TypeScript, Tailwind CSS and shadcn/ui-style components.
Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

## Updating the profile

All content is in `src/data/profile.ts` (shape defined in `src/data/types.ts`).

1. Edit the bilingual fields with verified details.
2. The portrait is `public/robiul.jpg` and is referenced by `portrait.src`. The supplied photo is 3:4; update `position` if the face is cropped.
3. `siteUrl` uses `NEXT_PUBLIC_SITE_URL` when set, then Vercel's production URL, and falls back to `http://localhost:3000` locally.
4. Keep `experienceYears`, `careerStartYear` and the `experience` dates consistent (they draw the career bar).

Colours are defined at the top of `src/app/globals.css`. The same teal is repeated in `icon.tsx`,
`src/lib/og.tsx`, `scripts/make-og.mjs` and the `themeColor` in `src/lib/root-layout.tsx`.

## Languages

Bangla is the default (`/`); English is at `/en`. Every text in `src/data/profile.ts` has a `bn` and an `en` value,
and interface wording lives in `src/data/ui.ts`. The header link switches language and keeps the reader on the same section.

The Bangla sharing image is a static PNG made by `scripts/make-og.mjs` (the on-the-fly renderer cannot shape Bengali text).
Re-run that script after changing the name or designation. The English one updates automatically.
