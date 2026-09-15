# scripts/

One-off maintenance tooling that was used to audit Nikhil's GitHub repositories
and regenerate/verify the `projects` array that is baked into
`src/data/portfolio-data.ts`. These are NOT part of the site build. Nothing in
`src/` imports from this directory.

## Requirements

- Python 3.7+ (scripts use f-strings and `sys.stdout.reconfigure`)
- The [GitHub CLI](https://cli.github.com/) (`gh`), authenticated via
  `gh auth login`. Scripts call `gh repo list`, `gh repo view`, and `gh api`.
  There is NO token env var; auth is whatever `gh` is configured with.
- `websockets` (`pip install websockets`) - only needed by `audit_verifier.py`.
  Everything else is stdlib only.
- Run every script from the repository root, e.g.
  `python scripts/list_repos.py`, because paths like
  `src/data/portfolio-data.ts` and `scripts/all_repos.json` are relative to it.

## The pipeline (historical order)

1. `list_repos.py` - dumps every repo under `nikhilpravinpise` via
   `gh repo list` to `scripts/all_repos.json` and prints a summary.
2. `dump_repos.py` - renders `all_repos.json` into the human-readable
   `scripts/repos_summary.txt`.
3. `check_commits.py` - reads `scripts/repo_contributions.json` and lists repos
   where Nikhil has commits. NOTE: the script that produced
   `repo_contributions.json` (a `gh api .../commits` sampling pass) is not in
   this directory; the JSON dump is kept as its only surviving output.
4. `audit_all_87_repos.py` - cross-references `all_repos.json` against
   `portfolio-data.ts` and prints which repos made it into the portfolio and
   which were skipped.
5. `generate_projects_ts.py` - renders the hand-authored project metadata in
   `scripts/projects_data.json` (gitignored, see below) to
   `scripts/generated_projects.ts` (the full array, private repos included).
6. `check_portfolio_projects.py` - parses `portfolio-data.ts` and prints the
   project roster with a per-category breakdown.
7. `check_repo_visibility.py` - extracts every `github:` URL from
   `portfolio-data.ts` and checks each with `gh repo view`, flagging private
   or inaccessible repos for removal.
8. `verify_public_projects.py` - re-verifies that the private project IDs
   listed in `scripts/private_ids.json` are gone from `portfolio-data.ts` and
   that every remaining repo is public via `gh repo view`.
9. `clean_projects_generator.py` - rebuilds the `projects` array from
   `portfolio-data.ts` minus the `private_ids.json` entries into
   `scripts/clean_public_projects.ts`.
10. `apply_clean_projects.py` - splices `clean_public_projects.ts` back into
    `src/data/portfolio-data.ts`, replacing the old `projects` array. Already
    applied; kept for reference.
11. `audit_verifier.py` - headless-Chrome CDP audit of the built site. Launches
    Chrome against `http://localhost:4173/` (run `npm run preview` first),
    asserts section content (project counts, navbar) and that every entry in
    `scripts/private_ids.json` is absent from the rendered projects section,
    collects console errors, and captures screenshots. MACHINE-SPECIFIC: the
    Chrome binary path, the Chrome profile dir, and the screenshot output dir
    are hardcoded to absolute paths on Nikhil's machine near the top of the
    file - edit those constants before running it anywhere else.

## Local-only files

This is a PUBLIC repo, but the audit worked over private repositories too. The
following files name private repositories (or embed their project metadata), so
they are listed in `scripts/.gitignore` and must stay local-only - never commit
them:

- `all_repos.json` - raw `gh repo list` output; includes private repos.
- `repo_contributions.json` - per-repo commit-count sampling (see note in
  step 3 above); includes private repos.
- `repos_summary.txt` - human-readable rendering of `all_repos.json`.
- `generated_projects.ts` - full generated `projects` array including the
  private projects that were later purged.
- `private_ids.json` - the list of private project IDs (see schema below).
- `projects_data.json` - the hand-authored project metadata consumed by
  `generate_projects_ts.py`, including private projects.

The committed scripts stay generic: `verify_public_projects.py`,
`clean_projects_generator.py` and `audit_verifier.py` read `private_ids.json`
at runtime, and `generate_projects_ts.py` reads `projects_data.json` at
runtime. Each fails with a clear "create this file" message if its input is
missing, so a fresh clone of this public repo never learns the private names.

`clean_public_projects.ts` is NOT ignored - it is the sanitized public-only
`projects` array that was spliced into `portfolio-data.ts`.

### `private_ids.json` schema

A JSON array with one entry per private project. Canonical form:

```json
[
  { "id": "slug-1" },
  { "id": "slug-2", "probe": "lowercase display-title substring" }
]
```

- `id` (required): the project `id` slug used in `portfolio-data.ts`.
- `probe` (optional): a lowercase substring of the project's rendered display
  title. `audit_verifier.py` asserts both `id` and `probe` are absent from the
  rendered `#projects` section. Set it when the display title does not contain
  the slug verbatim (e.g. slug `foo-bar` rendered as "Foo Bar" or an unrelated
  title); omit it when the lowercased title already contains the slug.
- A bare string `"slug"` is accepted as shorthand for `{ "id": "slug" }`.

Re-running the Python scripts will overwrite the dump files in place; the
diffs show what changed on GitHub - which is exactly why they stay local.
