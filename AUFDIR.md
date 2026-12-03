# AUFDIR — Portfolio Audit & Reference

> Audit, technical reference and operations guide for the personal portfolio of **Jayanth G B** (DevOps / SRE).
> Audited: 2026-12-03 against `main` @ `4ae7fff` plus the uncommitted working tree (`/play`, Command Palette, Skill Marquee, hero terminal changes).
> Live site: `https://jayanthgb.vercel.app/` · Repo: `github.com/Jayanth1308/personal-portfolio`

**How to use this file**

- **New developer or AI agent:** read §1 and §2 before changing anything. §2.4 explains where every piece of content lives.
- **Owner, working on positioning:** §3 (portfolio audit), and §6 for questions only you can answer.
- **Operating the site:** §4 (engineering audit), §5 (risk register and roadmap), §7 (runbooks).

Rule for anyone editing content: **do not invent experience, numbers or achievements.** All claims come from `lib/cv-content.ts` and `lib/case-studies.ts`, and the owner confirms them. §6 lists claims that conflict and are waiting on the owner.

---

## 0. Executive summary

| Area | Verdict | Top issue |
|---|---|---|
| Positioning | **Strong.** A clear DevOps/SRE identity backed by production numbers and case studies. | Two copies of the resume tell different stories (role dates, a 70% cost-saving claim). See §3.4. |
| Proof of depth | **Good narrative, little verifiable proof.** | No GitHub link, no code samples, no sanitized dashboards. Every claim is self-reported. |
| Single source of truth | **Good design.** One content module drives the site, the `/cv` page, the PDF and the DOCX. | A stale hand-made `.docx` in `public/` sits outside that pipeline and is publicly downloadable. |
| Build | **Passes.** `next build` produces 19 routes. | `npm run lint` fails with 12 errors. Nothing enforces lint. |
| CI/CD | **Vercel Git integration only.** | No GitHub Actions, no checks on PRs, no dependency bot. Many commits are "Add files via upload" made in the GitHub web UI. |
| Security | **Low attack surface, but some loose ends.** | 9 known vulnerabilities, including 1 critical in `next@16.1.6`. An unused Supabase sign-up flow is publicly reachable. No security headers. |
| Secrets | **Not leaked to git** (checked across full history). | `.env.example` holds real values, including a database password. |
| Observability | **None.** | No analytics, error tracking, uptime check or Web Vitals. This is a credibility gap for an SRE portfolio. |
| SEO | **Partial.** Metadata, OG image and JSON-LD are present. | No `sitemap.ts`, `robots.ts`, custom 404 or per-case-study OG. Uses a `vercel.app` subdomain. |
| Hygiene | **Some cruft.** | 7 dead components, an unused Tailwind config, a 4.6 MB unused PNG, empty route folders, a duplicate theme toggle. |

**The five changes worth the most, in order:**

1. Reconcile the resume conflicts (§3.4), then delete or regenerate `public/Jayanth_GB_Resume_ATS.docx`.
2. Upgrade `next` to ≥ 16.5 and run `npm audit fix`. Then add a GitHub Actions workflow that runs lint, typecheck and build on every push and PR.
3. Remove, or lock down, the Supabase `/auth` → `/account` → `/dashboard` scaffold. Replace the real values in `.env.example` with placeholders.
4. Add Vercel Analytics and Speed Insights, an external uptime check and error tracking. Then show the site's own SLO on the site, as proof of practice.
5. Add verifiable proof: a GitHub profile link, one public IaC/CI sample repo, and a README for this repo that documents its own pipeline.

---

## 1. What this site is

A single-owner engineering portfolio, built to get **DevOps / SRE interviews** (full-time, contract or freelance; remote or hybrid; IST). The visitors it is built for:

1. **Recruiters.** They need the resume (PDF/DOCX), headline metrics and a way to book a call within seconds.
2. **Hiring managers and engineers.** They need evidence of depth: case studies (`/work/[slug]`), the experience breakdown and the tooling.
3. **Curious engineers.** `/play` is an interactive "assemble a fleet" lab that generates a Kubernetes manifest, Terraform and an alert check.

Professional facts as the site currently states them (from `lib/cv-content.ts`; see §6 for conflicts):

- **Employer:** Supra (blockchain infrastructure). Associate DevOps Engineer, then DevOps Engineer.
- **Scale claims:** 100+ validator nodes, 50+ RPC endpoints, 95–99% uptime, 40% lower MTTR, ~70% less alert noise (Ethereum, Arbitrum), ~30% fewer false positives.
- **Platforms:** GCP, DigitalOcean, Latitude.sh (bare metal); AWS listed as "familiar".
- **Tooling:** Kubernetes, Docker, Terraform, Ansible, Jenkins, GitHub Actions, Cloud Build, Prometheus, Grafana, Alertmanager, Loki, InfluxDB, RabbitMQ, HashiCorp Vault, IAM/SSO, GCP SCC.
- **Education:** B.E. Robotics and Automation, United Institute of Technology (2020–2024).
- **Writing:** 2 Medium posts.
- **Contact:** email, phone, LinkedIn, Medium, Cal.com 30-minute booking.

---

## 2. Technical reference

### 2.1 Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js **16.1.6**, App Router, Turbopack build | `next.config.ts` is empty (defaults only). |
| UI | React 19.2.3, Tailwind CSS v4 (CSS-first `@theme` in `app/globals.css`), `@tailwindcss/typography` | `tailwind.config.js` is **not loaded** by Tailwind v4 (there is no `@config`). It is dead and fails lint. |
| Motion | `framer-motion` 12, `react-countup`, `react-intersection-observer` | `react-countup` is only used by the dead `MetricsSection`. |
| Resume generation | `@react-pdf/renderer` (PDF), `docx` (DOCX) | Server route handlers render from `lib/cv-content.ts`. |
| Auth (unused) | `@supabase/ssr` 0.6, `@supabase/supabase-js` 2 | Only used by the placeholder `/auth`, `/account` and `/dashboard` pages. |
| Fonts | `next/font/google`: Space Grotesk, Archivo, JetBrains Mono | Self-hosted at build time. |
| Language | TypeScript 5.9, `strict: true`, path alias `@/*` → repo root | |
| Lint | ESLint 9 flat config: `eslint-config-next` core-web-vitals + typescript | Not run by `next build` in Next 16. |
| Hosting | Vercel (Git integration), `*.vercel.app` subdomain | No `vercel.json`. `.vercel/` is git-ignored. |
| Runtime | Node 20 locally (`v20.19.6`) | No `engines` field and no `.nvmrc`. |

