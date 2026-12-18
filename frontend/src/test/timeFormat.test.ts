import { describe, it, expect } from 'vitest';
import { convertTo12Hour, convertSingleTime } from '../utils/timeFormat';

describe('timeFormat utilities', () => {
  describe('convertSingleTime', () => {
    it.each([
      ['00:00', '12:00 AM'],
      ['00:30', '12:30 AM'],
      ['08:05', '8:05 AM'],
      ['11:59', '11:59 AM'],
      ['12:00', '12:00 PM'],
      ['13:00', '1:00 PM'],
      ['15:45', '3:45 PM'],
      ['23:59', '11:59 PM'],
    ])('converts %s → %s', (input, expected) => {
      expect(convertSingleTime(input)).toBe(expected);
    });

    it('zero-pads minutes under 10', () => {
      expect(convertSingleTime('09:07')).toBe('9:07 AM');
    });
  });

  describe('convertTo12Hour', () => {
    it('converts a standard time-slot range', () => {
      expect(convertTo12Hour('09:00-10:30')).toBe('9:00 AM-10:30 AM');
    });

    it('crosses the noon boundary correctly', () => {
      expect(convertTo12Hour('11:30-13:30')).toBe('11:30 AM-1:30 PM');
    });

    it('handles morning and evening slots', () => {
      expect(convertTo12Hour('08:00-09:00')).toBe('8:00 AM-9:00 AM');
      expect(convertTo12Hour('20:00-21:30')).toBe('8:00 PM-9:30 PM');
    });
  });
});
