/* ==========================================================================
src/lib/meta.js

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== */

/**
 * @typedef {object} MetaData
 * @property {string} title - The title of the page
 * @property {string} description - The description of the page
 * @property {boolean} [markdown] - Whether static/<route>/index.md exists
 */

/**
 * @type {Record<string, MetaData>}
 */
const meta = {
  '/': {
    title:
      'Network Pro™ — Security, Networking, Privacy',
    description:
      'Locking Down Networks, Unlocking Confidence™',
    markdown: true,
  },
  '/about': {
    title: 'About Us',
    description: 'About Us',
    markdown: true,
  },
  '/privacy': {
    title: 'Privacy Policy',
    description:
      'Privacy Policy',
    markdown: true,
  },
  '/terms-of-use': {
    title: 'Website Terms of Use',
    description:
      'Website Terms of Use',
    markdown: true,
  },
  '/legal': {
    title: 'Legal, Copyright, and Licensing',
    description:
      'Legal, Copyright, and Licensing',
    markdown: true,
  },
  '/terms-conditions': {
    title: 'Consulting Terms and Conditions',
    description:
      'Terms and Conditions',
    markdown: true,
  },
  '/foss': {
    title: 'FOSS Spotlight',
    description:
      'FOSS Spotlight',
    markdown: true,
  },
  '/privacy-dashboard': {
    title: 'Privacy Dashboard',
    description:
      'Privacy Dashboard',
    markdown: true,
  },
  '/pgp': {
    title: 'Public PGP Keys',
    description:
      'Public encryption keys for secure communication',
    markdown: true,
  },
  // Excludes redirect-only routes like /contact, /consultation, /privacy-rights
};

/** @type {MetaData} */
const defaultMeta = {
  title: 'Loading...',
  description:
    'Please wait while the content loads...',
};

// Export values
export { defaultMeta, meta };
