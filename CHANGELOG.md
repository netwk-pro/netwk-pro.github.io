<!-- =====================================================================
CHANGELOG.md

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
====================================================================== -->

# Changelog

<!-- markdownlint-disable MD024 -->

<!-- Use sections: Added, Changed, Deprecated, Removed, Fixed, Security -->

All notable changes to this project will be documented in this file.

This project follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Version numbers use a **SemVer-inspired** `MAJOR.MINOR.PATCH` format, with
version increments reflecting both user-visible and operational impact.

---

## [Unreleased]

---

## [1.33.1] - 2027-01-02

### Added

- Added `@mmdjamali/sveltelens` `^0.1.0` as a dev dependency. It records
  requests, logs, and errors while the dev server runs, and shows them at
  `/__sveltelens`. It is connected through a Vite plugin in `vite.config.js` and
  through `handle` and `handleError` in `src/hooks.server.js`. The plugin loads
  only with the dev server. The hooks are also part of production builds, where
  they pass requests through without recording anything.
- Enabled the `modern-web-guidance` plugin in `.claude/settings.json`, and
  turned on automatic updates for the Svelte and Google Chrome plugin
  marketplaces.
- Added `.mwgrc`, which turns off telemetry for Modern Web Guidance.
- Added copyright headers to the `THIRD_PARTY_NOTICES.md` files in
  `.agents/skills/` and `.claude/skills/`.
- Added a unit test that fails if a route using `RedirectPage` does not include
  `noindex, nofollow` in its server-rendered HTML.

### Changed

- Converted the remaining legacy Svelte components, including the root layout,
  to Svelte 5 syntax (`$props`, `$state`, `$derived`, snippets, and `onclick`).
  `npm run check` no longer reports the 17 deprecation warnings noted in
  `v1.33.0`.
- `CodeBlock` now takes its content as children instead of a `text` prop.
- The `twitter:creator` meta tag is now `@ScottGLopez` (was `@NetEng_Pro`).
  `twitter:site` is unchanged.
- `README.md` setup steps now use `npm install` instead of `npm ci`.
- `CLAUDE.md` and `.claude/rules/svelte.md` now refer to the Svelte plugin as
  well as the MCP server.
- Made minor wording, comment, and formatting corrections in `README.md`,
  `bootstrap.local.sh`, `jsconfig.template.jsonc`, `src/app.html`, and
  `src/lib/data/fossData.js`, and added new terms to `cspell.json`.
- Bumped project version to `v1.33.1`.

### Removed

- Removed the Keep Android Open banner from the site layout, now that its
  deadline has passed. The component and its styles are still in the repository.
- Removed the duplicate `noindex, nofollow` robots meta tag from `RedirectPage`.
  The redirect routes each set their own.
- Removed the `alt` prop from `Logo`. The logo's alt text is now always the
  company name.
- Removed `esModuleInterop` from `jsconfig.template.jsonc`, to match
  `jsconfig.json`.
- Removed the unused `src/lib/components/ui/` placeholder folder.

---

## [1.33.0] - 2027-01-01

### Added

- Pages with a Markdown version now link to it with
  `<link rel="alternate" type="text/markdown">`, and to `/llms.txt` with
  `<link rel="describedby">`. Routes opt in with `markdown: true` in
  `src/lib/meta.js`. A unit test fails if those flags and the
  `static/**/index.md` files do not match.
- Added Markdown versions of nine pages, served as `index.md` under each route:
  home, `/about`, `/foss`, `/legal`, `/pgp`, `/privacy`, `/privacy-dashboard`,
  `/terms-conditions`, and `/terms-of-use`.
- Added `/llms.txt`, an index of the site's Markdown pages, licenses, and
  `.well-known` files, and `/llms-ctx.txt`, which combines the page content into
  one file.
- Added a `Content-Signal` line to `robots.txt` that allows search indexing, AI
  input, and AI training (`ai-train=yes, search=yes, ai-input=yes`).
- Added temporary redirects in `vercel.json` from `/terms` and `/terms/*` to
  `/terms-of-use`.
- Added `static/img/logo-web.png`, which gives the Markdown pages a stable logo
  URL.
- Added unit tests for the `?nosw` service worker bypass, covering
  `static/disableSw.js` and `registerServiceWorker()`.
- Added unit tests for the `/pgp/[key]` endpoint, and a list of the public key
  files (`src/lib/data/pgpKeyFiles.js`). A test fails if that list and the files
  in `src/lib/pgp/` differ.
- Added E2E tests for the Markdown links, including after client-side navigation
  and on routes that have no Markdown version.
- Added a Socket Security Scan workflow (`.github/workflows/socket.yml`). It
  runs on pull requests, pushes to `master`, and manual dispatch, and needs the
  `SOCKET_API_TOKEN` secret and the `SOCKET_ORG_SLUG` variable. It skips pull
  requests from forks, which cannot read secrets.
- Added third-party agent skills for Git commits, Playwright, SEO audits, and
  modern web practices to `.claude/skills/`. Codex and other agents have copies
  of all the skills, including the Svelte ones, in `.agents/skills/`. Sources
  and licenses are in each folder's `THIRD_PARTY_NOTICES.md`, which replaces
  `.claude/skills/LICENSE`. `skills-lock.json` records the installed skills.
- Added `.claude/rules/svelte.md`, which applies the Svelte MCP instructions to
  Svelte files, and enabled the `frontend-design` plugin in
  `.claude/settings.json`.
- Added `@types/jsdom` `^30.0.0` as a dev dependency.

### Fixed

- The Keep Android Open banner is now hidden once its countdown expires, instead
  of reading "in now". The deadline is pinned to `2027-01-01T00:00:00Z`, so the
  server and every browser use the same cutoff.
- `?nosw` now has to be an actual query parameter. Before, `disableSw.js` and
  `registerServiceWorker()` matched `nosw` anywhere in the query string, so a
  URL such as `?ref=nosw` also unregistered the service worker and cleared its
  caches.
- `lhci assert` in the Lighthouse workflow now runs the resource budgets in
  `budget.json`. Before, `.lighthouserc.cjs` set `assert.preset` to `'none'`,
  which LHCI does not accept, so the step failed on every run with "Invalid
  values: Argument: preset". `continue-on-error` hid the failure. The budget was
  also never applied, because LHCI ignores the `budgetPath` option it was
  passed. The config now uses `assert.budgetsFile: 'budget.json'` on its own,
  since LHCI rejects budgets combined with `preset` or `assertions`. The step is
  still non-blocking, but it can now report budget failures. The budgets, the
  collected URL, and the upload settings are unchanged.
- Fixed a broken link in the `svelte-core-bestpractices` agent skill
  (`references/bind.md`).
- `npm run check` no longer reports a type error in `src/lib/utils/purify.js`.
  The error appeared with `jsdom` `31.3.0`, which ships no type definitions, and
  `@types/jsdom` now supplies them. The `DOMPurifyInstance` typedef also uses
  DOMPurify's exported type directly. Runtime behavior is unchanged.

### Changed

- **Node.js `>=26 <27` is now required** (was `>=24.15.0 <27`). Node.js 24 is no
  longer supported. `.nvmrc` and `.node-version` now pin `26.15.1` (was
  `26.13.1`).
- The home page title now starts with the brand: "Network Pro™ — Security,
  Networking, Privacy".
- The Mastodon link now points to `https://infosec.exchange/@networkpro` (was
  `https://noc.social/@NetEng_Pro`).
- The redirect pages `/consultation`, `/contact`, `/links`, `/posts`, and
  `/privacy-rights` now have a `noindex, nofollow` robots meta tag. `robots.txt`
  no longer blocks them, so crawlers can read the tag.
- `robots.txt` rules for paths such as `/api`, `/status`, and `/build` now match
  only that path and anything below it, not every path that starts with the same
  text.
- `sitemap.xml` now lists the Markdown pages, `llms.txt`, `llms-ctx.txt`, and
  the other formats of the license files. It no longer lists
  `/.well-known/webfinger`.
- Reduced `src/lib/img/favicon.svg` from about 250 KB to 101 KB.
- `disableSw.js` now loads with `defer`, so it no longer blocks rendering.
  `?nosw` still works if the application starts first, because
  `registerServiceWorker()` also checks the URL.
- Replaced the unmaintained `npm-run-all` (`^4.1.5`) dev dependency with its
  maintained fork `npm-run-all2` pinned at `9.1.0`. It ships the same
  `npm-run-all`, `run-s`, and `run-p` binaries and CLI flags, so the `checkout`
  and `lint:all` scripts are unchanged. Its supported Node range
  (`^22.22.2 || ^24.15.0 || >=26.0.0`) covers this project's `engines`.
- GitHub Actions workflows now run on `ubuntu-26.04` (was `ubuntu-24.04`).
- Prettier now uses double quotes, wraps Markdown prose at the print width
  (except in `.github/`), and uses CSS whitespace rules for HTML. The repository
  was reformatted to match, which accounts for most of the changed lines in this
  release.
- Markdownlint now limits lines to 100 characters, except in tables, and allows
  repeated headings in different sections. Markdownlint, Prettier, and cspell
  skip the agent skill folders.
- `AGENTS.md` and `CLAUDE.md` now name Firecrawl as the first choice for
  documentation lookup, with Context7 as the fallback. Both files and
  `.claude/README.md` also describe the agent skills.
- `.github/ACTIONS.md` now lists the Socket workflow, its secret and variable,
  Socket Firewall, and the new runner image.
- `README.md` now describes the deferred `disableSw.js` and the `nosw` query
  parameter check.
- Updated the Node.js requirement in `README.md` and `CLAUDE.md`, and the
  SvelteKit version in the `generator` meta tag in `src/app.html` (`3.4.1` →
  `3.7.1`).
- `package.json`: changed the `author` name to Scott Lopez and added an `entry`
  field. The `upgrade` and `check:updates` scripts now take their output format
  from `.ncurc.cjs`, which no longer prints the table layout.
- Updated the ESLint and Stylelint paths and options in `.vscode/settings.json`.
  The ESLint task now also covers JSON files.
- Bumped project version to `v1.33.0`.
- Svelte `5.62.0` and later warn about legacy component syntax, so
  `npm run check` now reports 17 deprecation warnings in 12 components. They do
  not fail the check, and the components still work.
- Updated dependencies:
  - `@eslint/json` `^2.1.1` → `^2.1.2`
  - `@lhci/cli` `^0.16.1` → `^0.18.0`
  - `@playwright/test` `^1.65.1` → `^1.66.1`
  - `@sveltejs/adapter-netlify` `^7.1.0` → `^7.1.2`
  - `@sveltejs/adapter-vercel` `^7.0.5` → `^7.0.6`
  - `@sveltejs/kit` `3.4.1` → `3.7.1`
  - `@sveltejs/vite-plugin-svelte` `^7.3.2` → `^7.4.0`
  - `browserslist` `^4.29.6` → `^4.30.0`
  - `dompurify` `^3.5.0` → `^3.5.3`
  - `eslint` `10.16.0` → `10.17.0`
  - `eslint-config-prettier` `^10.1.9` → `^10.3.0`
  - `eslint-plugin-jsdoc` `^65.6.0` → `^65.12.1`
  - `eslint-plugin-svelte` `^3.24.1` → `^3.26.0`
  - `globals` `^17.14.0` → `^17.15.1`
  - `globby` `^16.2.4` → `^17.0.0`
  - `jsdom` `31.0.1` → `31.3.0`
  - `markdownlint-cli2` `0.24.2` → `0.25.0`
  - `playwright` `^1.65.1` → `^1.66.1`
  - `postcss` `^8.5.34` → `^8.5.35`
  - `prettier` `3.10.1` → `3.10.3`
  - `stylelint` `^18.1.0` → `^18.3.0`
  - `svelte` `5.59.2` → `5.64.0`
  - `svelte-check` `^4.7.8` → `^4.8.2`
  - `vite` `^8.4.0` → `^8.4.6`
  - `katex` override `^0.18.11` → `^0.19.0`

### Removed

- Removed the `allowScripts` entry for `simple-git-hooks` from `package.json`.
- Removed the `@vercel/nft` and `brace-expansion@1` overrides from
  `package.json`. `@vercel/nft` still resolves to `1.11.15`, and
  `brace-expansion` 1.x is no longer installed.
- Removed `esModuleInterop` from `jsconfig.json`.

### Security

- Cleared 10 `npm audit` findings (5 high, 5 moderate) in development and build
  dependencies. New `overrides` move `domutils` to `^4.1.2`, `glob` to
  `^15.0.21`, and `tar` to `^8.2.4`, and the lockfile updates `minimatch` to
  `11.0.33` and `@isaacs/nonrecursive-glob-match` to `1.1.15`. Each override is
  a newer major version than its parent package declares, so remove it once the
  parent catches up.
- GitHub Actions workflows now route most npm and npx commands through Socket
  Firewall (`sfw`), which checks packages as they are downloaded. Lighthouse
  collection does not use it, because its proxy could skew the results.
- Pinned `actions/checkout`, `actions/setup-node`, `actions/upload-artifact`,
  `actions/download-artifact`, `actions/github-script`, and
  `gitleaks/gitleaks-action` to commit SHAs in the existing workflows.
- Removed the nested `cross-spawn` `6.0.6` that came in through `npm-run-all`
  (critical `npm audit` finding).
- Updated the shared `cross-spawn` in the lockfile from `7.0.6` to `7.1.2`
  (within the existing `^7.0.6` ranges of `eslint` and `npm-run-all2`) to clear
  GHSA-ghv9-86vm-4v8m, GHSA-m6qr-m48x-3xhh, and GHSA-w3gc-668g-rf8f.

---

## [1.32.3] - 2026-11-29

### Added

- Added a tracking-preference reminder banner (`TrackingReminderBanner.svelte`).
  The root layout shows it at the top of every page while a manual tracking
  preference is due for review: older than 180 days, or stored without a
  timestamp. It links to `/privacy-dashboard#tracking` and changes nothing
  itself. Ignoring it leaves tracking exactly as it was. Default settings and
  DNT/GPC alone never trigger it.
  - It is a labeled `<aside>` landmark with no buttons, no dialog, and no focus
    changes. `+layout.svelte` renders it below the Keep Android Open banner
    while `$showReminder` is true.
  - It is exported from `src/lib/components/index.js`.
  - Its styles (`.tracking-reminder`, `.tracking-reminder__link`) are in a "From
    TrackingReminderBanner.svelte" block in `src/lib/styles/css/default.css`,
    and the bundled `src/lib/styles/global.min.css` was regenerated. The bundle
    changed only by those two rules.
- Added a "Confirm my current choice" button to the Privacy Dashboard, shown
  when a manual opt-in or opt-out exists. It reaffirms the current choice with
  the existing `setOptIn()` or `setOptOut()`, which renew the preference cookie
  and `tracking_consent_timestamp`. The preference, tracking status, analytics
  eligibility, and Matomo opt-out state are unchanged. A polite live region
  announces "Your tracking preference has been confirmed." The message clears
  when either tracking checkbox is changed.
- Added unit tests:
  - `tests/unit/client/lib/stores/trackingPreferences.test.js` covers the
    reminder for manual opt-in and opt-out, the 180-day threshold (179 and 181
    days), missing timestamps, default settings, and DNT/GPC. It also covers
    confirming, changing, and clearing a preference.
  - `tests/unit/client/lib/TrackingReminderBanner.test.js` covers the banner's
    landmark, its link, and that it has no controls.
  - `tests/unit/client/lib/PrivacyDashboard.test.js` covers the confirm button.
  - The tests in `tests/unit/client/lib/stores/posthog.test.js` now also check
    that `showReminder` follows the reminder, including where analytics do not
    load, and stops following it after a reset. They also check that reaffirming
    a preference queues no Matomo commands.
- Added JSON linting with the `@eslint/json` plugin. `eslint.config.mjs` checks
  `.json` files with `json/recommended`, and `.jsonc` files in JSONC mode with
  trailing commas allowed. `package.json` is no longer in the global ignores.
  The `lint` and `lint:fix` scripts add `.json` and `.jsonc` to `--ext`. All
  JSON files currently pass.
- Added `scripts/listDevices.js` and the `npm run devices` script. It prints the
  names of Playwright's device profiles and writes them as JSON to
  `devices-list.json` in the project root. The path is resolved from the
  script's own location, so the file is written there whichever directory the
  script is run from, and never outside the project.

### Changed

- `eslint.config.mjs` now exports through `defineConfig()` from `eslint/config`.
  ESLint's core `recommended` config and `eslint-plugin-svelte`'s `recommended`
  and `prettier` configs are now applied with `extends` to `.js`, `.cjs`,
  `.mjs`, and `.svelte` files only, so JavaScript rules do not run on JSON
  files. JavaScript and Svelte files get the same rules, plugins, and parsers as
  before.
- `eslint.config.mjs` now also ignores everything `.gitignore` lists, through
  `includeIgnoreFile()` from `eslint/config`, so generated and local files such
  as `reports/`, `devices-list.json`, and `scripts/multipleBundleCss.js` are no
  longer linted. The existing global ignores are unchanged.
- `package.json`: removed the `url` field from `author`, and moved `homepage`
  after `repository`. The `lint:md` script now runs `markdownlint-cli2` directly
  instead of through `npx`.
- The Playwright `Mobile Chrome` project now uses the `Pixel 10` device profile
  (was `Pixel 7`).
- Removed `list-devices.js` from `.gitignore`. `devices-list.json` is still
  ignored.
- `CLAUDE.md` now describes `showReminder` as following `remindUserToReconsent`,
  rendered by `TrackingReminderBanner` and cleared by the Privacy Dashboard's
  confirm button.
- Updated the `@updated` JSDoc date to 2026-11-28 in `src/lib/images.js` and
  `src/lib/index.js`. No code changed in either file.
- Bumped project to v1.32.3.
- Updated dependencies:
  - Added `@eslint/json` `^2.1.1` (dev)

### Fixed

- The analytics re-consent reminder is now shown (see Known Issues in 1.32.2).
  `showReminder` in `src/lib/stores/posthog.js` now follows
  `remindUserToReconsent` after `initPostHog()` instead of reading it once, so
  the reminder disappears as soon as a preference is confirmed, changed, or
  cleared. The test-only `_resetPostHog()` also removes that subscription, and
  the `showReminder` JSDoc now describes the 180-day, manual-preference
  behavior. The TODO and the scoped `no-unused-vars` suppression were removed
  from `src/routes/+layout.svelte`. The reminder threshold, cookie names and
  lifetimes, DNT/GPC handling, and Matomo integration are unchanged.

---

## [1.32.2] - 2026-11-28

### Changed

- `eslint.config.mjs` now applies ESLint's core `recommended` config to every
  linted file, including `.svelte` files. It also applies
  `eslint-plugin-svelte`'s `recommended` and `prettier` configs as complete flat
  configs instead of copying only their rules, so the plugin's parser setup and
  recommended Svelte and SvelteKit rules run. The direct `svelte-eslint-parser`
  import is no longer needed.
- Added temporary, file-specific overrides in `eslint.config.mjs` for the
  existing `svelte/no-navigation-without-resolve` and `svelte/require-each-key`
  violations that the plugin's recommended config surfaced. Only the listed
  files are exempt, and every other file is still checked. Remove each entry as
  its file is fixed.
- Removed unused imports, variables, and destructured properties flagged by
  `no-unused-vars` in `MetaTags.svelte`, `FossItemContent.svelte`,
  `Footer.svelte`, `HomeContent.svelte`, and `PGPContent.svelte`. Rendered
  output is unchanged. `shouldShowReminder` in `+layout.svelte` is kept with a
  single-line suppression (see Known Issues).
- The publish workflows (`build-and-publish.yml`, `publish-test.yml`, and the
  `publish.template.yml` template, now `v1.1.2`) no longer cancel a run in
  progress. A new run waits until the current one finishes, and
  `publish-test.yml` uses its own `publish-test` concurrency group, so a test
  run can no longer cancel a release.
- The publish jobs no longer run `npm ci`, configure a Git identity, or use the
  `setup-node` npm cache. The GPR jobs set the scoped package name with
  `npm pkg set` instead of `sed`, and the version checks quote the package
  specifier. The live workflow and the template validate the package contents
  with `npm pack --dry-run --ignore-scripts` before publishing. The test
  workflow's dry runs use the same flags as the live publish, and its npmjs dry
  run logs verbosely. The GPR version check in the test workflow and the
  template now authenticates with `GITHUB_TOKEN`.
- `package.json` now names Network Pro Strategies as the author and adds a
  `support` field with the support email, issues, and source URLs. The `bugs`
  field moved after `author`, and its URL is unchanged.
- Added `metacharacter`, `prerendering`, and `vercel` to the `cspell.json` word
  list.
- `CLAUDE.md` no longer lists prerender error handling among the
  `config/sveltekit.js` options. Its prerendering note now points to the
  `export const prerender` options in the route files.
- Bumped project to v1.32.2.
- Updated dependencies:
  - `autoprefixer` `^10.7.0` → `^10.7.1`
  - `eslint-config-prettier` `^10.1.8` → `^10.1.9`
  - `postcss` `^8.5.33` → `^8.5.34`
  - `eslint` `10.15.0` → `10.16.0`
  - `eslint-plugin-jsdoc` `^65.5.5` → `^65.6.0`
  - `svelte-eslint-parser` `^1.12.0` → `^1.13.0`
  - `vite` `^8.3.8` → `^8.4.0`

### Removed

- Removed the `src/routes/...404` route. SvelteKit served it at the literal URL
  `/...404` rather than as a catch-all. `+error.svelte` already renders every
  404, and nonexistent URLs, including `/...404`, return HTTP 404 with that
  page.
- Removed the `prerender.handleHttpError` override from `config/sveltekit.js`.
  It only allowed prerender errors for `/...404`. All prerender HTTP errors now
  fail the build under SvelteKit's default handling, which the override already
  did for every other path.
- Removed the unused `ServicesContent` page component and its export from
  `src/lib/pages/index.js`. No route rendered it.
- Removed the `ServiceSummaryTable` component and its export from
  `src/lib/components/index.js`. Its only consumer was `ServicesContent`.

### Fixed

- The JSDoc lint step in the publish workflows now reports the result of
  `npm run lint:jsdoc` from the step outcome. Before, it counted every non-empty
  line of output, including npm's script banner, so it always reported
  violations, even on a clean run. The step stays non-blocking, and its output
  is still uploaded when it fails.
- Public PGP keys are now served as `application/pgp-keys`, the type RFC 3156
  assigns to public keys. Before, the copies in `static/pgp/` were served at the
  same URLs ahead of the `/pgp/[key]` endpoint, so the host sent its default
  `application/pgp-signature`, and Safari saved the keys as `.sig`. The four
  `.asc` files moved, unchanged, from `static/pgp/` to `src/lib/pgp/`.
  - The endpoint now reads the keys from `src/lib/pgp/` and sets
    `prerender = false`, so the build never writes them out as static files.
  - Public URLs (`/pgp/<file name>`), links, file names, key contents, and
    fingerprints are unchanged.
  - The endpoint also sends `Access-Control-Allow-Origin: *` and
    `Cache-Control: public, max-age=0, must-revalidate`, matching the previous
    static responses. Responses now use `Content-Disposition: attachment` (was
    `inline`) and the site's security headers. They no longer include `ETag`,
    `Last-Modified`, or `Accept-Ranges`.

### Security

- `scripts/openReport.js` no longer passes CLI input to a shell. The target
  argument must be `client` or `server` before any path is built, and the
  platform opener (`explorer.exe`, `open`, or `xdg-open`) runs through `spawn()`
  with an argument array instead of `exec()`. This removes the shell
  metacharacter injection and path traversal flagged by Socket.dev. The script
  also reports a clear error when the coverage report has not been generated.
- The publish jobs no longer install project dependencies, and they run the npm
  upgrade, `npm pack`, and `npm publish` with `--ignore-scripts`. No dependency
  or project lifecycle script runs in a job that holds the npm OIDC publish
  permission (`id-token: write`) or the GitHub Packages token.
- `publish-test.yml` now requests `packages: read` instead of `packages: write`,
  because it only performs dry runs.

### Known Issues

- Consent management: the analytics re-consent reminder is not connected to the
  user interface. `showReminder` in `src/lib/stores/posthog.js` becomes `true`
  when the stored consent is older than 6 months or has no timestamp, but no
  component reads it. `src/routes/+layout.svelte` assigns it to
  `shouldShowReminder` and never uses that value, so users are never prompted to
  renew consent. This has been the case since the reactive stores were
  introduced (bc69c60). The declaration is kept, with a TODO and a scoped
  `no-unused-vars` suppression, until the reminder is implemented. Resolved in
  [1.32.3]; see Fixed.

---

## [1.32.1] - 2026-11-27

### Changed

