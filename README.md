<!-- =====================================================================
README.md

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
====================================================================== -->

# 🌐 Network Pro&trade; — Web Presence

> **Locking Down Networks, Unlocking Confidence&trade;**  
> _Security, Networking, Privacy — Network Pro&trade;_

&nbsp;

[![Vercel](https://img.shields.io/github/deployments/netwk-pro/netwk-pro.github.io/Production?label=vercel&logo=vercel "Vercel")](https://vercel.com)
[![NPM Version](https://img.shields.io/npm/v/%40networkpro%2Fweb?registry_uri=https%3A%2F%2Fregistry.npmjs.com&style=flat&logo=npm&logoSize=auto&color=%23CB3837 "NPM Version")](https://www.npmjs.com/package/@networkpro/web)
[![Build and Publish to Registries](https://github.com/netwk-pro/netwk-pro.github.io/actions/workflows/build-and-publish.yml/badge.svg "Build and Publish to Registries")](https://github.com/netwk-pro/netwk-pro.github.io/actions/workflows/build-and-publish.yml)  
[![Code Style: Prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg?style=flat "Code Style: Prettier")](https://github.com/prettier/prettier)
[![stylelint](https://img.shields.io/badge/stylelint-%23747474?style=flat&logo=stylelint&logoSize=auto&labelColor=%23263238 "stylelint")](https://stylelint.io/)
[![Contributor Covenant](https://img.shields.io/badge/Contributor%20Covenant-2.1-4baaaa.svg "Contributor Covenant")](https://github.com/netwk-pro/.github/blob/master/.github/CODE_OF_CONDUCT.md)

<section id="top">

## 🚀 Project Overview

This GitHub repository powers the official web presence of
**[Network Pro Strategies](https://netwk.pro/about)** — a research- and
infrastructure-focused technology initiative working across cybersecurity,
digital systems, and privacy. Our work spans applied research and development,
experimental infrastructure, educational tools and publications, and public
advocacy for security- and privacy-respecting technology.

### Technology Stack

Built with [Svelte 5](https://svelte.dev/) and
[SvelteKit 3](https://svelte.dev/docs/kit/) on [Vite 8](https://vite.dev/),
deployed primarily on [Vercel](https://vercel.com/), with a separate hardened
audit environment on [Netlify](https://www.netlify.com/).

[Blog](https://github.com/netwk-pro/blog) and
[documentation](https://github.com/netwk-pro/docs) subsites built with
[Material for MkDocs](https://squidfunk.github.io/mkdocs-material/) and deployed
via [Vercel](https://vercel.com/).

Infrastructure and data flows are designed with **transparency, privacy, and
self-hosting** where practical as core considerations.

</section>

### Table of Contents

- [Template & Distribution Intent](#distribution)
- [Changelog](#changelog)
- [Repository Structure](#structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Security & Dependency Checks](#security)
- [Service Worker Architecture](#sw-utilities)
- [Debug Mode](#debug)
- [CSP Report Handler](#cspreport)
- [Testing](#testing)
- [Development Reference](#reference)
- [License](#license)
- [Questions](#questions)

---

<section id="distribution">

## 📦 Template & Distribution Intent

This repository serves multiple purposes:

- It powers the official **Network Pro™ web presence**
- It is distributed via **npm** and **GitHub Package Registry**
- It is intentionally designed to function as a **reference implementation and
  starter template** for SvelteKit projects that emphasize security,
  documentation, and maintainability

As a result, this codebase is treated as a **continuously maintained software
project**, rather than a static website snapshot.

### Copyright & Header Conventions

Source code and configuration files in this repository use **copyright year
ranges** (e.g. `© 2025–2026`) to reflect ongoing development over time. This
approach aligns with common practice in actively maintained software projects
and templates.

User-facing content (such as pages, documentation, and rendered site output) may
derive effective copyright years dynamically at runtime to more accurately
reflect publication and revision timelines.

These conventions are intentional and aim to balance legal clarity,
maintainability, and practical reuse for downstream consumers of this project.

</section>

---

<section id="changelog">

## 📝 Changelog

For a history of changes to the Network Pro&trade; Web Presence, see the
**[CHANGELOG](https://github.com/netwk-pro/netwk-pro.github.io/blob/master/CHANGELOG.md)**.
All notable updates are documented there.

This project follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Version numbers use a **SemVer-inspired** `MAJOR.MINOR.PATCH` format, with
version increments reflecting both user-visible and operational impact.

</section>

<sub>[Back to top](#top)</sub>

---

<section id="structure">

## 📁 Repository Structure

```bash
  .
  ├── .github/
  │   └── workflows/                # CI workflows (e.g. test, deploy)
  ├── .vscode/
  │   ├── customData.json           # Custom CSS IntelliSense (e.g. FontAwesome)
  │   ├── extensions.json           # Recommended VS Code / VSCodium extensions
  │   ├── extensions.jsonc          # Commented version of extensions.json
  │   └── settings.json             # Workspace settings
  ├── config/                       # SvelteKit configuration modules (used by vite.config.js)
  │   ├── csp.js                    # Environment-specific Content Security Policy
  │   ├── env.js                    # Build-time environment resolution and diagnostics
  │   └── sveltekit.js              # sveltekit() plugin options (adapter, CSP, SW, prerender)
  ├── scripts/                      # General-purpose utility scripts
  ├── src/
  │   ├── lib/                      # Components, utilities, types, styles (imported as #lib)
  │   │   ├── components/           # Svelte components
  │   │   ├── data/                 # Custom data (e.g. JSON, metadata, constants)
  │   │   └── utils/                # Helper utilities
  │   ├── routes/                   # SvelteKit pages (+page.svelte, +server.js)
  │   ├── service-worker/
  │   │   ├── index.js              # Custom PWA service worker
  │   │   └── tsconfig.json         # Separate service worker TypeScript project
  │   ├── app.html                  # Entry HTML template and bootstrapping
  │   ├── hooks.client.ts           # Client-side error handling and offline fallback
  │   └── hooks.server.js           # Request-time security headers and diagnostics
  ├── static/                       # Public assets served at site root
  │   ├── pgp/                      # PGP keys
  │   ├── disableSw.js              # Service worker bypass (via ?nosw param)
  │   ├── llms.txt                  # Index of pages for LLM consumption
  │   ├── llms-ctx.txt              # Full content of site for LLM consumption
  │   ├── manifest.json             # PWA metadata
  │   ├── robots.txt                # SEO: allow/disallow crawlers
  │   └── sitemap.xml               # SEO: full site map
  ├── tests/
  │   ├── e2e/                        # Playwright end-to-end tests
  │   ├── meta/                       # Metadata end-to-end CI tests
  │   └── unit/                       # Vitest unit tests
  │       ├── client/                 # Client-side (jsdom) unit tests
  │       └── server/                 # Server-side (node) unit tests
  │           ├── config/             # Environment resolution and CSP regression tests
  │           └── internal/           # Internal audit/test helpers
  │               └── auditCoverage.test.js  # Warns about untested source modules
  ├── AGENTS.md                     # Tool-neutral automated-agent guidance
  ├── CHANGELOG.md                  # Chronological record of notable project changes
  ├── CLAUDE.md                     # Claude Code project/tool guidance
  ├── jsconfig.json                 # Extends $app/tsconfig; excludes the service worker project
  ├── package.json                  # Project manifest (scripts, deps, #lib imports)
  ├── vercel.json                   # Vercel configuration
  ├── vite.config.js                # Vite + sveltekit() plugin (SvelteKit 3 has no svelte.config.js)
  ├── vitest.config.client.js       # Client (jsdom) unit test config
  ├── vitest.config.server.js       # Server (node) unit test config
  └── ...
```

&nbsp;

### 🔐 `src/lib/pgp/` Directory Structure

This directory contains public PGP key files. They are kept out of `static/` on
purpose: a static file at the same URL would be served instead of the
`/pgp/[key]` route, with the host's default `Content-Type`. Their corresponding
QR code images are loaded dynamically from `src/lib/img/qr`. A dynamic QR code
import utility in `src/lib/images.js` allows these files to be imported directly
from `#lib`.

```bash
src/lib/
├── pgp/
│   ├── contact@s.neteng.pro.asc       # Public key for secure email
│   ├── github@sl.neteng.cc.asc        # Public key (served by URL; not listed on the site)
│   ├── security@s.neteng.pro.asc      # Public key for security contact
│   └── support@netwk.pro.asc          # Public key for general support
└── ...
```

- `.asc` files are **excluded from service worker precaching** and served at
  `/pgp/<file name>` by the `/pgp/[key]` route.
- QR code images—including WebP and PNG versions—are **served dynamically** from
  `src/lib/img/qr` using `<picture>` elements.
- This route does **not use fallback rendering**; only explicitly defined files
  are available and expected to resolve.
- The `[key]/+server.js` handler under `src/routes/pgp/` reads the `.asc` files
  from `src/lib/pgp/` and serves them with `Content-Type: application/pgp-keys`,
  `Content-Disposition: attachment`, `Access-Control-Allow-Origin: *`, and
  `Cache-Control: public, max-age=0, must-revalidate`. It sets
  `prerender = false`, so the build never writes the keys out as static files.

&nbsp;

### E2E Test Structure

End-to-end tests are located in `tests/e2e/` and organized by feature or route:

> **Note:** WebKit/Safari E2E coverage is currently not part of the default
> Playwright matrix. Previous attempts to enable it produced unstable failures;
> revisit with a dedicated macOS/WebKit stabilization pass if Safari coverage
> becomes a release requirement.

```bash
tests/
├── e2e/
│   ├── app.spec.js       # Desktop and mobile route tests
│   ├── mobile.spec.js    # Mobile-specific assertions
│   └── shared/
│       └── helpers.js    # Shared test utilities (e.g., getFooter, setDesktopView, setMobileView)
└── ...
```

</section>

<sub>[Back to top](#top)</sub>

---

<section id="getting-started">

## 🛠 Getting Started

For full setup guidance, including environment setup, version enforcement, and
local tooling, refer to the 📚
[Environment Requirements Wiki](https://github.com/netwk-pro/netwk-pro.github.io/wiki/Environment-Requirements).

The project requires **Node.js** `>=26 <27` and **npm** `>=11 <13`. The
repository pins Node.js `26.15.1` in `.nvmrc` and `.node-version`; CI workflows
currently use Node.js 26 with npm `12.2.3`. The Vercel functions runtime is set
in `config/sveltekit.js`.

```bash
git clone https://github.com/netwk-pro/netwk-pro.github.io.git
cd netwk-pro.github.io
cp .env.template .env
npm ci
npx playwright install
```

Internal modules are imported through the `#lib` package subpath import declared
in `package.json` (for example `import { CONSTANTS } from '#lib'` or
`'#lib/utils/env.js'`, with explicit file extensions). See
[`src/lib/README.md`](./src/lib/README.md).

> **Windows builds:** `@sveltejs/adapter-vercel` creates symbolic links in
> `.vercel/output`, so local builds on Windows require
> [Developer Mode](https://learn.microsoft.com/windows/apps/get-started/enable-your-device-for-development)
> (or an elevated shell). The Vercel output produced on Windows is for local
> verification only; do not deploy it with `vercel deploy --prebuilt`.
> Production builds run on Vercel's Linux build infrastructure.

</section>

<sub>[Back to top](#top)</sub>

---

<section id="configuration">

## 🛡️ Configuration

This project includes custom runtime configuration files for enhancing security,
error handling, and PWA functionality. These modules are used by the framework
during server- and client-side lifecycle hooks.

### 🔐 Security Headers and CSP

Security headers are split between SvelteKit configuration and request-time
server hooks:

- `config/csp.js` defines the environment-based CSP directives, which
  `config/sveltekit.js` passes to the `sveltekit()` plugin in `vite.config.js`
  (SvelteKit 3 no longer reads `svelte.config.js`):
  - **Production/Audit/Codex**: Enforced, hardened CSP
  - **Test/Dev**: Uses `Content-Security-Policy-Report-Only` for safe
    diagnostics
  - SvelteKit adds hashes for prerendered pages (delivered via `<meta>`) and
    nonces for dynamically rendered pages
- `src/hooks.server.js` adds request-time headers and diagnostics:
  - `Report-To` metadata for production CSP reporting
  - Probely scanner diagnostics in audit mode
  - Audit-hostname mismatch warnings when `PUBLIC_ENV_MODE` is not `audit`
- Standard HTTP security headers are also set in `src/hooks.server.js`:
  - `Permissions-Policy`
  - `X-Content-Type-Options`
  - `X-Frame-Options`
  - `Referrer-Policy`
  - `Strict-Transport-Security` (in non-test environments)

---

### ⚙️ CSP Behavior by Environment

| Environment  | Header                                | Analytics Enabled      | CSP Reporting |
| ------------ | ------------------------------------- | ---------------------- | ------------- |
| `production` | `Content-Security-Policy`             | ✅ Yes (consent-gated) | ✅ Yes        |
| `audit`      | `Content-Security-Policy`             | ❌ No                  | ❌ No         |
| `codex`      | `Content-Security-Policy` (prod)      | ❌ No (`PUBLIC_CODEX`) | ✅ Yes        |
| `dev`        | `Content-Security-Policy-Report-Only` | ❌ No                  | ✅ Yes (mock) |
| `test`       | `Content-Security-Policy-Report-Only` | ❌ No                  | ✅ Yes (mock) |

---

### 🧪 Reporting & Debugging

- In **dev/test environments**, CSP headers are set to `report-only` mode.
- Violations are POSTed to `/api/mock-csp`, which logs reports to the console.
- In **production**, violations are sent to a real CSP collection endpoint
  (`https://csp.netwk.pro/.netlify/functions/csp-report`).
- CSP selection is made at build/config time by `resolveEnvironment()` in
  `config/env.js`, using the first value set among `PUBLIC_ENV_MODE`, `MODE`,
  and the Vite mode (`--mode`), falling back to `production`. Unrecognized modes
  receive the enforced production policy.
- `ENV_MODE` is logged for diagnostics only and never influences CSP selection,
  so a shell setting such as `ENV_MODE=dev` cannot downgrade
  `npm run build:audit`.
- The build log prints the resolved mode once per build. SvelteKit's post-build
  analyze/prerender steps reload the config in worker threads and are not
  logged; they only read environment-independent options.
- Requests for `audit.netwk.pro` are logged as diagnostics if the build was not
  produced with `PUBLIC_ENV_MODE=audit`.

---

### ⚠️ Current Trade-Off

> SvelteKit manages CSP hashes/nonces for framework-generated inline scripts.
> The production policy keeps scripts restricted to `'self'` plus the Matomo
> origin, while `style-src 'unsafe-inline'` remains because Svelte transitions
> can generate inline styles at runtime. The Keep Android Open banner is
> implemented first-party as a Svelte component to avoid third-party inline
> script injection.

---

### 📈 Future Improvements (Strict CSP Plan)

To move toward a strict, nonce-based CSP:

1. Keep CSP policy construction in `config/csp.js` (passed to the `sveltekit()`
   plugin) so SvelteKit can manage framework hashes/nonces.
2. Keep third-party scripts out of `app.html` unless they work with the current
   CSP without inline script injection.
3. Add a CSP-compatible analytics stack only after consent, audit-mode, and
   deployment behavior are reviewed.
4. Review and refactor any components that rely on dynamic `style=` or `<style>`
   blocks without support for CSP nonces.
5. Move third-party scripts out of inline `<script>` tags where possible

> ℹ️ Nonce-based CSP remains a long-term goal for dynamic pages, but prerendered
> pages use hashes. A fully strict policy still requires cooperation from
> third-party scripts and style-generating runtime behavior.

&nbsp;

### 📈 Analytics and Consent

Matomo analytics are loaded through the compatibility helper in
`src/lib/stores/posthog.js` and are consent-gated. They never load in audit,
dev, test, CI, or codex builds or on `localhost`, and they do not load for
visitors who have opted out or who send DNT/GPC without an explicit opt-in.

- `trackPageview()` (`src/lib/utils/initAnalytics.js`) is registered with
  `afterNavigate()` during root layout initialization. It records one pageview
  per initial page load and per genuine page transition (pathname or query
  change). Same-page links and hash-only navigation are not recorded.
  Client-side transitions send the previous page as the referrer, following
  Matomo's single-page-app guidance.
- Revoking consent after Matomo has loaded pushes Matomo's `optUserOut`, which
  also stops its link tracking in the open page. Re-granting consent pushes
  `forgetUserOptOut`. Nothing from the opted-out period is recorded or replayed.

&nbsp;

### 🧭 `hooks.client.ts`

Located at `src/hooks.client.ts`, this file handles client-side errors via the
`handleError()` lifecycle hook. Only unexpected errors are logged. When a
client-side navigation fails because the network is unavailable, it falls back
to a full-page navigation so the service worker can serve a cached page or the
offline document. It never does this for the current page, which prevents reload
loops, and genuine server errors still render the error page.

Client-side PWA logic (such as handling the `beforeinstallprompt` event,
checking browser compatibility, and manually registering the service worker)
lives in `src/lib/registerServiceWorker.js`. The root layout's `beforeNavigate`
hook coordinates activation of an installed update with eligible internal
navigation. SvelteKit's automatic service-worker registration is disabled so
diagnostic bypass logic runs before registration.

> 💡 This separation ensures that error handling is isolated from PWA lifecycle
> logic, making both concerns easier to maintain.

</section>

<sub>[Back to top](#top)</sub>

---

<section id="security">

## 🧩 Continuous Security & Dependency Checks

Network Pro&trade; automatically performs dependency and vulnerability checks as
part of its CI/CD pipeline:

- **Gitleaks Secret Scanning** — detects potential secrets and credentials in
  commits, pull requests, and full-history scans.
- **CodeQL Analysis** — runs static code scanning to detect code-level
  vulnerabilities.
- **Probely DAST Scans** — executes weekly external scans on the audit
  deployment (`audit.netwk.pro`) to identify web application vulnerabilities.
- **npm Audit** — runs during the build phase to detect known vulnerabilities in
  installed dependencies (`npm audit --audit-level=moderate`).
- **Dependabot** — automatically monitors and updates outdated dependencies via
  pull requests.
- **ESLint, Prettier, etc. (Local)** — enforces code quality and consistency
  during local development before commits.

Security and dependency checks are designed to avoid requiring production
credentials or production-side execution. External DAST scanning targets the
dedicated audit deployment rather than the production site.

</section>

<sub>[Back to top](#top)</sub>

---

<section id="sw-utilities">

## ⚙️ Service Worker Architecture

The project uses a custom service worker for bounded offline support and PWA
assets. SvelteKit bundles `src/service-worker/index.js` as an ES module and
serves it at `/service-worker.js`. Automatic registration is disabled in
`config/sveltekit.js`; `src/lib/registerServiceWorker.js` owns registration and
update behavior instead.

The worker is a separate TypeScript project: `src/service-worker/tsconfig.json`
extends `$app/tsconfig/service-worker` (WebWorker types), it is excluded from
`jsconfig.json`, and `npm run check` type-checks it through `npm run check:sw`.

### 🗄️ `src/service-worker/index.js`

#### Precache and cache ownership

- Every versioned build file listed by SvelteKit's `immutable` export from
  `$app/manifest` is a **required** precache asset. The cache version comes from
  `version` in `$app/env`.
- `/disableSw.js`, `/offline.html`, and `/offline.min.css` are also required. If
  any required asset cannot be cached, installation fails and the incomplete
  asset cache is removed.
- PWA icons, the web manifest, and the two Font Awesome WOFF2 files are
  **optional** precache assets. They are cached independently so one unavailable
  optional file does not invalidate an otherwise complete worker.
- Other files in `static/` are not automatically precached. This keeps
  screenshots, PGP files, large images, crawler metadata, and unrelated
  downloads out of Cache Storage unless they become explicit offline
  requirements.
- Assets and route documents use separate, versioned `cache-networkpro-assets-*`
  and `cache-networkpro-pages-*` caches. Activation removes only obsolete caches
  owned by the `cache-networkpro-` prefix and leaves unrelated origin caches
  alone.

#### Request handling and offline behavior

- Same-origin document navigations use a **network-first** strategy with
  navigation preload when supported.
- Only successful, same-origin HTML responses for `/`, `/about`, and `/pgp` can
  enter the page cache. Redirected, opaque, private, `no-store`, non-HTML, and
  URL-mismatched responses are rejected.
- Internal links are handled by SvelteKit's client-side router, which fetches
  only route data, so the worker does not see a document request for them. After
  each client-side navigation, the root layout sends the worker a
  `CACHE_NAVIGATION` message, and the worker fetches and caches that route under
  the same allowlist and checks. Other URLs, other origins, and malformed
  messages are ignored.
- When navigation fails, an approved cached route is returned when available;
  otherwise the worker serves `/offline.html` and finally a minimal `503`
  response if that file is unavailable. A client-side navigation that fails
  offline falls back to a full navigation (see `hooks.client.ts`), so it reaches
  this handling too.
- Explicitly precached assets use a **cache-first** strategy.
- Non-`GET`, cross-origin, `/api`, `/api/*`, `/relay-*`, and non-precached
  same-origin asset requests are not intercepted. This keeps analytics,
  third-party traffic, APIs, relays, and ordinary runtime requests out of
  service-worker caches.

### 🔄 Update lifecycle

Once the browser discovers a new worker, it must complete the entire required
precache before installation succeeds. It then remains waiting instead of
immediately replacing the worker controlling an open page.

The root layout uses `beforeNavigate` to coordinate activation:

1. If registration returns an already-waiting worker, the client immediately
   asks it to call `skipWaiting()`.
2. Workers that begin waiting later can also activate on the next eligible
   SvelteKit-owned link or `goto` navigation. Forms, browser history traversal,
   external or unloading navigations, and hash-only changes proceed normally.
3. For navigation-triggered activation, the page cancels the eligible
   client-side navigation and records its destination before requesting
   activation regardless of other open tabs.
4. The activated worker deletes obsolete worker-owned caches, enables navigation
   preload, and calls `clients.claim()` so every controlled tab receives
   `controllerchange`.
5. A navigation-triggering tab performs a full navigation to its recorded
   destination. Every other controlled tab, including the tab that requested
   page-load activation, independently reloads its current URL under the new
   worker.

A two-second fallback completes the requested navigation if activation stalls.
First-time installation claims the page without forcing a reload, and a per-tab
reload guard prevents repeated `controllerchange` reloads.

### ✅ `registerServiceWorker.js`

Located at `src/lib/registerServiceWorker.js`, this module:

- Registers `/service-worker.js` once, after the document is loaded, with
  `type: 'module'` (SvelteKit 3 bundles the worker as an ES module). Browsers
  without module service worker support reject registration; the error is caught
  and the site works without offline caching.
- Tracks installing and waiting workers and coordinates `controllerchange`
  behavior.
- Exports `cacheClientNavigation()`, registered with `afterNavigate()` in the
  root layout, which sends the `CACHE_NAVIGATION` message described above.
- Dispatches `pwa-install-available` for the custom install UI when the browser
  emits `beforeinstallprompt`.
- Skips registration and unregisters existing workers when `?nosw` or
  `window.__DISABLE_SW__` is present.
- Unregisters workers instead of registering during Firefox development.

`initAnalytics()` invokes registration during the root layout's client
initialization. Despite that utility's historical name, service-worker
registration is not conditional on analytics consent.

### 🧹 `unregisterServiceWorker.js`

Located at `src/lib/unregisterServiceWorker.js`, this utility unregisters all
service-worker registrations for the origin. It does not delete Cache Storage;
the worker normally manages its own versioned caches during activation.

### 🚫 `disableSw.js` and `?nosw`

`static/disableSw.js` is loaded from `app.html` with `defer`, so it does not
block rendering. When the URL has a `nosw` query parameter, it sets
`window.__DISABLE_SW__`, unregisters all service workers, and deletes all Cache
Storage entries for the origin. The registration module checks the same
diagnostic state and does not register another worker.

```text
https://netwk.pro/?nosw
```

This bypass is intended for debugging and clean first-load testing. It does not
persist: visiting the site again without `?nosw` allows normal registration.
Because it clears all origin caches, it should not be treated as a user
preference or routine offline toggle.

</section>

<sub>[Back to top](#top)</sub>

---

<section id="debug">

## `?debug=true` Query Parameter

Appending `?debug=true` to the URL enables environment diagnostics in the
browser console during initial client setup, even in production builds. The
current logs confirm:

- The current Vite mode
- Whether the client considers the build a development build
- Whether the `debug` query parameter was parsed as `true`

```bash
https://netwk.pro/?debug=true
```

> 💡 The setting is not stored outside the URL. Reloading the same URL retains
> the query parameter and repeats the logs; removing it disables the extra
> production logs on the next full client initialization. Ordinary SvelteKit
> client-side navigation does not reinitialize the flag.

</section>

---

<section id="cspreport">

## 📣 CSP Report Handler

This project integrates with a dedicated CSP reporting endpoint, implemented as
a [Netlify Edge Function](https://docs.netlify.com/edge-functions/overview/) and
hosted separately at:

- <https://csp.netwk.pro/.netlify/functions/csp-report>
- Source: [netwk-pro/csp-endpoint](https://github.com/netwk-pro/csp-endpoint)

The endpoint receives Content Security Policy (CSP) violation reports and logs
details for inspection. High-risk violations (e.g., `script-src`, `form-action`)
also trigger real-time alerts via [`ntfy`](https://ntfy.sh/). You can extend
this further by integrating with SIEM platforms, logging tools, or notification
systems.

### Usage

To enable reporting, make sure your CSP policy includes both the legacy
`report-uri` and the modern `report-to` directives.  
This project configures those directives in `config/csp.js` for production CSP,
while `src/hooks.server.js` adds the required `Report-To` response header:

<!-- markdownlint-disable MD013 -->

```http
# Example response headers
Content-Security-Policy: ...; report-uri https://csp.netwk.pro/.netlify/functions/csp-report; report-to csp-endpoint;

Report-To: {
  "group": "csp-endpoint",
  "max_age": 10886400,
  "endpoints": [
    { "url": "https://csp.netwk.pro/.netlify/functions/csp-report" }
  ],
  "include_subdomains": true
}
```

<!-- markdownlint-enable MD013 -->

</section>

<sub>[Back to top](#top)</sub>

---

<section id="testing">

## 🧪 Testing

This project uses a mix of automated performance, accessibility, and end-to-end
testing tools to maintain quality across environments and deployments.

| Tool                                                         | Purpose                                              | Usage Context       |
| ------------------------------------------------------------ | ---------------------------------------------------- | ------------------- |
| [`@playwright/test`](https://playwright.dev/docs/test-intro) | End-to-end testing framework with browser automation | Local + CI          |
| [`@lhci/cli`](https://github.com/GoogleChrome/lighthouse-ci) | Lighthouse CI — automated performance audits         | CI (optional local) |
| [`lighthouse`](https://github.com/GoogleChrome/lighthouse)   | Manual/scripted Lighthouse runs via CLI              | Local (global)      |

> **Note:** The repository's supported Lighthouse command is `npm run lhci:run`,
> backed by the local `@lhci/cli` dev dependency. Standalone Lighthouse can be
> installed globally or run through Chrome DevTools, but there is no separate
> `lighthouse` npm script.

<!-- markdownlint-disable MD028 -->

> CI uses Chrome for Lighthouse audits. For local experimentation, you may run
> Lighthouse manually using [Brave](https://brave.com), which can reveal
> differences related to privacy features or tracking protection.

<!-- markdownlint-enable MD028 -->

&nbsp;

### Testing Configuration Files

| File                      | Description                                                                         | Usage Context |
| ------------------------- | ----------------------------------------------------------------------------------- | ------------- |
| `vitest.config.client.js` | Client (jsdom) unit tests; uses the shared SvelteKit config with a fixed `test` env | Local + CI    |
| `vitest.config.server.js` | Server (node) unit tests; uses the shared SvelteKit config with a fixed `test` env  | Local + CI    |
| `playwright.config.js`    | Configures Playwright test environment (browsers, timeouts, base URL)               | Local + CI    |
| `.lighthouserc.cjs`       | Lighthouse CI config for defining audit targets, budgets, and assertions            | CI            |

&nbsp;

### E2E Setup

Playwright is included in `devDependencies` and installed as part of the locked
dependency tree with:

```bash
npm ci
```

To install browser dependencies (required once):

```bash
npx playwright install
```

> This downloads the browser binaries (Chromium, Firefox, WebKit) used for
> testing. You only need to run this once per machine or after a fresh clone.

&nbsp;

### Running Tests

Local testing via Vitest and Playwright:

```bash
npm run test:client     # Run client-side unit tests with Vitest
npm run test:server     # Run server-side unit tests with Vitest
npm run test:all        # Run full test suite
npm run test:watch      # Watch mode for client tests
npm run test:coverage   # Collect code coverage reports
npm run test:e2e        # Runs Playwright E2E tests (with one retry on failure)
npm run check           # Type-check the app and the service worker project
npm run checkout        # Full verification (lockfile, unit tests, linters, type-check)
```

<!-- markdownlint-disable MD028 -->

> The unit test suite includes a coverage audit (`auditCoverage.test.js`) that
> warns when source files in `src/` or `scripts/` do not have corresponding unit
> tests. This helps track test completeness without failing CI.

> Playwright will retry failed tests once `(--retries=1)` to reduce false
> negatives from transient flakiness (network, render delay, etc.).

<!-- markdownlint-enable MD028 -->

Audit your app using Lighthouse:

```bash
# Run Lighthouse CI (via @lhci/cli) using the current build
npm run lhci:run
```

Manual auditing with Lighthouse (e.g., via Brave or Chrome):

```bash
# Install globally (if not already installed)
npm install -g lighthouse

# Run Lighthouse manually against a deployed site
lighthouse https://netwk.pro --view
```

You can also audit locally using Chrome DevTools → Lighthouse tab for on-the-fly
testing and preview reports.

> The repo uses `@lhci/cli` for CI-based audits. It is installed as a dev
> dependency and does not require a global install.

<!-- markdownlint-disable MD028 -->

> To trace the exact Chrome version and audit timestamp used in CI:
>
> ```bash
> cat .lighthouseci/chrome-version.txt
> ```

<!-- markdownlint-enable MD028 -->

</section>

<sub>[Back to top](#top)</sub>

---

<section id="reference">

## 🧰 Development Reference

Tooling setup, configuration files, and CLI scripts have been moved to the
[project Wiki](https://github.com/netwk-pro/netwk-pro.github.io/wiki) for easier
maintenance and discoverability.

Refer to the Wiki for:

- Recommended toolchain
- Configuration file overview
- CLI script usage and automation

### AI-Assisted Development

The repository includes guidance for AI-assisted development:

- [`AGENTS.md`](./AGENTS.md) — tool-neutral operational guidance for automated
  agents
- [`CLAUDE.md`](./CLAUDE.md) — Claude Code-specific project context and tool
  guidance

Agent-assisted changes are expected to follow the same security, privacy,
testing, and deployment constraints as human-authored changes.

</section>

<sub>[Back to top](#top)</sub>

---

<section id="license">

## 🧾 License

This project is licensed under:

- [Creative Commons BY 4.0](https://netwk.pro/legal#cc-by)

- Or optionally, [GNU GPL v3 or later](https://netwk.pro/legal#gnu-gpl)

Source code, branding, and visual assets are subject to reuse and distribution
terms specified on our
[Legal, Copyright, and Licensing page](https://netwk.pro/legal).

</section>

<sub>[Back to top](#top)</sub>

---

<section id="questions">

## 🙋‍♂️Questions?

Reach out via our [Contact Form](https://netwk.pro/contact), open an issue on
this repo, or email us directly at `support (at) netwk.pro`.

</section>

<sub>[Back to top](#top)</sub>

&nbsp;

_Designed for professionals. Hardened for privacy. Built with intent._  
— **Network Pro Strategies**

---

Copyright &copy; 2025, 2026  
**[Network Pro Strategies, LLC](https://netwk.pro) (Network Pro&trade;)**

Network Pro&trade;, the shield logo, and the "Locking Down Networks...&trade;"
slogan are [trademarks](https://netwk.pro/legal#trademark) of Network Pro
Strategies, LLC.

Licensed under **[CC BY 4.0](https://netwk.pro/legal#cc-by)** and the
**[GNU GPL](https://netwk.pro/legal#gnu-gpl)**, as published by the
[Free Software Foundation](https://www.fsf.org), either version 3 of the
License, or (at your option) any later version.

<!-- cspell:ignore cspreport toolconfig controllerchange -->
