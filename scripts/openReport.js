/* ==========================================================================
scripts/openReport.js

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== */

/**
 * @file openReport.js
 * @description Opens the HTML code coverage report for a specified target (client or server).
 * The target is validated against an allowlist, and the platform opener is
 * spawned without a shell so CLI input is never interpreted as shell syntax.
 *
 * @module scripts/
 * @author Scott Lopez
 * @updated 2026-11-27
 */

import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// ESM replacement for __dirname
const __dirname = dirname(fileURLToPath(import.meta.url));

/** Report targets accepted on the CLI. Validated before any path is built. */
const ALLOWED_TARGETS = new Set(['client', 'server']);

const target = process.argv[2];

if (!ALLOWED_TARGETS.has(target)) {
  console.error("❌ Please specify 'client' or 'server'");
  process.exit(1);
}

// Path is built only from the validated target and fixed segments
const filePath = join(
  __dirname,
  '..',
  'reports',
  target,
  'coverage',
  'index.html',
);

if (!existsSync(filePath)) {
  console.error(`❌ No coverage report found at ${filePath}`);
  console.error('   Run "npm run test:coverage" first.');
  process.exit(1);
}

/**
 * Platform-specific openers, invoked without a shell.
 * - Windows: explorer.exe (`start` is a cmd.exe built-in and would require a shell)
 * - macOS: open
 * - Linux: xdg-open
 */
const openers = {
  win32: 'explorer.exe',
  darwin: 'open',
  linux: 'xdg-open',
};

const command = openers[process.platform];

if (!command) {
  console.error(`❌ Unsupported platform: ${process.platform}`);
  process.exit(1);
}

// Arguments are passed as an array; no shell interpretation occurs.
// explorer.exe returns a non-zero exit code even on success, so only
// spawn failures are treated as errors.
const child = spawn(command, [filePath], {
  shell: false,
  stdio: 'ignore',
  detached: true,
});

child.on('error', (err) => {
  console.error(`❌ Failed to open coverage report: ${err.message}`);
  process.exit(1);
});

child.on('spawn', () => {
  console.log(`✅ Opened coverage report for "${target}"`);
  child.unref();
});
