<!-- ==========================================================================
src/routes/+layout.svelte

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== -->
<script>
  export let data;
  import { afterNavigate, beforeNavigate } from '$app/navigation';
  import { onMount } from 'svelte';
  import {
    activateWaitingServiceWorkerForNavigation,
    cacheClientNavigation,
    shouldInterceptServiceWorkerNavigation,
  } from '#lib/registerServiceWorker.js';
  import { initAnalytics, trackPageview } from '#lib/utils/initAnalytics.js';
  import { showReminder } from '#lib/stores/posthog.js';
  import {
    ContainerSection,
    KeepAndroidOpenBanner,
    MetaTags,
    PWAInstallButton,
  } from '#lib/components/index.js';
  import {
    Footer,
    HeaderDefault,
    HeaderHome,
  } from '#lib/components/layout/index.js';
  import { appleTouchIcon, faviconSvg, logoPng, logoWbp } from '#lib';

  import '#lib/styles/global.min.css';
  import '#lib/styles/fa-global.css';

  // TODO: Connect the analytics re-consent reminder to the UI. showReminder
  // (src/lib/stores/posthog.js) is true when the stored consent is older than
  // 6 months or has no timestamp, but no component reads shouldShowReminder,
  // so the reminder is never shown. Outstanding consent-management defect;
  // see "Known Issues" in CHANGELOG.md.
  // eslint-disable-next-line no-unused-vars -- kept until the reminder is wired up
  $: shouldShowReminder = $showReminder;

  beforeNavigate((navigation) => {
    if (!shouldInterceptServiceWorkerNavigation(navigation)) return;

    const destination = navigation.to?.url;
    if (!destination) return;

    if (activateWaitingServiceWorkerForNavigation(destination)) {
      navigation.cancel();
    }
  });

  // Must be registered during component initialization, not inside onMount:
  // a nested onMount in this legacy-mode layout never runs (see trackPageview).
  afterNavigate(trackPageview);

  // Keep offline-approved routes cached when reached via client-side routing.
  afterNavigate(cacheClientNavigation);

  onMount(() => {
    const cleanup = initAnalytics();
    return cleanup;
  });

  // fallback values if data.meta not set. Reactive so the title and
  // description follow client-side navigation (the layout stays mounted).
  $: metaTitle = data?.meta?.title || 'Security, Networking, Privacy';
  $: metaDescription =
    data?.meta?.description || 'Locking Down Networks, Unlocking Confidence™';
</script>

<!-- Injects proper <title> and <meta> tags -->
<MetaTags
  title={metaTitle}
  description={metaDescription}
  pathname={data.pathname} />

<svelte:head>
  <!-- Dynamic preloads only, meta moved to #lib/components/MetaTags.svelte -->
  <link
    rel="preload"
    href={logoWbp}
    as="image"
    type="image/webp"
    fetchpriority="high" />
  <link rel="preload" href={logoPng} as="image" type="image/png" />
  <link rel="preload" href={faviconSvg} as="image" type="image/svg+xml" />
  <link rel="preload" href={appleTouchIcon} as="image" type="image/png" />

  <link rel="icon" href={faviconSvg} type="image/svg+xml" />
  <link rel="apple-touch-icon" href={appleTouchIcon} />

  <!-- Static moved to app.html 2025-05-21 -->
</svelte:head>

<KeepAndroidOpenBanner />

<!-- BEGIN HEADER -->
<header id="header-nav">
  <ContainerSection>
    {#if data.pathname === '/'}
      <!-- Render the Home Header for the root route -->
      <HeaderHome />
      <PWAInstallButton />
    {:else}
      <!-- Render the Default Header for all other routes -->
      <HeaderDefault />
      <PWAInstallButton />
    {/if}
  </ContainerSection>
</header>
<!-- END HEADER -->

<main>
  <slot />
</main>

<!-- BEGIN FOOTER -->
<footer id="licensing">
  <ContainerSection>
    <Footer />
  </ContainerSection>
</footer>
<!-- END FOOTER -->
