import { Router, Request, Response } from 'express';
import db from '../db';

const router = Router();

const MONTH_NAMES = ['', 'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

interface PriceRow {
  year: number;
  month: number;
  median_price: number;
  avg_price_sqft: number;
  days_on_market: number;
  inventory_count: number;
  homes_sold: number;
}

interface PropTypeRow extends PriceRow {
  property_type: 'single_family' | 'townhome' | 'condo';
}

// ── Math helpers ──────────────────────────────────────────────────────────────

function calcTrend(history: PriceRow[]): number {
  if (history.length < 2) return 0;
  const latest = history[history.length - 1].median_price;
  const prev   = history[history.length - 2].median_price;
  return parseFloat((((latest - prev) / prev) * 100).toFixed(2));
}

function calcYoY(history: PriceRow[]): number {
  if (history.length < 13) return 0;
  const latest  = history[history.length - 1].median_price;
  const yearAgo = history[history.length - 13].median_price;
  return parseFloat((((latest - yearAgo) / yearAgo) * 100).toFixed(2));
}

function linearRegression(history: PriceRow[]): { slope: number; intercept: number } {
  const n     = history.length;
  const xMean = (n - 1) / 2;
  const yMean = history.reduce((s, r) => s + r.median_price, 0) / n;
  let num = 0, den = 0;
  history.forEach((r, i) => {
    num += (i - xMean) * (r.median_price - yMean);
    den += (i - xMean) ** 2;
  });
  const slope     = den === 0 ? 0 : num / den;
  const intercept = yMean - slope * xMean;
  return { slope, intercept };
}

function predictNext12(history: PriceRow[]): Array<{ year: number; month: number; predicted_price: number }> {
  const { slope, intercept } = linearRegression(history);
  const n    = history.length;
  const last = history[history.length - 1];
  const seasonal = [0.96, 0.97, 1.0, 1.03, 1.05, 1.04, 1.02, 1.01, 1.0, 0.99, 0.97, 0.96];
  let year = last.year, month = last.month;
  const predictions = [];
  for (let i = 1; i <= 12; i++) {
    month++;
    if (month > 12) { month = 1; year++; }
    predictions.push({
      year, month,
      predicted_price: Math.round((intercept + slope * (n + i - 1)) * seasonal[month - 1])
    });
  }
  return predictions;
}

function bestMonthToBuy(history: PriceRow[]): { month: number; reason: string } {
  const byMonth: Record<number, { prices: number[]; inventory: number[] }> = {};
  history.forEach(r => {
    if (!byMonth[r.month]) byMonth[r.month] = { prices: [], inventory: [] };
    byMonth[r.month].prices.push(r.median_price);
    byMonth[r.month].inventory.push(r.inventory_count);
  });

  const scores = Object.entries(byMonth).map(([m, d]) => {
    const avgPrice     = d.prices.reduce((a, b) => a + b, 0) / d.prices.length;
    const avgInventory = d.inventory.reduce((a, b) => a + b, 0) / d.inventory.length;
    return { month: Number(m), score: avgInventory / avgPrice, avgPrice, avgInventory };
  });
  scores.sort((a, b) => b.score - a.score);
  const best = scores[0];
  return {
    month: best.month,
    reason: `${MONTH_NAMES[best.month]} historically has the best buyer conditions — avg price $${best.avgPrice.toLocaleString('en-US', { maximumFractionDigits: 0 })} with ~${Math.round(best.avgInventory)} listings available.`
  };
}

// Best month per property type
function bestMonthByType(
  rows: PropTypeRow[],
  type: 'single_family' | 'townhome' | 'condo'
): { month: number; reason: string } {
  const filtered = rows.filter(r => r.property_type === type);
  if (!filtered.length) return { month: 1, reason: 'Insufficient data' };

  const byMonth: Record<number, { prices: number[]; inventory: number[] }> = {};
  filtered.forEach(r => {
    if (!byMonth[r.month]) byMonth[r.month] = { prices: [], inventory: [] };
    byMonth[r.month].prices.push(r.median_price);
    byMonth[r.month].inventory.push(r.inventory_count);
  });

  const scores = Object.entries(byMonth).map(([m, d]) => {
    const avgPrice     = d.prices.reduce((a, b) => a + b, 0) / d.prices.length;
    const avgInventory = d.inventory.reduce((a, b) => a + b, 0) / d.inventory.length;
    return { month: Number(m), score: avgInventory / avgPrice, avgPrice, avgInventory };
  });
  scores.sort((a, b) => b.score - a.score);
  const best = scores[0];
  const label = type === 'single_family' ? 'Single Family' : type === 'townhome' ? 'Townhome' : 'Condo';
  return {
    month: best.month,
    reason: `Best month to buy a ${label} — avg $${best.avgPrice.toLocaleString('en-US', { maximumFractionDigits: 0 })} with ~${Math.round(best.avgInventory)} listings.`
  };
}

// Build property type summary snapshot (latest month per type)
function buildPropertyTypeSummary(allRows: PropTypeRow[]) {
  const types = ['single_family', 'townhome', 'condo'] as const;
  const result: Record<string, {
    median_price: number;
    avg_price_sqft: number;
    days_on_market: number;
    inventory_count: number;
    homes_sold: number;
    trend_mom: number;
    trend_yoy: number;
    best_month_to_buy: { month: number; reason: string };
    history: PriceRow[];
    predictions: Array<{ year: number; month: number; predicted_price: number }>;
  }> = {};

  for (const type of types) {
    const history = allRows
      .filter(r => r.property_type === type)
      .sort((a, b) => a.year !== b.year ? a.year - b.year : a.month - b.month);

    if (!history.length) continue;

    const latest = history[history.length - 1];
    result[type] = {
      median_price:    latest.median_price,
      avg_price_sqft:  latest.avg_price_sqft,
      days_on_market:  latest.days_on_market,
      inventory_count: latest.inventory_count,
      homes_sold:      latest.homes_sold,
      trend_mom:       calcTrend(history),
      trend_yoy:       calcYoY(history),
      best_month_to_buy: bestMonthByType(allRows, type),
      history,
      predictions:     predictNext12(history),
    };
  }
  return result;
}

// ── Routes ────────────────────────────────────────────────────────────────────

// GET /api/prices/neighborhood/:id
router.get('/neighborhood/:id', (req: Request, res: Response) => {
  const history = db.prepare(`
    SELECT year, month, median_price, avg_price_sqft, days_on_market, inventory_count, homes_sold
    FROM price_history
    WHERE neighborhood_id = ?
    ORDER BY year, month
  `).all(req.params.id) as PriceRow[];

  if (!history.length) {
    res.status(404).json({ error: 'No price data found' });
    return;
  }

  const allTypeRows = db.prepare(`
    SELECT year, month, property_type, median_price, avg_price_sqft, days_on_market, inventory_count, homes_sold
    FROM property_type_history
    WHERE neighborhood_id = ?
    ORDER BY year, month
  `).all(req.params.id) as PropTypeRow[];

  const latest      = history[history.length - 1];
  const trend       = calcTrend(history);
  const yoy         = calcYoY(history);
  const predictions = predictNext12(history);
  const bestMonth   = bestMonthToBuy(history);
  const byType      = buildPropertyTypeSummary(allTypeRows);

  res.json({
    current: latest,
    trend_mom:         trend,
    trend_yoy:         yoy,
    direction:         trend > 0 ? 'up' : trend < 0 ? 'down' : 'flat',
    history,
    predictions,
    best_month_to_buy: bestMonth,
    by_property_type:  byType,
  });
});

// GET /api/prices/city/:cityId — summary for all neighborhoods in a city
router.get('/city/:cityId', (req: Request, res: Response) => {
  const neighborhoods = db.prepare(`
    SELECT n.id, n.name FROM neighborhoods n
    WHERE n.city_id = ? ORDER BY n.name
  `).all(req.params.cityId) as Array<{ id: number; name: string }>;

  if (!neighborhoods.length) {
    res.status(404).json({ error: 'No neighborhoods found for this city' });
    return;
  }

  const summaries = neighborhoods.map(n => {
    const history = db.prepare(`
      SELECT year, month, median_price, avg_price_sqft, days_on_market, inventory_count, homes_sold
      FROM price_history WHERE neighborhood_id = ? ORDER BY year, month
    `).all(n.id) as PriceRow[];

    if (!history.length) return null;

    const allTypeRows = db.prepare(`
      SELECT year, month, property_type, median_price, avg_price_sqft, days_on_market, inventory_count, homes_sold
      FROM property_type_history WHERE neighborhood_id = ? ORDER BY year, month
    `).all(n.id) as PropTypeRow[];

    const latest  = history[history.length - 1];
    const trend   = calcTrend(history);
    const yoy     = calcYoY(history);
    const byType  = buildPropertyTypeSummary(allTypeRows);

    return {
      neighborhood_id:       n.id,
      neighborhood_name:     n.name,
      current_median_price:  latest.median_price,
      avg_price_sqft:        latest.avg_price_sqft,
      days_on_market:        latest.days_on_market,
      inventory_count:       latest.inventory_count,
      trend_mom:             trend,
      trend_yoy:             yoy,
      direction:             trend > 0 ? 'up' : trend < 0 ? 'down' : 'flat',
      next_month_prediction: predictNext12(history)[0]?.predicted_price ?? null,
      best_month_to_buy:     bestMonthToBuy(history),
      by_property_type: {
        single_family: byType.single_family ? {
          median_price:    byType.single_family.median_price,
          trend_mom:       byType.single_family.trend_mom,
          best_month_to_buy: byType.single_family.best_month_to_buy,
        } : null,
        townhome: byType.townhome ? {
          median_price:    byType.townhome.median_price,
          trend_mom:       byType.townhome.trend_mom,
          best_month_to_buy: byType.townhome.best_month_to_buy,
        } : null,
        condo: byType.condo ? {
          median_price:    byType.condo.median_price,
          trend_mom:       byType.condo.trend_mom,
          best_month_to_buy: byType.condo.best_month_to_buy,
        } : null,
      },
    };
  }).filter(Boolean);

  res.json(summaries);
});

export default router;
