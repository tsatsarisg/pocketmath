# PocketMath

A static Next.js site on GitHub Pages at https://tsatsarisg.github.io/pocketmath/. See `README.md` for the structure and commands.

- Keep calculations in pure functions, apart from the React hooks. Tax rules live only in `src/lib/tax`; update `docs/tax-formulas.md` with them.
- Import Zod from `src/lib/tax/zod.ts`, which turns off `eval` for the security policy.
- Glass is only for what floats: the header, the phone tab bar and the lens. Content sits on solid cards.
- Use native form controls. Add every text in Greek and English, and every page under both `app/(el)` and `app/(en)/en`, `shared/pages.ts` and `public/sitemap.xml`.
- Run `pnpm check` and `pnpm test:e2e` before finishing. Keep dependencies pinned to exact versions.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
