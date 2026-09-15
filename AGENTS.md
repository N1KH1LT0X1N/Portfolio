# AGENTS.md

Personal portfolio of Nikhil Pise (Vite + React 18 + strict TS + Tailwind +
shadcn/ui), deployed to Vercel at https://nikhilpise.tech. All site content -
text, links, projects, section list - lives in
`src/data/portfolio-data.ts`; edit that file, not the components.

## Commands

| Command | Purpose |
| --- | --- |
| `bun run dev` | Vite dev server on :8080 |
| `bun run build` | Production build to `dist/` |
| `bun run lint` | ESLint (flat config) |
| `bun run typecheck` | `tsc -b --noEmit` |
| `bun run test:run` | Vitest unit/integration suite |
| `bun run test:coverage` | Vitest + v8 coverage |
| `bun run test:e2e` | Playwright suite (chromium) |
| `bun run validate` | lint + typecheck + test:run + build |

## Before you ship

`bun run validate` must pass end to end. E2E needs
`bunx playwright install chromium` once per machine.

## Content-editing rules

- Edit `src/data/portfolio-data.ts`; components derive from it.
- `sections` order must match `Index.tsx` DOM order - the nav-consistency
  test enforces it. Navbar, mobile menu, FloatingDock and Footer links all
  derive from `sections`/`navLinks`.
- `index.html` meta/canonical/JSON-LD, `public/CNAME`, `public/sitemap.xml`
  and `public/robots.txt` must agree with `personalInfo.portfolio` - the
  repo-consistency test enforces it.
- Regenerate assets after changing `public/logo.jpg`:
  `node scripts/generate-og-image.mjs` and
  `node scripts/generate-favicon.mjs` (both use installed Playwright).

## Repo conventions

- Bun is the package manager (`bun.lock` committed) - not npm/yarn/pnpm.
- Never commit `.env*` files.
- Dead code was pruned; re-add shadcn primitives with `bunx shadcn add` as
  needed rather than resurrecting old files.
- `scripts/` contains maintenance tooling; several dumps there are gitignored
  on purpose (private repo names) - see `scripts/README.md` before touching it.
- Pre-commit hook runs `lint-staged` (`eslint --fix` on staged ts/tsx).

## Style

- Double quotes, semicolons, minimal comments.
- No em dash anywhere in code, comments or docs - plain hyphen only.
  (Existing em dashes inside the owner's content strings are intentional
  branding; leave them.)
- Do not reformat files you are not otherwise editing.
