// Currency conversion utilities
const USD_TO_CAD = 1.36;

export type Currency = 'USD' | 'CAD';

export function convertPrice(price: number, currency: Currency): number {
  if (currency === 'CAD') {
    return price * USD_TO_CAD;
  }
  return price;
}

export function formatPrice(price: number, currency: Currency = 'USD'): string {
  const converted = convertPrice(price, currency);
  const symbol = currency === 'USD' ? '$' : 'C$';
  return `${symbol}${converted.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}

export function getCurrencySymbol(currency: Currency): string {
  return currency === 'USD' ? '$' : 'C$';
}