- `.claude/settings.json` now registers the `sveltejs/ai-tools` marketplace
  (`extraKnownMarketplaces`), so contributors who trust the project can install
  the `svelte@svelte` plugin it enables. The plugin provides the Svelte MCP
  server for Claude Code.
- `.claude/README.md` now describes the plugin as the source of the Svelte MCP
  server and links Svelte's local setup guide for other agents. It also gains
  the project copyright, trademark, and license footer, uses `©` in the skills
  attribution, and refers to the "appropriate" (previously "proper") use of the
  tools.
- The `clean` and `repair` npm scripts now reinstall dependencies with
  `npm install` instead of `npm ci`.
- Removed the inline `<span style="font-size: 12px; text-align: center;">`
  wrapper from the copyright footers in `README.md` and `src/lib/README.md`. The
  `src/lib/README.md` footer now names Network Pro Strategies, LLC.
- Added `katex` and `prerender` to the `cspell.json` word list.
- Bumped project version to `v1.32.1`.

### Removed

- Removed `.mcp.json`. Its Svelte MCP server duplicated the one provided by the
  `svelte@svelte` plugin, and its `cmd /c` command only worked on Windows.
- Removed the `esbuild@0.25.12` and `esbuild@0.28.2` entries from `allowScripts`
  in `package.json`. `esbuild` is not installed in the dependency tree.

### Fixed

- `README.md` now states that CI workflows use Node.js 26 (it said Node.js 24),
  and spells "analyze" consistently.

---

## [1.32.0] - 2026-11-26

### Added

- Added `.github/ACTIONS.md`, an inventory of the actions, reusable workflows,
  tools, Node.js versions, external services, and runner images used by the
  GitHub Actions workflows.
- Added project-scoped Svelte AI tooling for Claude Code and compatible agents:
  `.claude/settings.json` enables the `svelte@svelte` plugin, and
  `.claude/README.md` documents the tooling with attribution and a disclaimer.
  The bundled skills' MIT license from `sveltejs/ai-tools` is now included in
  `.claude/skills/LICENSE`.
- Added `npm run check:sw`, which type-checks the service worker project.
  `npm run check` and `npm run type-check` now run it as well.
- Added regression tests for build-time environment resolution
  (`tests/unit/server/config/env.test.js`), CSP selection
  (`tests/unit/server/config/csp.test.js`), the server and client `handleError`
  hooks, `+error.svelte`, pageview tracking (`initAnalytics.test.js`), and the
  Matomo consent mirror (`tests/unit/client/lib/stores/posthog.test.js`).
  Service worker registration tests now cover module registration,
  unsupported-browser fallback, and client-navigation caching.

### Changed

- Migrated to SvelteKit 3. Project configuration moved from `svelte.config.js`
  into the `sveltekit()` Vite plugin (`vite.config.js` with `config/env.js`,
  `config/csp.js`, and `config/sveltekit.js`). `$lib` imports were replaced by
  the `#lib` package subpath import, and `$app/stores`, `$app/environment`,
  `base` from `$app/paths`, and `$service-worker` were replaced by their
  SvelteKit 3 equivalents.
- Moved the service worker to `src/service-worker/index.js` with its own strict
  TypeScript project (checked by `npm run check:sw`) and registered it as an ES
  module.
- Restored the previous environment precedence for CSP selection
  (`PUBLIC_ENV_MODE`, `MODE`, Vite mode, then `production`). `ENV_MODE` is
  diagnostic only and can no longer downgrade an audit build to report-only.
- Disabled SvelteKit 3's hourly version polling (`version.pollInterval: 0`) to
  keep the existing service worker update flow.
- Updated the server and client `handleError` hooks for SvelteKit 3's error
  kinds. Unexpected errors remain logged and sanitized.
- Build diagnostics are now logged only for the primary configuration pass, so
  audit and codex builds no longer report `production` from SvelteKit's
  post-build worker passes. The banner also shows `MODE` and the resolved
  environment, and the audit notice now follows the resolved environment instead
  of `ENV_MODE`.
- Added JSDoc to the Vite configuration function in `vite.config.js`.
- `jsconfig.json` now extends `$app/tsconfig` (previously
  `./.svelte-kit/tsconfig.json`), includes `config/`, and excludes the service
  worker, which has its own TypeScript project.
- Removed redundant `target="_self"` attributes from internal links so SvelteKit
  handles them with client-side routing.
- Updated `engines` in `package.json` to accept Node.js `>=24.15.0 <27`
  (previously `<25`) and npm `>=11 <13` (previously `>=10.0.0`), and updated
  `.nvmrc` and `.node-version` from `24.20.0` to `26.13.1`.
- Updated the Vercel adapter runtime from `nodejs24.x` to `nodejs26.x`.
- The Vitest client and server configurations now pass a fixed `test`
  environment to the shared SvelteKit configuration, so inherited
  `PUBLIC_ENV_MODE` or `MODE` values cannot change the configuration under test.
- Markdownlint and Prettier now check `.claude/` (excluding the third-party
  `.claude/skills/` and the local `.claude/settings.local.json`).
- Updated the `generator` meta tag in `src/app.html` to `SvelteKit 3.4.1`.
- Updated GitHub Actions workflows (CI, audit deploy, Lighthouse, metadata
  check, Playwright, lockfile validation, and publishing):
  - Node.js `24` → `26`
  - npm `12.0.2` → `12.2.3`
  - `actions/download-artifact` `v7` → `v8` in `publish-test.yml`
  - Bumped `templates/publish.template.yml` to `v1.1.1`.
- Updated the bundled `svelte-code-writer` and `svelte-core-bestpractices`
  skills from `sveltejs/ai-tools`, renaming the `$inspect.md`, `@attach.md`, and
  `@render.md` references to `inspect.md`, `attach.md`, and `render.md`.
- Updated `README.md`, `CLAUDE.md`, `AGENTS.md`, `src/lib/README.md`, and
  `jsconfig.template.jsonc` for SvelteKit 3: the new configuration and service
  worker locations, `#lib` imports, Node.js and npm requirements, CSP and
  environment selection, and analytics consent behavior. `CLAUDE.md` now refers
  to "agents" rather than Claude Code in its Context7 guidance.
- Removed the obsolete `Disallow: /service-worker.d.ts` rule from
  `static/robots.txt`.
- Added `pozil` to the `cspell.json` word list.
- Corrected the bundled `svelte-core-bestpractices` skill to place
  `compilerOptions.experimental.async` in the `sveltekit()` plugin options in
  `vite.config.js`, since SvelteKit 3 no longer reads `svelte.config.js`.
  `.claude/README.md` lists these modifications to the upstream skills.
- Updated `lastmod` dates in `static/sitemap.xml` for pages whose content
  changed after their recorded date: `/about`, both license pages,
  `security.txt`, and `webfinger`.
- Bumped project version to `v1.32.0`.
- Updated dependencies:
  - `@eslint/compat` `^2.1.0` → `^2.1.1`
  - `@lhci/cli` `^0.15.1` → `^0.16.1`
  - `@playwright/test` `^1.62.1` → `^1.65.1`
  - `@sveltejs/adapter-netlify` `^6.0.4` → `^7.1.0`
  - `@sveltejs/adapter-vercel` `^6.3.4` → `^7.0.5`
  - `@sveltejs/kit` `2.70.3` → `3.4.1`
  - `@sveltejs/vite-plugin-svelte` `^7.3.0` → `^7.3.2`
  - `@testing-library/dom` `^10.4.1` → `^10.4.2`
  - `@testing-library/jest-dom` `^7.0.1` → `^8.0.0`
  - `@vitest/coverage-v8` `4.1.11` → `5.1.2`
  - `autoprefixer` `^10.5.4` → `^10.7.0`
  - `browserslist` `^4.28.8` → `^4.29.6`
  - `dompurify` `^3.4.14` → `^3.5.0`
  - `eslint` `10.9.1` → `10.15.0`
  - `eslint-plugin-jsdoc` `^64.3.2` → `^65.5.5`
  - `eslint-plugin-svelte` `^3.23.0` → `^3.24.1`
  - `globals` `^17.11.0` → `^17.14.0`
  - `jsdom` `30.0.1` → `31.0.1`
  - `markdownlint-cli2` `0.23.2` → `0.24.2`
  - `playwright` `^1.62.1` → `^1.65.1`
  - `postcss` `^8.5.26` → `^8.5.33`
  - `postcss-html` `^2.0.0` → `^2.0.1`
  - `prettier` `3.9.6` → `3.10.1`
  - `prettier-plugin-svelte` `^4.1.1` → `^4.2.0`
  - `semver` `^7.8.5` → `^7.8.6`
  - `stylelint` `^17.14.1` → `^18.1.0`
  - `stylelint-config-recommended` `^18.0.0` → `^19.1.0`
  - `stylelint-order` `^8.1.1` → `^9.0.0`
  - `svelte` `5.57.0` → `5.59.2`
  - `svelte-check` `^4.7.6` → `^4.7.8`
  - `svelte-eslint-parser` `^1.8.1` → `^1.12.0`
  - `vite` `^8.2.2` → `^8.3.8`
  - `vite-plugin-devtools-json` `^1.1.0` → `^1.1.2`
  - `vitest` `4.1.11` → `5.1.2`

### Removed

- Removed `svelte.config.js` (replaced by the `sveltekit()` plugin options) and
  `src/service-worker.d.ts` (replaced by the service worker TypeScript project).
- Removed the previous npm `overrides` for `cookie`, and for `tmp` and `uuid`
  under `@lhci/cli`, to start the override list fresh. With the updated
  dependencies, `tmp` is no longer installed, `uuid` resolves to `14.0.3`, and
  `cookie` resolves to `2.0.2` (SvelteKit) and `0.7.2` (Express, via
  `@lhci/cli`).
- Removed the `browsing-topics=()` directive from the `Permissions-Policy`
  header set in `src/hooks.server.js`.
- Removed the project-scoped Context7 MCP server from `.mcp.json`.

### Fixed

Pre-existing defects discovered during the SvelteKit 3 migration (present before
it, not regressions introduced by it):

- Matomo pageviews were never recorded. `afterNavigate()` was registered from
  inside the legacy-mode layout's `onMount`, so its callback never ran. It is
  now registered during layout initialization and records one pageview per page
  load and per page transition (none for same-page or hash-only links), with the
  previous page as the referrer on client-side navigation.
- Internal links used `target="_self"`, which SvelteKit treats as external, so
  every internal link caused a full page reload.

Follow-on corrections required by restoring client-side routing:

- The page title and description now update on client-side navigation.
- A client-side navigation that fails because the network is unavailable falls
  back to a full-page load, so the service worker serves the cached page or the
  offline document instead of an error page. Server errors are still shown.
- Offline-approved routes reached through client-side navigation are now cached
  for offline use, using the service worker's existing allowlist and checks.
- `+error.svelte` reads the status from SvelteKit 3's `error` prop.

Test fixes:

- `redirect.test.js` stubs `navigator.userAgent` with a getter spy, because
  jsdom 31 no longer allows `navigator` to be replaced.
- `utm.test.js` mocks `$app/state` instead of the removed `$app/stores`, and the
  coverage audit no longer expects `svelte.config.js`.

### Security

