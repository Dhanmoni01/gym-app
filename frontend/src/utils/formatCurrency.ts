/**
 * Formats a number as a currency string.
 * @example formatCurrency(49.99) → '$49.99'
 */
export function formatCurrency(
  amount: number,
  currency = 'USD',
  locale = 'en-US'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Formats a number with a compact notation.
 * @example formatCompact(1500) → '$1.5K'
 */
export function formatCompact(amount: number, currency = 'USD', locale = 'en-US'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(amount);
}

/**
 * Parses a formatted currency string back to a number.
 * @example parseCurrency('$49.99') → 49.99
 */
export function parseCurrency(value: string): number {
  return parseFloat(value.replace(/[^0-9.-]/g, ''));
}

/**
 * Calculates percentage change between two values.
 * @example percentageChange(100, 120) → 20
 */
export function percentageChange(oldValue: number, newValue: number): number {
  if (oldValue === 0) return 0;
  return Math.round(((newValue - oldValue) / oldValue) * 100 * 10) / 10;
}
