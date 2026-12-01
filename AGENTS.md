# AGENTS.md

The Cariblanco Labs marketing site (Astro 7, strict TypeScript), Spanish at `/es/`, English at `/en/`, on Cloudflare Workers. **Kind: 🌐 website.** **Public repo.**

How we work everywhere (branch, PR, the other founder reviews, squash, merge only after a founder writes "merge"): the `cariblanco:pr` skill and `cariblanco-labs/brain` `AGENTS.md`. This file only adds what is special here. Stack, URLs and layout: `README.md`.

## Checks before a PR

- `gitleaks git . --log-opts=origin/main..HEAD`
- `npm run ci` (check, test, knip, build, verify: same as `.github/workflows/ci.yml`)
- Screenshots of each changed page in both languages at 390 px and 1366 px

## Rules here

- Every page exists in `es` and `en`; change both in the same PR, keep the slugs table in the README right.
- Facts in "Unconfirmed business facts" (README) stay placeholders until a founder confirms them.
- Wrangler is not a dependency: `npx wrangler`. Deploy only after the merge, by a founder.

## Don'ts

- Public repo: no client names without their OK, no prices a founder hasn't approved, no secrets.
- No new dependencies for a few lines of code.
