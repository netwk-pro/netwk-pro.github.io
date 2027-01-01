/* ==========================================================================
tests/e2e/app.spec.js

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== */

/**
 * @file app.spec.js
 * @description Runs Playwright E2E tests with desktop and root route assertions.
 * @module tests/e2e
 * @author Scott Lopez
 * @updated 2025-11-12
 */

import { expect, test } from "@playwright/test";
import {
  clickAndWaitForNavigation,
  getFooter,
  getVisibleNav,
  gotoDesktop,
  gotoMobile,
} from "./shared/helpers.js";

// Root route should display nav bar and about link
test.describe("Desktop Tests", () => {
  test.setTimeout(90_000); // increase timeout for all desktop tests

  test("should display the navigation bar and 'about' link", async ({
    page,
  }) => {
    await gotoDesktop(page);

    const nav = await getVisibleNav(page);

    const aboutLink = nav.getByRole("link", { name: "about" });
    await expect(aboutLink).toBeVisible();
    await expect(aboutLink).toHaveJSProperty("pathname", "/about");
  });

  // Root route should display the footer properly
  test("should display the footer correctly", async ({ page }) => {
    await gotoDesktop(page);

    const footer = getFooter(page);
    await expect(footer).toBeVisible();
  });

  // About route should display the footer properly
  test("should render the 'about' page with footer visible", async ({
    page,
  }) => {
    await gotoDesktop(page, "/about");

    const footer = getFooter(page);
    await expect(footer).toBeVisible();
  });

  // Root route should have a clickable "about" link
  test("should ensure the 'about' link is clickable", async ({ page }) => {
    await gotoDesktop(page);

    const nav = await getVisibleNav(page);
    const aboutLink = nav.getByRole("link", { name: "about" });

    await clickAndWaitForNavigation(page, aboutLink, {
      urlPattern: /\/about/,
      timeout: 60000,
    });

    // ✅ “ready” assertion to eliminate flake (SPA + Firefox)
    await expect(
      page.getByRole("heading", { name: "Security, with Intent" }),
    ).toBeVisible();
  });

  // Routes with a Markdown version should advertise it, and llms.txt
  for (const { route, markdownUrl } of [
    { route: "/", markdownUrl: "/index.md" },
    { route: "/about", markdownUrl: "/about/index.md" },
  ]) {
    test(`should link '${route}' to its Markdown version`, async ({
      page,
      request,
    }) => {
      await gotoDesktop(page, route);

      await expect(
        page.locator('link[rel="alternate"][type="text/markdown"]'),
      ).toHaveAttribute("href", markdownUrl);
      await expect(page.locator('link[rel="describedby"]')).toHaveAttribute(
        "href",
        "/llms.txt",
      );

      expect((await request.get(markdownUrl)).ok()).toBe(true);
      expect((await request.get("/llms.txt")).ok()).toBe(true);
    });
  }

  // The layout stays mounted, so the link must follow client-side navigation
  test("should update the Markdown link on client-side navigation", async ({
    page,
  }) => {
    await gotoDesktop(page);

    const nav = await getVisibleNav(page);
    await clickAndWaitForNavigation(
      page,
      nav.getByRole("link", { name: "about" }),
      { urlPattern: /\/about/, timeout: 60000 },
    );

    await expect(
      page.locator('link[rel="alternate"][type="text/markdown"]'),
    ).toHaveAttribute("href", "/about/index.md");
  });

  // Routes without a Markdown version should not advertise one. Checks the
  // server-rendered HTML because /contact redirects off-site in the browser.
  test("should omit Markdown links on unsupported routes", async ({
    request,
  }) => {
    for (const route of ["/contact", "/no-such-page"]) {
      const html = await (await request.get(route)).text();

      expect(html).toContain('rel="canonical"');
      expect(html).not.toContain("text/markdown");
      expect(html).not.toContain('rel="describedby"');
    }
  });
}); // End Desktop Tests

// Root route should display headings properly on mobile
test.describe("Mobile Tests", () => {
  test("should display main content correctly on mobile", async ({ page }) => {
    await gotoMobile(page);

    // Ensure main headline is present on mobile
    const h2 = page.locator("h2.index-title2");
    await expect(h2).toContainText(/security/i);
  });
});
