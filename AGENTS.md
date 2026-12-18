## Structure

- `packages/profile/data/`: the profile as Markdown frontmatter, shared by both sites. A key with the suffix `En` holds the English text. `bun run test` validates it.
- `apps/h-takahara/`: the business site, built with `@hiroaki222/design-system`. `/` is Japanese, `/en/` is English.
- `apps/hiroaki222/`: the desktop, with the F1 page at `/f1/` and the player ratings at `/rating/`. It is kept out of search results.

Both are TanStack Start apps, prerendered and served as Workers static assets.

## Development

- `bun run dev:h-takahara` (port 3101) and `bun run dev:hiroaki222` (port 3102)
- `bun run test`, `bun run build`, then `bun run typecheck`. The build generates the route tree that the type check reads.
- `bunx @dotenvx/dotenvx run -- bun install`: the design system is a private package, and `.env` holds its token encrypted. The key is in `.env.keys`, which is not committed, or in `DOTENV_PRIVATE_KEY`.
