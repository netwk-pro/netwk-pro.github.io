/* ==========================================================================
tests/unit/server/lib/data/pgpKeyFiles.test.js

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== */

/**
 * @file pgpKeyFiles.test.js
 * @description Verifies the PGP_KEY_FILE_NAMES manifest matches the key files
 * in src/lib/pgp exactly (no missing, extra, or duplicate names), holds file
 * names only, and covers every key linked from PGP_KEYS.
 * @module tests/unit/server/lib/data
 * @author Scott Lopez
 * @updated 2026-12-29
 */

import { readdir } from "node:fs/promises";
import { describe, expect, it } from "vitest";

import { PGP_KEY_FILE_NAMES } from "../../../../../src/lib/data/pgpKeyFiles.js";
import { PGP_KEYS } from "../../../../../src/lib/data/pgpKeys.js";

const KEY_DIR = new URL("../../../../../src/lib/pgp/", import.meta.url);

describe("PGP_KEY_FILE_NAMES", () => {
  it("lists exactly the .asc files in src/lib/pgp", async () => {
    const files = (await readdir(KEY_DIR))
      .filter((name) => name.endsWith(".asc"))
      .sort();

    expect([...PGP_KEY_FILE_NAMES].sort()).toEqual(files);
  });

  it("has no duplicate names", () => {
    expect(new Set(PGP_KEY_FILE_NAMES).size).toBe(PGP_KEY_FILE_NAMES.length);
  });

  it("holds plain .asc file names, not paths or key contents", () => {
    for (const name of PGP_KEY_FILE_NAMES) {
      expect(name).toMatch(/^[^/\\\s]+\.asc$/);
    }
  });

  it("includes every key linked from PGP_KEYS", () => {
    // PGP_KEYS holds public URLs; the manifest holds the [key] segment only.
    const keyUrls = PGP_KEY_FILE_NAMES.map((name) => `/pgp/${name}`);

    for (const { file } of PGP_KEYS) {
      expect(keyUrls).toContain(file);
    }
  });
});
