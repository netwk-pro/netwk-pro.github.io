/* ==========================================================================
.lighthouserc.cjs

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== */

module.exports = {
  ci: {
    collect: {
      url: ["https://netwk.pro"],
      numberOfRuns: 1,
      settings: {
        onlyCategories: [
          "performance",
          "accessibility",
          "best-practices",
          "seo",
        ],
        disableFullPageScreenshot: true,
      },
    },
    assert: {
      // LHCI converts each budget.json entry into a resource-summary size or
      // count assertion. budgetsFile cannot be combined with preset or
      // assertions; LHCI rejects the config if either is also set.
      budgetsFile: "budget.json",
    },
    upload: {
      target: "filesystem",
      outputDir: "./.lighthouseci",
      reporter: ["html", "json"],
    },
  },
};
