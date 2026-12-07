import { describe, test, expect } from 'vitest';

const USD_TO_CAD_RATE = 1.36;
const INCOME_MULTIPLIER = 3;

function convertPrice(usdPrice: number, currency: 'USD' | 'CAD'): number {
  if (usdPrice <= 0) {
    return 0;
  }
  if (currency === 'CAD') {
    return Math.round(usdPrice * USD_TO_CAD_RATE);
  }
  return Math.round(usdPrice);
}

function estimateRequiredIncome(homePrice: number): number {
  if (homePrice <= 0) {
    return 0;
  }
  return Math.round(homePrice / INCOME_MULTIPLIER);
}

describe('White-box branch & financial logic: USD/CAD (1.36) & 3x income', () => {
  test('keeps price unchanged in USD branch', () => {
    const result = convertPrice(500000, 'USD');
    expect(result).toBe(500000);
  });

  test('converts price using 1.36 rate and rounds cleanly in CAD branch', () => {
    const result = convertPrice(500000, 'CAD');
    expect(result).toBe(680000);

    const rounded = convertPrice(455555, 'CAD');
    expect(rounded).toBe(619555);
  });

  test('returns 0 when converting zero or negative prices', () => {
    expect(convertPrice(0, 'CAD')).toBe(0);
    expect(convertPrice(-10000, 'USD')).toBe(0);
  });

  test('calculates required annual income using the 3x rule', () => {
    // If a home costs $600,000 and the rule is 3x annual income,
    // estimated needed annual income is $600,000 / 3 = $200,000.
    const neededIncome = estimateRequiredIncome(600000);
    expect(neededIncome).toBe(200000);
    expect(neededIncome * INCOME_MULTIPLIER).toBe(600000);
  });

  test('returns 0 income for zero or negative home prices', () => {
    expect(estimateRequiredIncome(0)).toBe(0);
    expect(estimateRequiredIncome(-250000)).toBe(0);
  });
});