# PocketMath

A Greek tax calculator for employees, sole proprietors, mplokaki workers,
single-member IKE owners and general partners of an E.E. with one limited
partner. The comparison opens with the offer and optional shared expenses.
It starts from a full-year, first-opening scenario and offers E.E. as an option.

## Development

Install Node.js 26 (the version in `.nvmrc`) and pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev           # http://localhost:3000/pocketmath
pnpm check         # Types, lint, formatting, unit tests and the production build
pnpm test:e2e      # Browser and accessibility tests on Apple screen sizes, after `pnpm build`
pnpm preview       # Serves the built site as GitHub Pages does
pnpm assets        # Redraws the PNG icons and the social image
```

The first browser test run needs `pnpm exec playwright install webkit chromium`.
Headless WebKit does not draw the glass blur, so check that in Safari or Chrome.

## Structure

- `src/features/*`: one folder for each work type, the comparison, navigation and privacy. Fields, calculation, inputs, breakdown and tests sit together.
- `src/shared`: fields, UI, number parsing and formatting that several features use
- `src/lib/tax`: the tax rules, explained in `docs/tax-formulas.md`
- `src/app`: routes, page metadata and the design tokens in `globals.css`
- `src/i18n`: Greek and English texts. The address sets the language: Greek at `/`, English at `/en`

To add a work type, give it a folder with a hook that returns a `ModeView`, then list it in
`features/calculator/mode.ts` and `calculator-page.tsx`.

## Dependencies

`pnpm-workspace.yaml` holds the supply-chain policy: exact versions, a seven-day wait for new
releases and no install scripts. Do not bypass it to make an upgrade pass. Dependabot updates the
pinned workflow actions, and a weekly workflow checks for known vulnerabilities.

## Security and privacy

Calculations run in the browser. There is no backend and no analytics; only the language and theme
are stored, on the device. `pnpm build` adds the hashes of each page's inline scripts to its content
security policy. GitHub Pages cannot send custom headers, so the policy is a `<meta>` tag and cannot
stop other sites from embedding the page.
