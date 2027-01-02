<!-- ==========================================================================
src/lib/components/ContainerSection.svelte

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== -->

<script>
  /**
   * @typedef {Object} Props
   * @property {string} [className] - Optional: Allows passing additional
   * classes to the container.
   * @property {import('svelte').Snippet} [children]
   */

  /** @type {Props} */
  let { className = "", children } = $props();
</script>

<div class={`container ${className}`}>
  <!-- Slot to allow child content -->
  {@render children?.()}
</div>
