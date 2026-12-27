# PocketMath

**[Open the calculator](https://tsatsarisg.github.io/pocketmath/)** · [in English](https://tsatsarisg.github.io/pocketmath/en)

A Greek tax calculator for employees, sole proprietors, mplokaki workers,
single-member IKE owners and general partners of an E.E. with one limited
partner. Both pages need one amount for an answer. Everything else starts from
common answers, under "Adjust the estimate". The comparison ranks all five work
types and starts from the amount in the calculator, in a full first year.

This is a personal project, made for learning and published on GitHub Pages.

## Development

Install Node.js 26 (the version in `.nvmrc`) and pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev           # http://localhost:3000/pocketmath
pnpm check         # Types, lint, formatting, unit tests and the production build
pnpm test:e2e      # Browser and accessibility tests on Apple screen sizes, after `pnpm build`
pnpm preview       # Serves the built site as GitHub Pages does
```

The first browser test run needs `pnpm exec playwright install webkit chromium`.
Headless WebKit does not draw the glass blur, so check that in Safari or Chrome.

## Structure

- `src/app`: routes, the document around every page (`site-shell.tsx`), and the design tokens and component styles in `globals.css`
- `src/site`: what all pages share: header with the language and appearance controls, footer, the 404 page, the page list with its titles and the site address
- `src/features`: one folder for each work type, the calculator, the comparison and the privacy page
- `src/tax`: the tax rules, explained in [`docs/tax-formulas.md`](docs/tax-formulas.md). It knows nothing about React or the pages
- `src/shared`: the form setup ([TanStack Form](https://tanstack.com/form/latest)), fields and controls ([UI SDK](https://ui-sdk.dev/docs)), number parsing and formatting that several features use
- `src/i18n`: Greek and English texts. The address sets the language: Greek at `/`, English at `/en`
- `e2e`: browser tests of the built site, with their Playwright config
- `scripts`: TypeScript that Node runs directly, for the build and the preview

Unit tests sit next to the code they test.

For a new tax year, start with `src/tax/constants.ts`: it holds every amount and rate set by law, and the
texts take them from there. Then look for the old year in the texts, `site/pages.ts` and the tests. The
social image, `public/og-image.png`, also shows the year and is edited by hand.

To add a work type, give it a folder with a hook that returns a `ModeView`, then list it in
`features/calculator/mode.ts` and `calculator-page.tsx`.

## Dependencies

`pnpm-workspace.yaml` holds the supply-chain policy: exact versions, a seven-day wait for new
releases and no install scripts. Do not bypass it to make an upgrade pass. Dependabot updates the
pinned workflow actions, and a weekly workflow checks for known vulnerabilities.

## Security and privacy

Calculations run in the browser. There is no backend and no analytics; only the language and the
chosen appearance are stored, on the device. What someone types is kept in memory while they move between pages, and a reload clears it. `pnpm build` adds the hashes of each page's inline scripts to its content
security policy. [SECURITY.md](.github/SECURITY.md) has the details, the known limits and how to report a problem.

## License

The code is public to read, but it is not open source: all rights are reserved. See [LICENSE](LICENSE).
The libraries in the site keep their own licenses, which `pnpm build` collects in `third-party-licenses.txt`.
Outside contributions are not accepted. To report a security problem, see [SECURITY.md](.github/SECURITY.md).
