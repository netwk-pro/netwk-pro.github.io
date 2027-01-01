/* ==========================================================================
tests/unit/server/routes/pgp/[key]/+server.test.js

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== */

/**
 * @file +server.test.js
 * @description Verifies the /pgp/[key] endpoint serves every key in the
 * PGP_KEY_FILE_NAMES manifest byte-for-byte with `application/pgp-keys` and
 * attachment headers, opts out of prerendering, and rejects unknown or
 * invalid key names.
 * @module tests/unit/server/routes/pgp
 * @author Scott Lopez
 * @updated 2026-12-29
 */

import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";

import { PGP_KEY_FILE_NAMES } from "../../../../../../src/lib/data/pgpKeyFiles.js";
import {
  GET,
  prerender,
} from "../../../../../../src/routes/pgp/[key]/+server.js";

/**
 * Call the endpoint with a key and capture the headers it sets.
 *
 * @param {string} key - The `[key]` route parameter.
 * @returns {Promise<{ response: Response, headers: Record<string, string> }>}
 */
async function requestKey(key) {
  /** @type {Record<string, string>} */
  const headers = {};
  const event = /** @type {any} */ ({
    params: { key },
    setHeaders: (/** @type {Record<string, string>} */ values) =>
      Object.assign(headers, values),
  });

  const response = await GET(event);
  return { response, headers };
}

describe("/pgp/[key] endpoint", () => {
  it("is never prerendered, so keys keep their headers", () => {
    expect(prerender).toBe(false);
  });

  // Driven by the manifest: a listed name without a key file fails here (404),
  // and pgpKeyFiles.test.js fails for a key file missing from the manifest.
  it.each([...PGP_KEY_FILE_NAMES])(
    "serves %s unchanged with key download headers",
    async (key) => {
      const { response, headers } = await requestKey(key);
      const expected = await readFile(
        new URL(`../../../../../../src/lib/pgp/${key}`, import.meta.url),
        "utf8",
      );

      expect(response.status).toBe(200);
      expect(headers).toEqual({
        "Content-Type": "application/pgp-keys",
        "Content-Disposition": `attachment; filename="${key}"`,
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=0, must-revalidate",
      });
      expect(await response.text()).toBe(expected);
      expect(expected).toMatch(/^-----BEGIN PGP PUBLIC KEY BLOCK-----/);
    },
  );

  it("returns 404 for an unknown key file", async () => {
    const { response, headers } = await requestKey("unknown@netwk.pro.asc");

    expect(response.status).toBe(404);
    expect(await response.text()).toBe("File not found");
    expect(headers).toEqual({});
  });

  it("does not resolve inherited object properties as keys", async () => {
    const { response } = await requestKey("constructor.asc");
    expect(response.status).toBe(404);
  });

  it("rejects a name without the .asc extension with 400", async () => {
    await expect(requestKey("support@netwk.pro")).rejects.toMatchObject({
      status: 400,
    });
  });
});
