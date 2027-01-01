/* ==========================================================================
src/lib/data/pgpKeyFiles.js

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== */

/**
 * @file pgpKeyFiles.js
 * @description Manifest of the public PGP key files in `src/lib/pgp/`. Each
 * name is the `[key]` segment of its public URL `/pgp/[key]`. This module
 * holds file names only, never key contents, and has no framework imports,
 * so both the `/pgp/[key]` endpoint and the service worker can import it.
 * Only the endpoint loads the key contents. Unit tests fail if this list
 * and the files in `src/lib/pgp/` differ.
 * @module src/lib/data
 * @author Scott Lopez
 * @updated 2026-11-28
 */

/**
 * File names of the public PGP keys served by `/pgp/[key]`.
 *
 * @type {readonly string[]}
 */
export const PGP_KEY_FILE_NAMES = Object.freeze([
  'contact@s.neteng.pro.asc',
  'github@sl.neteng.cc.asc',
  'security@s.neteng.pro.asc',
  'support@netwk.pro.asc',
]);
