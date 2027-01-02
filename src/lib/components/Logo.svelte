<!-- ==========================================================================
src/lib/components/Logo.svelte

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== -->

<script>
  import { CONSTANTS } from "#lib";
  import { logoPng, logoWbp } from "#lib";

  const { COMPANY_INFO } = CONSTANTS;

  /**
   * @typedef {Object} Props
   * @property {"sync" | "async" | "auto"} [decoding] - Decoding mode for the
   * image.
   * @property {"eager" | "lazy"} [loading] - Loading mode for the image.
   * @property {string} [className] - Optional extra CSS classes for the logo
   * image.
   * @property {string} [sloganA] - First part of the company slogan.
   * @property {string} [sloganB] - Second part of the company slogan.
   * @property {boolean} [showSlogan] - Enable/disable display of the slogan.
   * @property {boolean} [showTagline] - Enable/disable display of the tagline.
   * @property {"high" | "low" | "auto"} [fetchpriority] - Fetch priority for
   * the logo image.
   */

  /** @type {Props} */
  let {
    decoding = "sync",
    loading = "eager",
    className = "",
    sloganA = "Locking Down Networks",
    sloganB = "Unlocking Confidence™",
    showSlogan = true,
    showTagline = true,
    fetchpriority = "high",
  } = $props();
</script>

<!-- BEGIN LOGO AND SITE TITLE -->
<picture>
  <source srcset={logoWbp} type="image/webp" />
  <img
    {decoding}
    {loading}
    class={`logo${className ? ` ${className}` : ""}`}
    src={logoPng}
    alt={COMPANY_INFO.NAME}
    {fetchpriority} />
</picture>

{#if showSlogan}
  <div class="index-title1">
    {sloganA},<br />
    {sloganB}
  </div>
{/if}

<div class="spacer"></div>

{#if showTagline}
  <h2 class="index-title2">
    {["Security", "Networking", "Privacy"].join(" \u00A0 | \u00A0 ")}
  </h2>
{/if}
<!-- END LOGO AND SITE TITLE -->
