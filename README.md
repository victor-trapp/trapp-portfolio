# trapp-portfolio

My personal site. Next.js 15 on the App Router, statically rendered where it can be,
deployed on Vercel with the domain managed at GoDaddy.

The write-ups under `/work` are the point of the site. Everything else is scaffolding.

## Running it

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script                 | What it does                       |
| ---------------------- | ---------------------------------- |
| `npm run dev`          | dev server                         |
| `npm run build`        | production build                   |
| `npm run lint`         | ESLint (flat config)               |
| `npm run typecheck`    | `tsc --noEmit`                     |
| `npm run format`       | Prettier, writes                   |
| `npm run format:check` | Prettier, fails instead of writing |

Do not run `npm run build` while the dev server is up. They share `.next/`, and the
build will pull the directory out from under the running server.

## Layout

```text
app/                  routes; app/work/[slug] renders the case studies
components/sections/  page-level sections
components/ui/        reusable pieces
components/mdx/       the component map MDX renders into
content/work/         the case studies, one .mdx per project
data/                 typed content: projects, skills, nav, socials
lib/                  env, logger, mdx config, utils
```

Case study metadata lives in `data/projects.ts`, not in MDX frontmatter. The MDX files
hold prose only. That way the home page cards and the case study pages read from one
type-checked source and cannot drift apart.

To add a case study: add an entry to `PROJECTS` with `hasCaseStudy: true`, then create
`content/work/<slug>.mdx`. The route, static params and `/work` index all follow from
that.

## Deployment

Hosted on Vercel. Every push to `main` deploys to production; other branches get
preview deployments. The custom domain is registered at GoDaddy and pointed at
Vercel (an `A` record for the apex and a `CNAME` for `www`, as shown under the
project's **Settings → Domains**).

## Public URL

Sitemap, `robots.txt`, OG image URLs and the JSON-LD all derive from one value. It is
resolved in this order:

1. `NEXT_PUBLIC_SITE_URL`, if set (set it in Vercel to the custom domain, e.g.
   `https://example.dev`)
2. `https://$VERCEL_PROJECT_PRODUCTION_URL`, provided by Vercel automatically
3. `http://localhost:3000` for local development

While it points at localhost, `robots.txt` serves `Disallow: /` so a stray build
cannot be indexed with unreachable URLs.

## CI

`.github/workflows/ci.yml` runs format, lint, typecheck and build on every push and PR.
