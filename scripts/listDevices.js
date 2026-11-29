/* ==========================================================================
scripts/listDevices.js

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== */

/**
 * @file listDevices.js
 * @description Generates a list of available devices for use with Playwright.
 *
 * @module scripts/
 * @author Scott Lopez
 * @updated 2026-11-28
 */

import { devices } from '@playwright/test';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

// Get the list of available devices
const deviceList = Object.keys(devices);

// Log the devices to the console
console.log('Available Devices:');
console.log(deviceList);

// Write the devices to a JSON file in the project root. The path is resolved
// from this script's location, not the current directory, so the file always
// lands in the project root (one level above scripts/), wherever it is run from.
const outputFilePath = fileURLToPath(
  new URL('../devices-list.json', import.meta.url),
);
fs.writeFileSync(outputFilePath, JSON.stringify(deviceList, null, 2), 'utf-8');

console.log(`Device list has been saved to ${outputFilePath}`);
