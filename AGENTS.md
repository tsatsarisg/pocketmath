# PocketMath

A static Next.js site on GitHub Pages at https://tsatsarisg.github.io/pocketmath/. See `README.md` for the structure and commands.

- Keep calculations in pure functions, apart from the React hooks. Tax rules live only in `src/tax`; update `docs/tax-formulas.md` with them.
- Amounts and rates set by law live only in `src/tax/constants.ts`. Texts take them as values, such as `{{rate}}`.
- Read what is typed in a number field only through `src/shared/parse.ts`. The tax code trusts the numbers it gets.
- Glass is only for what floats: the header on wide screens, the phone tab bar and the lens. Content sits on solid cards.
- Put the answer first: the one amount it needs, the answer, then the details, closed and with their usual answers.
- Style components with plain CSS classes in `globals.css`. Use Tailwind utilities only to place things: grids, gaps and margins.
- Build forms with TanStack Form, through `useAppForm`, `withForm` and `withFieldGroup` from `src/shared/form.ts`. Build controls with UI SDK (`@ui-sdk/react`), whose guides are in `node_modules/@ui-sdk/react/docs`.
- Add every text in Greek and English, and every page under both `app/(el)` and `app/(en)/en`, and `site/pages.ts`, which the sitemap is made from.
- Write TypeScript only, also for scripts. Node runs them directly, so imports there need the `.ts` ending.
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
