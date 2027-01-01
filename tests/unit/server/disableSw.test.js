/* ==========================================================================
tests/unit/server/disableSw.test.js

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== */

/**
 * @file disableSw.test.js
 * @description Runs static/disableSw.js in a sandbox to check when it activates
 * @module tests/unit/server
 */

import { readFileSync } from "node:fs";
import vm from "node:vm";
import { describe, expect, it, vi } from "vitest";

const script = readFileSync("static/disableSw.js", "utf8");

/**
 * Run the script against mocked browser globals for a query string.
 *
 * @param {string} search
 * @returns {{ caches: Record<string, ReturnType<typeof vi.fn>>, unregister: ReturnType<typeof vi.fn>, window: { __DISABLE_SW__?: boolean } }}
 */
function runScript(search) {
  const unregister = vi.fn().mockResolvedValue(true);
  const caches = {
    delete: vi.fn().mockResolvedValue(true),
    keys: vi.fn().mockResolvedValue(["cache-a", "cache-b"]),
  };
  /** @type {{ __DISABLE_SW__?: boolean, caches: typeof caches }} */
  const window = { caches };

  vm.runInNewContext(script, {
    URLSearchParams,
    caches,
    console: { warn: vi.fn() },
    location: { search },
    navigator: {
      serviceWorker: {
        getRegistrations: vi.fn().mockResolvedValue([{ unregister }]),
      },
    },
    window,
  });

  return { caches, unregister, window };
}

describe("static/disableSw.js", () => {
  it.each(["?nosw", "?nosw=1", "?debug=true&nosw"])(
    "disables the worker and clears caches for %s",
    async (search) => {
      const { caches, unregister, window } = runScript(search);

      expect(window.__DISABLE_SW__).toBe(true);
      await vi.waitFor(() => {
        expect(unregister).toHaveBeenCalledOnce();
        expect(caches.delete.mock.calls).toEqual([["cache-a"], ["cache-b"]]);
      });
    },
  );

  it.each(["", "?ref=nosw", "?q=nosword", "?utm_campaign=xnosw"])(
    "does nothing for the query %j",
    (search) => {
      const { caches, window } = runScript(search);

      expect(window.__DISABLE_SW__).toBeUndefined();
      expect(caches.keys).not.toHaveBeenCalled();
    },
  );
});
