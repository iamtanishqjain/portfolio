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
