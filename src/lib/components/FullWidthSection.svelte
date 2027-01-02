<!-- ==========================================================================
src/lib/components/FullWidthSection.svelte

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== -->

<script>
  /**
   * @typedef {Object} Props
   * @property {boolean} [centered] - Optional: Allows vertical centering of the section
   * @property {string} [outerClass] - Additional classes for the outer full-width wrapper
   * @property {string} [containerClass] - Additional classes for the inner container
   * @property {import('svelte').Snippet} [children]
   */

  /** @type {Props} */
  let {
    centered = false,
    outerClass = "",
    containerClass = "",
    children,
  } = $props();
</script>

<div class={`full-width-section ${centered ? "centered" : ""} ${outerClass}`}>
  <div class={`container ${containerClass}`}>
    {@render children?.()}
  </div>
</div>
