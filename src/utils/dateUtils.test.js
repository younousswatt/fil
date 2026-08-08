import { describe, expect, it } from 'vitest';
import { getHeatState, getNextBirthday } from './dateUtils';

describe('date utilities', () => {
  it('returns a recent warmth state for a recent contact', () => {
    expect(getHeatState(8)).toEqual({
      label: 'Récemment',
      tone: 'warm',
      description: 'La relation est encore bien vivante.'
    });
  });

  it('calculates the next birthday from the current year', () => {
    const now = new Date(2026, 0, 10);
    const result = getNextBirthday('1992-03-14', now);

    expect(result.daysUntil).toBe(63);
    expect(result.nextDate).toEqual(new Date(2026, 2, 14));
  });
});
