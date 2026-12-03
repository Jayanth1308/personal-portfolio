# Jayanth G B — DevOps / SRE portfolio

Source for **[jayanthgb.vercel.app](https://jayanthgb.vercel.app)**: portfolio, case studies, an interactive infrastructure lab, and a resume that is generated from the same content as the site.

[![CI](https://github.com/Jayanth1308/personal-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Jayanth1308/personal-portfolio/actions/workflows/ci.yml)
[![Production smoke check](https://github.com/Jayanth1308/personal-portfolio/actions/workflows/smoke.yml/badge.svg)](https://github.com/Jayanth1308/personal-portfolio/actions/workflows/smoke.yml)

## What is here

| Route | What it is |
|---|---|
| `/` | Portfolio: experience, key achievements, case studies, skills, writing, contact |
| `/work/[slug]` | Case studies (problem → approach → outcome), each with its own share image |
| `/play` | Wire a fleet on a canvas; generates a Kubernetes manifest, Terraform and an alert check |
| `/cv` | Full resume, print-friendly |
| `/api/cv/pdf`, `/api/cv/docx` | One-page ATS resume, built once per deploy |

## One source of truth

Every claim lives in two files. The site, `/cv`, the PDF and the DOCX all render from them, so they cannot drift apart.

- `lib/cv-content.ts`: title, summary, achievements, experience, skills, contact, writing
- `lib/case-studies.ts`: case studies, each optionally linked to a small public example repo

## Pipeline

- **CI** (`.github/workflows/ci.yml`): lint, typecheck, build, a check that the resume PDF is exactly one page, and `npm audit` on every push and PR.
- **Deploy:** Vercel Git integration. `main` goes to production; PRs get preview URLs. Roll back with Vercel Instant Rollback.
- **Synthetic check** (`.github/workflows/smoke.yml`): every 3 hours, hits the live pages and verifies both resume downloads are real files.
- **Dependencies:** Dependabot, weekly and grouped.
- **Observability:** Vercel Web Analytics (with `resume_download`, `book_call` and `github_open` events) and Speed Insights.

## Run locally

```bash
nvm use            # Node 20
npm ci
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck && npm run build
```

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4, framer-motion, `@react-pdf/renderer` and `docx`.

See [`AUFDIR.md`](AUFDIR.md) for the full technical reference, audit and runbooks.
