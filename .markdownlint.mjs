/* ==========================================================================
.markdownlint.mjs

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== */

import noSmartQuotes from "./.md-smart-quotes.js";

export default {
  // Enable all default rules, then override below
  default: true,

  // Custom rule: disallow curly (smart) quotes
  customRules: [noSmartQuotes],

  // Rule exceptions
  MD060: false, // Pointless style enforcement — doesn't affect render output
  MD041: false, // First line in file should be a top-level header
  MD033: false, // Allow inline HTML

  // Additional parser options
  options: {
    frontMatter: "^---\\n[\\s\\S]*?\\n---", // YAML front matter regex
  },

  // Rule-specific configurations
  MD007: { indent: 2 }, // Set consistent unordered list indentation (e.g., 2 spaces)
  MD013: { line_length: 100, tables: false }, // Allow lines up to 100 characters; exempt tables, which cannot wrap
  MD024: { siblings_only: true }, // Allow repeated headings in different sections (Keep a Changelog)
  MD029: { style: "ordered" }, // Enforce consistent ordered list numbering
};
