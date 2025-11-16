import { describe, expect, it } from 'vitest';
import {
  add,
  calculate,
  divide,
  formatNumber,
  multiply,
  subtract,
  type Operation,
} from './calculator-utils';

describe('calculator-utils', () => {
  describe('add', () => {
    it('should add two positive numbers', () => {
      expect(add(2, 3)).toBe(5);
    });

    it('should add negative numbers', () => {
      expect(add(-2, -3)).toBe(-5);
    });

    it('should add positive and negative numbers', () => {
      expect(add(5, -3)).toBe(2);
    });

    it('should add zero', () => {
      expect(add(5, 0)).toBe(5);
      expect(add(0, 5)).toBe(5);
    });

    it('should add decimal numbers', () => {
      expect(add(1.5, 2.3)).toBeCloseTo(3.8);
    });

    it('should add large numbers', () => {
      expect(add(1000000, 2000000)).toBe(3000000);
    });
  });

  describe('subtract', () => {
    it('should subtract two positive numbers', () => {
      expect(subtract(5, 3)).toBe(2);
    });

    it('should subtract negative numbers', () => {
      expect(subtract(-2, -3)).toBe(1);
    });

    it('should subtract positive and negative numbers', () => {
      expect(subtract(5, -3)).toBe(8);
    });

    it('should subtract zero', () => {
      expect(subtract(5, 0)).toBe(5);
      expect(subtract(0, 5)).toBe(-5);
    });

    it('should subtract decimal numbers', () => {
      expect(subtract(5.5, 2.3)).toBeCloseTo(3.2);
    });

    it('should handle negative results', () => {
      expect(subtract(3, 5)).toBe(-2);
    });
  });

  describe('multiply', () => {
    it('should multiply two positive numbers', () => {
      expect(multiply(2, 3)).toBe(6);
    });

    it('should multiply negative numbers', () => {
      expect(multiply(-2, -3)).toBe(6);
    });

    it('should multiply positive and negative numbers', () => {
      expect(multiply(5, -3)).toBe(-15);
    });

    it('should multiply by zero', () => {
      expect(multiply(5, 0)).toBe(0);
      expect(multiply(0, 5)).toBe(0);
    });

    it('should multiply decimal numbers', () => {
      expect(multiply(2.5, 3.2)).toBeCloseTo(8.0);
    });

    it('should multiply large numbers', () => {
      expect(multiply(1000, 2000)).toBe(2000000);
    });
  });

  describe('divide', () => {
    it('should divide two positive numbers', () => {
      expect(divide(6, 3)).toBe(2);
    });

    it('should divide negative numbers', () => {
      expect(divide(-6, -3)).toBe(2);
    });

    it('should divide positive and negative numbers', () => {
      expect(divide(6, -3)).toBe(-2);
    });

    it('should divide decimal numbers', () => {
      expect(divide(7.5, 2.5)).toBeCloseTo(3.0);
    });

    it('should handle division resulting in decimals', () => {
      expect(divide(1, 3)).toBeCloseTo(0.3333333333);
    });

    it('should throw error when dividing by zero', () => {
      expect(() => divide(5, 0)).toThrow('Division by zero');
    });

    it('should handle zero divided by non-zero', () => {
      expect(divide(0, 5)).toBe(0);
    });
  });

  describe('calculate', () => {
    it('should perform addition', () => {
      expect(calculate(2, 3, '+')).toBe(5);
    });

    it('should perform subtraction', () => {
      expect(calculate(5, 3, '-')).toBe(2);
    });

    it('should perform multiplication', () => {
      expect(calculate(2, 3, '*')).toBe(6);
    });

    it('should perform division', () => {
      expect(calculate(6, 3, '/')).toBe(2);
    });

    it('should throw error for division by zero', () => {
      expect(() => calculate(5, 0, '/')).toThrow('Division by zero');
    });

    it('should throw error when operation is null', () => {
      expect(() => calculate(5, 3, null)).toThrow('No operation specified');
    });

    it('should handle negative numbers in all operations', () => {
      expect(calculate(-2, -3, '+')).toBe(-5);
      expect(calculate(-5, -3, '-')).toBe(-2);
      expect(calculate(-2, -3, '*')).toBe(6);
      expect(calculate(-6, -3, '/')).toBe(2);
    });

    it('should throw error for invalid operation', () => {
      // Use type assertion to test the default case
      expect(() =>
        calculate(5, 3, 'invalid' as unknown as Operation),
      ).toThrow('Invalid operation');
    });
  });

  describe('formatNumber', () => {
    it('should format integers', () => {
      expect(formatNumber(123)).toBe('123');
    });

    it('should format decimals', () => {
      expect(formatNumber(123.45)).toBe('123.45');
    });

    it('should remove trailing zeros from decimals', () => {
      expect(formatNumber(123.0)).toBe('123');
      expect(formatNumber(123.4500)).toBe('123.45');
    });

    it('should format zero', () => {
      expect(formatNumber(0)).toBe('0');
    });

    it('should format negative numbers', () => {
      expect(formatNumber(-123)).toBe('-123');
      expect(formatNumber(-123.45)).toBe('-123.45');
    });

    it('should format very large numbers with exponential notation', () => {
      const result = formatNumber(1e16);
      expect(result).toContain('e+');
    });

    it('should format very small numbers with exponential notation', () => {
      const result = formatNumber(1e-11);
      expect(result).toContain('e-');
    });

    it('should handle numbers that result in long decimals', () => {
      const result = formatNumber(1 / 3);
      expect(result).toBeTruthy();
      expect(typeof result).toBe('string');
    });
  });
});