- Added npm `overrides` for vulnerable transitive development dependencies, each
  set to the latest release in the patched line. `npm audit` now reports 0
  vulnerabilities (previously 9: 1 critical, 1 high, 3 moderate, 4 low):
  - `shell-quote` `1.9.0` → `^1.12.0` (via `npm-run-all`;
    [CVE-2026-102422](https://github.com/advisories/GHSA-pqg4-j6r4-53mv), fixed
    in `1.11.0`)
  - `brace-expansion@1` `1.1.18` → `^1.1.22` (via `minimatch@3`;
    [CVE-2026-102277](https://github.com/advisories/GHSA-q2hr-2g5m-vwhr),
    [CVE-2026-102278](https://github.com/advisories/GHSA-qhr7-859c-m2p7), and
    [CVE-2026-102276](https://github.com/advisories/GHSA-6j4f-fj2g-mc7p), fixed
    in `1.1.21`)
  - `@vercel/nft` `1.10.2` → `^1.11.15` (via `@sveltejs/adapter-vercel`), which
    moves its `glob` from `13.0.6` to `14.0.6` and `minimatch` from `10.2.6` to
    `11.0.9`
    ([CVE-2026-118773](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4), fixed
    after `glob` `14.0.1`;
    [CVE-2026-118764](https://github.com/advisories/GHSA-g3hv-75wg-m249), fixed
    in `minimatch` `11.0.1`)
  - `katex` `0.16.47` → `^0.18.11` (via `markdownlint`;
    [CVE-2026-103923](https://github.com/advisories/GHSA-238p-pmpm-9mq7), fixed
    in `0.18.2`). `markdownlint` uses only the math syntax extension and never
    calls KaTeX's renderer.
- Revoking analytics consent now also opts Matomo out (`optUserOut`), stopping
  its link tracking in the open page. Re-granting consent calls
  `forgetUserOptOut`. Nothing from the opted-out period is recorded or replayed.

### Known Issues

- Pre-existing (also reproduced on 1.31.1 with SvelteKit 2): in automated
  Chromium tests using Playwright's offline emulation, loading a cached page
  while the offline document is shown occasionally reloads the offline document
  instead. It is not caused by application JavaScript and is still being
  investigated.

---

## [1.31.2] - 2026-08-30

### Fixed

- Pinned the deployment-blocking CodeQL status check to the established Code
  Scanning workflow ID so GitHub's separate dynamic workflows with the same
  `CodeQL` display name cannot make the lookup ambiguous, and corrected the
  workflow's source-file header.

---

## [1.31.1] - 2026-08-30

### Added

- Added a Context7 MCP server configuration using the `CONTEXT7_API_KEY`
  environment variable for current, version-specific documentation lookup.

### Changed

- Bumped project version to `v1.31.1`.
- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.70.3**.
- Updated `.nvmrc` and `.node-version` to pin **Node.js** `24.20.0`.
- Updated `actions/download-artifact` `v7` → `v8` across the live, test, and
  template publishing workflows.
- Expanded `AGENTS.md` and `CLAUDE.md` with current Svelte MCP and Context7
  usage, production-like Codex development commands and execution-context
  guidance, and clearer security, environment, and deployment guardrails.
- Refined `README.md` infrastructure and security claims, corrected the
  repository tree and CSP description, standardized the Gitleaks name, added
  links to the automated-agent guidance, and restored the intended Markdownlint
  directive scope.
- Refreshed `package-lock.json` for the direct and transitive dependency updates
  and updated the npm install-script allowlist for `simple-git-hooks` `2.13.1` →
  `2.14.0`.
- Updated dependencies:
  - `@sveltejs/kit` `2.70.2` → `2.70.3`
  - `@vitest/coverage-v8` `4.1.10` → `4.1.11`
  - `dompurify` `^3.4.13` → `^3.4.14`
  - `eslint` `10.8.1` → `10.9.1`
  - `eslint-plugin-jsdoc` `^64.2.0` → `^64.3.2`
  - `globby` `^16.2.3` → `^16.2.4`
  - `simple-git-hooks` `^2.13.1` → `^2.14.0`
  - `svelte` `5.56.9` → `5.57.0`
  - `vite` `^8.2.1` → `^8.2.2`
  - `vitest` `4.1.10` → `4.1.11`

### Security

- Changed the npmjs publish jobs to request narrowly scoped GitHub OIDC
  permissions for npm trusted publishing and removed the long-lived `NPM_NETPRO`
  token from the live, test, and template workflows.

---

## [1.31.0] - 2026-08-16

### Added

- Added client lifecycle diagnostics for updated workers waiting behind an
  existing controller and for update activation transitions.
- Added focused client unit coverage for registration-time and
  navigation-triggered activation, first-install controller changes, and
  existing controlled-tab reloads.

### Changed

- Bumped project version to `v1.31.0`.
- Changed waiting service workers to activate immediately when registration
  finds an existing update or on the next eligible internal navigation when an
  update begins waiting later, regardless of other open tabs.
  Navigation-triggering tabs continue to their destinations while existing
  `controllerchange` handlers reload all other controlled tabs under the new
  deployment.
- Updated `README.md` with the immediate registration-time activation,
  navigation-triggered activation, and per-tab `controllerchange` lifecycle.

---

## [1.30.5] - 2026-08-16

### Changed

- Bumped project version to `v1.30.5`.
- Added `controllerchange` to the `README.md` cspell ignore list for the
  documented service-worker lifecycle event.
- Refreshed timestamps in `static/sitemap.xml`.
- Updated GitHub Actions dependencies across CI, security, audit, test, and
  publishing workflows:
  - `actions/checkout` `v6` → `v7`
  - `actions/setup-node` `v6` → `v7`
  - `actions/upload-artifact` `v6` → `v7`
  - `actions/dependency-review-action` `v4` → `v5`
  - `actions/github-script` `v8` → `v9`
  - `gitleaks/gitleaks-action` `v2` → `v3`
  - `pozil/auto-assign-issue` `v2` → `v4`
- Made the Gitleaks workflow install `jq` in every execution context so its
  redacted scan summary remains available for forked pull requests.
- Scoped the `tmp` and `uuid` npm overrides to the development-only Lighthouse
  CI dependency tree, removed the obsolete `ip-address` override, and refreshed
  the lockfile for the resulting direct and transitive dependency updates.
- Updated the npm install-script allowlist for `esbuild` `0.28.1` → `0.28.2`.
- Updated dependencies:
  - `@testing-library/jest-dom` `^7.0.0` → `^7.0.1`
  - `svelte` `5.56.8` → `5.56.9`
  - `svelte-check` `^4.7.5` → `^4.7.6`
  - `svelte-eslint-parser` `^1.8.0` → `^1.8.1`
  - `eslint-plugin-jsdoc` `^64.0.1` → `^64.2.0`
  - `eslint-plugin-svelte` `^3.22.0` → `^3.23.0`
  - `globals` `^17.9.0` → `^17.11.0`

### Removed

- Removed the obsolete `/services` page route, server-side loader, and metadata
  definition from `src/lib/meta.js`.

### Security

- Recorded a temporary exception for `GHSA-jmr9-qjv8-65gv` / CVE-2026-56876 in
  the development-only Lighthouse CI dependency chain. No patched `extract-zip`
  release is available, production dependencies remain audit-clean, and the
  Lighthouse workflow supplies a separately installed Chrome binary without
  invoking Puppeteer's browser ZIP extraction path; npm's proposed forced
  downgrade of `@lhci/cli` from `0.15.1` to `0.12.0` was therefore rejected
  pending a compatible upstream fix.

---

## [1.30.4] - 2026-08-09

### Changed

- Updated the **Keep Android Open** banner to render persistently in the initial
  server response without client-side dismissal storage, and replaced its
  repaint-heavy shadow pulse with a compositor-friendly glow.

### Fixed

- Added high fetch priority to the hero logo preload and removed redundant
  client-side asset preloading from analytics initialization.
- Stopped the VS Code Stylelint extension from parsing `src/app.html` as CSS by
  limiting validation to CSS, PostCSS, and Svelte files.

---

## [1.30.3] - 2026-08-09

### Added

- Added `userinfo` to the cspell project dictionary.

### Changed

- Updated `.nvmrc` and `.node-version` to pin **Node.js** `24.19.0`.
- Refreshed **npm** dependency overrides by adding `ip-address` and removing
  `body-parser`, `brace-expansion`, `fast-uri`, `js-yaml`, `linkify-it`, and
  `tar`.
- Refreshed timestamps in `sitemap.xml`.
- Bumped project version to `v1.30.3`.
- Updated dependencies:
  - `browserslist` `^4.28.7` → `^4.28.8`
  - `dompurify` `^3.4.12` → `^3.4.13`
  - `eslint` `10.8.0` → `10.8.1`
  - `globby` `^16.2.2` → `^16.2.3`
  - `postcss` `^8.5.25` → `^8.5.26`
  - `svelte-check` `^4.7.4` → `^4.7.5`
  - `vite` `^8.2.0` → `^8.2.1`
  - `@sveltejs/vite-plugin-svelte` `^7.2.0` → `^7.3.0`
  - `eslint-plugin-jsdoc` `^63.3.2` → `^64.0.1`

### Fixed

- Corrected the Duo OpenID Connect issuer identifier in
  `/.well-known/webfinger`.

---

## [1.30.2] - 2026-08-02

### Added

- Added server unit coverage for the site-wide tracking status resource,
  including browser-signal and preference-cookie precedence, response metadata,
  and cache controls.

### Changed

- Updated the [`/.well-known/dnt`](https://netwk.pro/.well-known/dnt) tracking
  status resource to return `N` for manual opt-outs or honored DNT/GPC signals,
  `C` for manual opt-ins, and `T` when no tracking preference is expressed.
- Made the tracking status response user-specific with private, non-stored
  caching, appropriate `Vary` headers, a correctly structured controller list,
  and an absolute tracking-preference configuration link.
- Clarified in the [Privacy Policy](https://netwk.pro/privacy) and
  [Privacy Dashboard](https://netwk.pro/privacy-dashboard) that browser DNT/GPC
  signals are honored by default while a manually selected preference stored in
  a browser cookie takes precedence.
- Updated the [Privacy Policy](https://netwk.pro/privacy) effective date to
  `2026-08-02`.
- Bumped project version to `v1.30.2`.
- Updated dependencies:
  - `globals` `^17.8.0` → `^17.9.0`

---

## [1.30.1] - 2026-08-02

### Changed

- Added `typescript` to `npm-check-updates` reject list in `.ncurc.cjs`.
- Updated `README.md` to document the current service-worker precache, cache
  ownership, request interception, offline routing, manual registration,
  sole-tab activation lifecycle, and `?nosw` behavior.
- Refreshed setup, testing, and diagnostic guidance for the enforced Node.js/npm
  versions, reproducible `npm ci` installs, supported Lighthouse commands, and
  current `?debug=true` behavior.
- Updated the countdown date for the
  **[Keep Android Open](https://keepandroidopen.org/)** banner to `2027-01-01`,
  the date of the global rollout of
  [Android developer verification](https://developer.android.com/developer-verification/guides/faq).
- Bumped project version to `v1.30.1`.

---

## [1.30.0] - 2026-08-02

### Added

- Added direct `@testing-library/dom` and `postcss-html` dev dependencies to
  satisfy peer requirements for updated testing and Stylelint tooling.
- Added `linkify` and `precached` to the cspell project dictionary for
  dependency and service-worker terminology.
- Added npm overrides for `body-parser`, `brace-expansion`, `fast-uri`, and
  `linkify-it` to mitigate known CVEs.
- Added client unit coverage using real application route fixtures for
  service-worker navigation eligibility, waiting-worker activation requests, and
  multi-tab fallback behavior.

### Changed

- Disabled SvelteKit automatic registration of service worker in
  `svelte.config.js`.
- Reworked service-worker precaching to strictly install all versioned SvelteKit
  build assets and required offline resources, cache optional PWA assets
  independently, and keep versioned asset and page caches separate.
- Restricted service-worker request handling to same-origin `GET` navigations
  and explicitly precached assets; API, relay, cross-origin, non-`GET`, and
  other application requests now retain normal network behavior.
- Limited cached offline pages to `/`, `/about`, and `/pgp`, removed the
  external `/contact` redirect from offline caching, and added validation to
  prevent redirects, private responses, non-HTML documents, and mismatched URLs
  from entering the page cache.
- Changed service-worker updates to install fully and wait, then activate
  automatically on an eligible internal link or `goto` navigation only when the
  requesting page is the sole top-level tab. Denied multi-tab activations resume
  through SvelteKit, while accepted activations continue to the requested
  destination after `controllerchange`.
- Refined manual service-worker registration to honor diagnostic `?nosw`
  requests, support already-loaded documents and development module workers,
  avoid first-install reloads, and remove the former update confirmation prompt
  and broad client-side cache deletion.
- Integrated waiting-worker activation with the root SvelteKit `beforeNavigate`
  hook.
- Updated `engines.npm` in `package.json` to accept versions `>=10.0.0 <13`.
- Updated `engines.node` in `package.json` to **require** versions
  `>=24.15.0 <25`.
- Updated `.nvmrc` and `.node-version` to pin **Node.js** `24.18.1`.
- Updated GitHub Actions workflows to use **npm** `12.0.2` and remove the
  previous Corepack-based npm upgrade step.
- Updated the audit Netlify workflow to run on **Node.js** `24`.
- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.70.2**.
- Scoped Stylelint HTML-like parsing to Svelte files by keeping only
  `stylelint-config-html/svelte`.
- Refreshed npm dependency overrides for `js-yaml` and `tar`.
- Removed obsolete overrides for `basic-ftp`, `glob`, `ip-address`, `lodash`,
  `lodash-es`, `markdown-it`, `minimatch`, `picomatch`, `protobufjs`, `qs`,
  `smol-toml`, `undici`, and `vite-plugin-devtools-json`, restoring
  parent-compatible transitive dependency versions while preserving an
  audit-clean dependency tree.
- Bumped project version to `v1.30.0`.
- Updated dependencies:
  - `@testing-library/dom` `^10.4.1`
  - `postcss-html` `^2.0.0`
  - `@vitest/coverage-v8` `4.1.9` → `4.1.10`
  - `autoprefixer` `^10.5.2` → `^10.5.4`
  - `browserslist` `^4.28.4` → `^4.28.7`
  - `dompurify` `^3.4.11` → `^3.4.12`
  - `globby` `^16.2.0` → `^16.2.2`
  - `postcss` `^8.5.15` → `^8.5.25`
  - `prettier` `3.9.1` → `3.9.6`
  - `stylelint` `^17.14.0` → `^17.14.1`
  - `svelte` `5.56.4` → `5.56.8`
  - `svelte-check` `^4.7.1` → `^4.7.4`
  - `vitest` `4.1.9` → `4.1.10`
  - `@playwright/test` `^1.61.1` → `^1.62.1`
  - `@sveltejs/kit` `2.68.0` → `2.70.2`
  - `@sveltejs/vite-plugin-svelte` `^7.1.2` → `^7.2.0`
  - `eslint` `10.6.0` → `10.8.0`
  - `eslint-plugin-jsdoc` `^63.0.10` → `^63.3.2`
  - `eslint-plugin-svelte` `^3.20.0` → `^3.22.0`
  - `globals` `^17.7.0` → `^17.8.0`
  - `lightningcss` `^1.32.0` → `^1.33.0`
  - `playwright` `^1.61.1` → `^1.62.1`
  - `vite` `^8.1.0` → `^8.2.0`
  - `vite-plugin-devtools-json` `^1.0.0` → `^1.1.0`
  - `@testing-library/jest-dom` `^6.9.1` → `^7.0.0`
  - `jsdom` `29.1.1` → `30.0.1`
  - `stylelint-config-html` `^1.1.0` → `^2.0.0`
  - `markdownlint-cli2` `0.22.1` → `0.23.2`

### Notes

- Held back the TypeScript major-version upgrade; the project remains pinned to
  `6.0.3` pending compatibility validation across the SvelteKit tooling stack.

---

## [1.28.8] - 2026-06-28

### Changed

- Simplified [About](https://netwk.pro/about) page PGP fingerprint setup by
  deriving fingerprint chunks from constants instead of legacy reactive
  statements.
- Updated [About](https://netwk.pro/about) page internal route links to use
  SvelteKit `resolve(...)` and replaced a hard-coded brand reference with
  `COMPANY_INFO.APP_NAME`.
- Refreshed timestamps in `static/sitemap.xml`.
- Tightened wording regarding Matomo usage in the
  [Privacy Dashboard](http://netwk.pro/privacy-dashboard).
- Simplified [Privacy Dashboard](http://netwk.pro/privacy-dashboard) markup by
  using literal utility class names instead of local class constants.
- Updated the [Privacy Policy](https://netwk.pro/privacy) effective date to
  `2026-06-28`.
- Clarified Matomo usage in the **Web Analytics and Tracking** section of the
  [Privacy Policy](https://netwk.pro/privacy).
- Cleaned up Markdown indentation for GPL reference links in `LICENSE.md`.
- Bumped project version to `v1.28.8`.
- Updated dependencies:
  - `eslint-plugin-jsdoc` `^63.0.9` → `^63.0.10`
  - `prettier` `3.8.5` → `3.9.1`

### Fixed

- Improved [About](https://netwk.pro/about) page PGP and vCard QR display on
  mobile by stacking table cells, centering content, wrapping long
  fingerprint/email text, and constraining QR images to the viewport.
- Corrected the target date in the **Keep Android Open** banner to `2026-09-30`.

---

## [1.28.7] - 2026-06-26

### Changed

- Made Vitest run, watch, and coverage scripts explicit to avoid npm
  argument-forwarding ambiguity.
- Updated `delete`, `clean`, and `repair` scripts for Windows-compatible
  environment resets that preserve the existing `package-lock.json` and
  reinstall dependencies with `npm ci`.
- Bumped project version to `v1.28.7`.
- Updated dependencies:
  - `eslint-plugin-jsdoc` `^63.0.8` → `^63.0.9`
  - `prettier` `3.8.4` → `3.8.5`
  - `eslint` `10.5.0` → `10.6.0`
  - `eslint-plugin-svelte` `^3.19.0` → `^3.20.0`

### Fixed

- Corrected
  [Contributor Covenant](https://github.com/netwk-pro/.github/blob/master/.github/CODE_OF_CONDUCT.md)
  link in [`README.md`](./README.md).

---

## [1.28.6] - 2026-06-25

### Added

- Added `.github/workflows/validate-lockfile.yml` to catch npm lockfile drift on
  pull requests targeting `master`.

### Changed

- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.68.0**.
- Updated all GitHub Actions workflows to utilize **npm** `11.17.0`.
- Updated `.nvmrc` and `.node-version` to utilize **Node.js** `v24.18.0`.
- Bumped project version to `v1.28.6`.
- Added `check:lockfile` to the `checkout` and `verify` path so full local
  verification fails when `package-lock.json` is stale.
- Updated the allowed install scripts list to include `esbuild@0.28.1`.
- Updated dependencies:
  - `@sveltejs/adapter-vercel` `^6.3.3` → `^6.3.4`
  - `@vitest/coverage-v8` `4.1.8` → `4.1.9`
  - `autoprefixer` `^10.5.0` → `^10.5.2`
  - `browserslist` `^4.28.2` → `^4.28.4`
  - `dompurify` `^3.4.8` → `^3.4.11`
  - `eslint-plugin-jsdoc` `^63.0.2` → `^63.0.8`
  - `prettier` `3.8.3` → `3.8.4`
  - `prettier-plugin-svelte` `^4.1.0` → `^4.1.1`
  - `semver` `^7.8.2` → `^7.8.5`
  - `svelte` `5.56.2` → `5.56.4`
  - `vitest` `4.1.8` → `4.1.9`
  - `@playwright/test` `^1.60.0` → `^1.61.1`
  - `@sveltejs/kit` `2.63.0` → `2.68.0`
  - `@testing-library/svelte` `^5.3.1` → `^5.4.2`
  - `eslint` `10.4.1` → `10.5.0`
  - `globals` `^17.6.0` → `^17.7.0`
  - `playwright` `^1.60.0` → `^1.61.1`
  - `stylelint` `^17.12.0` → `^17.14.0`
  - `svelte-check` `^4.6.0` → `^4.7.1`
  - `vite` `^8.0.16` → `^8.1.0`

### Security

- Added transitive dependency override for `undici` to `^7.28.0` to mitigate
  several vulnerabilities.
- Added transitive dependency override for `markdown-it` to `^14.2.0` to
  mitigate CVE-2026-48988.

---

## [1.28.5] - 2026-06-06

### Added

- Added `static/.well-known/webfinger` to publish the `acct:scott@netwk.pro`
  OpenID Connect issuer discovery metadata.

### Changed

- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.63.0**.
- Bumped project version to `v1.28.5`.
- Updated dependencies:
  - `@vitest/coverage-v8` `4.1.7` → `4.1.8`
  - `dompurify` `^3.4.7` → `^3.4.8`
  - `eslint` `10.4.0` → `10.4.1`
  - `eslint-plugin-jsdoc` `^63.0.0` → `^63.0.2`
  - `semver` `^7.8.1` → `^7.8.2`
  - `vite` `^8.0.14` → `^8.0.16`
  - `vitest` `4.1.7` → `4.1.8`
  - `@sveltejs/kit` `2.61.1` → `2.63.0`
  - `eslint-plugin-svelte` `^3.18.0` → `^3.19.0`
  - `prettier-plugin-svelte` `^4.0.1` → `^4.1.0`
  - `svelte` `5.55.10` → `5.56.2`
  - `svelte-check` `^4.4.8` → `^4.6.0`
  - `svelte-eslint-parser` `^1.6.1` → `^1.8.0`

---

## [1.28.4] - 2026-05-27

### Changed

- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.61.1**.
- Updated all GitHub Actions workflows to utilize **npm** `11.16.0`.
- Updated `.nvmrc` and `.node-version` to utilize **Node.js** `v24.16.0`.
- Bumped project version to `1.28.4`.
- Updated dependencies:
  - `@vitest/coverage-v8` `4.1.6` → `4.1.7`
  - `dompurify` `^3.4.3` → `^3.4.7`
  - `postcss` `^8.5.14` → `^8.5.15`
  - `semver` `^7.8.0` → `^7.8.1`
  - `svelte` `5.55.7` → `5.55.10`
  - `vite` `^8.0.13`→`^8.0.14`
  - `vitest` `4.1.6` → `4.1.7`
  - `@sveltejs/kit` `2.60.1` → `2.61.1`
  - `eslint-plugin-svelte` `^3.17.1` → `^3.18.0`
  - `stylelint` `^17.11.1` → `^17.12.0`
  - `eslint-plugin-jsdoc` `^62.9.0` → `^63.0.0`
  - `prettier-plugin-svelte` `^3.5.2` → `^4.0.1`

### Security

- Converted `static/.well-known/security.txt` to an inline PGP clear-signed file
  and removed the retired detached `security.txt.asc` signature.
- Updated transitive dependency override for `tmp` to `^0.2.7` to mitigate
  CVE-2026-44705.
- Added npm `allowScripts` approvals for `esbuild@0.25.12` and
  `simple-git-hooks@2.13.1` so install-time scripts remain explicit under the
  current npm guidance.

---

## [1.28.3] - 2026-05-16

### Changed

- Updated GitHub Actions npm bootstrap steps from `npm@11.13.0` to
  `npm@11.14.1`.
- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.60.1**.
- Bumped project version to `v1.28.3`.
- Updated dependencies:
  - `@vitest/coverage-v8` `4.1.5` → `4.1.6`
  - `dompurify` `^3.4.2` → `^3.4.3`
  - `prettier-plugin-svelte` `^3.5.1` → `^3.5.2`
  - `stylelint` `^17.11.0` → `^17.11.1`
  - `svelte` `5.55.5` → `5.55.7`
  - `vite` `^8.0.11` → `^8.0.13`
  - `vitest` `4.1.5` → `4.1.6`
  - `@playwright/test` `^1.59.1` → `^1.60.0`
  - `@sveltejs/kit` `2.59.1` → `2.60.1`
  - `eslint` `10.3.0` → `10.4.0`
  - `playwright` `^1.59.1` → `^1.60.0`

---

## [1.28.2] - 2026-05-08

### Changed

- Bumped project version to `v1.28.2`.
- Changed SvelteKit CSP generation from hash mode to `auto` mode so dynamic
  responses can use nonce-based CSP while prerendered output continues to use
  hashes.
- Removed the unused `svelte-preprocess` dev dependency because the project uses
  `vitePreprocess` from `@sveltejs/vite-plugin-svelte`.
- Removed the `typescript` npm-check-updates reject entry after clearing the
  stale `svelte-preprocess` peer constraint.
- Updated dependencies:
  - `@sveltejs/vite-plugin-svelte` `^7.1.1` → `^7.1.2`
  - `vite` `^8.0.10` → `^8.0.11`
  - `@eslint/compat` `^2.0.5` → `^2.1.0`
  - `semver` `^7.7.4` → `^7.8.0`
  - `typescript` `5.9.3` → `6.0.3`

---

## [1.28.1] - 2026-05-06

### Changed

- Bumped project version to `v1.28.1`.

### Fixed

- Regenerated `package-lock.json` by using the `npm install` command.

---

## [1.28.0] - 2026-05-06

### Added

- Added consent-gated Matomo analytics behind the existing `$lib/stores/posthog`
  compatibility helper, preserving current app call sites while enabling
  pageview and limited event capture.
- Added production CSP allowances for `https://analytics.netwk.pro` so Matomo
  can load and send tracking requests without inline scripts.

### Changed

- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.59.1**.
- Bumped project version to `v1.28.0`.
- Updated analytics privacy documentation and dashboard copy to describe Matomo
  pageview/event analytics, browser privacy signal handling, opt-out behavior,
  and disabled user identification.
- Updated repo guidance to reflect the Matomo-backed compatibility helper and
  the current production CSP trade-off.
- Updated dependencies:
  - `@sveltejs/kit` `2.59.0` → `2.59.1`
  - `postcss` `^8.5.13` → `^8.5.14`
  - `svelte-check` `^4.4.7` → `^4.4.8`
  - `svelte-eslint-parser` `^1.6.0` → `^1.6.1`
  - `@sveltejs/vite-plugin-svelte` `^7.0.0` → `^7.1.1`
  - `stylelint` `^17.9.1` → `^17.11.0`

### Fixed

- Switched SvelteKit CSP generation from `auto` to hash mode so
  prerendered/static pages are not served with mismatched nonce-based CSP
  headers that block framework-generated inline bootstrap scripts.
- Changed service-worker navigation handling to fetch HTML from the network
  before falling back to cached core pages (`/`, `/about`, `/contact`) or the
  offline page, balancing CSP freshness with limited offline navigation.
- Updated the `?nosw` diagnostic script to unregister service workers and clear
  caches before app bootstrapping completes.

### Removed

- Removed the `posthog-js` runtime dependency and related PostHog transitive
  packages from the lockfile.
- Removed PostHog initialization, capture calls, environment keys, relay
  rewrites, relay route handling, CSP allowances, and service-worker
  analytics-host exclusions while preserving the existing analytics helper API.

### Security

- Updated the transitive `basic-ftp` override to `^5.3.0` to mitigate
  CVE-2026-44240.
- Added a transitive `ip-address` override at `^10.1.0` to mitigate
  CVE-2026-42338.
- Kept audit-mode CSP hardened with no analytics egress while production
  analytics are limited to the Matomo origin.

---

## [1.27.3] - 2026-05-02

### Changed

- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.59.0**.
- Bumped project version to `v1.27.3`.
- Upgraded dependencies:
  - `dompurify` `^3.4.1` → `^3.4.2`
  - `postcss` `^8.5.10` → `^8.5.13`
  - `posthog-js` `^1.372.1` → `^1.372.6`
  - `stylelint` `^17.9.0` → `^17.9.1`
  - `svelte-check` `^4.4.6` → `^4.4.7`
  - `@sveltejs/kit` `2.58.0` → `2.59.0`
  - `eslint` `10.2.1` → `10.3.0`
  - `globals` `^17.5.0` → `^17.6.0`
  - `jsdom` `29.0.2` → `29.1.1`

---

## [1.27.2] - 2026-04-25

### Added

- Added a site-wide W3C Do Not Track tracking status resource at
  `/.well-known/dnt`.
- Added the DNT tracking status resource to `sitemap.xml`.

### Changed

- Bumped project version to `v1.27.2`.
- Updated `npm run dev` and `npm run preview` so they start local servers
  without automatically opening a browser.
- Refreshed sitemap metadata for updated public pages and privacy well-known
  resources.
- Updated the HeliBoard FOSS Spotlight GitHub link to the current
  `HeliBorg/HeliBoard` repository.
- Excluded the human-readable DNT policy text file from Prettier formatting.

### Removed

- Removed stale commented debug logging from shared layout, metadata, legal,
  FOSS, PGP, services, terms, and home page components.
- Removed `/CNAME` from the service worker ignored-path list.

---

## [1.27.1] - 2026-04-25

### Changed

- Bumped project version to `v1.27.1`.

### Fixed

- Replaced the third-party Keep Android Open banner script with a first-party
  Svelte banner component to avoid unstable inline-script CSP violations.
- Removed Keep Android Open script host and inline helper hash allowances from
  CSP.
- Restored temporary production `script-src 'unsafe-inline'` compatibility while
  PostHog remains in use.
- Updated README and agent guidance to reflect that CSP policy selection now
  lives in SvelteKit `kit.csp` instead of `src/hooks.server.js`.

---

## [1.27.0] - 2026-04-24

### Changed

- Bumped project version to `v1.27.0`.
- Moved Content Security Policy selection into SvelteKit `kit.csp`, keyed from
  `PUBLIC_ENV_MODE`/Vite mode so SvelteKit can manage CSP hashes and nonces.
- Kept `src/hooks.server.js` focused on request-time security headers,
  production `Report-To` metadata, Probely diagnostics, and audit-hostname
  mismatch warnings.
- Restored CSP selection diagnostics after moving CSP construction to SvelteKit
  configuration.
- Updated audit CSP behavior to remain enforced without analytics or external
  CSP reporting allowances.
- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.58.0**.
- Updated local Node version files from `24.14.1` to `24.15.0`.
- Updated GitHub Actions npm bootstrap steps from `npm@11.12.1` to
  `npm@11.13.0`.
- Updated dependencies:
  - `@vitest/coverage-v8` `4.1.4` → `4.1.5`
  - `@sveltejs/kit` `2.57.1` → `2.58.0`
  - `dompurify` `^3.4.0` → `^3.4.1`
  - `eslint-plugin-svelte` `^3.17.0` → `^3.17.1`
  - `markdownlint-cli2` `0.22.0` → `0.22.1`
  - `posthog-js` `^1.369.3` → `^1.372.1`
  - `stylelint` `^17.8.0` → `^17.9.0`
  - `svelte` `5.55.4` → `5.55.5`
  - `vite` `^8.0.8` → `^8.0.10`
  - `vitest` `4.1.4` → `4.1.5`

### Fixed

- Corrected the Playwright mobile Chrome device-profile comment to match the
  current `Pixel 7` profile.
- Restored dev/test `Content-Security-Policy-Report-Only` behavior by preserving
  development mode fallback and local CSP reporting.
- Corrected audit hostname diagnostics to avoid implying that hostname detection
  overrides `PUBLIC_ENV_MODE`.
- Limited Probely scanner diagnostics to audit mode and removed the misleading
  bypass log label.
- Added `Prerendered` to the cspell dictionary for the new SvelteKit CSP
  comments.

### Security

- Added a transitive dependency override for `uuid` at `^14.0.0` to mitigate
  known vulnerabilities.

---

## [1.26.22] - 2026-04-19

### Added

- Added project Svelte MCP configuration via `.mcp.json`.
- Added Svelte MCP usage guidance to `AGENTS.md` and `CLAUDE.md`, including
  documentation lookup, autofix, and playground-link expectations.
- Added project-local Claude Code Svelte skills under `.claude/skills/` for
  reproducible Svelte 5 code-writing and best-practice guidance.
- Added `.markdownlint-cli2.mjs` to centralize Markdown lint globs and ignore
  patterns.
- Added `Mcpjson` to the cspell project dictionary.
- Added README documentation noting that WebKit/Safari E2E coverage is not part
  of the default Playwright matrix.
- Added unit test coverage for `ENV_MODE` alias normalization in
  `scripts/checkEnv.js`.

### Changed

- Bumped project version to `v1.26.22`.
- Updated README technology-stack wording to explicitly reference Svelte 5,
  SvelteKit, Vercel, and the separate Netlify audit environment.
- Simplified `npm run lint:md` to rely on the centralized `markdownlint-cli2`
  configuration.
- Updated Playwright mobile Chrome coverage from the `Galaxy S9+` profile to the
  `Pixel 7` profile.
- Updated `.env.codex` comments to document production-like Codex builds and
  corrected the analytics stub to `PUBLIC_POSTHOG_PROJECT_KEY`.
- Updated `scripts/checkEnv.js` to normalize `development` to `dev` and
  `production` to `prod`.
- Clarified the intentional use of Vite `envPrefix` for
  `import.meta.env.PUBLIC_*` access.
- Updated `.gitattributes` to normalize text files to LF line endings by
  default.
- Refreshed `package-lock.json` for the `v1.26.22` version bump and dependency
  metadata changes.

### Removed

- Removed the direct `markdownlint` dev dependency, since `markdownlint-cli2`
  already provides the required linting engine.
- Removed disabled WebKit and Mobile Safari Playwright project blocks from the
  default E2E configuration.

---

## [1.26.21] - 2026-04-18

### Changed

- Bumped project version to `v1.26.21`.
- Updated `npm run dev` and `npm run preview` to open the local browser
  automatically.
- Updated dependencies:
  - `eslint` `10.2.0` → `10.2.1`
  - `postcss` `^8.5.9` → `^8.5.10`
  - `prettier` `3.8.2` → `3.8.3`
  - `svelte` `5.55.3` → `5.55.4`
  - `autoprefixer` `^10.4.27` → `^10.5.0`
  - `dompurify` `^3.3.3` → `^3.4.0`
  - `globals` `^17.4.0` → `^17.5.0`
  - `posthog-js` `^1.367.0` → `^1.369.3`
  - `stylelint` `^17.6.0` → `^17.8.0`
- Normalized transitive dependency override ranges for `minimatch`, `picomatch`,
  and `smol-toml` to caret ranges.

### Fixed

- Kept `typescript` pinned to `5.9.3` and retained it in the `npm-check-updates`
  reject list because `svelte-preprocess` does not yet accept TypeScript 6.

### Security

- Added transitive dependency override for `protobufjs` `v7.5.5` in order to
  mitigate CVE-2026-41242.

---

## [1.26.20] - 2026-04-10

### Changed

- Bumped project version to `v1.26.20`.
- Updated dependencies:
  - `prettier` `3.8.1` → `3.8.2`
  - `svelte` `5.55.2` → `5.55.3`

### Fixed

- Removed an unused `window` mock from the UTM unit test to better reflect the
  current `appendUTM` implementation.
- Stabilized SPA navigation E2E helpers by relying on Playwright click
  actionability instead of a separate `scrollIntoViewIfNeeded()` call, with a
  single retry for transient no-op clicks.
- Updated the navigation link assertion to compare the resolved `pathname`
  instead of the raw `href` attribute for better cross-browser consistency.

---

## [1.26.19] - 2026-04-09

### Changed

- Bumped project version to `v1.25.19`.
- Modified Node.js version to `24` in `.github/workflows/playwright.yml`.
- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.57.1**.
- Updated dependencies:
  - `@eslint/compat` `^2.0.3` → `^2.0.5`
  - `@vitest/coverage-v8` `4.1.2` → `4.1.4`
  - `browserslist` `^4.28.1` → `^4.28.2`
  - `jsdom` `29.0.1` → `29.0.2`
  - `postcss` `^8.5.8` → `^8.5.9`
  - `svelte` `5.55.1` → `5.55.2`
  - `vite` `^8.0.3` → `^8.0.8`
  - `vitest` `4.1.2` → `4.1.4`
  - `@playwright/test` `^1.58.2` → `^1.59.1`
  - `@sveltejs/kit` `2.55.0` → `2.57.1`
  - `eslint` `10.1.0` → `10.2.0`
  - `eslint-plugin-jsdoc` `^62.8.1` → `^62.9.0`
  - `eslint-plugin-svelte` `^3.16.0` → `^3.17.0`
  - `playwright` `^1.58.2` → `^1.59.1`
  - `posthog-js` `^1.364.2` → `^1.367.0`

### Security

- Added transitive dependency override for `lodash-es` `v4.18.1` in order to
  mitigate CVE-2026-4800 and CVE-2026-2950.
- Updated transitive dependency override for `basic-ftp` to `v5.2.1` in order to
  mitigate CVE-2026-39983.

---

## [1.26.18] - 2026-03-30

### Changed

- Bumped project version to `v1.26.18`.
- Updated dependencies:
  - `svelte-check` `^4.4.5` → `^4.4.6`

### Fixed

- Removed `typescript` from the list of updated dependencies in release
  `v1.26.17`, as it was not updated due to a lack of SvelteKit support.

---

## [1.26.17] - 2026-03-30

### Changed

- Added `typescript` to the `npm-check-updates` reject list in `.ncurc.cjs` to
  prevent automatic upgrades to TypeScript 6 until SvelteKit supports it.
- Updated all **GitHub Actions** workflows to utilize **npm** `11.12.1`.
- Updated `.nvmrc` and `.node-version` to utilize **Node.js** `v24.14.1`.
- Bumped project version to `v1.26.17`.
- Re-added `vite-plugin-devtools-json` to `devDependencies`.
- Added `vite-plugin-devtools-json` override section to allow the plugin to
  operate properly with **Vite 8**.
- Restored pre-existing `vite-plugin-devtools-json` configuration in
  `vite.config.js`.
- Updated dependencies:
  - `@vitest/coverage-v8` `4.1.0` → `4.1.2`
  - `eslint-plugin-jsdoc` `^62.8.0` → `^62.8.1`
  - `vite` `^8.0.1` → `^8.0.3`
  - `vitest` `4.1.0` → `4.1.2`
  - `eslint-plugin-svelte` `^3.15.2` → `^3.16.0`
  - `globby` `^16.1.1` → `^16.2.0`
  - `posthog-js` `^1.363.1` → `^1.364.2`
  - `stylelint` `^17.5.0` → `^17.6.0`
  - `svelte` `5.54.0` → `5.55.1`
  - `markdownlint-cli2` `0.21.0` → `0.22.0`

### Fixed

- Resolved an `npm audit` warning caused by the transitive `smol-toml`
  dependency used by `markdownlint-cli2` by adding an npm override to require
  `smol-toml >=1.6.1`.
- Fixed an `npm install` dependency resolution failure by pinning `typescript`
  to `5.9.3`, which is compatible with `@sveltejs/kit@2.55.0`.

### Security

- Pinned transitive dependency `picomatch` to `>=4.0.4` to mitigate
  CVE-2026-33672.

---

## [1.26.16] - 2026-03-20

### Changed

- Updated size of **[Keep Android Open](https://keepandroidopen.org/)** banner
  in `src/app.html`.
- Updated `svelte.config.js` to utilize the `nodejs24.x` runtime for
  `@sveltejs/adapter-vercel`.
- Updated all **GitHub Actions** workflows to utilize **npm** `11.12.0`.
- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.55.0**.
- Bumped project version to `v1.26.16`.
- Updated dependencies:
  - `vite` `^8.0.0` → `^8.0.1`
  - `@sveltejs/kit` `2.54.0` → `2.55.0`
  - `eslint` `10.0.3` → `10.1.0`
  - `posthog-js` `^1.360.1` → `^1.363.1`
  - `stylelint` `^17.4.0` → `^17.5.0`
  - `stylelint-order` `^8.0.0` → `^8.1.1`
  - `svelte` `5.53.11` → `5.54.0`
  - `jsdom` `28.1.0` → `29.0.1`

---

## [1.26.15] - 2026-03-12

### Changed

- Updated `vite.config.js` to resolve tsconfig paths.
- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.54.0**.
- Updated all GitHub Actions workflows to utilize **npm** `11.11.1`.
- Removed `@eslint/js` and `eslint` from `.ncurc.cjs` "reject" list.
- Modified `vite.config.js` to comment out `vite-plugin-devtools-json` related
  entries until package is updated.
- Updated `scripts/checkEnv.js` to satisfy newer ESLint rules by removing an
  unnecessary placeholder assignment and preserving existing validation
  behavior.
- Updated `src/service-worker.js` to satisfy newer ESLint rules by preserving
  caught error context during precache failures and removing an unnecessary
  reassignment in the install handler.
- Bumped project version to `v1.26.15`.
- Updated dependencies:
  - `dompurify` `^3.3.2` → `^3.3.3`
  - `eslint-plugin-svelte` `^3.15.0` → `^3.15.2`
  - `svelte` `5.53.7` → `5.53.11`
  - `@sveltejs/kit` `2.53.4` → `2.54.0`
  - `@vitest/coverage-v8` `4.0.18` → `4.1.0`
  - `eslint-plugin-jsdoc` `^62.7.1` → `^62.8.0`
  - `lightningcss` `^1.31.1` → `^1.32.0`
  - `posthog-js` `^1.359.1` → `^1.360.1`
  - `vitest` `4.0.18` → `4.1.0`
  - `@sveltejs/vite-plugin-svelte` `^6.2.4` → `^7.0.0`
  - `stylelint-order` `^7.0.1` → `^8.0.0`
  - `vite` `^7.3.1` → `^8.0.0`
  - `@eslint/js` `9.32.2` → `10.0.1`
  - `eslint` `9.39.2` → `10.0.3`

### Removed

- Removed `vite-plugin-devtools-json`, as it is not compatible with Vite 8.
- Removed `vite-tsconfig-paths`, as it is now included natively in Vite.

### Security

- Pinned transitive dependency `tar` to `^7.5.11` to mitigate CVE-2026-31802.

---

## [1.26.14] - 2026-03-07

### Changed

- Bumped project version to `v1.26.14`.
- Added deferred script to `src/app.html` to display the Keep Android Open
  banner.
- Allowed `https://keepandroidopen.org` in `Content-Security-Policy`
  `script-src` across production, audit, and dev/test modes to support the Keep
  Android Open banner script.

---

## [1.26.13] - 2026-03-07

### Changed

- Bumped project version to `v1.26.13`.
- Updated dependencies:
  - `@eslint/compat` `^2.0.2` → `^2.0.3`
  - `dompurify` `^3.3.1` → `^3.3.2`
  - `svelte-check` `^4.4.4` → `^4.4.5`
  - `posthog-js` `^1.358.1` → `^1.359.1`
  - `svelte-eslint-parser` `^1.5.1` → `^1.6.0`

### Security

- Updated `dompurify` to `^3.3.2` to mitigate CVE-2026-0540.

---

## [1.26.12] - 2026-03-04

### Changed

- Bumped project version to `v1.26.12`.
- Updated dependencies:
  - `postcss` `^8.5.6` → `^8.5.8`
  - `prettier-plugin-svelte` `^3.5.0` → `^3.5.1`
  - `svelte` `5.53.6` → `5.53.7`
  - `globals` `^17.3.0` → `^17.4.0`
  - `posthog-js` `^1.356.1` → `^1.358.1`

---

## [1.26.11] - 2026-02-28

### Changed

- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.53.4**.
- Updated all GitHub Actions workflows to utilize **npm 11.11.0**.
- Updated `.nvmrc` and `.node-version` to utilize **Node.js** `v24.14.0`.
- Bumped project version to `v1.26.11`.
- Updated dependencies:
  - `@sveltejs/adapter-netlify` `^6.0.3` → `^6.0.4`
  - `@sveltejs/adapter-vercel` `^6.3.2` → `^6.3.3`
  - `@sveltejs/kit` `2.53.0` → `2.53.4`
  - `autoprefixer` `^10.4.24` → `^10.4.27`
  - `eslint-plugin-jsdoc` `^62.7.0` → `^62.7.1`
  - `svelte` `5.53.2` → `5.53.6`
  - `svelte-check` `^4.4.3` → `^4.4.4`
  - `posthog-js` `^1.352.0` → `^1.356.1`
  - `stylelint` `^17.3.0` → `^17.4.0`
  - `svelte-eslint-parser` `^1.4.1` → `^1.5.1`

### Security

- Pinned transitive dependency `basic-ftp` to `^5.2.0` to mitigate
  CVE-2026-27699.

---

## [1.26.10] - 2026-02-21

### Changed

- Refactored PostHog store to centralize environment gating across
  `initPostHog()`, `capture()`, and `identify()` via a shared
  `shouldSkipAnalytics()` helper.
- Cached environment detection results to avoid repeated evaluation and ensure
  consistent behavior across analytics APIs.
- Reintroduced hostname-based audit detection (`audit.netwk.pro`) as a
  defense-in-depth fallback alongside environment-mode audit detection.
- Removed unnecessary comments from `src/lib/stores/posthog.js` and
  `src/lib/pages/LicenseContent.svelte`.
- Corrected `tests/unit/client/lib/utils/utm.test.js` to import `vi` variable
  before first use.
- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.53.0**.
- Bumped project version to `v1.26.10`.
- Updated dependencies:
  - `@sveltejs/adapter-netlify` `^6.0.0` → `^6.0.3`
  - `@sveltejs/adapter-vercel` `^6.3.1` → `^6.3.2`
  - `globby` `^16.1.0` → `^16.1.1`
  - `@sveltejs/kit` `2.51.0` → `2.53.0`
  - `eslint-plugin-jsdoc` `^62.5.4` → `^62.7.0`
  - `jsdom` `28.0.0` → `28.1.0`
  - `posthog-js` `^1.347.0` → `^1.352.0`
  - `prettier-plugin-svelte` `^3.4.1` → `^3.5.0`
  - `stylelint` `^17.2.0` → `^17.3.0`
  - `svelte` `5.50.3` → `5.53.2`
  - `svelte-check` `^4.3.6` → `^4.4.3`
  - `markdownlint-cli2` `0.20.0` → `0.21.0`

### Fixed

- Prevented analytics gating logic from executing during SSR by adding an
  explicit `typeof window === 'undefined'` guard.
- Improved test isolation by updating `\_resetPostHog()` to reset cached
  environment state and tracking-related stores.

### Security

- Pinned the `tar` package to `^7.5.9` in transitive dependencies, in order to
  address CVE-2026-26960.
- Pinned transitive `minimatch` to `>=10.2.1` to address an `npm audit`-reported
  high-severity ReDoS/DoS issue in older minimatch versions.

---

## [1.26.9] - 2026-02-12

### Changed

- Updated all GitHub Actions workflows to utilize **npm 11.10.0**.
- Updated `.nvmrc` and `.node-version` to utilize **Node.js** `v24.13.1`.
- Bumped project version to `v1.26.9`.
- Updated dependencies:
  - `eslint-plugin-jsdoc` `^62.5.3` → `^62.5.4`
  - `svelte` `5.50.0` → `5.50.3`
  - `@sveltejs/kit` `2.50.2` → `2.51.0`
  - `eslint-plugin-svelte` `^3.14.0` → `^3.15.0`
  - `posthog-js` `^1.342.1` → `^1.347.0`
  - `stylelint` `^17.1.1` → `^17.2.0`
  - `vite-tsconfig-paths` `^6.0.5` → `^6.1.1`
  - `@sveltejs/adapter-netlify` `^5.2.4` → `^6.0.0`

---

## [1.26.8] - 2026-02-07

### Changed

- Refreshed timestamp for main route in `static/sitemap.xml`.
- Updated all GitHub Actions workflows to utilize **npm 11.9.0**.
- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.50.2**.
- Added `eslint` and `@eslint/js` to `.ncurc.js` **reject** list, pinned
  `v9.39.2` in `package.json`.
- Bumped project version to `v1.26.8`.
- Updated dependencies:
  - `posthog-js` `^1.336.4` → `^1.342.1`
  - `semver` `^7.7.3` → `^7.7.4`
  - `svelte` `5.49.1` → `5.50.0`
  - `@playwright/test` `^1.58.1` → `^1.58.2`
  - `@sveltejs/kit` `2.50.1` → `2.50.2`
  - `eslint-plugin-jsdoc` `^62.5.0` → `^62.5.3`
  - `jsdom` `27.4.0` → `28.0.0`
  - `playwright` `^1.58.1` → `^1.58.2`
  - `stylelint` `^17.1.0` → `^17.1.1`

---

## [1.26.7] - 2026-02-01

### Changed

- Refreshed timestamp for `/legal` route in `static/sitemap.xml`.
- Added standardized header to `AGENTS.md`, `CLAUDE.md`, `VERSIONING.md`, and
  `.github/COMMIT_GUIDE.md`, as well as all issue templates.
- Updated footer of `LICENSE.md` and `README.md` to reflect the company's full
  legal name.
- Refreshed **Effective Date** for Legal, Copyright, and Licensing route
  (`/legal`).
- Updated `src/lib/pages/LicenseContent.svelte` to include our trade name.
- Bumped project version to `v1.26.7`.
- Updated dependencies:
  - `@eslint/compat` `^2.0.1` → `^2.0.2`
  - `@playwright/test` `^1.58.0` → `^1.58.1`
  - `autoprefixer` `^10.4.23` → `^10.4.24`
  - `playwright` `^1.58.0` → `^1.58.1`
  - `posthog-js` `^1.336.2` → `^1.336.4`
  - `svelte` `5.49.0` → `5.49.1`
  - `svelte-check` `^4.3.5` → `^4.3.6`
  - `eslint-plugin-jsdoc` `^62.4.1` → `^62.5.0`
  - `globals` `^17.2.0` → `^17.3.0`
  - `stylelint` `^17.0.0` → `^17.1.0`

---

## [1.26.6] - 2026-01-29

### Changed

- Added Prettier to the `npm-check-updates` ignore list (`.ncurc.cjs`) for
  deterministic formatting changes.
- Updated the company name in `src/lib/pages/AboutContent.svelte` to the full,
  legal name.
- Updated the copyright statement in `src/lib/pages/LicenseContent.svelte` to
  use the full, legal company name.
- Updated the footer to display the full, legal company name.
- Bumped project version to `v1.26.6`.
- Updated dependencies:
  - `globals` `^17.1.0` → `^17.2.0`
  - `posthog-js` `^1.335.2` → `^1.336.2`
  - `svelte` `5.48.2` → `5.49.0`

### Security

- Pinned the `tar` package to `^7.5.7` in transitive dependencies, in order to
  address CVE-2026-24842.

---

## [1.26.5] - 2026-01-24

### Added

- `scripts/hooks/pre-push.sh`: `simple-git-hooks` pre-push guard to prevent
  accidental pushes directly to `master`/`main` while preserving the existing
  `npm run checkout` pre-push behavior.

### Changed

- `.github/workflows/deploy-audit-netlify.yml`: Added `workflow_dispatch` so the
  audit Netlify deployment can be triggered manually (e.g., when `audit-netlify`
  is already in sync and no new push occurs).
- `package.json`: Updated `simple-git-hooks` configuration to run
  `bash scripts/hooks/pre-push.sh` on `pre-push` (alongside the existing
  `pre-commit` hook).
- Bumped project version to `v1.26.5`.

---

## [1.26.4] - 2026-01-24

### Added

- Added `AGENTS.md` to provide operational, tool-neutral guidance for automated
  agents.

### Changed

- **Workflow tooling updates** to keep CI aligned with upstream releases:
  - `npm` upgraded to `11.8.0` across build/test/publish workflows.
  - `actions/checkout` `v5` → `v6`, `actions/upload-artifact` `v4` → `v6`, and
    `actions/github-script` `v7` → `v8`.
  - Restored Node.js/npm version logging in `publish-test` workflow jobs.
- **Documentation note added** in `CLAUDE.md` to point automation tools to
  `AGENTS.md`.
- **Playwright E2E stabilization** (Firefox + SvelteKit SPA navigation):
  - Updated the shared navigation helper (`tests/e2e/shared/helpers.js`) to
    prefer SPA-safe URL-change waiting (polling assertions) over navigation
    lifecycle events, improving Firefox stability.
  - Strengthened the desktop “About link” test (`tests/e2e/app.spec.js`) with a
    stable `/about` page marker assertion (`"Security, with Intent"`) to reduce
    intermittent flakes.
- Refreshed timestamp for root route in `static/sitemap.xml`.
- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.50.1**.
- **Project version bumped** to `v1.26.4`.
- Updated dependencies:
  - `@sveltejs/adapter-vercel` `^6.3.0` → `^6.3.1`
  - `@sveltejs/kit` `2.50.0` → `2.50.1`
  - `@vitest/coverage-v8` `4.0.17` → `4.0.18`
  - `svelte` `5.48.0` → `5.48.2`
  - `vite-tsconfig-paths` `^6.0.4` → `^6.0.5`
  - `vitest` `4.0.17` → `4.0.18`
  - `@playwright/test` `^1.57.0` → `^1.58.0`
  - `eslint-plugin-jsdoc` `^62.3.0` → `^62.4.1`
  - `globals` `^17.0.0` → `^17.1.0`
  - `playwright` `^1.57.0` → `^1.58.0`
  - `posthog-js` `^1.334.0` → `^1.335.2`

---

## [1.26.3] - 2026-01-21

### Added

- **Codex-aware analytics guard** in `src/lib/stores/posthog.js` to explicitly
  skip PostHog initialization when the application is executed by automation or
  AI-assisted tooling.  
  This prevents analytics side effects during non-interactive builds, cloud
  executions, and AI-driven analysis while preserving normal production
  behavior.
- **`.env.codex` environment configuration** to support Codex and similar
  automation tools.  
  This file defines a controlled, non-interactive execution context that mirrors
  production build semantics without enabling analytics or requiring secrets,
  enabling safe use of cloud-based AI and CI-style tooling.
- **`CLAUDE.md` project guidance file** to provide persistent, repository-level
  instructions for Claude Code and other AI-assisted development tools.  
  The file establishes clear expectations and constraints for AI usage,
  including:
  - **AI guardrails** that prohibit changes to security posture, environment
    detection logic, deployment assumptions, or analytics behavior without
    explicit human approval.
  - An explicit **Allowed AI Uses** section defining safe, permitted activities
    such as code comprehension, incremental feature development, bug fixing,
    testing, and documentation updates.

### Changed

- **Project version bumped** to `v1.26.3`.
- **Dependency updates** to incorporate upstream fixes, improvements, and
  compatibility updates:
  - `prettier` `3.8.0` → `3.8.1`
  - `eslint-plugin-jsdoc` `^62.0.1` → `^62.3.0`
  - `lightningcss` `^1.30.2` → `^1.31.1`
  - `posthog-js` `^1.327.0` → `^1.334.0`
  - `svelte` `5.46.4` → `5.48.0`

### Security

- **Updated transitive dependency override** to remediate a reported
  vulnerability:
  - `tar` `7.5.3` → `7.5.6`  
    _(addresses CVE-2026-23950)_
- **Added transitive dependency override** to mitigate a reported vulnerability:
  - `lodash` pinned to `4.17.23`  
    _(addresses CVE-2025-13465)_

---

## [1.26.2] - 2026-01-17

### Changed

- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.50.0**.
- Updated `.nvmrc` and `.node-version` to utilize **Node.js** `v24.13.0`.
- Bumped project version to `v1.26.2`.
- Updated dependencies:
  - `@sveltejs/kit` `2.49.5` → `2.50.0`
  - `posthog-js` `^1.323.0` → `^1.327.0`
  - `eslint-plugin-jsdoc` `^62.0.0` → `^62.0.1`

### Security

- Updated transitive dependency override to address reported vulnerabilities:
  - `tar@7.5.2` → `tar@7.5.3` (addresses CVE-2026-23745).

---

## [1.26.1] - 2026-01-15

### Changed

- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.49.5**.
- Updated `static/manifest.json` to better reflect the company's current
  mission, focus, and messaging.
- Updated timestamps in `sitemap.xml`.
- Minor edits made to `PrivacyContent.svelte` and `TermsUseContent.svelte` for
  clarity and accuracy.
- Bumped project version to `v1.26.1`.
- Updated dependencies:
  - `@sveltejs/kit` `2.49.4` → `2.49.5`
  - `@vitest/coverage-v8` `4.0.16` → `4.0.17`
  - `svelte` `5.46.1` → `5.46.4`
  - `vitest` `4.0.16` → `4.0.17`
  - `posthog-js` `^1.318.1` → `^1.323.0`
  - `prettier` `3.7.4` → `3.8.0`
  - `stylelint` `^16.26.1` → `^17.0.0`
  - `stylelint-config-recommended` `^17.0.0` → `^18.0.0`

### Security

- Updated `@sveltejs/kit` to `2.49.5`, in order to address CVE-2026-22803.

---

## [1.26.0] - 2026-01-10

### Changed

- Updated home page content to emphasize a focus on both security and privacy.
- Refined header navigation styling to improve external link icon alignment and
  spacing consistency across layouts.
- Updated `CONSTANTS.COMPANY_INFO.YEAR` in `src/lib/index.js` to reflect
  `2025, 2026`.
- Updated copyright headers across all tracked source files to reflect effective
  copyright years.
- Clarified repository distribution intent and reuse expectations in
  `README.md`, including documentation of copyright header conventions for this
  template project.
- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.49.4**.
- Bumped project version to `v1.26.0`.
- Updated test tooling to support Vitest 4.x:
  - Removed Vitest-related version constraints from update tooling.
  - Updated Vitest configuration for compatibility with `vitest` and
    `@vitest/coverage-v8` v4.
- Updated dependencies:
  - `@eslint/compat` `^2.0.0` → `^2.0.1`
  - `@sveltejs/kit` `2.49.3` → `2.49.4`
  - `@sveltejs/vite-plugin-svelte` `^6.2.3` → `^6.2.4`
  - `@vitest/coverage-v8` `3.2.4` → `4.0.16`
  - `posthog-js` `^1.315.1` → `^1.318.1`
  - `eslint-plugin-jsdoc` `^61.5.0` → `^62.0.0`
  - `vite-tsconfig-paths` `^6.0.3` → `^6.0.4`
  - `vitest` `3.2.4` → `4.0.16`

---

## [1.25.24] - 2026-01-07

### Changed

- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.49.3**.
- Bumped project version to `v1.25.24`.
- Updated dependencies:
  - `@sveltejs/kit` `2.49.2` → `2.49.3`
  - `@sveltejs/vite-plugin-svelte` `^6.2.1` → `^6.2.3`
  - `vite` `^7.3.0` → `^7.3.1`
  - `@sveltejs/adapter-vercel` `^6.2.0` → `^6.3.0`
  - `eslint-plugin-svelte` `^3.13.1` → `^3.14.0`
  - `posthog-js` `^1.313.0` → `^1.315.1`

---

## [1.25.23] - 2026-01-04

### Changed

- Updated `README.md` to accurately reflect hosting.
- Updated timestamp in `static/.well-known/security.txt` and created a new
  detached signature.
- Bumped project version to `v1.25.23`.

---

## [1.25.22] - 2026-01-01

### Added

- Conditional guards to ensure artifacts, issues, and external notifications are
  only created when workflows run in a trusted context (non-PR runs or PRs
  originating from the same repository).
- Redacted, public-safe Gitleaks scan summaries in GitHub Actions step output to
  prevent accidental exposure of sensitive file paths or values.
- Optional installation of `jq` gated to trusted execution contexts to support
  future structured output (e.g., SARIF) while preserving fork safety.

### Changed

- Updated the Gitleaks secret scanning workflow to explicitly exclude Dependabot
  pull requests, avoiding failures caused by unavailable organization secrets in
  bot-triggered PRs.
- Refined workflow trust boundaries to distinguish between forked pull requests
  and trusted repository contexts.
- Updated `.gitignore` to stop tracking generated `.svelte-kit` files.
- Bumped project version to `v1.25.22`.
- Updated dependencies:
  - `stylelint-order` `^7.0.0` → `^7.0.1`
  - `posthog-js` `^1.310.1` → `^1.313.0`
  - `globals` `^16.5.0` → `^17.0.0`

### Removed

- Removed Mastodon verification in `src/routes/posts/+page.svelte`, as it was
  not functioning properly. This route will remain unverified.

### Security

- Hardened secret-handling logic in CI by preventing the use of
  organization-level secrets, write permissions, and external notifications in
  untrusted pull request contexts.
- Ensured Gitleaks license usage is restricted to safe execution paths,
  eliminating false-negative or false-positive failures caused by GitHub Actions
  secret scoping rules.
- Added transitive dependency override for `qs` to `^6.14.1`, in order to
  address CVE-2025-15284.

---

## [1.25.21] - 2025-12-27

### Added

- Added Mastodon verification to `src/routes/posts/+page.svelte` via
  `<svelte:head>`.

### Changed

- Updated intro paragraph of `README.md` to better reflect the company's current
  mission, focus, and messaging.
- Bumped project version to `v1.25.21`.
- Updated dependencies:
  - `@testing-library/svelte` `^5.3.0` → `^5.3.1`
  - `jsdom` `27.3.0` → `27.4.0`

---

## [1.25.20] - 2025-12-24

### Added

- Added `VERSIONING.md` to document the project’s versioning strategy.

### Changed

- Updated `.lighthouse.cjs` to utilize `https://netwk.pro` as the target.
- Removed **Services** route from `sitemap.xml` and refreshed last modified
  timestamps.
- Updated `README.md` to clarify the project's versioning strategy and changelog
  format.
- Updated `src/routes/+page.svelte` to apply `containerClass="readable"` to
  `<FullWidthSection>` for improved readability.
- Revised homepage and About page content (`HomeContent.svelte` and
  `AboutContent.svelte`) to better reflect the company’s current mission, focus,
  and messaging.
- Bumped project version to `v1.25.20`.

### Removed

- Removed **Services** from primary navigation (`HeaderDefault.svelte` and
  `HeaderHome.svelte`).
- Removed references to home implementation services from `AboutContent.svelte`.
  - This change reflects a clarified focus on internal research, education,
    advocacy, and selectively aligned consulting, rather than broad
    outward-facing service offerings.

---

## [1.25.19] - 2025-12-24

### Changed

- Updated GitHub workflows to utilize `actions/checkout@v6`,
  `actions/upload-artifact@v6`, and `actions/download-artifact@v7`:
  - `.github/workflows/templates/publish.template.yml`
  - `.github/workflows/backup-branch.yml`
  - `.github/workflows/build-and-publish.yml`
  - `.github/workflows/dependency-review.yml`
  - `.github/workflows/lighthouse.yml`
  - `.github/workflows/meta-check.yml`
  - `.github/workflows/playwright.yml`
  - `.github/workflows/probely-scan.yml`
  - `.github/workflows/publish-test.yml`
  - `.github/workflows/secret-scan.yml`
- Corrected `README.md` to properly state that subsites are hosted on Vercel and
  Netlify.
- Updated `.node-version` and `.nvmrc` to utilize **Node.js** `v24.12.0`.
- Bumped project version to `v1.25.19`.
- Updated dependencies:
  - `@eslint/js` `^9.39.1` → `^9.39.2`
  - `@testing-library/svelte` `^5.2.9` → `^5.3.0`
  - `autoprefixer` `^10.4.22` → `^10.4.23`
  - `eslint` `^9.39.1` → `^9.39.2`
  - `prettier-plugin-svelte` `^3.4.0` → `^3.4.1`
  - `svelte-check` `^4.3.4` → `^4.3.5`
  - `globby` `^16.0.0` → `^16.1.0`
  - `posthog-js` `^1.305.0` → `^1.310.1`
  - `svelte` `5.45.9` → `5.46.1`
  - `vite` `^7.2.7` → `^7.3.0`
  - `vite-tsconfig-paths` `^5.1.4` → `^6.0.3`

## Removed

- Removed `/* eslint-env vitest */` comment from `vitest-setup-client.js`, as it
  was causing an ESLint warning.

---

## [1.25.18] - 2025-12-11

### Changed

- Refreshed timestamp for root route in `sitemap.xml`.
- Reformatted the following files with Prettier:
  - `src/lib/README.md`
  - `src/lib/pages/LicenseContent.svelte`
  - `src/lib/pages/PrivacyContent.svelte`
  - `src/lib/pages/TermsUseContent.svelte`
- Bumped project version to `v1.25.18`.
- Updated dependencies:
  - `prettier` `3.6.2` → `3.7.4`

---

## [1.25.17] - 2025-12-11

### Added

- Added SSR boundary protection test
  (`tests/unit/server/internal/ssrBoundary.test.js`):
  - Detects Node-only imports (`jsdom`, `fs`, `path`, etc.) in client-visible
    modules.
  - Ensures imports are properly gated behind `import.meta.env.SSR`.
  - Prevents accidental SSR/client boundary violations in future code changes.
- Added support for detecting SSR-safe code paths by allowing SSR-gated dynamic
  imports in shared modules.

### Changed

- Refactored `src/service-worker.js` for improved consistency, clarity, and lint
  compatibility:
  - Removed unused function parameters (`_err`) and adjusted callback signatures
    to align with ESLint expectations.
  - Replaced anonymous no-op parameters with explicitly ignored placeholders
    using the `_` naming convention.
  - Improved async iteration patterns in asset caching logic for better
    readability and maintainability.
  - Updated JSDoc annotations for accuracy and improved editor support.
  - Ensured all cache operations conform to structured error-handling patterns
    consistent with the rest of the codebase.

- Updated `src/lib/utils/purify.js`:
  - Replaced `typeof window !== 'undefined'` guard with compile-time
    `import.meta.env.SSR`.
  - Ensures Vite tree-shakes `jsdom` imports from client bundles.
  - Fixed build failures caused by jsdom/cssstyle when bundled on the client.
  - Preserves existing DOMPurify caching and SSR behavior.

- Enhanced ESLint `no-unused-vars` rule in `eslint.config.mjs`:
  - Added support for ignoring unused catch parameters via `caughtErrors` and
    `caughtErrorsIgnorePattern`.
  - Prevented false positives on intentionally unused error variables (e.g.,
    `_err`).
  - Expanded ignore patterns to match project coding conventions.

- Replaced `src/lib/img/qr/vcard.png` and `src/lib/img/qr/vcard.webp` with
  revised versions.
- Updated GitHub workflows to utilize **npm** `11.7.0`.
- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.49.2**.
- Updated `src/lib/README.md` to reflect the newly updated app constant.
- Updated contact information in `static/bin/contact.vcf`.
- Updated `CONTACT.PHONE` app constant to reflect our new phone number, (602)
  428-5300.
- Removed `jsdom` from `.ncurc.cjs` `reject` list.
- Bumped project version to `v1.25.17`.
- Updated dependencies:
  - `dompurify` `^3.3.0` → `^3.3.1`
  - `posthog-js` `^1.295.0` → `^1.305.0`
  - `svelte` `5.43.12` → `5.45.9`
  - `@playwright/test` `^1.56.1` → `^1.57.0`
  - `@sveltejs/adapter-vercel` `^6.1.1` → `^6.2.0`
  - `@sveltejs/kit` `2.48.5` → `2.49.2`
  - `browserslist` `^4.28.0` → `^4.28.1`
  - `eslint-plugin-jsdoc` `^61.2.1` → `^61.5.0`
  - `eslint-plugin-svelte` `^3.13.0` → `^3.13.1`
  - `markdownlint` `^0.39.0` → `^0.40.0`
  - `markdownlint-cli2` `0.19.0` → `0.20.0`
  - `playwright` `^1.56.1` → `^1.57.0`
  - `stylelint` `^16.25.0` → `^16.26.1`
  - `svelte-eslint-parser` `^1.4.0` → `^1.4.1`
  - `vite` `^7.2.2` → `^7.2.7`
  - `jsdom` `26.1.0` → `27.3.0`

### Fixed

- Resolved client-side build failures caused by dynamic jsdom imports leaking
  into the Vite dependency graph.
- Resolved false positive ESLint errors for unused catch bindings in JS modules.

---

## [1.25.16] - 2025-11-18

### Changed

- Removed `vercel-insights.com` from the `disallowedHosts` list in
  `service-worker.js`.

### Removed

- Removed `https://vercel-insights.com` from `script-src` and `connect-src` in
  `hooks.server.js`.

### Notes

- **Analytics:** Reverted Vercel Analytics integration due to inline script
  injection requirement. Continuing with PostHog Cloud until migration to
  CSP-compliant Matomo is feasible.

---

## [1.25.15] - 2025-11-18

### Added

- Added `https://vercel-insights.com` to `script-src` and `connect-src` in
  `hooks.server.js` to allow for Vercel Analytics.

### Changed

- Added `vercel-insights.com` to the `disallowedHosts` list in
  `service-worker.js`, in order to prevent SW caching.
- Bumped project version to `v1.25.15`.
- Updated dependencies:
  - `svelte` `5.43.10` → `5.43.12`

---

## [1.25.14] - 2025-11-18

### Changed

- Bumped project version to `v1.25.14`.
- Updated dependencies:
  - `svelte` `5.43.7` → `5.43.10`
  - `posthog-js` `^1.293.0` → `^1.295.0`

### Security

- Added transitive dependency override for `glob` to `^11.1.0`, in order to
  address CVE-2025-64756.

---

## [1.25.13] - 2025-11-16

### Changed

- Updated `.markdownlint.mjs` to ignore rule `MD060`, which is overly strict and
  unnecessary.
- Bumped project version to `v1.25.13`.
- Updated dependencies:
  - `svelte` `5.43.6` → `5.43.7`
  - `posthog-js` `^1.292.0` → `^1.293.0`
  - `@eslint/compat` `^1.4.1` → `^2.0.0`
  - `markdownlint-cli2` `0.18.1` → `0.19.0`

### Fixed

- Resolved prototype pollution vulnerability in transitive `js-yaml` dependency
  via `overrides`, due to outdated `@lhci/cli` dependency on `@lhci/utils`.

---

## [1.25.12] - 2025-11-14

### Added

- Added revised **QR code** image assets for **Vcard** information:
  - `src/lib/img/qr/vcard.png`
  - `src/lib/img/qr/vcard.webp`

### Changed

- Modified `.node-version` and `.nvmrc` to utilize **Node.js** `24.11.1` (LTS).
- Updated `.ncurc.cjs` to reject updates to `markdownlint-cli2`, due to
  discrepancies between in-editor and CLI linting errors.
- Updated environment template (`.env.template`) to include `PUBLIC_ENV_MODE`,
  which is now required to build the proper environment (e.g., `dev`, `audit`,
  `production`).
- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.48.5**.
- Bumped project version to `v1.25.12`.
- Updated dependencies:
  - `@sveltejs/kit` `2.48.4` → `2.48.5`
  - `eslint-plugin-jsdoc` `^61.2.0` → `^61.2.1`

---

## [1.25.11] - 2025-11-12

### Added

- `gotoDesktop(page, path)` and `gotoMobile(page, path)` helper functions to
  streamline viewport + navigation setup.
- `clickAndWaitForNavigation(page, locator, options)` utility for safe SPA or
  full-page navigation detection with optional URL pattern matching.
- `DEBUG_LOGS` flag in `helpers.js` to allow toggling of console logs for test
  diagnostics.
- Navigation debug logs to `getVisibleNav()` to indicate which navigation region
  was detected (when debugging is enabled).

### Changed

- Refactored all E2E tests to use `gotoDesktop()` and `gotoMobile()` for
  consistency and DRY principles.
- Replaced brittle direct `waitForNavigation()` usages with
  `clickAndWaitForNavigation()` helper.
- Updated mobile and desktop tests to improve consistency across specs and
  improve visibility assertions.

### Removed

- Legacy direct `setViewportSize()` and `page.goto()` calls from individual test
  blocks (now handled via `goto*()` helpers).

---

## [1.25.10] - 2025-11-12

### Changed

- Updated GitHub workflows to specify `ENV: ci` where appropriate:
  - `templates/check-codeql.template.yml`
  - `templates/publish.template.yml`
  - `auto-assign.yml`
  - `branch-backup.yml`
  - `check-security-txt-expiry.yml`
  - `dependency-review.yml`
  - `meta-check.yml`
  - `prevent-audit-merges.yml`
  - `secret-scan.yml`
- Added `@sveltejs/adapter-netlify` devDependency for smoother toggling between
  production and audit modes.
  - Production uses `@sveltejs/adapter-vercel` only. `@sveltejs/adapter-netlify`
    exists solely to support the audit environment.
- Bumped project version to `v1.25.10`.
- Updated dependencies:
  - `@testing-library/svelte` `^5.2.8` → `^5.2.9`
  - `eslint-plugin-jsdoc` `^61.1.12` → `^61.2.0`
  - `posthog-js` `^1.290.0` → `^1.292.0`

## Removed

- Removed unneeded comments in `build-and-publish.yml` workflow.

---

## [1.25.9] - 2025-11-11

### Changed

- Updated the support email address to `support@netwk.pro` in the following
  files:
  - `README.md`
  - `check-codeql.template.yml`
  - `publish.template.yml`
  - `contact.vcf`
- Modified `eslint.config.mjs` to include `.cjs` files when linting JavaScript.
- Bumped project version to `v1.25.9`.

## Fixed

- Modified `.github/workflows/probely-scan.yml` to accept either a 200 or 201
  response.
  - Workflow was correctly triggering scan, but then failed due to receiving a
    200 response rather than the 201 that was expected.

---

## [1.25.8] - 2025-11-11

### Added

- 🔐 **Branch protection rules** on `master`:
  - Enforced pull requests for all changes
  - Blocked force pushes
  - Linear history requirement
- 🚫 **CI workflow to prevent merges from `audit-netlify` to `master`**:
  - PRs originating from `audit-netlify` targeting `master` are automatically
    rejected
  - Triggered on `pull_request` events
  - Uses `github.event.pull_request.head.ref` for precise branch detection
- 🚀 **Netlify CI deployment** for audit-only branch:
  - Workflow `.github/workflows/deploy-audit-netlify.yml` added
  - Deploys `audit-netlify` to a separate Netlify site
  - Uses environmental variables to trigger `vite build --mode audit`
- 🌐 **`hooks.server.js` CSP hardening** for audit deployments:
  - Probely scanner detection based on UA/IP added via `isProbelyScanner()`
  - Audit-specific CSP disables analytics and CSP reporting endpoints
  - Logs detailed CSP info when in `isAudit` or `isDebug` modes
- 🛡️ Middleware improvements:
  - User-agent/IP fingerprinting for Probely DAST
  - Added logging for audit-mode scanner matches
- 🧪 Support for per-environment `.env` files (e.g. `.env.audit`)
- 🔄 Git helper scripts:
  - Added bash script to sync `audit-netlify` with latest `master`
  - Supports merge conflict resolution via VS Code diff viewer

### Changed

- Updated `.stylelintignore` to exclude `.netlify` directory
- Updated `lint:md` script to exclude the `build/` and `.netlify/` directories
- Refined `svelte.config.js` to support alternate build targets (Vercel →
  Netlify via adapter switch)
- Audit builds now use isolated `.env` config and a separate Netlify site token
- Bumped project version to `v1.25.8`

---

## [1.25.7] - 2025-11-11

### Added

- Introduced `src/lib/security/probely.js` helper module to detect Probely
  vulnerability scanner requests via normalized IP and User-Agent matching.
  - Supports case-insensitive substring matching for known Probely UA fragments
    (`ProbelySPDR/`, etc.).
  - IP allowlisting based on published ranges:
    <https://help.probely.com/en/articles/5112461/>
- Added unit test suite `tests/unit/server/lib/security/probely.test.js` to
  verify robustness of `isProbelyScanner()` logic against UA/IP variations and
  edge cases.

### Changed

- Updated `hooks.server.js` to integrate `isProbelyScanner()` as a drop-in
  replacement for inline Probely detection logic, improving clarity and
  testability.
- Contact details and motto updated in `static/.well-known/humans.txt`.
- Refreshed last modified dates in `static/sitemap.xml`.
- Minor cosmetic changes to `static/robots.txt`.
- Corrected fallback metadata in `+layout.svelte`.
- Removed inline styles from `src/lib/components/PWAInstallButton.svelte` and
  `src/lib/components/foss/FossFeatures.svelte`.
  - Moved styles to `src/lib/styles/css/default.css`.
  - Regenerated `global.min.css` bundle with LightningCSS.
- Minor optimizations and cleanup to several files:
  - `src/lib/components/RedirectPage.svelte`
  - `src/lib/components/layout/Footer.svelte`
  - `src/lib/pages/AboutContent.svelte`
  - `src/lib/pages/TermsConditionsContent.svelte`
  - `src/lib/pages/TermsUseContent.svelte`
  - `src/routes/contact/+page.svelte`
  - `src/routes/posts/+page.svelte`
  - `src/routes/privacy-rights/+page.svelte`
- Bumped project version to `v1.25.7`.
- Updated dependencies:
  - `autoprefixer` `^10.4.21` → `^10.4.22`
  - `browserslist` `^4.27.0` → `^4.28.0`
  - `svelte` `5.43.3` → `5.43.6`
  - `svelte-check` `^4.3.3` → `^4.3.4`
  - `posthog-js` `^1.285.1` → `^1.290.0`
  - `vite` `^7.1.12` → `^7.2.2`

---

## [1.25.6] - 2025-11-04

### Security

- Hardened `Content-Security-Policy (CSP)` in `hooks.server.js`:
  - Environment-specific policies for `production`, `audit`, `dev`, and `test`
  - Added real CSP reporting endpoint (`csp.netwk.pro`) in production
  - Report-only mode enabled in non-prod for safer diagnostics
- Added `/api/mock-csp` endpoint to capture and log CSP violation reports in
  non-prod environments

### Changed

- Updated `README.md` with detailed explanation of the CSP enforcement strategy
  and future nonce-based roadmap
- Moved inline styles from `Badges.svelte` and `Logo.svelte` to external
  stylesheet (`default.css`)
- Regenerated `global.min.css` using LightningCSS to reflect updated external
  styles
- Bumped project version to `v1.25.6`
- Updated dependencies:
  - `@eslint/js` `^9.39.0` → `^9.39.1`
  - `eslint` `^9.39.0` → `^9.39.1`
  - `eslint-plugin-jsdoc` `^61.1.11` → `^61.1.12`
  - `svelte` `5.43.2` → `5.43.3`
  - `posthog-js` `^1.284.0` → `^1.285.1`

### Fixed

- Updated `probely-scan.yml` GitHub workflow to utilize the correct API endpoint
  and cURL requests.

---

## [1.25.5] - 2025-11-03

### Added

- Introduced `static/b173de6c44c144c1b186841b88d51c67.txt` for use with
  [IndexNow](https://www.indexnow.org) and Bing Webmaster Tools.

### Changed

- Bumped project version to `v1.25.5`.

### Fixed

- Corrected the URLs for the HTML versions of the licenses in
  `static/sitemap.xml`.

---

## [1.25.4] - 2025-11-03

### Added

- `detectEnvironment()` now returns:
  - `isDebug` boolean (true if `isDev` or `isTest`)
  - `isLocalhost` (optional, in browser contexts)
- Support for `PUBLIC_POSTHOG_PROJECT_KEY` using `import.meta.env`
- Dynamic PostHog initialization (`initPostHog`) now uses env-based key
  injection
- vite.config.js:
  - `envPrefix: ['PUBLIC_']` added to expose public vars to client
  - Console banner for `ENV_MODE`, `PUBLIC_ENV_MODE`, and audit-mode warning
- CSP debug logs gated behind `isDebug` and server-only context
- `.env.production` support via `--mode=production` guidance
- Conditional `minify` flag for `lightningcssPlugin` based on `mode`
  (`production` or `audit`)

### Changed

- Environment detection (`env.js`) now respects hostname overrides and
  normalizes fallback logic for SSR/client consistency
- Logs in `hooks.server.js` and PostHog analytics client are now gated by
  `isDebug` to avoid unnecessary noise in production
- Better logging structure for PostHog initialization, including full
  `import.meta.env` dump in debug mode
- Bumped project version to `v1.25.4`

### Fixed

- Broken or undefined env var behavior due to missing `envPrefix` in
  `vite.config.js`
- Client-only `import.meta.env.PUBLIC_*` variables incorrectly resolving as
  `undefined` in production builds
- CSP not reflecting audit context due to host-based detection mismatch

### Developer Notes

- `.env.production` is **now required** for full environment variable injection
  during `npm run build --mode=production` or Vercel deployments.
  - Without it, `PUBLIC_` variables (e.g. `PUBLIC_POSTHOG_PROJECT_KEY`) may
    resolve as undefined in the client bundle.
  - Local builds can still fall back to `.env` or `.env.development` by default.

---

## [1.25.3] - 2025-11-03

### Changed

- Updated `posthog.js` to display environmental context logs only in development
  and testing environments.
- Bumped project version to `v1.25.3`.

### Removed

- Removed **Branch Guard** workflow (`.github/workflows/branch-guard.yml`), as
  it was resulting in mostly false positives.

---

## [1.25.2] - 2025-11-03

### Changed

- **Unified Environment Detection (`env.js`)**
  - Added support for server-side hostname injection via optional `hostOverride`
    parameter.
  - Enables accurate audit environment detection on both server
    (`hooks.server.js`) and client.
  - Logs the resolved environment and host when executed on the server.
  - Maintains safe fallback behavior for client-only usage.

- **CSP Handling (`hooks.server.js`)**
  - Replaced reliance on `window.location` (unavailable on server) with
    `event.url.hostname` for host detection.
  - Now correctly applies hardened audit-mode CSP in deployments matching
    `*.audit.netwk.pro`.
  - Improved logging for audit/test/prod environment resolution during server
    request lifecycle.

- **Build Diagnostics (`vite.config.js`)**
  - Added `stderr` output for `audit` mode builds to ensure visibility in CI
    logs.
  - Displays a prominent `🔒 Audit Mode Detected` tag during Vercel and local
    builds.
  - Continues to log `ENV_MODE`, `PUBLIC_ENV_MODE`, and `NODE_ENV` for
    build-time inspection.

- Bumped project version to `v1.25.2`.

---

## [1.25.1] - 2025-11-02

### Added

- Introduced new **environment diagnostics endpoint** at
  `src/routes/api/env-check/+server.js`.
  - Returns resolved build and runtime environment data for verification.
  - Useful for confirming `ENV_MODE` / `PUBLIC_ENV_MODE` propagation on Vercel
    builds.
  - Helps troubleshoot environment mismatches between build-time and client-side
    contexts.

### Changed

- **vite.config.js**
  - Enhanced configuration to log build mode and environment variables during
    bundling.
  - Prints `mode`, `ENV_MODE`, `PUBLIC_ENV_MODE`, and `NODE_ENV` to aid CI/CD
    debugging.
  - Uses color-coded console output for clear visibility in build logs.
- **env.js**
  - Simplified and stabilized environment detection logic for better
    cross-environment consistency.
  - Removed redundant imports and corrected handling of static vs dynamic
    `BUILD_ENV_MODE`.
  - Improved comments and type annotations for maintainability and IDE
    autocompletion.
- Bumped project version to `v1.25.1`.

### Developer Experience

- Build logs now clearly display environment information before bundling.
- `env-check` API endpoint provides real-time environment inspection without
  rebuilding.

---

## [1.25.0] - 2025-11-02

### Added

- Introduced unified environment detection utility (`src/lib/utils/env.js`) with
  full **JSDoc typing**.
  - Normalizes `process.env` and `import.meta.env` usage across SSR (Node) and
    client contexts.
  - Safely handles browser environments where `process` is undefined.
  - Provides standardized flags for:
    - `isDev`, `isProd`, `isAudit`, `isCI`, and `isTest`
  - Enables consistent environment checks across analytics, CSP, and runtime
    logic.

- Added hybrid **environment + host-based analytics guard** in
  `src/lib/stores/posthog.js`.
  - Automatically disables PostHog tracking in `audit` mode or when hostname
    matches `*.audit.netwk.pro`.
  - Prevents analytics initialization during development and test contexts.
  - Uses the shared `detectEnvironment()` utility for centralized logic.
  - Improves runtime logging for environment-specific behavior.

### Changed

- Updated `hooks.server.js` to include a dedicated **audit environment block**
  for Content Security Policy (CSP).
  - Hardened audit CSP by removing all analytics-related sources (`posthog.com`,
    `posthog-assets.com`).
  - Redirects CSP violation reporting to the mock endpoint (`/api/mock-csp`) in
    audit mode.
  - Preserves full HSTS and other production security headers for audit
    deployments.
  - Added clear separation between `test`, `audit`, and `prod` security
    policies.
  - Improved console debugging for environment detection (`NODE_ENV`,
    `ENV_MODE`).

- Refactored **environment detection logic** for improved reliability across
  client and server contexts.
  - Added unified environment resolver at `src/lib/utils/env.js` to standardize
    detection for `dev`, `prod`, `audit`, `ci`, and `test` modes.
  - Ensures consistent handling of both `process.env.*` (Node/SSR) and
    `import.meta.env.*` (Vite/client) variables.
  - Prevents mismatched behavior between browser-side analytics (`posthog.js`)
    and server-side policies (`hooks.server.js`).
  - Automatically falls back to `'unknown'` if no explicit mode is set, avoiding
    build-time exceptions.

- Refactored **Branch Guard** workflow (`.github/workflows/branch-guard.yml`)
  for improved accuracy and reduced noise.
  - Adjusted detection logic to **ignore merge commits**, Dependabot updates,
    and automated actions.
  - Ensures workflow warnings are shown **only for true direct commits** to
    protected branches (`master`, `main`).
  - Simplified step output and summary formatting for clearer reporting in the
    Actions log and job summary.
  - Maintains lightweight permissions (`contents: read`) and executes entirely
    without repository writes.
  - Improves reliability of branch protection monitoring without affecting CI or
    merge operations.
- Bumped project version to `v1.25.0`.

### Fixed

- Resolved client-side crash in browser environments caused by `process.env`
  being undefined.
  - Implemented defensive checks in `env.js` for `process` availability.
  - Eliminated reference errors during client-side initialization of analytics.

### Developer Experience

- Simplified future configuration by consolidating environment checks into a
  single typed utility.
- Improved maintainability and Vercel compatibility by ensuring `.env.audit` and
  `PUBLIC_ENV_MODE` variables propagate correctly to both client and server
  environments.

### Developer Notes

- When deploying audit builds, ensure Vercel environment variables include:

```bash
ENV_MODE=audit
PUBLIC_ENV_MODE=audit
```

This enables analytics filtering and CSP hardening for the audit environment.

- Audit deployments retain full HTTPS and security headers but omit telemetry
  and external CSP reporting.

---

## [1.24.5]

### Added

- Introduced **Branch Guard workflow** (`.github/workflows/branch-guard.yml`) to
  automatically enforce branch protection policies.
  - Ensures consistent branch naming conventions.
  - Blocks direct pushes to protected branches (e.g., `master`, `main`, and
    `release/*`).
  - Provides early validation for pull requests and feature branches to maintain
    repository integrity.
- Introduced comprehensive pre-push checks for code consistency and style
  compliance.
  - Added optional `simple-git-hooks` configuration to automate local linting
    before commits or pushes.
  - Implemented `lint:all` script using `npm-run-all` for efficient, parallel
    execution of linters.
  - Ensures **ESLint**, **Stylelint**, **Markdownlint**, and **Prettier** all
    run before code is committed, improving codebase hygiene and preventing
    formatting drift.
  - Designed for **developer-side speed and reliability**, running linters in
    parallel while deferring `format` (Prettier) until after lint checks
    complete for safety.
- Added **hybrid linting configuration**:
  - Parallel execution for static lint tasks (`eslint`, `stylelint`,
    `markdownlint`).
  - Sequential Prettier formatting step for deterministic, race-free execution.

### Changed

- Reorganized local linting commands for clarity and consistency, consolidating
  redundant sequential scripts into the `lint:all` aggregator.
- Improved developer experience with faster pre-push validations and clearer
  script naming conventions.
- Bumped project version to `v1.24.5`.

### Developer Experience

- Enhanced local development workflow by introducing **fast, parallel linting**
  and **optional pre-commit hooks**, reducing turnaround time for style and
  quality checks.
- Simplified npm scripts for readability and maintainability by adopting
  `npm-run-all` as the central task runner.

### Notes

- For instructions on installing and configuring the new dependencies, please
  see the
  **[Editor Configuration](https://github.com/netwk-pro/netwk-pro.github.io/wiki/Editor-Configuration#automation)**
  section of the [Wiki](https://github.com/netwk-pro/netwk-pro.github.io/wiki).

> **Note:** Version `1.24.4` was merged but not tagged or released.  
> Subsequent updates are reflected in `v1.24.5` and later.

---

## [1.24.4]

### Documentation

- Added a **Continuous Security & Dependency Checks** section to `README.md`,
  outlining the automated vulnerability and dependency analysis integrated into
  CI/CD workflows.

### Added

- Introduced **non-blocking** `npm audit` **step** in the
  `build-and-publish.yml` workflow to automatically detect known vulnerabilities
  during dependency installation.
- Introduced **[Probely](https://probely.com/) Dynamic Application Security
  Testing (DAST)** integration via a new GitHub Actions workflow at
  `.github/workflows/probely-scan.yml`.
  - Executes **weekly automated scans** of the `audit.netwk.pro` environment
    every Tuesday at 09:00 UTC.
  - Authenticates securely using a scoped **API key** stored in GitHub Secrets
    (`PROBELY_API_KEY`).
  - Polls the Probely API for scan completion and retrieves the full **HTML
    vulnerability report**.
  - Uploads reports as workflow **artifacts** for maintainers to review.
  - Includes a 60-minute timeout and supports manual triggering via
    `workflow_dispatch`.
  - Configured for **read-only testing** against non-production environments to
    safely identify potential web and API vulnerabilities.
  - Future updates will introduce automated issue creation and alerting for
    high-severity findings.

### Changed

- Updated `static/robots.txt` to exclude redirect routes and sensitive/internal
  endpoints (e.g., `/api`, `/relay-*`, `/consultation`, `/contact`, `/status`,
  etc.) from automated crawlers and vulnerability scanners.
- Bumped project version to `v1.24.4`.

### Security

- Enhanced continuous security coverage through the addition of **Probely DAST**
  for dynamic web and API vulnerability testing.
- Maintained and improved **GitLeaks** secret scanning across pull requests and
  scheduled full-history scans.
- Together, these workflows now provide full-spectrum coverage across **SAST**
  (static analysis) and **DAST** (dynamic analysis) layers within the CI/CD
  pipeline.

---

## [1.24.3]

### Changed

- Bumped project version to `v1.24.3`.
- Updated `.github/workflows/secret-scan.yml` to utilize a unique
  `CODEQL_ACTION_ANALYSIS_KEY` to avoid conflicts with CodeQL.
- Updated `static/robots.txt` to disallow crawling of the `/api` route.

### Fixed

- Corrected naming of `static/7cbb39ce-750b-43da-83b8-8980e5554d4d.txt`.

---

## [1.24.2]

### Added

- Introduced new text file to prove ownership of the domain for
  **[Probely](https://probely.com/) DAST scans** in `static/`.

### Changed

- Bumped project version to `v1.24.2`.
- Updated `author.url` in `package.json` to reflect updated bio site, now
  located at [bio.netwk.pro](https://bio.netwk.pro).

---

## [1.24.1]

### Changed

- Bumped project version to `v1.24.1`.
- Updated **GitLeaks workflow** (`.github/workflows/secret-scan.yml`):
  - Reworked Gitleaks step to use official environment variables
    (`GITLEAKS_REPORT_PATH`, `GITLEAKS_LICENSE`) for compatibility with
    `gitleaks/gitleaks-action@v2`.
  - Added explicit handling for runs with no detected secrets (skips JSON
    parsing when no report is generated).
  - Improved summary step output with clear “No leaks detected” message and
    reduced false warnings.
  - Ensured consistent artifact uploads and safer fork-handling conditions.
- Lighthouse now points to the new audit version of the site at
  [audit.netwk.pro](https://audit.netwk.pro).

---

## [1.24.0]

### Added

- Introduced [GitLeaks](https://github.com/gitleaks/gitleaks-action) secret scan
  CI action as `.github/workflows/secret-scan.yml`.
- Introduced two-phase scan strategy:
  - **Pull Request scans** to detect secrets before merge.
  - **Nightly scheduled scans** (`cron: "0 4 * * *"`) for full-history coverage.
- Added **artifact upload** for the `gitleaks-report.json` file, allowing
  maintainers to download complete results from the Actions UI.
- Implemented **public-safe summary output** in `$GITHUB_STEP_SUMMARY`:
  - Displays secret descriptions only.
  - Redacts file paths and other sensitive details.
  - Provides a concise, readable summary of findings.
- Added **GitHub Issue creation step** to automatically open a security issue
  when leaks are detected.
- Integrated optional **ntfy.sh notifications** for real-time alerting on secret
  leaks.
- Implemented **fork-safety guards** to prevent workflows triggered from
  untrusted forks from:
  - Accessing organization secrets (license keys, ntfy topic).
  - Uploading artifacts or creating issues.
- Added descriptive comments and logical layer separation:
  - **Layer 1 – Output Redaction**
  - **Layer 2 – Secret / Fork Handling**

### Changed

- Bumped project version to `v1.23.1`.
- Updated `.node-version` and `.nvmrc` to utilize **Node.js** `24.11.0` (LTS).
- Updated CI workflows to utilize `node-version: 24`:
  - `build-and-publish.yml`
  - `lighthouse.yml`
  - `meta-check.yml`
  - `playwright.yml`
  - `publish-test.yml`
  - `templates/publish.template.yml`
- Updated dependencies:
  - `@eslint/js` `^9.38.0` → `^9.39.0`
  - `eslint` `^9.38.0` → `^9.39.0`
  - `globals` `^16.4.0` → `^16.5.0`
  - `posthog-js` `^1.282.0` → `^1.284.0`

### Security

- Added **automated SAST scanning** via GitLeaks to prevent secrets and
  credentials from being committed.
- Implemented **security event reporting** via GitHub’s Code Scanning interface
  (SARIF upload supported).
- Configured **automated notifications** for detected leaks via GitHub Issues
  and optional ntfy alerts.

---

## [1.23.0] - 2025-10-30

### Documentation

- Updated `src/lib/README.md` to reflect newly added app constants.

### Changed

- Refactored all route files to use named imports from `$lib/components` and
  `$lib/pages` barrel modules, replacing individual `.svelte` imports for
  improved consistency and maintainability.
- Changed `COMPANY_INFO.APP_NAME` constant to `Network Pro™` in
  `src/lib/index.js`.
  - Removed unnecessary `&trade;` symbol from files that utilize the app
    constant.
- Changed `/license` and `/foss-spotlight` routes to `/legal` and `/foss`,
  respectively, for more intuitive navigation.
  - Updated all references to the new routes, `/legal` and `/foss`.
  - Updated `vercel.json` to redirect `/license` to `/legal`, and
    `/foss-spotlight` to `/foss`.
- Refactored Playwright helper utilities to modern standards:
  - Replaced deprecated `page.waitForNavigation()` with `waitForURL()` and
    `waitForLoadState()` in `clickAndWaitForNavigation()` for improved SPA and
    full-page navigation reliability.
  - Simplified logic and removed unsupported `lastResponse()` usage.
  - Improved test stability for mobile navigation (especially in CI
    environments).
- Modified `tests/unit/server/meta.test.js` to match on `Locking Down Networks`,
  rather than `Network Pro`, which is now dynamically attached.
- Refreshed **Last Modified** timestamps in `static/sitemap.xml`.
- Updated `.node-version` and `.nvmrc` to utilize **Node.js** `22.21.1` (LTS).
- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.48.4**.
- Bumped project version to `v1.23.0`.
- Updated dependencies:
  - `@sveltejs/kit` `2.48.3` → `2.48.4`
  - `svelte` `5.43.0` → `5.43.2`
  - `eslint-plugin-svelte` `^3.12.5` → `^3.13.0`

- Refactored metadata and SEO handling for consistency and maintainability:
  - Centralized all `<meta>` and `<title>` management in
    `src/lib/components/MetaTags.svelte`.
  - Removed redundant per-page `<svelte:head>` entries and `MetaTags` imports in
    individual `+page.svelte` files.
  - Added dynamic canonical URL generation using route `pathname` from
    `+layout.js`.
  - Implemented automatic title and description suffixing:
    - Titles now end with `— Network Pro™`.
    - Descriptions now end with
      `| Security, Networking, Privacy — Network Pro Strategies`.
  - Cleaned up fallback values (`defaultTitle`, `defaultDescription`,
    `defaultMeta`) to prevent redundant branding text.
  - Adjusted layout structure to ensure correct canonical and OpenGraph metadata
    per route.

- Updated `src/app.html`:
  - Removed duplicate document sections and placeholder meta tags.
  - Verified correct `%sveltekit.head%` placement for dynamic head injection.
  - Moved static PWA-related metadata (e.g., `<meta name="theme-color">`) into
    `app.html`.
  - Retained dynamic icons and preload links for cache-busted assets via
    `+layout.svelte`.

### Security

- Added transitive dependency overrides to address reported vulnerabilities:
  - `tar@7.5.1` → `tar@7.5.2` (fixes CVE-2025-64118: race
    condition/uninitialized memory exposure).
- Confirmed overrides applied correctly via `npm ls` and `npm explain`.

---

## [1.22.2] - 2025-10-29

### Documentation

- Rewrote `CONTRIBUTING.md` to accurately describe the modern SvelteKit
  contribution workflow.
  - Updated guidelines for branch naming, code style, and pull request
    submission.
  - Removed outdated references to Webpack and `build/` artifacts.
- Moved `CONTRIBUTING.md` and `CODE_OF_CONDUCT.md` to the organization’s
  `.github` repository to centralize contribution and conduct policies across
  all projects.

### Added

- Introduced `vite-plugin-devtools-json` as a new `devDependency` to improve
  DevTools and JSON inspection support.
  - Added plugin configuration in `vite.config.js`.
- Added `.ncurc.json` configuration to define rules for `npm-check-updates`,
  preventing automatic upgrades of version-linked packages such as `vitest` and
  `@vitest/coverage-v8`.
- Added the term `ncurc` to `cspell.json` to prevent false-positive spell-check
  warnings.

### Changed

- Updated GitHub workflows to utilize `actions/upload-artifact@v5` and
  `actions/setup-node@v6`:
  - `templates/publish.template.yml`
  - `build-and-publish.yml`
  - `lighthouse.yml`
  - `meta-check.yml`
  - `playwright.yml`
  - `publish-test.yml`
- Improved **Svelte 5** / Rune compatibility in `vitest.config.client.js`:
  - Added `optimizeDeps.include` configuration to ensure `.svelte` files are
    properly transformed during testing, and to align with **Vitest 4.x** and
    future **Vite 6** compatibility.
  - Prevents `rune_outside_svelte` errors and prepares for future **Vitest 4.x**
    updates.
- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.48.3**.
- Modified `.node-version` and `.nvmrc` to reflect **Node.js** version `22.21.0`
  (LTS).
- Bumped project version to `v1.22.2`.
- Updated dependencies:
  - `@eslint/compat` `^1.4.0` → `^1.4.1`
  - `@sveltejs/adapter-vercel` `^6.0.0` → `^6.1.1`
  - `@sveltejs/kit` `2.47.2` → `2.48.3`
  - `browserslist` `^4.26.3` → `^4.27.0`
  - `eslint-plugin-jsdoc` `^61.1.5` → `^61.1.11`
  - `posthog-js` `^1.278.0` → `^1.282.0`
  - `svelte` `5.41.1` → `5.43.0`
  - `vite` `^7.1.11` → `^7.1.12`

---

## [1.22.1] - 2025-10-21

### Documentation

- Updated directory structure and **static/pgp** section of `README.md`.

### Changed

- Bumped project version to `v1.22.1`.
- Updated the text and layout of `AboutContent.svelte`.
- Added a link to the privacy email address in `PrivacyContent.svelte` and
  `PrivacyDashboard.svelte` for easier access.
- Updated the text of `ServicesContent.svelte`.
- Increased default Playwright test timeouts for navigation-sensitive suites
  (Desktop and Mobile) to improve stability under CI latency conditions.
- Implemented `Promise.all()` pattern for combined click and navigation waits,
  reducing flakiness in route transition tests.
- Updated the `about` link navigation tests in both Desktop and Mobile scenarios
  to include:
  - Explicit `page.waitForLoadState('domcontentloaded')` calls before
    assertions.
  - Extended per-suite timeouts (`90s`) using `test.setTimeout(90000)` for
    reliability on slower environments.
  - Added fallback `waitForURL('\*\*/about', { timeout: 60000 })` to ensure
    deterministic routing checks.
- Adjusted test structure for consistency across device profiles and browsers.
- Verified local runs remain performant while increasing tolerance for **CI
  network latency**.

### Fixed

- Corrected `TermsUseContent.svelte` to reflect hosting by Vercel, not Netlify.
- Corrected license identifier syntax on the following pages:
  - `AboutContent.svelte`
  - `FossContent.svelte`
  - `LicenseContent.svelte`
  - `PrivacyContent.svelte`
  - `PrivacyDashboard.svelte`
  - `ServicesContent.svelte`
  - `TermsConditionsContent.svelte`
  - `TermsUseContent.svelte`

---

## [1.22.0] - 2025-10-20

### Added

- Introduced **dynamic QR code image imports** using `import.meta.glob` in
  `src/lib/images.js`.
- Implemented new `getQR()` helper function for streamlined QR lookups.
- Added `QR_IMAGES` registry for centralized QR asset management.
- Created dedicated PGP key data module (`src/lib/data/pgpKeys.js`) with dynamic
  QR bindings.
- Added new app constants (`EMAIL_LINK`, `SECURE_LINK`, `PRIVACY_LINK`) to:
  - `src/lib/index.js`
  - `src/lib/types/appConstants.js`
- Re-exported `src/lib/data/pgpKeys.js` from `src/lib/index.js`.
- Added favicon and manifest entry for `icon-about.png`.
- Introduced updated **contact assets block** in `AboutContent.svelte` with
  enhanced typing.
- Exported `src/lib/img/powered-by-proton.svg` from `src/lib/images.js`.
- Added missing JSDoc annotation to `src/lib/data/fossData.js`.
- Added updated PGP key for `support@netwk.pro` (previously
  `support@neteng.pro`).

### Changed

- Bumped project version to `v1.22.0`.
- Updated generator metadata in `src/app.html` to reflect **SvelteKit 2.47.2**.
- Refactored **PGPContent.svelte** to use the `getQR()` helper and dynamic QR
  registry.
- Refactored **AboutContent.svelte** to use the centralized `PGP_KEYS` dataset
  and app constants.
- Split PGP key fingerprints into two lines for improved readability.
- Enhanced **images.js** with support for eager QR image imports.
- Replaced static PGP imports with automated dynamic resolution.
- Updated **manifest.json** to reference the new app icon.
- Revised layout and text consistency for PGP and contact sections in
  **AboutContent.svelte**.
- Updated type definitions in `src/lib/types/appConstants.js` for `CONTACT`
  constants.
- Cleaned up unused imports and improved inline JSDoc typings throughout the
  app.
- Updated asset references in `IGNORE_PATHS` and `REQUIRED_ASSETS` in
  `src/service-worker.js`.
- Added spacing adjustments to the tagline in **Logo.svelte**.
- Updated **HeaderDefault.svelte** to reference the global constant for the
  **Blog** link.
- Revised text and app constant usage in **HomeContent.svelte**.
- Updated the contact section and **Effective Date** in
  **ServicesContent.svelte**.
- Rebuilt `src/lib/styles/global.min.css` using **LightningCSS**.
- Refreshed `_Last Modified_` timestamps in `static/sitemap.xml`.

### Fixed

- Fixed SSR error caused by missing `getQR` reference during page load.
- Corrected destructuring of `CONTACT` constants during SSR initialization.
- Fixed fingerprint rendering fallback when fingerprint type was non-array.
- Adjusted QR image alignment and eager/lazy decoding behavior.

### Removed

- Deleted outdated static assets from `static/pgp`, replaced with dynamically
  loaded QR images.
- Removed redundant manual image imports from legacy sections of `images.js`.
- Removed unnecessary comment block from the `<head>` section of `src/app.html`.
- Removed `font-weight: bold` property from the `.fingerprint` CSS class in
  `src/lib/styles/css/default.css`.

### 🧩 Technical Notes

- Updated `vite` from `v7.1.10` → `v7.1.11` to address **CVE-2025-62522**.
- Updated dependencies for SvelteKit `2.47.2` compatibility:
  - `@sveltejs/kit`, `svelte`, `vite`, and `eslint`-related plugins.
- Cleaned up build cache and service worker registration logic in
  `src/service-worker.js`.

---

## [1.21.1] - 2025-10-17

### Added

- Introduced universal relay mock handler at
  `src/routes/relay-[slug]/[...catchall]/+server.js` to consolidate test-only
  endpoints such as `flags`, `config`, and `config.js`.
- Added fallback support for `GET`, `HEAD`, and `OPTIONS` methods within the
  catchall relay handler.

### Changed

- Bumped project version to `v1.21.1`.
- Standardized header in various files:
  - `.editorconfig`
  - `.env.template`
  - `.gitattributes`
  - `.gitignore`
  - `.prettierignore`
  - `.stylelintignore`

### Removed

- Deleted unneeded comments in `stylelint.config.js` and `.markdownlint.mjs`.

---

## [1.21.0] - 2025-10-17

### Added

- Introduced modular analytics initializer at `src/lib/utils/initAnalytics.js`
  to handle PostHog tracking, asset preloading, and cleanup logic.

### Changed

- Bumped project version to `v1.21.0`.
- Added `pageleave` to `cspell.json` to support custom PostHog events.
- Expanded `lint` script in `package.json` to include `.cjs` files.
- Updated `src/service-worker.js` to correctly exclude `security.txt.sig` from
  caching.
- Refactored `+layout.svelte` to use the new `initAnalytics.js` utility for
  cleaner side-effect management.
- Updated fallback meta description logic in both `+layout.svelte` and
  `+layout.js`.
- Adjusted `"purpose"` value in `static/manifest.json` from `"any maskable"` to
  `"maskable"` for improved PWA icon support.
- Increased spacing before contact info in `src/lib/pages/HomeContent.svelte`.
- Enhanced `registerServiceWorker.js` to skip SW registration in Firefox during
  development, preventing known `/@fs/` path evaluation errors.
- Integrated automatic cleanup of existing service workers in
  `registerServiceWorker.js` when running in Firefox + dev mode.
- Improved logging clarity in `registerServiceWorker.js` to better distinguish
  SW lifecycle behavior by environment.
- Updated `unregisterServiceWorker.js` to include scoped SW logging when
  unregistering.
- Refactored `posthog.js` to add conditional guards for suppressing noisy
  analytics errors in development mode.

---

## [1.20.0] - 2025-10-17

### Added

- Implemented new **Services** route at `/services`:
  - Created `src/routes/services/+page.server.js` and
    `src/routes/services/+page.svelte`.
  - Added full Services content in `src/lib/pages/ServicesContent.svelte`.
  - Introduced **Services Summary Table** component
    (`src/lib/components/ServiceSummaryTable.svelte`).
- Added corresponding CSS for Services route in
  `src/lib/styles/css/default.css`.
- Added PostHog Cloud proxy rewrites to `vercel.json` for analytics endpoint.
- Added new terms to `cspell.json`: `hcaptcha`, `serv`, and `tshoot`.
- Updated CI workflows to use **npm v11.6.2** and added `packages: write`
  permission with `GITHUB_TOKEN` for GPR publishing:
  - `.github/workflows/build-and-publish.yml`
  - `.github/workflows/publish-test.yml`
  - `.github/workflows/templates/publish.template.yml`
- Updated `.github/workflows/meta-check.yml` to explicitly use the
  `ubuntu-24.04` runner.

### Changed

- Bumped project version to `v1.20.0`.
- Updated generator metadata in `src/app.html` to reflect `SvelteKit 2.47.1`.
- Updated `HeaderDefault.svelte` and `HeaderHome.svelte` to include a "Services"
  section in navigation.
- Rebuilt `src/lib/styles/global.min.css` using **LightningCSS**.
- Updated content in:
  - `src/lib/pages/AboutContent.svelte` – added contact info and consultation
    link.
  - `src/lib/pages/HomeContent.svelte` – added company contact info.
  - `src/lib/pages/PrivacyContent.svelte` – added new _Security & Anti-Abuse
    Measures (hCaptcha)_ section.
  - `src/lib/pages/LicenseContent.svelte` – relocated internal comment.
- Modified import handling for `RedirectPage` in
  `src/routes/consultation/+page.svelte`.
- Updated `src/hooks.server.js`:
  - Corrected `isTestEnvironment` constant.
  - Relaxed CSP rules for development mode to support local PostHog proxy.
- Updated `static/sitemap.xml` to include the `/services` route and refresh
  _Last Modified_ timestamps.
- Updated author metadata (`@author`) from **SunDevil311** → **Scott Lopez**
  across all relevant JS files, including scripts, libs, and tests.
- Updated dependencies:
  - `dompurify` `^3.2.7` → `^3.3.0`
  - `posthog-js` `^1.271.0` → `^1.276.0`
  - `semver` `^7.7.2` → `^7.7.3`
  - `svelte` `^5.39.9` → `^5.40.2`
  - `@eslint/js` `^9.37.0` → `^9.38.0`
  - `@playwright/test` `^1.55.1` → `^1.56.1`
  - `@sveltejs/adapter-vercel` `^5.10.3` → `^6.0.0`
  - `@sveltejs/kit` `2.44.0` → `2.47.1`
  - `eslint` `^9.37.0` → `^9.38.0`
  - `eslint-plugin-jsdoc` `^60.8.2` → `^61.1.4`
  - `markdownlint` `^0.38.0` → `^0.39.0`
  - `playwright` `^1.55.1` → `^1.56.1`
  - `svelte-check` `^4.3.2` → `^4.3.3`
  - `vite` `^7.1.9` → `^7.1.10`

### Removed

- Deleted redundant comment from `src/routes/layout.svelte`.

### 🧩 Technical Notes

<!-- markdownlint-disable MD036 -->

**PostHog Proxy and CSP Adjustments**

- Introduced `/relay-MSR0` reverse proxy via **Vercel rewrites** to route
  PostHog analytics traffic through the site origin, improving privacy
  compliance and avoiding CORS preflight requests.
- Updated `vercel.json` accordingly to map:
  - `/relay-MSR0/static/(.*)` → `https://us-assets.i.posthog.com/static/$1`
  - `/relay-MSR0/(.*)` → `https://us.i.posthog.com/$1`
- Adjusted Content Security Policy (CSP) in `src/hooks.server.js`:
  - Removed explicit `/relay-MSR0` source from `connect-src` (invalid in CSP).
  - `'self'` now implicitly allows `/relay-MSR0` requests on the same origin.
  - Development CSP remains more permissive (`unsafe-inline`, `unsafe-eval`,
    `localhost:*`) for compatibility with PostHog local testing.

**Miscellaneous**

- Confirmed `initPostHog()` dynamic import strategy prevents SSR evaluation
  errors.
- Verified service worker (`service-worker.js`) continues caching non-PostHog
  requests correctly.
- Verified `Strict-Transport-Security` and other headers remain unaffected by
  proxy rewrite behavior.

<!-- markdownlint-enable MD036 -->

---

## [1.19.0] - 2025-10-06

### Added

- **`src/lib/components/index.js`**, **`src/lib/components/foss/index.js`**,
  **`src/lib/components/layout/index.js`**
  - Introduced explicit component export modules to improve import consistency
    across the library.
  - Added wildcard exports in `src/lib/index.js` for these component modules,
    enabling `$lib/components/...` shorthand imports.
- **`tests/unit/client/lib/PWAInstallButton.test.js`**
  - Added focused unit tests for `PWAInstallButton.svelte` verifying
    install-event handling and user-prompt logic using `Vitest` and
    `@testing-library/svelte`.
- **`src/lib/README.md`**, **`src/lib/types/README.md`**
  - Added contextual documentation for the library and type definition
    directories.
  - Clarifies module structure, export hierarchy, and intended usage for
    contributors.

### Changed

- Bumped project version to `v1.19.0`.
- Updated `src/lib/pages/AboutContent.svelte` with new services
- Added DOM and animation mocks (`window.matchMedia`,
  `Element.prototype.animate`) to `vitest-setup-client.js` to stabilize
  component transition tests.
- Updated `src/lib/index.js` to export all component and utility submodules
  explicitly, replacing previous implicit import behavior.
- Centralized page-level component exports in `src/lib/pages/index.js` for
  consistent import structure.
- Updated `src/routes/+layout.svelte` to import objects from submodules, instead
  of by their explicit alias
- Minor alignment in `src/routes/+page.svelte` and
  `src/routes/links/+page.svelte` with updated component imports
- Moved inline CSS fom `src/lib/components/FullWidthSection.svelte` into
  `src/lib/styles/css/default.css`
- Generated an updated `src/lib/styles/global.min.css` file with LightningCSS
- Updated `.gitignore` to remove duplicate `.vercel` entry
- Updated last modified dates in `static/sitemap.xml`
- Updated dependencies:
  - `eslint-plugin-jsdoc` `^60.8.1` → `^60.8.2`
  - `posthog-js` `^1.270.1` → `^1.271.0`
  - `svelte` `5.39.8` → `5.39.9`

---

## [1.18.5] - 2025-10-05

### Added

- Added Vercel CLI scripts to `package.json`, including `dev:vercel` and
  `build:vercel`.

### Changed

- Bumped project version to `v1.18.5`.
- Updated generator metadata in `app.html` to reflect `SvelteKit 2.44.0`.
- Added `scripts/testRedirects.js` to `.gitignore`.
- Cleaned up header in `jsconfig.template.jsonc`.
- Updated **Repository Structure** section in `README.md`.
- Restructured `CHANGELOG.md` such that sections are presented in alphabetical
  order.
- Corrected JSDoc annotations in `static/disableSw.js`.
- Updated dependencies:
  - `@sveltejs/kit` `2.43.8` → `2.44.0`
  - `eslint-plugin-jsdoc` `^60.8.0` → `^60.8.1`

### Documentation

- Revised **Repository Structure** to accurately reflect the folders under
  `/tests`.

### Removed

- Removed all references to Netlify and all Netlify-specific scripts from
  `package.json`.
- Removed `test:redirects` script from `package.json`.
- The `testRedirects.js` script has been removed from version control, as it is
  no longer needed to test Netlify redirects.

---

## [1.18.4] - 2025-10-04

### Changes

- Bumped project version to `v1.18.4`.
- Updated **npm** to `v11.6.1` in CI workflows:
  - `.github/workflows/build-and-publish.yml`
  - `.github/workflows/lighthouse.yml`
  - `.github/workflows/playwright.yml`
  - `.github/workflows/publish-test.yml`
  - `.github/workflows/templates/publish.template.yml`
- Updated **Repository Structure** section in `README.md`.
- Updated dependencies:
  - `@eslint/js` `^9.36.0` → `^9.37.0`
  - `@sveltejs/adapter-vercel` `^5.10.2` → `^5.10.3`
  - `@sveltejs/kit` `2.43.5` → `2.43.8`
  - `@testing-library/jest-dom` `^6.8.0` → `^6.9.1`
  - `browserslist` `^4.26.2` → `^4.26.3`
  - `eslint` `^9.36.0` → `^9.37.0`
  - `eslint-plugin-jsdoc` `^60.4.1` → `^60.8.0`
  - `lightningcss` `^1.30.1` → `^1.30.2`
  - `posthog-js` `^1.268.6` → `^1.270.1`
  - `stylelint` `^16.24.0` → `^16.25.0`
  - `svelte` `5.39.6` → `5.39.8`
  - `typescript` `^5.9.2` → `^5.9.3`
  - `vite` `^7.1.7` → `^7.1.9`

### Documentation

- Updated **Repository Structure** to reflect current environment and files.

---

## [1.18.3] - 2025-09-27

### Changed

- Bumped version to `v1.18.3`.
- Updated `README.md` to reflect hosting by Vercel.
- Standardized header in the following files:
  - `.editorconfig`
  - `.gitattributes`
  - `.gitignore`
  - `.prettierignore`
  - `.stylelintignore`
  - `CHANGELOG.template.md`

---

## [1.18.2] - 2025-09-27

### Changed

- Bumped version to `v1.18.2`.
- Replaced Netlify badge with Vercel badge in `README.md`.

---

## [1.18.1] - 2025-09-27

### Changed

- Bumped version to `v1.18.1`.
- Removed `www` redirect from `vercel.json`.

### Notes

- Instead of an app redirect, the `www` subdomain is now set up with a CNAME
  record

---

## [1.18.0] - 2025-09-27

### Changed

- Bumped version to `v1.18.0`.
- Updated Node.js version in `.node-version` and `.nvmrc` to `22.20.0` for
  compatibility with Vercel.
- Updated CI workflows to utilize `node-version: 22`:
  - `build-and-publish.yml`
  - `lighthouse.yml`
  - `meta-check.yml`
  - `playwright.yml`
  - `publish-test.yml`
  - `templates/publish.template.yml`
- Migrated hosting and serverless functions from **Netlify** to **Vercel**.
- Updated deployment configuration to use `@sveltejs/adapter-vercel` in place of
  `@sveltejs/adapter-netlify`.
- Cleaned up Netlify-specific files and settings:
  - Removed `netlify.toml` and Netlify plugin configuration.
  - Removed unused SMTP-related environment variables (`SMTP_*`, `MAIL_ENABLED`,
    `NOTIFY_EMAIL`).
  - Replaced `_redirects` with Vercel-managed redirects and rewrites in
    `vercel.json`.
- Updated environment configuration to define `ENV_MODE` within Vercel project
  settings.
- Adjusted `engines.npm` requirement in `package.json` from `>=11.0.0 <12` to
  `>=10.0.0 <12` for compatibility with Vercel.

### Removed

- Deleted `netlify.toml` and `_redirects`.
- Removed `vercel.json` from `.gitignore`.

---

## [1.17.2] - 2025-09-27

### Changed

- Bumped version to `v1.17.2`.
- Updated generator metadata in `app.html` to reflect `SvelteKit 2.43.5`.
- Updated Node.js version in `.node-version` and `.nvmrc` to `24.9.0`.
- Updated `actions/checkout`, `actions/setup-node`, and
  `actions/download-artifact` in the following files in `.github/workflows`:
  - `templates/publish.template.yml`
  - `backup-branch.yml`
  - `build-and-publish.yml`
  - `check-security-txt-expiry.yml`
  - `dependency-review.yml`
  - `lighthouse.yml`
  - `playwright.yml`
  - `publish-test.yml`
- Updated JSDoc linting step and `sed` syntax in the following workflows:
  - `templates/publish.template.yml`
  - `publish-test.yml`
- Upgraded dependencies:
  - `@eslint/compat` `^1.3.2` → `^1.4.0`
  - `@eslint/js` `^9.35.0` → `^9.36.0`
  - `@playwright/test` `^1.55.0` → `^1.55.1`
  - `@sveltejs/kit` `2.42.1` → `2.43.5`
  - `@sveltejs/vite-plugin-svelte` `^6.2.0` → `^6.2.1`
  - `eslint` `^9.35.0` → `^9.36.0`
  - `eslint-plugin-jsdoc` `^58.1.1` → `^60.4.1`
  - `eslint-plugin-svelte` `^3.12.3` → `^3.12.4`
  - `playwright` `^1.55.0` → `^1.55.1`
  - `posthog-js` `^1.266.0` → `^1.268.6`
  - `svelte` `5.39.1` → `5.39.6`
  - `svelte-check` `^4.3.1` → `^4.3.2`
  - `svelte-eslint-parser` `^1.3.2` → `^1.3.3`

---

## [1.17.1] - 2025-09-17

### Changed

- Bumped version to `v1.17.1`.

### Security

- Patched transitive vulnerabilities by pinning dependencies via `overrides`:
  - Forced `tmp` to `>=0.2.4` (resolves CVE-2025-54798 reported via
    `@lhci/cli`).
  - Forced `cookie` to `^1.0.0` (used by `@sveltejs/kit` and `@lhci/cli`).

---

## [1.17.0] - 2025-09-17

### Added

- New `meta-check.yml` GitHub Actions workflow to validate `<title>` and
  `<meta>` descriptions using Vitest.
  - Runs separately from Playwright to avoid hydration timing issues.
  - Ensures SEO metadata is tested in CI without blocking other jobs.
- New `meta.test.js` file in `tests/unit/meta` for testing in CI.
- New `meta.test.js` file in `tests/unit/server` for local testing.

### Changed

- Bumped version to `v1.17.0`.
- Cleaned up Playwright E2E tests:
  - Removed brittle `toHaveTitle` assertions causing CI failures.
  - Standardized footer checks to use helper function.
  - Improved test readability and consistency in `app.spec.js` and
    `mobile.spec.js`.
- Updated generator metadata in `app.html` to reflect `SvelteKit 2.42.1`.
- Updated Node.js version in `.node-version` and `.nvmrc` to `24.8.0`.
- Updated CSP endpoint section and footer in `README.md`.
- Updated JSDoc linting step and `sed` syntax in `build-and-publish.yml`
  workflow.
- Updated `npm` version to `11.6.0` in GitHub Actions workflow files:
  - `build-and-publish.yml`
  - `lighthouse.yml`
  - `playwright.yml`
  - `publish-test.yml`
  - `templates/publish.template.yml`
- Upgraded dependencies:
  - `@eslint/compat` `^1.3.1` → `^1.3.2`
  - `@eslint/js` `^9.32.0` → `^9.35.0`
  - `@playwright/test` `^1.54.1` → `^1.55.0`
  - `@sveltejs/adapter-netlify` `^5.1.0` → `^5.2.3`
  - `@sveltejs/kit` `2.27.0` → `2.42.1`
  - `@sveltejs/vite-plugin-svelte` `^6.1.0` → `^6.2.0`
  - `@testing-library/jest-dom` `^6.6.4` → `^6.8.0`
  - `browserslist` `^4.25.1` → `^4.26.2`
  - `dompurify` `^3.2.6` → `^3.2.7`
  - `eslint` `^9.32.0` → `^9.35.0`
  - `eslint-plugin-jsdoc` `^52.0.2` → `^58.1.1`
  - `eslint-plugin-svelte` `^3.11.0` → `^3.12.3`
  - `globals` `^16.3.0` → `^16.4.0`
  - `playwright` `^1.54.1` → `^1.55.0`
  - `posthog-js` `^1.258.4` → `^1.266.0`
  - `stylelint` `^16.23.0` → `^16.24.0`
  - `svelte` `5.37.2` → `5.39.1`
  - `svelte-check` `^4.3.0` → `^4.3.1`
  - `svelte-eslint-parser` `^1.3.0` → `^1.3.2`
  - `vite` `^7.0.6` → `^7.1.5`

### Documentation

- Clarified CSP reporting setup in `README.md`:
  - Explained relationship with external CSP reporting endpoint (`csp-endpoint`
    repo).
  - Documented use of both `report-uri` (legacy) and `report-to` (modern,
    recommended).
  - Added example headers including `Report-To` definition.

### Removed

- Deleted `src/routes/example.svx`, which was unused and unneeded.
- Removed `mdsvex` from package.json, as it is unlikely to be used.

### Security

- Updated dependencies to address known vulnerabilities (notably
  `@sveltejs/kit`, `vite`, and related plugins).

### Notes

- Pinned `jsdom` to `26.1.0` due to build incompatibility in `27.x` (`cssstyle`
  parsing error with Vite/Rollup).

---

## [1.16.0] - 2025-07-31

### Added

- Added `CODE_OF_CONDUCT.md` and `CONTRIBUTING.md` to project root to provide
  instructions for contributing.

### Changed

- Bumped version to `v1.16.0`.
- Updated generator metadata in `app.html` to reflect `SvelteKit 2.27.0`.
- Added `vercel.json` to `.gitignore`.
- Added additional rule overrides to `stylelint.config.js` to suppress
  unnecessarily strict linting errors
  - The errors were corrected and the rule overrides are currently commented out
- Updated `npm` to `11.5.2` in the following files in `.github/workflows`
  - `build-and-publish.yml`
  - `lighthouse.yml`
  - `playwright.yml`
  - `publish-test.ml`
  - `templates/publish.template.yml`
- Upgraded dependencies:
  - `@eslint/js` `^9.31.0` → `^9.32.0`
  - `@sveltejs/kit` `2.25.1` → `2.27.0`
  - `@testing-library/jest-dom` `^6.6.3` → `^6.6.4`
  - `eslint` `^9.31.0` → `^9.32.0`
  - `eslint-plugin-jsdoc` `^51.4.1` → `^52.0.2`
  - `posthog-js` `^1.257.0` → `^1.258.4`
  - `stylelint` `^16.22.0` → `^16.23.0`
  - `stylelint-config-recommended` `^16.0.0` → `^17.0.0`
  - `svelte` `5.36.12` → `5.37.2`
  - `typescript` `^5.8.3` → `^5.9.2`
  - `vite` `^7.0.5` → `^7.0.6`

### Fixed

- Corrected deprecated CSS usage throughout the project in the following files:
  - `src/lib/components/Badges.svelte`
  - `src/lib/components/Logo.svelte`
  - `src/lib/components/layout/Footer.svelte`
  - `src/lib/pages/LicenseContent.svelte`
  - `src/lib/styles/css/default.css`
  - `src/lib/styles/css/styles.css`
  - `src/routes/consultation/+page.svelte`
- Generated new `global.min.css` stylesheet with LightningCSS.
- Resolved `svelte-check` type error in `PGP key download endpoint` by replacing
  Node.js `Buffer` with a standards-compliant `Uint8Array` in the `Response()`
  constructor.

---

## [1.15.4] - 2025-07-20

### Changed

- Bumped version to `v1.15.4`
- **Updated "Copy SMS Code - OTP Helper" entry** in `src/lib/data/fossData.js`
  to maintain visual consistency with previous "FOSS Spotlight" entries

---

## [1.15.3] - 2025-07-20

### Added

- New FOSS Spotlight entry: **Copy SMS Code – OTP Helper**
- Added `otp-helper.png` and `otp-helper.webp` to `src/img/posts`
- Imported image assets via `images.js` as `otphelpPng` and `otphelpWbp`

### Changed

- **Bumped version** to `v1.15.3`
- **Updated Node.js version** to `v24.4.1` in `.node-version` and `.nvmrc`
- **Updated generator metadata** in `app.html` to reflect `SvelteKit 2.25.1`
- **Updated "Last Updated"** timestamp on FOSS Spotlight to `2025-07-20`
- **Updated `sitemap.xml`** with current post dates

- **Upgraded dependencies**:
  - `@sveltejs/adapter-netlify` from `^5.0.2` to `^5.1.0`
  - `@sveltejs/kit` from `2.22.5` to `2.25.1`
  - `@sveltejs/vite-plugin-svelte` from `^6.0.0` to `^6.1.0`
  - `eslint-config-prettier` from `^10.1.5` to `^10.1.8`
  - `eslint-plugin-jsdoc` from `^51.3.4` to `^51.4.1`
  - `eslint-plugin-svelte` from `^3.10.1` to `^3.11.0`
  - `stylelint` from `^16.21.1` to `^16.22.0`
  - `svelte` from `5.35.6` to `5.36.12`
  - `svelte-check` from `^4.2.2` to `^4.3.0`
  - `svelte-eslint-parser` from `^1.2.0` to `^1.3.0`
  - `vite` from `^7.0.4` to `^7.0.5`

---

## [1.15.2] - 2025-07-12

### Added

- Added `Disallow` directives to `static/robots.txt` for stub routes:
  - `/consultation`
  - `/links`
  - `/posts`

### Changed

- Updated `README.md` to reflect the updated directory structure after removing
  the `netlify/` directory.

---

## [1.15.1] - 2025-07-12

### Added

- Added `Report-To` header in `src/hooks.server.js` to support modern CSP
  reporting

### Changed

- Bumped project version to `1.15.1`
- Updated CSP report URL in `src/hooks.server.js` to use external endpoint
- Updated `sitemap.xml` to reflect latest site structure
- Updated `.node-version` and `.nvmrc` to `v24.4.0`
- Cleaned up `netlify.toml`:
  - Removed `[[edge_functions]]` block
  - Confirmed `ENV_MODE` remains for internal tooling
- Updated to latest versions:
  - `@eslint/js` to `^9.31.0`
  - `@playwright/test` to `^1.54.1`
  - `@sveltejs/kit` to `2.22.5`
  - `@sveltejs/vite-plugin-svelte` to `6.0.0`
  - `eslint` to `^9.31.0`
  - `eslint-plugin-jsdoc` to `^51.3.4`
  - `playwright` to `^1.54.1`
  - `posthog-js` to `^1.257.0`
  - `stylelint` to `^16.21.1`
  - `svelte` to `5.35.6`
  - `vite` to `7.0.4`

### Removed

- Deleted `/netlify/edge-functions/` and `csp-report.js` (CSP report handling is
  now in its own project)
- Removed `tests/unit/server/csp-report.test.js` from project, as CSP endpoint
  has been relocated

---

## [1.15.0] - 2025-07-01

### Added

- `redirect.js` utility to handle browser-aware redirects with fallback logic
  for Firefox.
- Unit test for `redirect.js` under
  `tests/unit/client/lib/utils/redirect.test.js`.
- `/consultation` redirect route to `utm.js` UTM-tracking logic.
- Redirect from `/foss` to `/foss-spotlight` in `_redirects`.
- `scripts/testRedirect.js` to verify Netlify/SvelteKit trailing slash redirect
  behavior.
- `test:redirects` script in package.json to trigger `scripts/testRedirects.js`
- Logic to suppress `rel="noopener noreferrer"` on internal redirects in
  `HeaderHome.svelte` and `HeaderDefault.svelte`
- `redirect` flag to navigation metadata to distinguish internal redirect
  behavior in `HeaderHome.svelte` and `HeaderDefault.svelte`

### Changed

- Bumped version to **v1.15.0**
- Restructured unit tests:
  - Moved `purify.test.js` to `tests/unit/client/lib/utils/`
  - Moved `utm.test.js` to `tests/unit/client/lib/utils/`
  - Moved `unregisterServiceWorker.test.js` to `tests/unit/client/lib/utils/`
  - Moved `page.svelte.test.js` to `tests/unit/client/routes/`
  - Moved `checkEnv.test.js`, `checkVersions.test.js`, and `csp-report.test.js`
    to `tests/unit/server/`
  - Moved `auditCoverage.test.js` to `tests/unit/server/internal/`
- Refactored `_redirects` file:
  - Removed trailing slashes to match SvelteKit/Netlify conventions.
- Updated `RedirectPage.svelte` to use `redirectWithBrowserAwareness()` for
  better cross-browser redirect behavior.
- Refactored all relevant `+page.svelte` files to remove local redirect timeouts
  and centralize logic in `RedirectPage`.
- Updated `vitest.config.client.js` and `vitest.config.server.js` to:
  - Reflect new directory structure
  - Properly assign `jsdom` for client-side tests and `node` for server-side
    tests
- `/consultation`, `/contact`, `/links`, `/posts`, and `/privacy-rights`
  `+page.svelte` files updated to capture UTM parameters in a privacy-preserving
  manner.
- Moved inline styles from `RedirectPage.svelte` to
  `src/lib/styles/css/default.css`, including `@keyframes spin` animation used
  by `.loading-spinner`
- Removed unnecessary `rel` attribute from internal links in
  `AboutContent.svelte`, `LicenseContent.svelte`, and `PrivacyDashboard.svelte`
- Updated project README with revised directory structure reflecting separate
  client/server test folders.
- Upgraded dependencies:
  - `globals` `^16.2.0` → `^16.3.0`

### Fixed

- Firefox-specific issue where delayed `window.location.replace()` triggered a
  new tab instead of redirecting in the same window — now handled by bypassing
  the delay in Firefox.
- Prevented server-context tests from breaking due to `window` usage by scoping
  them to client-only environments.

## Removed

- `head:flatten` and `head:validate` scripts in package.json, as the `_headers`
  file has been deprecated

---

## [1.14.3] - 2025-06-30

### Added

- Manual event capture for redirect pages using PostHog, with automatic UTM
  parameter extraction
- Utility function `getUTMParams` for parsing UTM query values from URLs
- `trackingEnabled` named export from `trackingPreferences.js` for cleaner
  consumption

### Changed

- Bumped version to **v1.14.3**
- Refactored redirect logic in multiple pages to integrate UTM-aware analytics
- All redirect pages now consistently open in a new browser tab using `<a>`
  fallback
- Enhanced `utm.js` logic to support campaign identification for `/contact`,
  `/links`, `/posts`, and `/privacy-rights`
- Updated `generator` metadata in `app.html` to `SvelteKit 2.22.2`
- Modified `HomeContent.svelte` to use app constant for blog link
- Removed inline styles from redirect pages and integrated them into the main
  stylesheet
- Renamed "Data Sharing" section in Privacy Policy to "Legal Requests and Data
  Disclosure"
- Expanded the above section to strengthen users' legal rights and privacy
  protections
- Updated Privacy Policy effective date to June 30, 2025

### Fixed

- Reinstated filtering logic in `csp-report.js` to suppress low-value or noisy
  CSP violations
- Resolved `ReferenceError` in `utm.test.js` by reordering mocked imports for
  `$app/environment` and `$app/stores` to comply with Vitest's hoisting behavior

---

## [1.14.2] - 2025-06-30

### Added

- Added Node.js and npm environment checks to `build-and-publish.yml`.
- Added `.github/workflows/templates/publish.template.yml` for reuse in other
  org repos.
- JSDoc linting now outputs violation details for better visibility during CI
  checks

### Changed

- Version bumped to **v1.14.2**
- Corrected naming of `check-security-txt-expiry.yml`
- Updated Node version reference in `.node-version` and `.nvmrc` to `24.3.0`
- Aligned environment context (`ENV_MODE: ci`) in `check-codeql` workflow to
  match `build-and-publish.yml` standardization
- Updated Node to `24` and npm to `11.4.2` across multiple workflows
  (`build-and-publish.yml`, `lighthouse.yml`, `playwright.yml`, and
  `publish-test.yml`) for version alignment
- Upgraded dependencies:
  - `@eslint/compat` ^1.3.0 → ^1.3.1
  - `@eslint/js` ^9.29.0 → ^9.30.0
  - `@lhci/cli` ^0.15.0 → ^0.15.1
  - `@playwright/test` ^1.53.0 → ^1.53.2
  - `@sveltejs/kit` 2.21.5 → 2.22.2
  - `@vitest/coverage-v8` ^3.2.3 → ^3.2.4
  - `browserslist` ^4.25.0 → ^4.25.1
  - `eslint` ^9.29.0 → ^9.30.0
  - `eslint-plugin-jsdoc` ^51.0.1 → ^51.3.1
  - `eslint-plugin-svelte` ^3.9.2 → ^3.10.1
  - `playwright` ^1.53.0 → ^1.53.2
  - `posthog-js` ^1.253.4 → ^1.256.0
  - `prettier` ^3.5.3 → ^3.6.2
  - `stylelint` ^16.20.0 → ^16.21.0
  - `svelte` 5.34.3 → 5.34.9
  - `svelte-check` ^4.2.1 → ^4.2.2
  - `vitest` ^3.2.3 → ^3.2.4

### Fixed

- Updated `check-security-txt-expiry.yml` to use correct path for `security.txt`
  (now looks in `static/.well-known/`)

---

## [1.14.1] - 2025-06-16

### Added

- Introduced `.github/workflows/publish-test.yml`, a standalone workflow to
  safely simulate `npm publish` without publishing.
- Added commands to display Node.js and npm versions for visibility and
  troubleshooting in all relevant jobs.

### Changed

- Updated Node.js engine to `24` to match the specified engine constraints in
  `package.json`.
- Reordered `npm ci` step to follow Node.js and npm setup to prevent version
  mismatches during simulation steps.
- Refactored `build-and-publish.yml` to use `git archive` for artifact
  preparation and aligned it with a tested publishing flow.
- Removed `.npmrc` token-based authentication in favor of environment secrets to
  avoid credential conflicts.

---

## [1.14.0] - 2025-06-16

### Changed

- Commented out registry and auth lines in `.npmrc`, retaining only
  `engine-strict=true` to streamline CI token handling and prevent conflicts

### Reverted

- Temporarily reverted `build-and-publish.yml` to prior, working workflow to
  confirm publish capability before attempting archive-based improvements

---

## [1.13.8] - 2025-06-16

### Added

- Added `cryptomator.png` and `cryptomator.webp` images for use in the FOSS
  Spotlight route
- Imported assets via image utility (`src/lib/images.js`) as `cryptomPng` and
  `cryptomWbp`
- Introduced `cryptomator` entry to `fossData.js`
- Added `COMMIT_GUIDE.md` to help standardize commit message formatting across
  contributions

### Changed

- Updated `build-and-publish.yml` to use an allowlist-based upload approach,
  explicitly including root-level files and directories (`.github/`, `.vscode/`,
  `netlify/`, `scripts/`, `src/`, `static/`, and `tests/`)
- Updated meta `author` field in `app.html` to `Scott Lopez`
- Version bumped to **v1.13.8**
- Upgraded dependencies:
  - `postcss` updated from `^8.5.5` → `^8.5.6`
  - `posthog-js` updated from `^1.252.1` → `^1.253.4`

---

## [1.13.7] - 2025-06-15

### Changed

- Added pre-publish steps in `build-and-publish.yml` to recursively list all
  files and top-level directory contents for auditing
- Version bumped to **v1.13.7**

---

## [1.13.6] - 2025-06-15

### Added

- Introduced `.github/workflows/check-codeql.yml` reusable workflow to validate
  successful CodeQL analysis during CI
- Added `.github/workflows/templates/check-codeql.template.yml` for
  documentation and workflow templating purposes

### Changed

- Replaced inline `check-codeql` job in
  `.github/workflows/build-and-publish.yml` with call to reusable workflow
- Updated `.node-version` and `.nvmrc` from `24.1.0` → `24.2.0` to reflect
  upgraded Node.js binary
- Replaced `ℹ️` symbol with `🛈` in `bootstrap.local.sh` to improve clarity in
  terminals
- Version bumped to **v1.13.6**
- Upgraded dependencies:
  - `posthog-js` updated from `1.252.0` → `1.252.1`

---

## [1.13.5] - 2025-06-14

### Added

- Introduced `links/` and `posts/` redirect routes for improved navigation and
  backward compatibility
- Added `proton-img` and `qrcode-img` utility classes to global stylesheet to
  eliminate inline styles in `PGPContent.svelte`
- Set `decoding="sync"` and `loading="eager"` on the first QR code image and the
  Proton Mail badge to improve perceived load performance and visual smoothness
- Added `rel="noopener noreferrer"` support to `RedirectPage.svelte`, now used
  by the new `/links` and `/posts` routes
- Revised `obtainium-img` class in stylesheets to improve Obtainium image
  rendering on mobile and enhance overall clarity
- Added a new `scripts/bootstrap.local.sh` script to streamline local
  development setup, including OS detection and Playwright dependencies
- Added a new “Environment Requirements” Wiki page to consolidate Node version
  constraints, setup instructions, and local dev tooling guidance
- Replaced the detailed "Getting Started" section in `README.md` with a concise
  reference to the Wiki and a minimal quickstart snippet

### Changed

- Promoted Node.js and npm version enforcement details from README to the Wiki
  for centralized documentation
- Removed low-priority CSP report filtering in `csp-report.js` to allow all
  violations to be logged and reviewed
- Reordered CSS rules to resolve `no-descending-specificity` warnings triggered
  by focus selectors
- Updated `HeaderHome.svelte` and `HeaderDefault.svelte` to use `PAGE.SELF` and
  `PAGE.BLANK` constants for target behavior
- Updated `AboutContent.svelte` to use application constant instead of hardcoded
  value
- Removed unused `COMPANY_INFO` destructured constant from `PGPContent.svelte`
- Upgraded dependencies:
  - `svelte` updated from `5.34.1` → `5.34.3`
- Fixed schema warning in GitHub issue template by replacing `assignees: []`
  with `assignees: SunDevil311`
- Version bumped to **v1.13.5**

### Fixed

- Restored consistent `:visited` link color by forcing
  `color: #cba557 !important` across all visited interaction states
- Prevented gold-on-gold text issue when focusing visited links
- Rolled back enhanced `:focus-visible` styles to resolve flicker and override
  conflicts during fast navigation

### Removed

- Removed unneeded demo unit test (`demo.test.js`) from `tests/unit`

---

## [1.13.4] - 2025-06-13

### Changed

- Version bumped to **v1.13.4**
- Replaced legacy detached signature file `security.txt.asc` with a new
  `security.txt.sig` format for consistency and clarity

---

## [1.13.3] - 2025-06-13

### Changed

- Upgraded dependencies:
  - `@eslint/js` updated from `^9.28.0` → `^9.29.0`
  - `@sveltejs/kit` updated from `2.21.4` → `2.21.5`
  - `eslint` updated from `^9.28.0` → `^9.29.0`
- Updated `generator` meta tag in `app.html` to reflect `SvelteKit 2.21.5`
- Added note to `.well-known/security.txt` clarifying detached signature
  availability
- Replaced "Recommended Toolchain," "Tooling Configuration," and "Available
  Scripts" sections in `README.md` with a new “Development Reference” section
  linking to the Wiki
- Removed `static/styles/` directory, as the stylesheets are now dynamically
  imported
- Removed stylesheets from `static/styles` from the Service Worker cache
  configuration
- Removed `scripts/flattenHeaders.js` and `scripts/validateHeader.js`, which
  were originally designed for the deprecated `_headers` file
- Version bumped to **v1.13.3**

---

## [1.13.2] - 2025-06-12

### Changed

- Version bumped to v1.13.2
- Updated `a:visited` color to `#cba557` for improved contrast and aesthetics
- Refined `a:active` color to `#e0b000` for clearer interaction feedback
- Confirmed all link colors meet WCAG AA contrast standards against `#191919`
  background

---

## [1.13.1] - 2025-06-12

### Added

- Modularized `ObtainiumBlock.svelte` component for cleaner integration in
  `FossItemContent.svelte`
- `heliboard.json` Obtainium configuration file for download
- Dark mode-compatible styling for Obtainium blocks in the main stylesheet

### Changed

- Version bumped to **v1.13.1**
- Removed unnecessary PostHog preload script from `app.html`
- Removed `script-src-elem 'self' 'unsafe-inline'` from CSP policy
- Replaced existing Obtainium images with optimized versions
- Revised `<title>` metadata for the root route
- Commented out debugging `console.log` statements in the following files:
  - `Badges.svelte`
  - `LegalNav.svelte`
  - `MetaTags.svelte`
  - `Footer.svelte`
  - `FossItemContent.svelte`
  - `FossContent.svelte`
  - `HomeContent.svelte`
  - `LicenseContent.svelte`
  - `TermsConditionsContent.svelte`
- Revised type definitions in `src/lib/types/fossTypes.js`
  - Added optional `obtainium` property to `FossItem`
  - Removed unused `hideLabels` property
- Refactored `FossItemContent.svelte` to better support and display Obtainium
  download links and metadata
- Updated `README.md` to reflect the correct location of the `static/pgp/`
  directory
- Revised the `hooks.server.js` section in `README.md` to improve accuracy and
  reflect current CSP behavior
- Updated `tests/e2e/app.spec.js` to assert the correct title for the root route
- Upgraded dependencies:
  - `posthog-js` `^1.250.2` → `^1.252.0`
  - `eslint-plugin-jsdoc` `^50.8.0` → `^51.0.1`

---

## [1.13.0] - 2025-06-11

### Added

- Introduced `/pgp` route to publish OpenPGP contact information, download
  links, and QR codes
- Added `.well-known/humans.txt` to document project authorship
- Added `.well-known/security.txt` to define the official security contact and
  vulnerability disclosure policy
- Linked OpenPGP keys to external directories for validation (e.g.
  keys.openpgp.org)
- Added new GitHub Actions workflow: `check-security-txt-expiry.yml` to monitor
  `security.txt` expiration

### Changed

- Enforced `"singleQuote": true` in `.prettierrc` and formatted the codebase
  using Prettier
- Updated `src/service-worker.js` to exclude `security.txt.asc` from caching
- CSP policy updated to allow `clipboard-write` for improved UX on PGP
  fingerprint buttons
- Clarified that addresses under the `s.neteng.pro` domain are powered by Proton
  Mail and support native E2EE
- Revised `SECURITY.md` and `security.txt` with accurate Proton Mail usage notes
  and PGP policy references

### Removed

- Legacy reference to a "coming soon" PGP section in `SECURITY.md` (now live and
  linked)

---

## [1.12.9] - 2025-06-11

### Added

- Added `check-security-txt-expiry.yml` workflow to check
  `.well-known/security.txt` expiration and warn if close to expiring
- Added `humans.txt` and `security.txt` to `.well-known/` directory
- Added `src/lib/components/CodeBlock.svelte` component for improved inline
  formatting control
- Updated sitemap.xml to include `.well-known/` routes and the `/pgp` route
- Added link to OpenPGP results for `security@s.neteng.pro` on the `/pgp` route
- Added support for copy-to-clipboard feedback on PGP fingerprint buttons
- Added detached signature (`security.txt.asc`) for `.well-known/security.txt`,
  signed with the `security@s.neteng.pro` PGP key

### Changed

- Version bump to `v1.12.9` in `package.json`
- Corrected the name of `dnt-policy.txt` from `dnt-policy-1.0.txt`
- Updated `src/service-worker.js` to:
  - Reflect correct `.well-known/dnt-policy.txt` reference
  - Exclude `.well-known/security.txt.asc` from caching
- Applied line breaks to comment header in `jsconfig.template.jsonc` to fix
  formatting
- Minor revision to spreadsheet display and fingerprint formatting for improved
  mobile responsiveness
- Revised `.github/SECURITY.md`:
  - Removed note about “PGP section coming soon to the wiki” (now live)
  - Clarified Proton Mail use for `s.neteng.pro` addresses, while preserving
    support guidance for others
  - Streamlined vulnerability reporting section for clarity and correctness
- Updated Content Security Policy (CSP) header to allow `clipboard-write`
  permission
- Added Proton Mail usage note to `/pgp` route UI for `s.neteng.pro` domain only
- Added equivalent Proton Mail usage comment to `.well-known/security.txt`
- Upgraded dependencies:
  - `@eslint/compat` `^1.2.9` → `^1.3.0`
  - `eslint-plugin-jsdoc` `^50.7.1` → `^50.8.0`
  - `postcss` `^8.5.4` → `^8.5.5`
  - `posthog-js` `^1.250.1` → `^1.250.2`
  - `svelte` `5.33.19` → `5.34.1`

---

## [1.12.8] - 2025-06-11

### Added

- Created `/pgp` route with `+page.svelte`, `+page.server.js`, and supporting
  structure.
- Added `src/lib/pages/PGPContent.svelte` for rendering PGP key information.
- Dynamic routing with `src/routes/pgp/[key]/+server.js` for serving `.asc`
  files with correct MIME type (`application/pgp-keys`).
- Support for serving QR code images statically in `/pgp` and dynamically in
  `/about`.
- Added WebP versions of QR code images in `static/pgp/` and `src/lib/img/qr/`.
- Set up dynamic import for QR images in `/about` route via `src/lib/images.js`.
- Enhanced accessibility styles for focus-visible states on links.
- Improved copy-to-clipboard buttons for PGP fingerprints.
- Defined `ContactAssets` typedef and expanded `pgpKeys` data structure for
  strict typing.
- README updated with new section: `static/pgp/` Directory Structure.

### Changed

- Modified `/about` route to reference `/pgp` and use dynamic WebP images for
  PGP keys.
- Adjusted `src/lib/meta.js` to include metadata for the `/pgp` route.
- Canonical links in `static/bin/CC-BY-4.0.html` and `static/bin/COPYING.html`
  updated to reflect new paths.
- Service worker updated to exclude `.asc` files in `/pgp`, while continuing to
  cache QR image assets.
- Moved license and binary files from `static/assets` to `static/bin`.
- File paths updated on the `/license` route to reflect the new `/bin/license`
  location.
- Updated sitemap.xml.
- Updated `.prettierignore` to ignore `static/bin/license`.
- Updated LinkSheet download in `FossItemContent.svelte` to reference
  `bin/linksheet.json`.
- Added dynamic `lsheetDl` constant in `fossData.js`.
- Updated `TermsConditionsContent.svelte` to point to
  `bin/consulting-terms.pdf`.
- Updated `LicenseContent.svelte` to:
  - View HTML license file.
  - Use `download` attribute for all other formats.
- Updated `generator` meta tag to reflect `SvelteKit 2.21.4`
- Upgraded dependencies:
  - `@playwright/test` updated from `^1.52.0` → `^1.53.0`
  - `@sveltejs/kit` updated from `2.21.3` → `2.21.4`
  - `eslint-plugin-svelte` updated from `^3.9.1` → `^3.9.2`
  - `playwright` updated from `^1.52.0` → `^1.53.0`
  - `posthog-js` updated from `^1.249.5` → `^1.250.1`
  - `svelte` updated from `5.33.18` → `5.33.19`

### Fixed

- Resolved TypeScript and JSDoc typing errors in `AboutContent.svelte` and
  `PGPContent.svelte`.
- Verified fallback behavior on `/pgp/[key]` for unknown files:
  - `.asc` files return "File not found".
  - All others fall through to 404.
- Adjusted `function copy(text)` with explicit JSDoc type for parameter.
- Removed stale references to deleted assets in service worker config.

---

## [1.12.7] - 2025-06-09

### Changed

- Permissions in `playwright.yml` reduced to `contents: read` to align with
  least-privilege practices.
- Renamed "Upload Playwright Report" step for clarity and naming consistency.
- Patch version bumped to **v1.12.7** to reflect post-tag changes.

### Security

- Explicit `GITHUB_TOKEN` permissions added to
  `.github/workflows/build-and-publish.yml` to satisfy GitHub policy while
  preserving least-privilege.
- Reviewed and reduced permissions in `playwright.yml` to `contents: read` as no
  elevated scopes are currently required.
- Confirmed `auto-assign.yml` uses appropriate scopes for issue/PR
  auto-assignment (`issues: write`, `pull-requests: write`, `contents: read`).
- Validated that `dependency-review.yml` and `backup-branch.yml` are properly
  scoped; no changes required.

---

## [1.12.6] - 2025-06-09

### Added

- Enabled non-blocking Lighthouse CI budget assertions to track
  performance/resource regressions without blocking the build.
- Added GitHub Actions step to annotate PRs with budget-related audit failures
  and post a markdown summary comment.
- Introduced a dedicated `Authenticate GitHub CLI` step in the Lighthouse
  workflow to ensure proper auth for comment posting.
- Added `/legal`, `/legal/`, and `/legal/*` redirects to Netlify `_redirects`
  file, pointing to `/license`.
- Added `/privacy-policy/` and `/privacy-policy/*` redirects to match existing
  `/privacy-policy` route.
- Created `scripts/openReport.js`, a cross-platform Node.js utility for opening
  HTML coverage reports for client and server test runs. Executed via
  `coverage:client` and `coverage:server` scripts in `package.json`.
- Added `coverage:client`, `coverage:server`, and `coverage:open` scripts to
  `package.json` to simplify access to generated test coverage reports from the
  CLI.

### Changed

- Bumped patch version to `v1.12.6`.
- Updated Lighthouse CI workflow to upload the entire `.lighthouseci/` directory
  as a single artifact instead of renaming individual files.
- Updated ESLint config (`eslint.config.mjs`) to ignore
  `**/playwright-report/**` and `**/test-results/**`.
- Updated `lint:md` script in `package.json` to exclude `playwright-report/` and
  `test-results/` from markdownlint.
- Added `playwright-report/` and `test-results/` to `.stylelintignore` to
  suppress stylelint noise on generated reports.
- Upgraded `@lhci/cli` from `v0.14.0` to `v0.15.0`.
- Upgraded `@vitest/coverage-v8` from `v3.2.2` to `v3.2.3`.
- Upgraded `posthog-js` from `v1.249.4` to `v1.249.5`.
- Upgraded `vitest` from `v3.2.2` to `v3.2.3`.

### Documentation

- Updated `README.md` with improved context and phrasing around the CHANGELOG
  reference.
- Added `CHANGELOG.md` to the documented project structure with a descriptive
  label:

  ```markdown
  ├── CHANGELOG.md # Chronological record of notable project changes
  ```

### Fixed

- Updated Lighthouse CI annotation step to explicitly select only valid
  Lighthouse report files (e.g., `*.report.json`, `lhr-*.json`) and ignore
  `assertion-results.json`, which caused `jq` parsing errors during CI runs.
- Scoped Lighthouse assertions in `.lighthouserc.cjs` to `resource-summary`
  only, preventing unwanted failures from default performance audits.
- Resolved malformed PR comment formatting in the Lighthouse GitHub Actions
  workflow by replacing Markdown tables with plain-text bullet lists.

### Notes

- Confirmed that `Authenticate GitHub CLI` is not needed in
  `build-and-publish.yml`, as only the `check-codeql` job uses the GitHub CLI
  and is already authenticated.
- Verified that `scripts/openReport.js` does not require unit testing, as it
  performs side-effect-only CLI actions. Linting and manual testing are
  sufficient.

---

## [1.12.5] - 2025-06-08

### Added

- Added `squircle` section to `src/lib/data/fossData.js`.
- Added Squircle CE images to `src/lib/img/` and imported them via the image
  utility (`src/lib/images.js`).

### Changed

- Quoted `name` and `steps.name` fields in `auto-assign.yml` and
  `dependency-review.yml` to prevent potential YAML parsing issues.
- Replaced `GITHUB_TOKEN` with `NWPRO_GPR` in the `build-and-publish.yml`
  workflow.
- Upgraded `svelte` to `v5.33.18` and `@sveltejs/kit` to `v2.21.3`.
- Updated the `generator` meta tag in `app.html` to reflect the new
  `@sveltejs/kit` version.
- Updated "Last Updated" date in `FossContent.svelte` to reflect the Squircle CE
  post addition.
- Revised page modification dates in `sitemap.xml` for FOSS Spotlight, Privacy
  Policy, and Legal, Licensing, and Copyright.

### Removed

- Removed unused `GITHUB_TOKEN` permissions from `build-and-publish.yml`.
- Removed the unnecessary "Authenticate GitHub CLI" step from
  `build-and-publish.yml`.

---

## [1.12.4] - 2025-06-05

### Added

- Introduced `.md-smart-quotes.js` script for use with markdownlint to flag
  "smart quotes" in Markdown files.

### Changed

- Cleaned up `IGNORE_PATHS` in `src/service-worker.js`: removed the
  `static/docs/` entry, as the directory no longer exists.
- Upgraded development dependencies:
  - `@vitest/coverage-v8`
  - `posthog-js`
  - `vitest`
- Corrected the "Effective Date" in `LICENSE.md`.
- Refactored `.markdownlint.jsonc` into `.markdownlint.mjs` to support the
  custom linting script.

### Removed

- Removed the entire `static/docs/` directory; its contents have been migrated
  to the [Wiki](https://github.com/netwk-pro/netwk-pro.github.io/wiki).

---

## [1.12.3] - 2025-06-04

### Added

- `static/docs/pgp.md`, `pgp-win.md`, and `pgp-email.md` added for reference.  
  These files have been temporarily stored until they can be migrated to the
  wiki.

### Changed

- Added the new Markdown files in `static/docs` to the `service-worker.js` cache
  ignore list.

---

## 1.12.2 – 2025-06-04

### Changed

- `LicenseContent` component updated to reflect the correct "Effective Date."

---

## [1.12.1] – 2025-06-04

### Added

- Standardized issue templates and contact links in
  `.github/ISSUE_TEMPLATE/config.yml` for consistent triage experience across
  repositories.
- Shared health files (`SUPPORT.md`, `CONTRIBUTING.md`, `SECURITY.md`) retained
  in `.github` for fallback visibility.
- Centralized issue submission and triage via main repository
  (`netwk-pro.github.io`) for all public projects.

### Changed

- Updated `.github` structure to delegate issue creation to the main repository
  only, simplifying user flow and internal tracking.
- Reorganized public repositories to override the default `.github` issue config
  selectively as needed.

### Removed

- Removed unused local issue templates from `.github` to prevent template
  duplication in dependent repositories.

---

## [1.12.0] – 2025-06-04

### Added

- Initial scaffolding for tracking preferences store using SvelteKit writable
  stores.
- `PrivacyDashboard` and `PrivacyContent` components updated to bind to the
  reactive tracking store.
- Derived store for automatic re-consent prompts (`remindUserToReconsent`).
- Consent cookie logic added for first-time and returning users.
- First iteration of PostHog integration.
- `sr-only` utility class added to `global.min.css` for accessibility
  improvements.
- Support disclaimer added to Legal, Copyright, and Licensing section.
- Privacy dashboard UI elements and opt-in interface.

### Changed

- Migrated tracking preference logic from `utils/privacy.js` and
  `utils/trackingCookies.js` to a store-based architecture.
- Updated `posthog.js` to consume new `trackingPreferences` store.
- Improved inline documentation for Netlify `adapter-edge` settings.

### Removed

- Deprecated `shouldTrackUser()` logic and legacy cookie checks.

<!-- Link references -->

[Unreleased]:
  https://github.com/netwk-pro/netwk-pro.github.io/compare/v1.33.1...HEAD
[1.33.1]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.33.1
[1.33.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.33.0
[1.32.3]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.32.3
[1.32.2]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.32.2
[1.32.1]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.32.1
[1.32.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.32.0
[1.31.2]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.31.2
[1.31.1]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.31.1
[1.31.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.31.0
[1.30.5]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.30.5
[1.30.4]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.30.4
[1.30.3]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.30.3
[1.30.2]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.30.2
[1.30.1]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.30.1
[1.30.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.30.0
[1.28.8]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.28.8
[1.28.7]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.28.7
[1.28.6]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.28.6
[1.28.5]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.28.5
[1.28.4]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.28.4
[1.28.3]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.28.3
[1.28.2]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.28.2
[1.28.1]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.28.1
[1.28.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.28.0
[1.27.3]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.27.3
[1.27.2]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.27.2
[1.27.1]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.27.1
[1.27.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.27.0
[1.26.22]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.22
[1.26.21]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.21
[1.26.20]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.20
[1.26.19]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.19
[1.26.18]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.18
[1.26.17]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.17
[1.26.16]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.16
[1.26.15]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.15
[1.26.14]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.14
[1.26.13]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.13
[1.26.12]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.12
[1.26.11]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.11
[1.26.10]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.10
[1.26.9]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.9
[1.26.8]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.8
[1.26.7]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.7
[1.26.6]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.6
[1.26.5]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.5
[1.26.4]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.4
[1.26.3]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.3
[1.26.2]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.2
[1.26.1]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.1
[1.26.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.26.0
[1.25.24]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.24
[1.25.23]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.23
[1.25.22]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.22
[1.25.21]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.21
[1.25.20]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.20
[1.25.19]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.19
[1.25.18]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.18
[1.25.17]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.17
[1.25.16]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.16
[1.25.15]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.15
[1.25.14]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.14
[1.25.13]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.13
[1.25.12]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.12
[1.25.11]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.11
[1.25.10]:
  https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.10
[1.25.9]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.9
[1.25.8]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.8
[1.25.7]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.7
[1.25.6]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.6
[1.25.5]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.5
[1.25.4]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.4
[1.25.3]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.3
[1.25.2]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.2
[1.25.1]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.1
[1.25.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.25.0
[1.24.5]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.24.5
[1.24.4]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.24.4
[1.24.3]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.24.3
[1.24.2]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.24.2
[1.24.1]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.24.1
[1.24.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.24.0
[1.23.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.23.0
[1.22.2]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.22.2
[1.22.1]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.22.1
[1.22.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.22.0
[1.21.1]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.21.1
[1.21.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.21.0
[1.20.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.20.0
[1.19.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.19.0
[1.18.5]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.18.5
[1.18.4]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.18.4
[1.18.3]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.18.3
[1.18.2]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.18.2
[1.18.1]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.18.1
[1.18.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.18.0
[1.17.2]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.17.2
[1.17.1]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.17.1
[1.17.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.17.0
[1.16.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.16.0
[1.15.4]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.15.4
[1.15.3]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.15.3
[1.15.2]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.15.2
[1.15.1]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.15.1
[1.15.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.15.0
[1.14.2]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.14.2
[1.14.1]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.14.1
[1.14.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.14.0
[1.13.8]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.13.8
[1.13.7]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.13.7
[1.13.6]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.13.6
[1.13.5]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.13.5
[1.13.4]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.13.4
[1.13.3]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.13.3
[1.13.2]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.13.2
[1.13.1]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.13.1
[1.13.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.13.0
[1.12.9]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.12.9
[1.12.8]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.12.8
[1.12.7]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.12.7
[1.12.6]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.12.6
[1.12.5]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.12.5
[1.12.4]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.12.4
[1.12.3]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.12.3
[1.12.1]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.12.1
[1.12.0]: https://github.com/netwk-pro/netwk-pro.github.io/releases/tag/v1.12.0

<!-- cspell:ignore qrcode cryptom otphelp domcontentloaded heli controllerchange -->
<!-- cspell:ignore ghsa pozil bestpractices lastmod vwhr pmpm -->
