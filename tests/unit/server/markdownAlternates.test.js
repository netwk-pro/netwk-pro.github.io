/* ==========================================================================
tests/unit/server/markdownAlternates.test.js

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== */

/**
 * @file markdownAlternates.test.js
 * @description Keeps route `markdown` flags in sync with the static index.md files
 * @module tests/unit/server
 * @author Scott Lopez
 */

import { globSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { meta } from "../../../src/lib/meta.js";

describe("Markdown alternates", () => {
  it("flags exactly the routes that have a Markdown file", () => {
    const files = globSync("static/**/index.md").map((file) =>
      file.replaceAll("\\", "/").replace(/^static/, ""),
    );
    const flagged = Object.entries(meta)
      .filter(([, value]) => value.markdown)
      .map(([route]) => `${route.replace(/\/$/, "")}/index.md`);

    expect(files.length).toBeGreaterThan(0);
    expect(flagged.sort()).toEqual(files.sort());
  });
});
