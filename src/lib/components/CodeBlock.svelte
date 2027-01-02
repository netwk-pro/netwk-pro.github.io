<!-- ==========================================================================
src/lib/components/CodeBlock.svelte

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== -->

<script>
  let { children } = $props();
</script>

<code class="block">{@render children?.()}</code>
