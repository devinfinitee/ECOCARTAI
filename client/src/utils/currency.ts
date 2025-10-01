// Currency conversion utilities
// USD to NGN conversion rate (approximate, you can update this)
const USD_TO_NGN_RATE = 1650; // 1 USD = 1650 NGN (approximate rate)

/**
 * Convert USD price to Nigerian Naira (NGN)
 * @param usdPrice - Price in USD
 * @returns Price in NGN
 */
export function convertToNaira(usdPrice: number): number {
  return Math.round(usdPrice * USD_TO_NGN_RATE);
}

/**
 * Format price in Naira with proper currency symbol
 * @param price - Price in NGN
 * @returns Formatted string with Naira symbol
 */
export function formatNaira(price: number): string {
  return `₦${price.toLocaleString('en-NG', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

/**
 * Convert USD to Naira and format
 * @param usdPrice - Price in USD
 * @returns Formatted Naira price string
 */
export function convertAndFormatNaira(usdPrice: number): string {
  const nairaPrice = convertToNaira(usdPrice);
  return formatNaira(nairaPrice);
}

/**
 * Get the price in Naira (kobo for Paystack)
 * Paystack expects amount in kobo (smallest currency unit)
 * @param usdPrice - Price in USD
 * @returns Price in kobo (NGN * 100)
 */
export function getPriceInKobo(usdPrice: number): number {
  const nairaPrice = convertToNaira(usdPrice);
  return nairaPrice * 100; // Convert to kobo
}
