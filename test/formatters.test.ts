import { describe, it, expect } from 'vitest';
import { formatResult } from '../utils/formatters';

describe('formatResult', () => {
  describe('null/invalid inputs', () => {
    it('returns --- for null', () => {
      expect(formatResult(null, 'Pa')).toBe('---');
    });

    it('returns --- for undefined', () => {
      expect(formatResult(undefined, 'Pa')).toBe('---');
    });

    it('returns --- for NaN', () => {
      expect(formatResult(NaN, 'Pa')).toBe('---');
    });

    it('returns --- for Infinity', () => {
      expect(formatResult(Infinity, 'Pa')).toBe('---');
    });

    it('returns --- for -Infinity', () => {
      expect(formatResult(-Infinity, 'Pa')).toBe('---');
    });
  });

  describe('zero value', () => {
    it('returns "0 <unit>" for zero', () => {
      expect(formatResult(0, 'Pa')).toBe('0 Pa');
    });

    it('returns "0 <unit>" for negative zero', () => {
      expect(formatResult(-0, 'N/m')).toBe('0 N/m');
    });
  });

  describe('scientific notation for very large values', () => {
    it('uses exponential for values >= 1e6', () => {
      const result = formatResult(1e6, 'Pa');
      expect(result).toBe('1.0000e+6 Pa');
    });

    it('uses exponential for values >= 1e9', () => {
      const result = formatResult(2.5e9, 'Pa');
      expect(result).toBe('2.5000e+9 Pa');
    });

    it('uses exponential for large negative values', () => {
      const result = formatResult(-5e7, 'N');
      expect(result).toBe('-5.0000e+7 N');
    });
  });

  describe('scientific notation for very small values', () => {
    it('uses exponential for values < 1e-3', () => {
      const result = formatResult(0.0001, 'm');
      expect(result).toBe('1.0000e-4 m');
    });

    it('uses exponential for very small negative values', () => {
      const result = formatResult(-0.00005, 'N');
      expect(result).toBe('-5.0000e-5 N');
    });
  });

  describe('normal range formatting', () => {
    it('formats mid-range values with locale string', () => {
      const result = formatResult(123.456, 'Pa');
      expect(result).toMatch(/123[.,]456\d?\s?Pa/);
    });

    it('formats value near 1 correctly', () => {
      const result = formatResult(1.5, 'N/m');
      expect(result).toMatch(/1[.,]50\s?N\/m/);
    });

    it('formats value at boundary (0.001) with locale string', () => {
      const result = formatResult(0.001, 'Pa');
      expect(result).toMatch(/0[.,]001\d?\s?Pa/);
    });

    it('formats value just under 1e6 with locale string', () => {
      const result = formatResult(999999, 'Pa');
      expect(result).toMatch(/999[,.]?999/);
    });

    it('includes at least 2 fraction digits', () => {
      const result = formatResult(5, 'N');
      expect(result).toMatch(/5[.,]00\s?N/);
    });
  });

  describe('unit passthrough', () => {
    it('appends the correct unit', () => {
      expect(formatResult(10, 'Pa·s')).toMatch(/Pa·s$/);
    });

    it('works with unitless label', () => {
      expect(formatResult(0.5, '(unitless)')).toMatch(/\(unitless\)$/);
    });

    it('works with m²/s', () => {
      expect(formatResult(100, 'm²/s')).toMatch(/m²\/s$/);
    });
  });
});
