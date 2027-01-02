/* ==========================================================================
tests/unit/server/redirectNoindex.test.js

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== */

/**
 * @file redirectNoindex.test.js
 * @description Checks that redirect routes send noindex in server-rendered HTML
 * @module tests/unit/server
 * @author Scott Lopez
 * @updated 2027-01-02
 */

import { render } from "svelte/server";
import { describe, expect, it } from "vitest";

/** @type {Record<string, string>} */
const sources = import.meta.glob("../../../src/routes/**/+page.svelte", {
  query: "?raw",
  import: "default",
  eager: true,
});

/** @type {Record<string, () => Promise<import("svelte").Component>>} */
const pages = import.meta.glob("../../../src/routes/**/+page.svelte", {
  import: "default",
});

// Found by usage, so a new route that uses RedirectPage is checked as well
const redirectRoutes = Object.keys(sources).filter((path) =>
  sources[path].includes("<RedirectPage"),
);

describe("Redirect routes", () => {
  it("should find routes that use RedirectPage", () => {
    expect(redirectRoutes).not.toHaveLength(0);
  });

  it.each(redirectRoutes)(
    "should render noindex on the server: %s",
    async (path) => {
      const { head } = await render(await pages[path]());

      expect(head).toContain('<meta name="robots" content="noindex, nofollow"');
    },
  );
});
