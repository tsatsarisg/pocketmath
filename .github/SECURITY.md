# Security

## Report a vulnerability

Please report it privately through
[GitHub's form](https://github.com/tsatsarisg/pocketmath/security/advisories/new), not in a public issue.
Say which page is affected, how to repeat the problem and what it allows. Leave out personal tax details.

Only the version at https://tsatsarisg.github.io/pocketmath/ is supported.

## What protects the site

- **No data to steal.** There is no backend, account or analytics. Amounts stay in the page's memory, and only the language and the chosen appearance are stored, on the device.
- **Injection:** React escapes all texts. The content security policy allows only the site's own files and the inline scripts whose hashes `pnpm build` adds. Tests fail when a page breaks the policy.
- **Dependencies:** exact versions, a lockfile, a seven-day wait for new releases, no install scripts, registry signature checks and a weekly audit.
- **Workflows:** actions are pinned to a commit, tokens are read-only, and only the deployment job can publish the site.

## Known limits

GitHub Pages cannot send custom headers. The policy is therefore a `<meta>` tag, which cannot stop other
sites from embedding the page in a frame. Inline `style` attributes are allowed, because React sets them.
