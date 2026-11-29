/* ==========================================================================
tests/unit/client/lib/PrivacyDashboard.test.js

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== */

/**
 * @file PrivacyDashboard.test.js
 * @description Verifies the Privacy Dashboard control that reaffirms an
 * existing manual tracking preference without changing it.
 * @module tests/unit/client/lib
 * @author Scott Lopez
 * @updated 2026-11-28
 */

import PrivacyDashboard from '#lib/pages/PrivacyDashboard.svelte';
import {
  refreshTrackingPreferences,
  remindUserToReconsent,
  trackingPreferences,
} from '#lib/stores/trackingPreferences.js';
import { fireEvent, render, screen } from '@testing-library/svelte';
import { get } from 'svelte/store';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const DAY = 24 * 60 * 60 * 1000;
const CONFIRM = { name: 'Confirm my current choice' };

/**
 * Delete every cookie visible to the document.
 * @returns {void}
 */
function clearAllCookies() {
  for (const pair of document.cookie.split(';')) {
    const name = pair.split('=')[0].trim();
    if (name) document.cookie = `${name}=; Max-Age=0; path=/`;
  }
}

/**
 * Store an old manual preference and refresh the store.
 * @param {'enable_tracking' | 'disable_tracking'} name - Preference cookie.
 * @returns {void}
 */
function storeOldPreference(name) {
  document.cookie = `${name}=true; path=/`;
  document.cookie = `tracking_consent_timestamp=${Date.now() - 200 * DAY}; path=/`;
  refreshTrackingPreferences();
}

describe('PrivacyDashboard preference confirmation', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    clearAllCookies();
    refreshTrackingPreferences();
  });

  afterEach(() => {
    clearAllCookies();
    refreshTrackingPreferences();
  });

  it('does not offer confirmation without a manual preference', () => {
    render(PrivacyDashboard);

    expect(screen.queryByRole('button', CONFIRM)).toBeNull();
  });

  it.each([
    ['opt-in', 'enable_tracking', true],
    ['opt-out', 'disable_tracking', false],
  ])(
    'confirms a manual %s without changing it',
    async (_label, name, enabled) => {
      storeOldPreference(/** @type {any} */ (name));
      render(PrivacyDashboard);
      const before = get(trackingPreferences);
      expect(get(remindUserToReconsent)).toBe(true);

      await fireEvent.click(screen.getByRole('button', CONFIRM));

      expect(get(trackingPreferences)).toEqual(before);
      expect(get(trackingPreferences).enabled).toBe(enabled);
      expect(get(remindUserToReconsent)).toBe(false);
      expect(
        screen.getByText('Your tracking preference has been confirmed.'),
      ).toBeInTheDocument();

      const checkboxes = screen.getAllByRole('checkbox');
      expect(
        checkboxes.map((c) => /** @type {HTMLInputElement} */ (c).checked),
      ).toEqual(name === 'disable_tracking' ? [true, false] : [false, true]);
    },
  );
});
