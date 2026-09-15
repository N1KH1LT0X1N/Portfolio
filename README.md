# Portfolio

[![CI](https://github.com/nikhilpravinpise/Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/nikhilpravinpise/Portfolio/actions/workflows/ci.yml)

Personal portfolio of Nikhil Pise - Applied AI Engineer & ML Developer.

- Live site: https://nikhilpise.tech
- CLI terminal variant: https://nikhilpravinpise.github.io

## Features

- Dark/light theme via `next-themes`, persisted across reloads (dark is default)
- Section navigation three ways: top navbar + mobile menu, floating dock with
  scroll-spy active state, and keyboard (ArrowUp/ArrowDown/PageUp/PageDown step
  through sections, Home/End jump to first/last)
- Splash screen, custom cursor, animated neural-grid canvas background,
  scroll-reveal transitions, magnetic/tilt cards, animated counters
- Projects, experience, extracurriculars, skills, certifications, achievements
  sections rendered from a single data module
- Blog teasers with an upcoming-articles roster at `/blog`
- Contact section with email + social links, resume link in the footer
- SEO: OG/Twitter meta, JSON-LD Person schema, sitemap.xml, robots.txt,
  full favicon set + web manifest, per-scheme `theme-color`

## Tech Stack

| Layer | Tech |
| --- | --- |
| Framework | React 18 + strict TypeScript |
| Bundler | Vite 5 (`@vitejs/plugin-react-swc`) |
| Styling | Tailwind CSS 3, tailwindcss-animate, CVA, tailwind-merge |
| Components | shadcn/ui (Radix Slot + Tooltip), lucide-react icons |
| Routing | react-router-dom 6 |
| Theme | next-themes |
| Package manager | Bun 1.4.2 (`bun.lock` committed) |
| Unit tests | Vitest + Testing Library + jsdom |
| E2E tests | Playwright (chromium) |
| Linting | ESLint 9 flat config + typescript-eslint |
| Git hooks | husky + lint-staged |
| Hosting | Vercel |

## Project Structure

```
.
├── .github/workflows/ci.yml    # GitHub Actions: lint, typecheck, tests, build, e2e
├── .husky/pre-commit           # runs lint-staged on staged files
├── e2e/portfolio.spec.ts       # Playwright end-to-end suite
├── public/                     # favicons, og-image.png, sitemap.xml, robots.txt,
│                               # site.webmanifest, CNAME
├── scripts/                    # maintenance tooling, see scripts/README.md
│   ├── generate-og-image.mjs   # rebuilds public/og-image.png (1200x630)
│   └── generate-favicon.mjs    # rebuilds the favicon set from logo.jpg
├── src/
│   ├── components/
│   │   ├── layout/             # Navbar, Footer
│   │   ├── sections/           # Hero, About, Experience, Extracurriculars,
│   │   │                       # Projects, Skills, Certifications,
│   │   │                       # Achievements, Blog, Contact
│   │   └── ui/                 # effects + shadcn primitives
│   ├── data/portfolio-data.ts  # single source of truth for all content
│   ├── hooks/                  # useKeyboardNavigation, useIntersectionObserver
│   ├── lib/utils.ts            # cn() helper
│   ├── pages/                  # Index, Blog, BlogPost, NotFound
│   ├── test/                   # vitest setup + nav/repo consistency suites
│   ├── App.tsx                 # providers, router, global effects
│   ├── main.tsx                # ThemeProvider + root render
│   └── routes.tsx              # route table
├── index.html                  # meta, JSON-LD, favicon/manifest links
├── playwright.config.ts
├── vite.config.ts              # also configures vitest
├── tailwind.config.ts
├── vercel.json                 # SPA rewrite + security/cache headers
└── package.json
```

## Getting Started

Bun is the package manager (`bun.lock` is committed; Node 20+ also works for
running scripts):

```sh
bun install
bun run dev
```

The dev server starts on http://localhost:8080.

## Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the Vite dev server |
| `bun run build` | Production build to `dist/` |
| `bun run build:dev` | Development-mode build |
| `bun run lint` | ESLint over the repo |
| `bun run lint:fix` | ESLint with autofix |
| `bun run typecheck` | `tsc -b --noEmit` project-wide typecheck |
| `bun run preview` | Serve the production build locally |
| `bun run test` | Vitest in watch mode |
| `bun run test:run` | Vitest single run |
| `bun run test:coverage` | Vitest with v8 coverage report |
| `bun run test:e2e` | Playwright suite (builds + previews first) |
| `bun run validate` | lint + typecheck + test:run + build, all must pass |
| `bun run prepare` | husky git-hook install (runs automatically on install) |

## Testing

- Unit/integration: `bun run test:run` (Vitest + Testing Library + jsdom).
  Suites cover the data module, `cn()` and hooks, section rendering, and two
  consistency guards: `src/test/nav-consistency.test.tsx` asserts the `sections`
  array matches the rendered DOM order and the navbar/dock, and
  `src/test/repo-consistency.test.ts` asserts meta tags, CNAME, sitemap,
  robots.txt, JSON-LD and footer links stay in sync with `portfolio-data.ts`.
  `bun run test:coverage` adds a v8 coverage report to `coverage/`.
- E2E: `bun run test:e2e` (Playwright, chromium only). Run
  `bunx playwright install chromium` once first. The config builds the site and
  serves it on port 4173, then checks the splash flow, dock/keyboard/mobile
  navigation, theme persistence, blog routes, 404, link hygiene and basic a11y.

## Content

Everything editable lives in `src/data/portfolio-data.ts` - components render
from it, so content changes do not touch JSX:

- `personalInfo` - name, title, taglines, email, location, all profile URLs
  (`github`, `linkedin`, `huggingface`, `terminal`, `portfolio`, `resume`,
  `avatar`). Drives `index.html` meta/JSON-LD, `public/CNAME`, sitemap and
  robots.txt - `repo-consistency` tests catch drift.
- `stats` - hero counters (repositories, CGPA, hackathons, followers,
  contributions).
- `education` - institution, degree, period, CGPA, subjects.
- `experience` - roles with highlights and optional metrics.
- `extracurriculars` - community/leadership entries.
- `projects` - the project roster (id, title, description, tech stack, github
  URL, status, category).
- `skills` - skill groups rendered as categorized lists.
- `certifications`, `achievements` - credential and award entries.
- `sections` + `navLinks` - section ids/labels in DOM order; `sections` drives
  the navbar, mobile menu, floating dock and footer links, and the
  `nav-consistency` test enforces that it matches `Index.tsx` render order.
- `upcomingArticles` - the `/blog` teaser cards.

## Deployment

Deployed to Vercel at https://nikhilpise.tech. Pushes to `main` auto-deploy.
`vercel.json` keeps the SPA rewrite to `index.html` and sets security headers
on all routes plus immutable caching for fingerprinted `/assets/*` and
must-revalidate on the HTML entry.

## Maintenance

`scripts/` holds one-off tooling used to audit GitHub repos and regenerate the
`projects` array - see `scripts/README.md` for the pipeline and which dumps are
gitignored (private repo names stay local). Two generators are committed for
asset rebuilds:

```sh
node scripts/generate-og-image.mjs   # public/og-image.png, exactly 1200x630
node scripts/generate-favicon.mjs    # favicon set + apple-touch-icon + icon-512
```

Both use the installed Playwright chromium; they scan `public/logo.jpg` for the
mark's pixel bounding box so the crop is derived, not hardcoded.

## License

MIT - see [LICENSE](LICENSE).
