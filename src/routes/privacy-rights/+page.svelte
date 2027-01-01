<!-- ==========================================================================
src/routes/privacy-rights/+page.svelte

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== -->

<script>
  import { RedirectPage } from "#lib/components/index.js";
  import { appendUTM } from "#lib/utils/utm.js";
  import { getUTMParams } from "#lib/utils/getUTMParams.js";
  import { trackingEnabled } from "#lib/stores/trackingPreferences.js";
  import { capture } from "#lib/stores/posthog.js";
  import { get } from "svelte/store";
  import { onMount } from "svelte";
  import { browser } from "$app/env";

  /** @type {string | null} */
  let target = $state(null);

  /** @type {boolean} */
  let show = $state(false);

  onMount(() => {
    if (!browser) return;

    const url = appendUTM(
      "https://cloud.neteng.pro/index.php/apps/forms/s/6HpZKZCaLwb6TXYL99nLQM8t",
    );

    if (get(trackingEnabled)) {
      const utm = getUTMParams(url);
      capture("redirect_to_prights", {
        target_url: url,
        ...utm,
      });
    }

    target = url;
    show = true; // Immediately show RedirectPage
  });
</script>

<svelte:head>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

{#if show && target}
  <RedirectPage to={target} />
{:else}
  <p class="redirect-text">Preparing to redirect…</p>
{/if}

<!-- cspell:ignore prights -->
