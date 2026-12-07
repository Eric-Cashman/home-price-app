import { describe, test, expect } from 'vitest';

interface PricePoint {
  date: string;
  medianPrice: number;
}

function summarizeHistoryAndForecast(history: PricePoint[]) {
  if (history.length === 0) {
    return {
      count: 0,
      averagePrice: 0,
      monthOverMonthChangePct: 0,
      forecast12Months: [] as PricePoint[],
    };
  }

  let total = 0;
  for (let i = 0; i < history.length; i++) {
    total += history[i].medianPrice;
  }
  const averagePrice = Math.round(total / history.length);

  let monthOverMonthChangePct = 0;
  if (history.length >= 2) {
    const prev = history[history.length - 2].medianPrice;
    const curr = history[history.length - 1].medianPrice;
    monthOverMonthChangePct = prev > 0 ? Number((((curr - prev) / prev) * 100).toFixed(2)) : 0;
  }

  // Simple linear step per month based on average step across the series
  const monthlyStep =
    history.length >= 2
      ? Math.round((history[history.length - 1].medianPrice - history[0].medianPrice) / (history.length - 1))
      : 0;

  const lastPrice = history[history.length - 1].medianPrice;
  const forecast12Months: PricePoint[] = [];
  for (let month = 1; month <= 12; month++) {
    forecast12Months.push({
      date: `Month +${month}`,
      medianPrice: lastPrice + monthlyStep * month,
    });
  }

  return {
    count: history.length,
    averagePrice,
    monthOverMonthChangePct,
    forecast12Months,
  };
}

function build36MonthHistory(startPrice = 700000, monthlyStep = 2500): PricePoint[] {
  const points: PricePoint[] = [];
  for (let i = 0; i < 36; i++) {
    points.push({
      date: `2023-01-01 #${i + 1}`,
      medianPrice: startPrice + i * monthlyStep,
    });
  }
  return points;
}

describe('White-box loop tests: 36-month history & 12-month forecast', () => {
  test('handles 0 loop iterations when price history is empty', () => {
    const result = summarizeHistoryAndForecast([]);

    expect(result.count).toBe(0);
    expect(result.averagePrice).toBe(0);
    expect(result.monthOverMonthChangePct).toBe(0);
    expect(result.forecast12Months).toEqual([]);
  });

  test('handles 1 loop iteration when price history has a single month', () => {
    const result = summarizeHistoryAndForecast([{ date: '2026-01-01', medianPrice: 800000 }]);

    expect(result.count).toBe(1);
    expect(result.averagePrice).toBe(800000);
    expect(result.monthOverMonthChangePct).toBe(0);
    expect(result.forecast12Months).toHaveLength(12);
    expect(result.forecast12Months[0].medianPrice).toBe(800000);
    expect(result.forecast12Months[11].medianPrice).toBe(800000);
  });

  test('iterates through all 36 months and generates a 12-month forecast', () => {
    const history36 = build36MonthHistory(700000, 2000);
    // Index 0 = 700,000; Index 35 = 770,000; average = 735,000
    const result = summarizeHistoryAndForecast(history36);

    expect(result.count).toBe(36);
    expect(result.averagePrice).toBe(735000);
    expect(result.forecast12Months).toHaveLength(12);
    expect(result.forecast12Months[0]).toEqual({
      date: 'Month +1',
      medianPrice: 772000,
    });
    expect(result.forecast12Months[11]).toEqual({
      date: 'Month +12',
      medianPrice: 794000,
    });
  });
});