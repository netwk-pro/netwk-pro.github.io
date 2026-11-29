/* ==========================================================================
tests/unit/client/lib/stores/trackingPreferences.test.js

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== */

/**
 * @file trackingPreferences.test.js
 * @description Verifies the tracking-preference reminder (180-day threshold,
 * missing timestamps, default settings, DNT/GPC) and that confirming,
 * changing, or clearing a preference clears the reminder without changing
 * analytics eligibility.
 * @module tests/unit/client/lib/stores
 * @author Scott Lopez
 * @updated 2026-11-28
 */

import { get } from 'svelte/store';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import {
  clearPrefs,
  refreshTrackingPreferences,
  remindUserToReconsent,
  setOptIn,
  setOptOut,
  trackingPreferences,
} from '#lib/stores/trackingPreferences.js';

const DAY = 24 * 60 * 60 * 1000;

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
 * Store a manual preference as the site does, with an optional timestamp age.
 * @param {'enable_tracking' | 'disable_tracking'} name - Preference cookie.
 * @param {number | null} ageDays - Timestamp age in days, or null for none.
 * @returns {void}
 */
function storePreference(name, ageDays) {
  document.cookie = `${name}=true; path=/`;
  if (ageDays !== null) {
    document.cookie = `tracking_consent_timestamp=${Date.now() - ageDays * DAY}; path=/`;
  }
  refreshTrackingPreferences();
}

/**
 * Set the DNT and GPC browser signals.
 * @param {{ dnt?: boolean, gpc?: boolean }} signals - Signals to send.
 * @returns {void}
 */
function setSignals({ dnt = false, gpc = false }) {
  Object.defineProperty(navigator, 'doNotTrack', {
    configurable: true,
    get: () => (dnt ? '1' : null),
  });
  Object.defineProperty(navigator, 'globalPrivacyControl', {
    configurable: true,
    get: () => gpc,
  });
}

/**
 * Read the consent timestamp cookie.
 * @returns {number | null} The stored timestamp, or null when absent.
 */
function timestamp() {
  const match = document.cookie.match(/tracking_consent_timestamp=(\d+)/);
  return match ? Number(match[1]) : null;
}

describe('remindUserToReconsent', () => {
  beforeEach(() => {
    clearAllCookies();
    setSignals({});
    refreshTrackingPreferences();
  });

  afterEach(() => {
    clearAllCookies();
    setSignals({});
  });

  it('does not remind with default settings', () => {
    expect(get(trackingPreferences).enabled).toBe(true);
    expect(get(remindUserToReconsent)).toBe(false);
  });

  it.each([
    ['DNT', { dnt: true }],
    ['GPC', { gpc: true }],
  ])('does not remind when only %s is set', (_label, signals) => {
    setSignals(signals);
    refreshTrackingPreferences();

    expect(get(trackingPreferences).enabled).toBe(false);
    expect(get(remindUserToReconsent)).toBe(false);
  });

  it.each([
    ['opt-in', 'enable_tracking'],
    ['opt-out', 'disable_tracking'],
  ])('does not remind for a recent manual %s', (_label, name) => {
    storePreference(/** @type {any} */ (name), 179);

    expect(get(remindUserToReconsent)).toBe(false);
  });

  it.each([
    ['opt-in', 'enable_tracking'],
    ['opt-out', 'disable_tracking'],
  ])('reminds for a manual %s older than 180 days', (_label, name) => {
    storePreference(/** @type {any} */ (name), 181);

    expect(get(remindUserToReconsent)).toBe(true);
  });

  it.each([
    ['opt-in', 'enable_tracking'],
    ['opt-out', 'disable_tracking'],
  ])('reminds for a manual %s without a timestamp', (_label, name) => {
    storePreference(/** @type {any} */ (name), null);

    expect(get(remindUserToReconsent)).toBe(true);
  });

  it('reminds for an old manual preference even when DNT or GPC is set', () => {
    setSignals({ dnt: true, gpc: true });
    storePreference('enable_tracking', 200);

    expect(get(remindUserToReconsent)).toBe(true);
  });
});

describe('confirming, changing, or clearing a preference', () => {
  /** @type {boolean[]} */
  let reminders;

  /** @type {() => void} */
  let unsubscribe;

  beforeEach(() => {
    clearAllCookies();
    setSignals({});
    refreshTrackingPreferences();
    reminders = [];
    unsubscribe = remindUserToReconsent.subscribe((v) => reminders.push(v));
  });

  afterEach(() => {
    unsubscribe();
    clearAllCookies();
    setSignals({});
  });

  it('confirming an old opt-in clears the reminder and keeps tracking enabled', () => {
    storePreference('enable_tracking', 200);
    expect(reminders.at(-1)).toBe(true);
    const before = get(trackingPreferences);

    setOptIn();

    const after = get(trackingPreferences);
    expect(reminders.at(-1)).toBe(false);
    expect(after).toEqual(before);
    expect(timestamp()).toBeGreaterThan(Date.now() - 60_000);
  });

  it('confirming an old opt-out clears the reminder and keeps tracking disabled', () => {
    storePreference('disable_tracking', 200);
    expect(reminders.at(-1)).toBe(true);
    const before = get(trackingPreferences);

    setOptOut();

    expect(reminders.at(-1)).toBe(false);
    expect(get(trackingPreferences)).toEqual(before);
    expect(timestamp()).toBeGreaterThan(Date.now() - 60_000);
  });

  it('confirming a preference without a timestamp records one', () => {
    storePreference('enable_tracking', null);
    expect(reminders.at(-1)).toBe(true);

    setOptIn();

    expect(reminders.at(-1)).toBe(false);
    expect(timestamp()).not.toBeNull();
  });

  it.each([
    ['DNT opt-in', { dnt: true }, 'enable_tracking', true],
    ['GPC opt-out', { gpc: true }, 'disable_tracking', false],
  ])(
    'confirming a %s keeps the existing precedence over browser signals',
    (_label, signals, name, enabled) => {
      setSignals(signals);
      storePreference(/** @type {any} */ (name), 200);

      if (name === 'enable_tracking') setOptIn();
      else setOptOut();

      expect(get(trackingPreferences).enabled).toBe(enabled);
      expect(reminders.at(-1)).toBe(false);
    },
  );

  it('changing an old preference clears the reminder', () => {
    storePreference('enable_tracking', 200);

    setOptOut();

    expect(reminders.at(-1)).toBe(false);
    expect(get(trackingPreferences).enabled).toBe(false);
  });

  it('clearing an old preference clears the reminder', () => {
    storePreference('disable_tracking', 200);

    clearPrefs();

    expect(reminders.at(-1)).toBe(false);
    expect(get(trackingPreferences).enabled).toBe(true);
  });
});
