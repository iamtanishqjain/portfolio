# Tanishq Jain — portfolio

Next.js 16 + Tailwind v4. Light/dark theme with the [Symbiote](https://github.com/vishalx0707/symbiote) toggle (MIT, Vishal Kaithoju).

## Run

```sh
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Edit content

- `src/lib/data.ts` — all résumé text: experience, projects, achievements, skills, education, links.
  `{volcano}`, `{os}` and `{osOrgs}` in experience text are filled with live GitHub counts.
- `public/banner.mp4` — the looping banner video. `public/Tanishq_Jain_Resume.pdf` — the résumé the buttons link to.
- `public/projects/<repo-name-lowercase>.webp` — project card screenshots (about 1.6:1). Replace the README captures with real app screenshots whenever you have them.
- `public/jecrc.png` — education logo.
- `src/app/globals.css` — light and dark colours (`--bg`, `--fg`, `--muted`, …).

## Live GitHub data

`src/lib/github.ts` fetches merged PRs, organisations, repo info and the contribution graph, cached for an hour.
Optional: set `GITHUB_TOKEN` (a token with no scopes is enough) to raise GitHub's rate limit.

## Deploy

Push to a GitHub repo and import it on Vercel — no settings needed.

## Make your own

Everything personal sits in a few places, so a copy is mostly replacing content. Do these in order.

1. Fork the repo, then `npm install` and `npm run dev`.
2. In `src/lib/data.ts`, set `profile.github` first. Every live number reads from that handle. Then replace `experience`, `projects`, `achievements`, `skills` and `education`.
3. For each project, `repo` must match one of your repo names, and `public/projects/<repo-name-lowercase>.webp` is its screenshot. Stars and language come from your account.
4. Experience text can use `{volcano}`, `{os}` and `{osOrgs}`. They are filled from your merged pull request counts, and `counts()` in `src/components/sections.tsx` treats the org `volcano-sh` as the special one (lines 39 to 41, and again in the Open Source list near line 164). Change that org to yours, or drop the placeholders from your text.
5. In the same `counts()`, the fallback numbers (`70+`, `20+`, ...) show whenever GitHub cannot be reached. Replace them with figures that are true for you.
6. Edit `title` and `description` in `src/app/layout.tsx`.
7. Replace the assets: the résumé PDF (and `profile.resume`), `public/banner.mp4` and `public/banner.jpg`, `public/jecrc.png` (the education logo, used in `sections.tsx`), and `public/tangible.svg` (a company logo referenced from `data.ts`). Remove files you no longer reference.
8. Colours are the variables at the top of `src/app/globals.css`, fonts are in `src/app/layout.tsx`.
9. Optional: put a `GITHUB_TOKEN` in `.env.local` for a higher rate limit. No scopes needed.
10. Run `npm run lint` and `npm run build`, then deploy on Vercel.

The contribution graph is read from GitHub's public profile page in `getContributions()`, so it depends on that page's markup. If GitHub changes it the graph disappears and the rest of the site keeps working.

The theme toggle is [Symbiote](https://github.com/vishalx0707/symbiote), MIT licensed. Keep the copyright line at the top of `src/lib/symbiote.js`.
