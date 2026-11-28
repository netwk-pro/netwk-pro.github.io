/* ==========================================================================
src/routes/pgp/[key]/+server.js

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
 This file is part of Network Pro.
========================================================================== */

import { error } from '@sveltejs/kit';
import fs from 'fs/promises';
import path from 'path';

// Always serve keys from this endpoint. The root layout's prerender = 'auto'
// would otherwise let the build write linked keys out as static files, which
// the CDN would serve with its default Content-Type instead of these headers.
export const prerender = false;

/**
 * @type {import('@sveltejs/kit').RequestHandler}
 */
export async function GET({ params, setHeaders }) {
  const key = params.key;

  if (!key || !key.endsWith('.asc')) {
    throw error(400, 'Invalid or missing file name');
  }

  // Keys live outside static/ so no static file shadows this endpoint.
  const filePath = path.resolve('src/lib/pgp', key);

  try {
    const file = await fs.readFile(filePath);
    setHeaders({
      'Content-Type': 'application/pgp-keys',
      'Content-Disposition': `attachment; filename="${key}"`,
      // Match the headers the keys had as static files on Vercel.
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    });
    return new Response(new Uint8Array(file));
  } catch {
    return new Response('File not found', { status: 404 });
  }
}
