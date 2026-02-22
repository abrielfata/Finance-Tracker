/**
 * Format amount to Indonesian Rupiah (IDR) currency
 * @param amount - The amount to format
 * @returns Formatted IDR string (e.g., "Rp 1.234.567")
 */
export function formatIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format amount to IDR without currency symbol (e.g., "1.234.567")
 * @param amount - The amount to format
 * @returns Formatted number string
 */
export function formatIDRNumber(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Parse IDR string back to number
 * @param idrString - The formatted IDR string
 * @returns The numeric amount
 */
export function parseIDR(idrString: string): number {
  const cleaned = idrString.replace(/[^\d]/g, '');
  return parseInt(cleaned, 10) || 0;
}
