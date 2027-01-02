<!-- ==========================================================================
src/lib/components/MetaTags.svelte

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== -->

<script>
  import { CONSTANTS } from "#lib";

  /**
   * @typedef {Object} Props
   * @property {any} title
   * @property {any} description
   * @property {string} [url]
   * @property {any} [image]
   * @property {string} [pathname]
   * @property {boolean} [markdown] - Whether the route has a Markdown version
   * at static/<route>/index.md
   */

  /** @type {Props} */
  let {
    title,
    description,
    url = "https://netwk.pro",
    image = `${url}/img/banner-og-1200x630.png`,
    pathname = "",
    markdown = false,
  } = $props();

  const { COMPANY_INFO } = CONSTANTS;

  // Default fallbacks (for missing or undefined props)
  const defaultTitle = "Security, Networking, Privacy";
  const defaultDescription = "Locking Down Networks, Unlocking Confidence™";

  // computed title/description with fallback
  let metaTitle = $derived(
    title
      ? `${title}${title.includes(COMPANY_INFO.APP_NAME) ? "" : ` — ${COMPANY_INFO.APP_NAME}`}`
      : defaultTitle,
  );

  let metaDescription = $derived(
    description
      ? `${description}${description.includes(COMPANY_INFO.NAME) ? "" : ` | Security, Networking, Privacy — ${COMPANY_INFO.NAME}`}`
      : defaultDescription,
  );

  // Compute canonical URL
  let canonicalUrl = $derived(
    pathname
      ? `${url.replace(/\/$/, "")}${pathname.startsWith("/") ? pathname : `/${pathname}`}`
      : url,
  );

  // Root-relative Markdown URL. "/" becomes "", giving /index.md, not //index.md
  let markdownUrl = $derived(
    markdown ? `${pathname.replace(/\/+$/, "")}/index.md` : null,
  );

  // Static shared values
  const twitterSite = "@NetEng_Pro";
  const twitterCreator = "@ScottGLopez";
</script>

<svelte:head>
  <title>{metaTitle}</title>
  <meta name="description" content={metaDescription} />

  <!-- OpenGraph -->
  <meta property="og:title" content={metaTitle} />
  <meta property="og:description" content={metaDescription} />
  <meta property="og:url" content={url} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={COMPANY_INFO.APP_NAME} />
  <meta property="og:image" content={image} />
  <meta property="og:image:alt" content={COMPANY_INFO.NAME} />
  <meta property="og:locale" content="en_US" />

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={metaTitle} />
  <meta name="twitter:description" content={metaDescription} />
  <meta name="twitter:site" content={twitterSite} />
  <meta name="twitter:creator" content={twitterCreator} />
  <meta property="twitter:domain" content={url} />
  <meta property="twitter:url" content={url} />
  <meta name="twitter:image" content={image} />
  <meta name="twitter:image:alt" content={COMPANY_INFO.NAME} />

  <!-- Canonical URL -->
  <link rel="canonical" href={canonicalUrl} />

  <!-- Markdown version of this page, and the site's llms.txt index -->
  {#if markdownUrl}
    <link rel="alternate" type="text/markdown" href={markdownUrl} />
    <link rel="describedby" href="/llms.txt" />
  {/if}

  <!-- Basic SEO -->
  <meta name="author" content="Scott Lopez" />
</svelte:head>
