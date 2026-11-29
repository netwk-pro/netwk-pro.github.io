/* ==========================================================================
tests/unit/client/lib/TrackingReminderBanner.test.js

Copyright © 2025-2026 Network Pro Strategies (Network Pro™)
SPDX-License-Identifier: CC-BY-4.0 OR GPL-3.0-or-later
This file is part of Network Pro.
========================================================================== */

/**
 * @file TrackingReminderBanner.test.js
 * @description Verifies the tracking-preference reminder banner is a labeled,
 * nonmodal landmark that links to the Privacy Dashboard tracking section.
 * @module tests/unit/client/lib
 * @author Scott Lopez
 * @updated 2026-11-28
 */

import TrackingReminderBanner from '#lib/components/TrackingReminderBanner.svelte';
import { render, screen } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';

describe('TrackingReminderBanner', () => {
  it('renders a labeled complementary landmark', () => {
    render(TrackingReminderBanner);

    expect(
      screen.getByRole('complementary', {
        name: 'Tracking preference reminder',
      }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.queryByRole('alertdialog')).toBeNull();
  });

  it('links to the Privacy Dashboard tracking section', () => {
    render(TrackingReminderBanner);

    const link = screen.getByRole('link', {
      name: 'Review or confirm it in the Privacy Dashboard',
    });
    expect(link).toHaveAttribute('href', '/privacy-dashboard#tracking');
    expect(link).not.toHaveAttribute('target');
  });

  it('contains no controls that change the preference', () => {
    render(TrackingReminderBanner);

    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.queryByRole('checkbox')).toBeNull();
  });
});
