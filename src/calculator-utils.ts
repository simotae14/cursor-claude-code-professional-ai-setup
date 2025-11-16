/**
 * Calculator utility functions for performing mathematical operations.
 * All operations handle edge cases and return results as strings for display.
 */

export type Operation = '+' | '-' | '*' | '/' | null;

/**
 * Performs addition of two numbers
 */
export function add(a: number, b: number): number {
  return a + b;
}

/**
 * Performs subtraction of two numbers
 */
export function subtract(a: number, b: number): number {
  return a - b;
}

/**
 * Performs multiplication of two numbers
 */
export function multiply(a: number, b: number): number {
  return a * b;
}

/**
 * Performs division of two numbers
 * @throws Error if dividing by zero
 */
export function divide(a: number, b: number): number {
  if (b === 0) {
    throw new Error('Division by zero');
  }
  return a / b;
}

/**
 * Performs a mathematical operation based on the operator
 * @throws Error if dividing by zero or if operation is invalid
 */
export function calculate(a: number, b: number, operation: Operation): number {
  switch (operation) {
    case '+':
      return add(a, b);
    case '-':
      return subtract(a, b);
    case '*':
      return multiply(a, b);
    case '/':
      return divide(a, b);
    case null:
      throw new Error('No operation specified');
    default:
      throw new Error(`Invalid operation: ${operation}`);
  }
}

/**
 * Formats a number for display, handling decimal precision
 */
export function formatNumber(num: number): string {
  // Handle very large or very small numbers
  if (Math.abs(num) > 1e15 || (Math.abs(num) < 1e-10 && num !== 0)) {
    return num.toExponential(10);
  }
  
  // Convert to string and remove trailing zeros
  const str = num.toString();
  
  // If it's a decimal, remove trailing zeros
  if (str.includes('.')) {
    return str.replace(/\.?0+$/, '');
  }
  
  return str;
}