### 2.2 Route map (from `next build`)

| Route | Render | Source | Purpose |
|---|---|---|---|
| `/` | Static | `app/page.tsx` | One-page portfolio (sections below). |
| `/work/[slug]` | SSG (8 paths) | `app/work/[slug]/page.tsx` | Case studies from `lib/case-studies.ts`. |
| `/play` | Static (client island) | `app/play/page.tsx`, `components/play/PlayLab.tsx`, `lib/play-lab.ts`, `lib/fleet-canvas.ts` | Interactive fleet canvas with YAML, Terraform and alert-test generators. **Uncommitted.** |
| `/cv` | **Dynamic** (`force-dynamic`) | `app/cv/page.tsx`, `PrintCvButton.tsx` | Full, print-friendly CV. Its content is static, so dynamic rendering is unnecessary. |
| `/api/cv/pdf` | Dynamic, `no-store` | `app/api/cv/pdf/route.tsx`, `CvDocument.tsx` | One-page ATS PDF, rendered on every request. |
| `/api/cv/docx` | Dynamic, `no-store` | `app/api/cv/docx/route.ts` | One-page ATS DOCX, rendered on every request. |
| `/icon`, `/opengraph-image` | Static (`next/og`) | `app/icon.tsx`, `app/opengraph-image.tsx` | Favicon ("JG") and a 1200×630 OG card. |
| `/auth`, `/auth/callback`, `/account`, `/dashboard` | Static, client-only | `app/auth/**`, `app/account`, `app/dashboard` | **Leftover Supabase scaffold.** "MVP placeholder". Not linked from the site. |
| `/Jayanth_GB_Resume_ATS.docx` | Static file | `public/` | **Stale hand-made resume** that conflicts with the site. See §3.4. |
| `/_not-found` | Default | — | No custom `not-found.tsx`. |

Empty, untracked folders that do nothing (leftovers): `app/api/contact/`, `app/blockchain-nodes/`, `app/contact/`, `app/pricing/`, `app/services/`, `components/ui/`.

### 2.3 Home page composition (`app/page.tsx`)

