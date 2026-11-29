<!-- ==========================================================================
src/lib/components/TrackingReminderBanner.svelte

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== -->

<!--
  Reminds the user to review a manual tracking preference that is due for
  review (see remindUserToReconsent in #lib/stores/trackingPreferences.js).
  It only links to the Privacy Dashboard; it never changes the preference.
  Rendered by src/routes/+layout.svelte while showReminder is true.
-->

<script>
  import { resolve } from '$app/paths';

  /** @type {string} */
  const trackingLink = resolve('/privacy-dashboard#tracking');
</script>

<aside class="tracking-reminder" aria-label="Tracking preference reminder">
  It's time to review your analytics tracking preference.
  <a class="tracking-reminder__link" href={trackingLink}
    >Review or confirm it in the Privacy Dashboard</a
  >.
</aside>