In order: `Navbar` (with `CommandPalette` ⌘K and `ThemeToggle`) → `RecruiterBar` (fixed bottom bar: Resume, Book call, LinkedIn, Email) → `Hero` (lead, CTAs, `HeroStats`, interactive `HeroTerminal`) → `SkillMarquee` → `NowSection` (#now) → `ImpactSection` (#achievements) → `ExperienceSection` (#experience) → `SystemsSection` (#systems, case-study cards) → `SummarySection` (#summary, "Practice" layers) → `SkillGrid` (#stack) → `OpsOverview` → `EducationSection` → `BlogSection` (#blog) → `CvSection` (#cv) → `ContactSection` (#contact).

The page also injects JSON-LD `Person` (name, job title, email, phone, URL, LinkedIn, Medium).

**About the "infrastructure dashboard":** the dashboard-styled components (`components/dashboard/*`: `HeroStats`, `HeroTerminal`, `OpsOverview`, `SkillGrid`, `IncidentCards`) are **presentational only, with hard-coded values**. They do not fetch live data, and nothing in the repo reports real system state. "STATUS: Healthy" in the terminal is a static string. The `/dashboard` route is an unrelated, empty auth placeholder. Keep this distinction clear if anyone proposes "live" widgets (see §5, roadmap item R-12).

### 2.4 Content model: where every claim lives

| File | Owns | Consumed by |
|---|---|---|
| `lib/cv-content.ts` | Name, titles, contact, headline, hero copy, `NOW_ITEMS`, `PRACTICE_LAYERS`, `HERO_STATS`, terminal lines, summaries (portfolio and ATS), `KEY_ACHIEVEMENTS`, `WORK_EXPERIENCE` (full) and `WORK_EXPERIENCE_RESUME` (trimmed), `EDUCATION`, `TECHNICAL_SKILLS` (full and ATS), `BLOG_POSTS`, download filenames | Home sections, `/cv`, PDF, DOCX, OG image, metadata, JSON-LD |
| `lib/case-studies.ts` | 8 case studies (slug, status, problem, approach, outcomes, lessons, metrics) | `SystemsSection`, `/work/[slug]` |
| `lib/skill-grid-data.ts` | Skill chips and filter categories | `SkillGrid`, `SkillMarquee` |
| `lib/skills-data.ts` | Older skill data | Only the dead `SkillsSection` and `PlayLab` |
| `lib/play-lab.ts`, `lib/fleet-canvas.ts` | Generators for `/play` (YAML, Terraform, alert test, canvas wiring) | `PlayLab` |
| **Hard-coded in components** (not in the content module) | `OpsOverview` (scope, observability, delivery loop), the `ExperienceSection` outcome cards, `EducationSection` text, `ContactSection` copy, `CommandPalette` and `Navbar` items | — |

**Rule:** a change to a fact goes into `lib/cv-content.ts` or `lib/case-studies.ts`. Then grep the hard-coded components listed above for the same number. `EducationSection` duplicates `EDUCATION`, and `OpsOverview` duplicates the scale metrics.

### 2.5 Resume pipeline

```
lib/cv-content.ts ──┬──> /cv (full history, print CSS, PrintCvButton fetches PDF/DOCX)
                    ├──> /api/cv/pdf  (@react-pdf, Helvetica, WORK_EXPERIENCE_RESUME)
                    └──> /api/cv/docx (docx lib, 0.75" margins, WORK_EXPERIENCE_RESUME)

public/Jayanth_GB_Resume_ATS.docx  ← NOT generated; manually uploaded 2026-03; out of sync
```

- `DownloadResumeButton` (Hero and RecruiterBar) fetches `/api/cv/pdf`, turns the response into a blob and triggers a download. If that fails, it shows `window.alert`.
- Both API routes send `Cache-Control: no-store` and `force-dynamic`. Every click invokes a serverless function, and React-PDF rendering is CPU-heavy. The content only changes on deploy, so caching per deployment is safe (§5, R-9).

### 2.6 Theming

- An inline script in `app/layout.tsx` sets `data-theme` from `localStorage['portfolio-theme']`, falling back to `prefers-color-scheme`, before paint. This avoids a flash of the wrong theme.
- `components/ThemeProvider.tsx` and `components/ThemeToggle.tsx` are the live implementation.
- `components/theme-toggle.tsx` is a **dead duplicate** that uses a different storage key (`'theme'`).
- Design tokens live in `app/globals.css` (`[data-theme="dark"|"light"]` plus `@theme inline`).

### 2.7 Environment variables

| Variable | Used by | Exposure | Needed? |
|---|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `lib/supabase/client.ts`, `server.ts` | Public (bundled) | Only for the auth scaffold |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | same | Public by design | Only for the auth scaffold |
| `DATABASE_PASSWORD` | **Nothing in code** | — | No. Remove it. |
| `SUPABASE_SERVICE_ROLE_KEY` | Nothing (commented out) | Would be server-only | No |

The portfolio itself (`/`, `/work`, `/play`, `/cv`, the resume APIs) needs **no** environment variables. `lib/supabase/client.ts` **throws** if the Supabase variables are missing, so `/auth`, `/account` and `/dashboard` crash on any deployment without them.

### 2.8 Repository layout

```
app/            routes (see §2.2), globals.css, layout, icon, OG image
components/
  portfolio/    home sections + Navbar, CommandPalette, RecruiterBar, buttons
  dashboard/    dashboard-styled presentational widgets
  play/         PlayLab (client)
  icons.tsx     inline SVG icon set
lib/            content modules, play generators, supabase clients
public/         stale resume .docx, unused og-image.png (4.6 MB), create-next-app SVGs
```

---

## 3. Professional portfolio audit

### 3.1 Positioning and introduction

**What works**

- The hero lead, "I run the infrastructure production depends on.", is short, confident and specific to SRE. The support line names the real stack (Kubernetes, Terraform, on-call, GCP, DigitalOcean, bare metal, Grafana, SLOs).
- Recruiter actions appear above the fold and stay one click away: Download Resume, Book a call, the fixed `RecruiterBar`, and ⌘K navigation.
- There are two deliberate framings. The portfolio leans on blockchain infrastructure; the ATS exports use broad DevOps/SRE framing (`CV_RESUME_TITLE`). This is a sound strategy for widening the job market.
- The case studies use a mature engineering voice (problem → approach → outcome → lesson), and the lessons read like real operational judgement.

**What weakens it**

- **Title drift.** The site uses four titles for one person: "DevOps / SRE" (hero), "DevOps / Site Reliability Engineer (Blockchain Infrastructure)" (`CV_JOB_TITLE`, `/cv`, JSON-LD on `/cv`), "Blockchain DevOps Engineer" (`PORTFOLIO_SUMMARY`) and "DevOps Engineer (Blockchain)" (the role). Pick one public headline. Keep "blockchain" as the domain, not the title, unless web3-only roles are the target.
- **Experience length is never stated.** The roles imply about 2 years 9 months (Mar 2024 → present), or about 1 year 2 months at the senior title. Recruiters filter on years. State it once, after the dates are reconciled (§3.4).
- **"95–99% uptime" can read as weak to an SRE audience.** 95% allows about 36 hours of downtime a month; 99% allows about 7.2 hours. A 4-point range also looks imprecise. If a specific SLO target and its measured attainment exist (for example, "99% SLO for RPC, met N of M months"), say that. The labels also disagree: "Uptime SLO" (`HERO_STATS`), "Uptime target" (`OpsOverview`), "Uptime SLA" (dead `MetricsSection`) and "uptime" (resume). Use one term.
- **Too much on the home page.** It has 13 sections, and several repeat the same four numbers: Hero stats, terminal, Now, Impact, Experience outcome cards, Practice, OpsOverview. Repetition dilutes impact. Consider merging `ImpactSection` into Hero stats plus case studies, and merging `OpsOverview` into `SummarySection`.
- **`NowSection` is labelled "In production"** but includes "Notes on Medium". Writing is not production work. Move it to the Writing section.

### 3.2 Coverage by competency

| Competency | Evidence on site | Gap / opportunity |
|---|---|---|
| DevOps experience | 2 roles at Supra; 15 + 8 bullets (full) and 11 + 5 (ATS) | The current role has **15 bullets**, too long to scan. The UI shows 5 then "Show 10 more". Order them by impact and cut overlap: FinOps appears 3 times, and the security dashboard repeats a case study. |
| Skills / stack | Skill grid with filters, marquee, technical skills lists | "Bug bounty triage" and "SupraNova bridge" are filed under the *Blockchain* skill filter; they are work items, not skills. "Alerting" and "Ephemeral runners" are practices, not tools. There is no proficiency or recency signal, so AWS "familiar" sits next to core tools. |
| Cloud and infra | GCP, DigitalOcean, Latitude.sh, Kubernetes, Vault | No architecture diagram anywhere. One sanitized diagram (RPC fleet: LB → nodes → exporters → Prometheus → Alertmanager → on-call) would show more depth than another paragraph. |
| CI/CD and automation | Jenkins, GitHub Actions, Cloud Build; ephemeral-runners and Move VM case studies | No pipeline visual or YAML excerpt. **This repo has no CI of its own** (§4.3). A visitor who checks will notice. |
| Monitoring and observability | Strongest area: RPC alerting case study, MTTR, noise reduction | No sanitized dashboard screenshot or example alert rule. `/play` has an alert check; link to it from the case study. |
| FinOps | 1 case study, PRACTICE_LAYERS, NOW_ITEMS | **No quantified outcome on the site.** Its metrics are "Whole infra / Service / On the cost data", which carry no information. Meanwhile the stale `.docx` claims "70% infrastructure cost reduction" (§3.4). Either substantiate a number or keep the outcome qualitative everywhere. |
| Security | Security hardening and "Security Command Center" case studies | The case study **title "Security Command Center" is Google's product name** and collides with the GCP SCC mentioned in "Security hardening". Rename it (for example, "Cloud security findings tracker") so it is clearly your build. |
| Case studies | 8, with consistent structure, statuses and lessons | No dates, team size, your role or ownership boundary, or duration. Add "My role" and "When" to `CaseStudy`. Statuses (`In production`, `Shipped`, `Live`, `Automated`, `Built`) are inconsistent. Use 2–3 values. |
| Resume / downloads | Generated PDF/DOCX plus `/cv` online | Strong pipeline. The stale static `.docx` undermines it. |
| Writing | 2 Medium posts | Thin. The second post's `label` is "Journey" instead of a date. Each case study could become a post (§3.5). |
| Contact | Email, phone, LinkedIn, Medium, Cal.com; copy buttons | Good. There is **no GitHub link** in `CV_CONTACT`, which is the most-checked link for DevOps candidates. |
| Personal branding | Consistent dark "ops console" aesthetic, terminal motifs, `/play` | Strong and memorable. The `vercel.app` domain undercuts it (§3.6). |

### 3.3 Credibility: proof vs. assertion

Every metric on the site is self-reported, and nothing links outward to verify it. That is normal for work under NDA, but it is cheap to add proof:

- A **GitHub profile link**, plus one public repo with real Terraform, Ansible or GitHub Actions work (sanitized, or a lab of your own).
- A **README for this repo** describing its own pipeline, checks and SLO. The portfolio is itself a DevOps artifact (§4).
- **Sanitized screenshots** of a Grafana dashboard or alert rule for the RPC alerting case study.
- A **public talk, certification or OSS contribution**, if any exist. None appear in the repo. Do not add any that are not real.
- `/play` already shows hands-on fluency. Link to it from the relevant case studies.

### 3.4 Inconsistent claims (must be resolved by the owner)

The site's generated resume and the publicly served `public/Jayanth_GB_Resume_ATS.docx` (uploaded 2026-03, commit `be5f974`) disagree:

| # | Topic | Live site (`lib/cv-content.ts`) | Static `.docx` in `public/` |
|---|---|---|---|
| C1 | **Associate role dates** | Mar 2024 – **Sep 2025** | Mar 2024 – **Sep 2024** |
| C2 | **DevOps Engineer start** | **Oct 2025** – Present | **Oct 2024** – Present |
| C3 | FinOps outcome | No number ("one view", "right-sizing starts from that view") | "**70% infrastructure cost reduction**" (summary, experience and key achievements) |
| C4 | Mentoring | Not mentioned | "Mentored junior engineers" |
| C5 | Supranova ownership | "Owned end-to-end DevOps workflows" | "…as the **sole DevOps engineer**" |
| C6 | LinkedIn URL | `linkedin.com/in/jayanthgb` | `linkedin.com/in/jayanth-gb` |
| C7 | Years of experience | Not stated | "2+ years" |
| C8 | Cloud services | App Platform listed with DigitalOcean context | "GCP (… App Platform)". App Platform is a DigitalOcean product. |

**Why this matters:** a recruiter who downloads both, or who compares the site with LinkedIn, sees a one-year difference in seniority and a large cost-saving claim that the site no longer makes. That is the fastest way to lose trust.

**Action:** the owner confirms the correct dates and whether the 70% figure is defensible. Then either delete `public/Jayanth_GB_Resume_ATS.docx`, or redirect `/Jayanth_GB_Resume_ATS.docx` → `/api/cv/docx` so old links keep working. LinkedIn should match the result.

Smaller internal inconsistencies:

- `Hero` says "Open to work". The `RecruiterBar` and contact availability tag say full-time, contract or freelance. That is fine, but keep them identical.
- The terminal prompt `jayanth@supra:~$` names the current employer as a hostname. That is stylistic; check you are comfortable with it.
- `OpsOverview` says "3 clouds" but lists two clouds and a bare-metal provider. "3 platforms" is accurate.

### 3.5 Content recommendations (no invented facts)

1. Pick **one headline title** and use it in hero, metadata, JSON-LD, OG and `/cv`.
2. State **years of experience** once dates are fixed.
3. Replace "95–99% uptime" with the **actual SLO and attainment**, if you can share them; otherwise use one consistent label.
4. Give every case study **Role / When / Team / Stack** fields, and normalise statuses.
5. Trim the current role to **8–10 impact-ordered bullets** on the site.
6. Add **GitHub** to `CV_CONTACT`, the RecruiterBar and JSON-LD `sameAs`.
7. Add **one diagram** (RPC fleet observability path) as an SVG in a case study.
8. Turn 2–3 case studies into **Medium posts**, and give each `BLOG_POSTS` entry a real date.
9. Rename the "Security Command Center" case study.
10. Either quantify FinOps (with evidence) or drop the empty metric tiles.

### 3.6 SEO and personal branding

| Item | State | Recommendation |
|---|---|---|
| Title / description | Set per page (`/`, `/cv`, `/play`, `/work/*`) | OK. The root layout description and the home page description differ slightly; the page wins. |
| Canonical | Home only | Add `alternates.canonical` to `/cv`, `/play` and `/work/*`. |
| Open Graph | Generated card for `/`. `public/og-image.png` (4.6 MB) is **unused**. | Delete the PNG. Add `opengraph-image.tsx` under `app/work/[slug]/` so shared case-study links get a card. |
| JSON-LD | `Person` on `/` and `/cv` | Add GitHub to `sameAs`. Consider `alumniOf`. Note that it **publishes the phone number** to crawlers; that is a privacy choice. |
| `sitemap.xml` / `robots.txt` | **Missing** | Add `app/sitemap.ts` (/, /cv, /play, /work/*) and `app/robots.ts`. Disallow `/auth`, `/account` and `/dashboard` if they stay. |
| Domain | `jayanthgb.vercel.app` | A custom domain (for example, `jayanthgb.dev`) is cheap, looks more professional and is portable. It is hard-coded in `layout.tsx` (`metadataBase`), `cv-content.ts` (`CV_CONTACT.portfolio`) and `opengraph-image.tsx`. Centralise it first (§5, R-14). |
| 404 page | Default | Add a branded `not-found.tsx` that links back to `/` and `/work`. |

---

## 4. Website engineering and DevOps audit

### 4.1 Architecture and rendering

- The pages are almost all static: `/` and `/play` are static, and `/work/*` is SSG. That is the right architecture for a portfolio. It is fast, cheap and needs no runtime dependencies.
- **Many components are `"use client"` only so they can animate** (Hero, Impact, Summary, Blog, Education, CV, Contact). That ships more JavaScript than needed. `EducationSection` and `CvSection` don't need client code at all. Moving entrance animations to CSS, or isolating them into small client wrappers like `AnimatedSection`, would shrink the bundle.
- **`/cv` is `force-dynamic`** but renders only static constants. Remove `dynamic`/`revalidate` so it prerenders.
- **The resume APIs are `force-dynamic` and `no-store`.** The comment "must match latest lib/cv-content.ts" is satisfied by any deployment, because the content only changes when you deploy. Make them static (`export const dynamic = "force-static"`) or generate the files at build time. That removes cold starts and per-click CPU, and it closes the main abuse vector (§4.6).
- `HeroTerminal` schedules **one `setTimeout` per character** of each typed line, a few hundred timers. It works, but a single interval or `requestAnimationFrame` loop is lighter. Reduced motion is respected.
- Reduced motion is honoured in `HeroStats`, `HeroTerminal`, `ExperienceSection` and `SkillMarquee`, but not in the framer-motion entrance animations in `ImpactSection`, `SummarySection`, `BlogSection` or `ContactSection`. The contact terminal reveals one line every 350 ms regardless. Add `<MotionConfig reducedMotion="user">` at the root.
- The fixed `RecruiterBar` covers the bottom of the page. Pages pad with `pb-24` or `pb-28`; check that the last section is reachable on small screens.

### 4.2 Hosting, deployment and release

- **How deployment works:** Vercel's GitHub integration. A push to `main` deploys production; other branches get preview deployments (Vercel default). The commit history ("Trigger Vercel deploy", "Deploy with GitHub author") shows deploys driven by pushes. There is no `vercel.json`, so everything uses defaults.
- **Release process:** there is none beyond pushing. Of the 23 commits, 12 are GitHub web-UI uploads ("Add files via upload", "Update page.tsx"), which skip local lint and build. Nothing gates a deploy except Vercel's own build.
- **Rollback:** Vercel Instant Rollback (Dashboard → Deployments → Promote a previous deployment) is the recovery path. Nothing needs restoring, because all content is in git.
- **Build warning:** locally, Next infers the workspace root as `/Users/jayanth` because a stray `~/package-lock.json` exists. This is harmless on Vercel. Fix it locally by deleting that file, or by setting `turbopack.root` in `next.config.ts`.
- **Node version is not pinned.** Add `"engines": { "node": ">=20 <23" }` (or `.nvmrc`) so local and Vercel builds match.

### 4.3 CI/CD (gap)

There is **no `.github/` directory**: no workflows, no Dependabot, no PR checks. Current state of the checks:

| Check | Command | Result today |
|---|---|---|
| Build + typecheck | `npm run build` | ✅ passes (19 routes) |
| Lint | `npm run lint` | ❌ **12 errors, 1 warning** |
| Tests | — | none |
| Audit | `npm audit --omit=dev` | ❌ **9 vulnerabilities (1 critical, 5 high, 3 moderate)** |

Lint errors to fix:

- `react-hooks/set-state-in-effect`: `ThemeProvider.tsx:44`, `HeroStats.tsx:30`, `PlayLab.tsx:52`, `CommandPalette.tsx:47`.
- `react-hooks/refs` (reads refs during render to place the nav indicator): `Navbar.tsx:79-80`. This is a real correctness issue; the indicator can lag a render behind.
- `@next/next/no-html-link-for-pages`: `Navbar.tsx:106` (use `<Link>`).
- `no-require-imports`: `tailwind.config.js`. Delete the file, since Tailwind v4 doesn't use it.
- Unused variable: `NetworkGraph.tsx:86`. The whole file is dead.

**Recommended workflow** (`.github/workflows/ci.yml`): on `push` and `pull_request`, run `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm run build` and `npm audit --omit=dev --audit-level=high`. Then require it in branch protection for `main`, and add `.github/dependabot.yml` (npm weekly, grouped minor/patch). For a DevOps portfolio, this workflow and a status badge in the README count as evidence too.

Optional extras: Lighthouse CI against the Vercel preview URL, and a `lychee` link checker for the Medium, LinkedIn and Cal.com URLs.

### 4.4 Domain, DNS and SSL

- The site uses only the `jayanthgb.vercel.app` subdomain. TLS and HSTS come from Vercel automatically. There is no DNS to manage today.
- If a custom domain is added: point the apex `A`/`ALIAS` and `www` `CNAME` at Vercel, let Vercel issue certificates, and redirect `vercel.app` → the custom domain (Vercel domain settings). Update the three hard-coded URLs (§3.6). Add CAA records for Let's Encrypt. Record the registrar and renewal date in this file. **An expired domain is the single most likely cause of a total outage for a personal site.**

### 4.5 Environment and secret management

- **`.env.example` contains real values.** These are the real Supabase project URL, the anon key, and a `DATABASE_PASSWORD` that looks real. `.gitignore`'s `.env*` pattern currently also ignores `.env.example`. **Git history was checked: none of these values were ever committed.** The risk is in the future: the usual convention is to commit `.env.example`, and adding a `!.env.example` exception would publish the password.
  - Replace every value with a placeholder. Remove `DATABASE_PASSWORD` entirely, since no code uses it.
  - If this file has ever been shared, synced or pasted anywhere, **rotate the Supabase database password**.
- The anon key is public by design (it ships in the browser bundle). It is only safe as long as Row Level Security is enabled on any tables the project ever has.
- Keep real values only in Vercel Project → Settings → Environment Variables, scoped per environment. The portfolio needs none (§2.7).

### 4.6 API and application security

| Finding | Risk | Recommendation |
|---|---|---|
| **`next@16.1.6` has a critical advisory** (range ≤ 16.4.4), plus high advisories in `sharp`, `postcss`, `nanoid`, `ws` and `source-map-js` | High | Upgrade `next` and `eslint-config-next` to ≥ 16.5.0, then `npm audit fix`. Re-run the build. |
| **Public Supabase sign-up flow** (`/auth`): anyone can request magic links or Google OAuth into your Supabase project | Medium | It creates real users in the project and consumes the email quota, and it is open to email-bombing third-party addresses. Delete `app/auth`, `app/account`, `app/dashboard` and `lib/supabase`, and uninstall both Supabase packages. If you need them later, disable public sign-ups in Supabase and protect routes server-side (proxy/middleware). The current client-side redirect is not protection. |
| **Unauthenticated, uncached PDF/DOCX rendering** | Low–Medium | Each request burns serverless CPU, so a loop of requests is a cost or availability risk. Making the routes static (§4.1) fixes this. Otherwise, add Vercel Firewall rate limiting on `/api/cv/*`. |
| **No security headers** | Low | Add `headers()` in `next.config.ts`: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `X-Frame-Options: DENY` (or CSP `frame-ancestors 'none'`). A strict CSP needs hashes for the two inline scripts (theme init, JSON-LD). Use report-only first. |
| `dangerouslySetInnerHTML` | Low | Used only for constant strings (theme script, JSON-LD from constants). This is safe. Keep user input out of them. |
| `/play` handles user input | Low | Output is rendered as text, and nothing is applied to any cluster (the page says so). No server calls. OK. |
| External links | Low | Use `rel="noreferrer"` with `target="_blank"`. Already done. |
| Phone number published (page, `/cv`, JSON-LD, PDF, DOCX) | Privacy | This is a deliberate choice. Consider leaving it out of JSON-LD and the web page, and keeping it only in the downloaded resume, to reduce scraping and spam. |

### 4.7 Dependency management

- `package.json` uses caret ranges, with a committed `package-lock.json`. Good.
- Notable lag: `next` 16.1.6 → 16.5.0 (security), `@supabase/ssr` 0.6 → 0.12 (moot if removed), `@react-pdf/renderer` 4.3 → 4.9, `docx` 9.6 → 9.16, `tailwindcss` 4.1 → 4.3.
- Removable: `@supabase/*` (with the scaffold) and `react-countup` (only used by dead code).
- `tsconfig.tsbuildinfo` and `next-env.d.ts` are **tracked in git despite being in `.gitignore`**; they were added before the ignore rule. Run `git rm --cached tsconfig.tsbuildinfo next-env.d.ts`. They currently show up as noise in every diff.
- `tsconfig.json` and `.gitignore` mention `rotaract-ucp`, a leftover from an unrelated nested project. Remove the references.

### 4.8 Performance and availability

- The static pages on Vercel's CDN give high availability by default. The only runtime-dependent endpoints are `/cv` (unnecessarily dynamic) and the resume APIs.
- **Unused payload:** `public/og-image.png` is 4.6 MB. It is not linked, but it is deployed and fetchable. Also unused: `public/{file,globe,next,vercel,window}.svg` from the template.
- Three Google font families: consider dropping one (Archivo vs Space Grotesk) to cut font bytes.
- There is no measurement: no Web Vitals are collected (§4.9). Run Lighthouse on `/` and `/play` once and record a baseline here.

### 4.9 Logging, monitoring and error tracking (gap)

The only logging today is one `console.error` in the PDF route. Nothing else exists. For an SRE portfolio this is both a risk and an opportunity.

| Need | Lightweight option |
|---|---|
| Traffic / funnel (did recruiters download the resume? book a call?) | `@vercel/analytics`, plus custom events on Resume, Book call and the case-study opens |
| Real-user performance | `@vercel/speed-insights` |
| Errors | Sentry (Next.js SDK), or at minimum `app/error.tsx` and `app/global-error.tsx` with logging |
| Uptime | External synthetic checks (Better Stack, UptimeRobot, Checkly) on `/`, `/api/cv/pdf` (expect 200 and `application/pdf`) and `/api/cv/docx` |
| Logs | Vercel runtime logs. A log drain is only worth it at a paid tier. |

**Showcase idea:** define an SLO for the site itself (for example, 99.9% of resume downloads succeed), alert on it, and show a small "This site's SLO" panel or a public status page. That turns the site into evidence of the practice it describes.

### 4.10 Backup and recovery

| Asset | Where it lives | Backup | Recovery |
|---|---|---|---|
| Code and all content | GitHub `main` | GitHub, plus local clones | `git clone`, then Vercel redeploy |
| Deployments | Vercel | Immutable past deployments | Instant Rollback |
| Resume files | Generated from code | Not needed | Redeploy |
| Env vars | Vercel project settings | **None.** Document names in §2.7; values live in a password manager | Re-enter in Vercel |
| Supabase project | Supabase | No data stored | Delete the project if the scaffold is removed |
| Domain (future) | Registrar | — | Auto-renew on, registrar MFA, renewal date recorded here |
| External profiles (Medium, LinkedIn, Cal.com) | Third parties | — | Link checker in CI catches breakage |

Recovery time objective: minutes (rollback or redeploy). Recovery point objective: the last push. **The only hard-to-recover assets are the Vercel and GitHub accounts themselves.** Enable MFA on both, and store recovery codes.

### 4.11 Maintainability and hygiene

Dead code to delete. Confirmed unreferenced by any import:

- `components/portfolio/MetricsSection.tsx`
- `components/portfolio/NetworkGraph.tsx`
- `components/portfolio/ProcessSection.tsx`
- `components/portfolio/SkillsSection.tsx`
- `components/portfolio/TerminalWindow.tsx`
- `components/portfolio/Typewriter.tsx`
- `components/theme-toggle.tsx`
- `tailwind.config.js`

After deleting `SkillsSection`, check whether `lib/skills-data.ts` is still needed. `PlayLab` imports it.

Other cleanup: the empty route folders (§2.2), `public/og-image.png`, the template SVGs, the `create-next-app` boilerplate `README.md` (replace it with a real README: purpose, stack, scripts, content files, deploy, link to this file), and the `ACHIEVEMENT_ICONS` array (4 icons for 5 achievements; the fifth falls back silently).

---

## 5. Risk register and roadmap

| ID | Item | Type | Severity | Effort |
|---|---|---|---|---|
| R-1 | Resolve the claim conflicts C1–C8. Remove or redirect the stale `public/*.docx` | Content / trust | **High** | S (owner input) |
| R-2 | Upgrade `next` ≥ 16.5, then `npm audit fix` | Security | **High** | S |
| R-3 | Remove the Supabase auth scaffold, or disable sign-ups and add server-side protection | Security | Medium | S |
| R-4 | Placeholder-only `.env.example`; drop `DATABASE_PASSWORD`; rotate it if the file was ever shared | Secrets | Medium | XS |
| R-5 | GitHub Actions CI (lint, typecheck, build, audit) plus branch protection plus Dependabot | CI/CD | Medium | S |
| R-6 | Fix the 12 lint errors (Navbar ref reads first) | Quality | Medium | S |
| R-7 | Analytics, Speed Insights, uptime checks, error boundaries / Sentry | Observability | Medium | S |
| R-8 | Add `sitemap.ts`, `robots.ts`, `not-found.tsx` and per-case-study OG | SEO | Medium | S |
| R-9 | Make `/cv` and `/api/cv/*` static or cached per deployment | Perf / cost / abuse | Low–Med | XS |
| R-10 | Security headers (then CSP, report-only first) | Security | Low | S |
| R-11 | Delete dead code and assets; untrack `tsbuildinfo` and `next-env.d.ts`; write a real README | Hygiene | Low | S |
| R-12 | Keep "dashboard" widgets clearly illustrative, or back one widget with real data (such as the site's own uptime) | Credibility | Low | M |
| R-13 | Content upgrades from §3.5 (headline, years, SLO wording, GitHub, case-study fields, diagram) | Positioning | Medium | M (owner) |
| R-14 | Centralise the site URL (`SITE_URL` constant), then move to a custom domain | Branding | Low | S |
| R-15 | `MotionConfig reducedMotion="user"`; move static sections to server components | A11y / perf | Low | S |

Suggested order: **R-1, R-2, R-4 → R-3, R-5, R-6 → R-7, R-8, R-9 → the rest.**

---

## 6. Open questions for the owner

Answers to these change content. Do not guess them.

1. Which role dates are correct: Associate ending **Sep 2024** or **Sep 2025**; DevOps Engineer from **Oct 2024** or **Oct 2025**?
2. Is the **70% infrastructure cost reduction** claim accurate and defensible in an interview? If it is, what was the baseline and the scope?
3. Did you **mentor junior engineers**, and were you the **sole DevOps engineer** for Supranova? Both appear only in the old `.docx`.
4. Which LinkedIn URL is live: `jayanthgb` or `jayanth-gb`?
5. Is there a specific **uptime SLO** (and measured attainment) you can state instead of "95–99%"?
6. Do you have a **GitHub profile, certifications, talks or OSS contributions** to link? Nothing in the repo shows any.
7. Is the **Supabase auth area** still planned? If not, it should be removed (R-3).
8. Should the **phone number** stay public on the web page and in JSON-LD, or only in the downloaded resume?
9. Is a **custom domain** planned? If yes, record the registrar and renewal date in §4.4.

---

## 7. Runbooks

**Local development**

```bash
npm ci
npm run dev            # http://localhost:3000
npm run lint           # currently fails, see §4.3
npm run build          # must pass before pushing
```

**Update a resume fact or metric**

1. Edit `lib/cv-content.ts`. If the fact appears in a case study, edit `lib/case-studies.ts` too.
2. `grep -rn "<old value>" app components lib` to catch hard-coded copies (`OpsOverview`, `EducationSection`, `ExperienceSection` outcome cards, `HeroTerminal`, `layout.tsx` description).
3. Build, then open `/cv`, `/api/cv/pdf` and `/api/cv/docx` and check that each fits on one page.
4. Update LinkedIn to match.

**Add a case study:** append to `CASE_STUDIES` in `lib/case-studies.ts`. A unique `slug` is enough: `generateStaticParams` picks it up, and the first entry is the featured card.

**Add a blog post:** prepend to `BLOG_POSTS` in `lib/cv-content.ts`, newest first, and set `label` to a date.

**Deploy:** push to `main`, and Vercel builds and promotes it. Use a branch and PR to get a preview URL first (and, once R-5 is in place, CI).

**Roll back:** Vercel Dashboard → Deployments → choose the last good deployment → *Promote to Production*. Then revert the commit in git so `main` matches.

**Dependency update (monthly):** `npm outdated`, then `npm update`, then `npm audit --omit=dev`, then `npm run lint && npm run build`, then check `/`, `/play`, `/work/rpc-alerting` and both resume downloads on the preview.

**If a resume download breaks:** check Vercel → Functions logs for `PDF generation failed`. Reproduce locally with `curl -o /dev/null -w '%{http_code} %{content_type}\n' http://localhost:3000/api/cv/pdf`. Usually the cause is a `@react-pdf/renderer` upgrade or a very long bullet. Roll back if production is affected.

---

## 8. Changes applied: 2026-12-03 (recruiter pass and frontend fixes)

Source of truth: `lib/cv-content.ts` as last edited by the owner. Nothing from the old `.docx` was carried over (the 70% cost claim, mentoring, "sole DevOps engineer"). Open questions 1–6 in §6 still stand.

**Resume (PDF/DOCX/`/cv`)**
- One title everywhere: `CV_JOB_TITLE = "DevOps / Site Reliability Engineer"`. Blockchain is the domain, not the title.
- New `YEARS_EXPERIENCE = "2.5+ years"`, counted from the Mar 2024 start, which both resume versions agree on. Update it as time passes.
- Summaries rewritten impact-first with no new facts. The "AI-assisted bug bounty" sentence moved out of the summary.
- Current role cut from 15 bullets (site) and 11 (resume) to 12 and 9. They are deduplicated, ordered by impact, and start with action verbs. The associate role on the resume is cut to 4 bullets.
- The one-page export **no longer has a Key Achievements block**, because the same three numbers appeared in the summary, the achievements and the first bullets. The PDF is now verified at **exactly 1 page** (it was 2). The website keeps its Key Achievements section.
- Skills: "bug bounty triage" and "SupraNova bridge" removed from the skills lists; they are work items, not skills.
- Fixed a "↔" that Helvetica renders as "”" in the PDF.

**Portfolio**
- Home page: removed `NowSection`, `OpsOverview` (which said "3 clouds"; it is two clouds plus bare metal) and the hard-coded outcome cards in `ExperienceSection`. All three repeated numbers shown elsewhere.
- Hero: eyebrow shows years of experience, plus a location, work-mode and availability line.
- Case studies: statuses normalised to `In production` / `Shipped`. "Security Command Center" renamed to "Cloud security findings tracker" (slug `security-findings`, old URL redirects with a 308). FinOps metric tiles now say something.
- Key Achievements has 5 icons for its 5 items.

**Engineering** (R-2, R-6, R-8, R-9, R-11 from §5, plus part of R-10 and R-15)
- `next` 16.1.6 → 16.5.0 and `npm audit fix`: 9 vulnerabilities → 2 moderate (dev-only `postcss-selector-parser` via `@tailwindcss/typography`; the only fix is a breaking downgrade).
- Lint is clean. Navbar no longer reads refs during render. ThemeProvider uses `useSyncExternalStore` on `data-theme`. HeroStats, PlayLab and CommandPalette no longer set state synchronously in effects. PlayLab now follows `hashchange`, so ⌘K → Terraform works while already on `/play`.
- `<MotionConfig reducedMotion="user">` is applied site-wide.
- `/cv`, `/api/cv/pdf` and `/api/cv/docx` are static, built once per deployment, so there is no per-click render.
- Added `sitemap.ts`, `robots.ts` (disallows `/auth`, `/account`, `/dashboard`, `/api/`) and a branded `not-found.tsx`. `SITE_URL` is centralised in `lib/cv-content.ts`.
- `next.config.ts`: baseline security headers, `turbopack.root`, and a redirect from `/Jayanth_GB_Resume_ATS.docx` → `/api/cv/docx`.
- Deleted: 7 dead components plus the 3 removed sections, `IncidentCards`, `lib/skills-data.ts`, `tailwind.config.js`, the stale resume `.docx`, the unused 4.6 MB `og-image.png`, template SVGs, empty route folders and `react-countup`. `tsconfig.tsbuildinfo` and `next-env.d.ts` are untracked.

### Second pass: proof, CI and observability (same day)

- **GitHub added** (`CV_CONTACT.github` → `github.com/Jayanth1308`): resume header (PDF, DOCX, `/cv`), RecruiterBar, contact terminal, and JSON-LD `sameAs`. The PDF is still verified at 1 page.
- **Public examples linked to case studies** via the new `CaseStudy.example` field. Each is labelled "public example", not production code: `rpc-alerting` → `alert-policies`, `finops` → `infra-cost`, `ephemeral-runners` → `runner-canary`, `security-findings` → `security-findings`. All five are the owner's own non-fork repos with READMEs and CI; `security-hardening` → `service-baseline` was added in the third pass.
- **CI (R-5):** `.github/workflows/ci.yml` runs lint, typecheck, build, a one-page resume PDF check and `npm audit --audit-level=high`. Dependabot covers npm (weekly, grouped) and actions (monthly). `.nvmrc` and `engines` pin Node 20.
- **Observability (R-7):** `@vercel/analytics` with `resume_download`, `resume_open`, `book_call` and `github_open` events, plus `@vercel/speed-insights`. **Turn both on in the Vercel dashboard.** `app/error.tsx` and `app/global-error.tsx` added. `.github/workflows/smoke.yml` is a synthetic check of the live site every 3 hours (pages plus both resume files); a failure emails the repo owner.
- **SEO:** per-case-study OG images (`app/work/[slug]/opengraph-image.tsx`) and canonicals on `/cv`, `/play` and `/work/*`.
- `README.md` rewritten: purpose, routes, single source of truth, pipeline, badges.

### Third pass: the linked repos built out to match the experience

Each repo was a thin stub. Each is now a runnable project for the case study it backs, built in the same way as the production work. Every README says it is a public example with synthetic data and no production metrics. Nothing is committed or pushed yet.

| Repo | Case study | What it now contains | Verified locally |
|---|---|---|---|
| `alert-policies` | RPC alerting | YAML catalog of per-chain thresholds compiled into Prometheus rules (capacity, head lag, latency, error ratio, sync, peers), with a `--check` stale-file gate. JSON-RPC prober, mock node with fault injection, Alertmanager routing and inhibition, Grafana dashboard, 7 runbooks, promtool rule tests, compose stack | 19 unit tests, ruff; promtool and amtool run in CI only |
| `runner-canary` | Ephemeral CI runners | ARC stable and canary scale sets, pinned runner image with `--disableupdate`, canary gates (runner-lost rate and startup p95 against stable, minimum jobs and bake time), promote / hold / rollback decisions, image build and evaluation workflows | 20 unit tests, ruff |
| `security-findings` | Cloud security findings tracker | Read-only `gcloud`/`doctl` collector. 9 GCP and DigitalOcean checks that return pass, fail or unknown. SQLite lifecycle: open, resolve, resource gone, reopen, with an event history. "Unknown" never closes a finding. Dashboard behind IAP with viewer and reviewer roles and an access log. Daily scan over WIF | 23 unit tests, ruff |
| `infra-cost` | AI-assisted FinOps | Loaders for the GCP BigQuery billing export, DigitalOcean invoices and a bare-metal CSV, with credits kept separate. Allocation by labels, then rules, with an explicit unallocated bucket and a CI gate. Month-over-month movers. Right-sizing from p95 utilisation. Dashboard. Optional Claude summary (`claude-opus-5-5`) whose numbers are checked against the facts, falling back to a template | 36 unit tests (AI path uses a stand-in client), ruff |
| `service-baseline` | Security hardening | Secrets from Vault Agent as a file, re-read on rotation. One app container per pod, restricted Pod Security, default-deny NetworkPolicies (metadata server blocked), PDB, HPA, spread and graceful shutdown. Terraform for the namespace, service account, Vault policy and Kubernetes auth role. Manifest policy tests, Trivy, and a playbook for splitting shared pods | 7 app tests and 10 policy tests, kubeconform, `terraform validate` |

Not run locally (no Docker): image builds, hadolint, Trivy, the compose stacks and promtool/amtool. CI covers them. No live Claude call was made; the AI summary was checked only against the stand-in client and the no-credentials fallback.

### Fourth pass: home page UI

- **Hero:** the typewriter panel (which cut off mid-word and repeated an old summary) is replaced by a static "Fleet I run" panel: 100+ validators, 50+ RPC, 95–99% uptime, −40% MTTR, plus chains, providers, alerting, secrets and on-call. The four stat tiles under the hero are gone (they repeated the panel, and "95–99%" wrapped). The hero now has two buttons (Resume, Book a call) and two text links (See the work, Hire me for a project), down from five buttons.
- **Duplication removed:** the "Key achievements" (`ImpactSection`) and "Practice" (`SummarySection`) sections were deleted; their numbers already sit in the hero, roles and case studies. `HeroStats`, `HERO_STATS`, `HERO_TERMINAL_LINES` and `PRACTICE_LAYERS` are gone.
- **Order:** Hero → Work → Experience → Hire me → Skills → Writing → Education → Resume → Contact. Nav: Work, Experience, Hire me, Skills, Writing, Play, Contact.
- **Work grid:** two featured cards (RPC alerting, Security hardening) with metric tiles, then six in an even grid. The vague corner labels ("Whole infra", "Helpdesk") are removed; cards with a public repo show "code on GitHub".
- **New "Work with me" section** (`ServicesSection`, data in `SERVICES`): three fixed-scope engagements (RPC & validator reliability review, cost review, security baseline), each linked to its case study and repo. No prices; rate is agreed on a call.
- **Mobile:** the bottom bar is one row (Resume, Book call); LinkedIn, GitHub and Email show from `sm` up. `.btn-secondary` sets `display`, so it is hidden with `max-sm:!hidden`.
- Checked with Playwright at 390 px and 1440 px, dark and light: no horizontal overflow, no console errors. Lint, typecheck and build pass.

### Fifth pass: Supabase removed

The owner confirmed the site uses no database and no Supabase. Deleted: `app/auth`, `app/account`, `app/dashboard`, `lib/supabase`, the `@supabase/ssr` and `@supabase/supabase-js` dependencies, and the local `.env.example` (never committed, so its values never reached GitHub). `robots.ts` now disallows only `/api/`. R-3 and R-4 are closed.

**Still open (need the owner):** merge the five example-repo PRs; R-1 (answers to §6); branch protection on `main` requiring CI; CSP; custom domain; turn on Vercel Analytics and Speed Insights in the dashboard.
