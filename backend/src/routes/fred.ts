import { Router, Request, Response } from 'express';
import { fetchFredData, FRED_METRO_MAP } from '../fred';
import { fetchStatCanData, CANADIAN_CITIES } from '../statcan';

const router = Router();

function getApiKey(): string | null {
  return process.env.FRED_API_KEY && process.env.FRED_API_KEY !== 'your_fred_api_key_here'
    ? process.env.FRED_API_KEY
    : null;
}

// GET /api/fred/:cityName
// Auto-detects US vs Canada and routes to FRED or StatCan accordingly.
router.get('/:cityName', async (req: Request, res: Response) => {
  const cityName = decodeURIComponent(req.params.cityName);
  const isCanadian = CANADIAN_CITIES.has(cityName);

  // ── Canadian cities → StatCan (no key required) ───────────────────────────
  if (isCanadian) {
    try {
      const data = await fetchStatCanData(cityName);
      if (!data) {
        res.status(404).json({ error: `No StatCan data available for "${cityName}"` });
        return;
      }
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch StatCan data', detail: String(err) });
    }
    return;
  }

  // ── US cities → FRED ──────────────────────────────────────────────────────
  if (!FRED_METRO_MAP[cityName]) {
    res.status(404).json({
      error: `No market data mapping for "${cityName}"`,
      hint: 'This city may not have a FRED/StatCan metro mapping yet.',
    });
    return;
  }

  const apiKey = getApiKey();
  if (!apiKey) {
    res.status(503).json({
      error: 'FRED API key not configured',
      hint: 'Add your FRED_API_KEY to backend/.env — get a free key at https://fredaccount.stlouisfed.org/apikey',
    });
    return;
  }

  try {
    const data = await fetchFredData(cityName, apiKey);
    if (!data) {
      res.status(404).json({ error: 'No FRED data available for this city' });
      return;
    }
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch FRED data', detail: String(err) });
  }
});

// GET /api/fred — list all supported cities
router.get('/', (_req, res) => {
  const apiKey = getApiKey();
  const usCities = Object.entries(FRED_METRO_MAP).map(([city, info]) => ({
    city, metro: info.label, source: 'fred', country: 'US',
  }));
  const caCities = Array.from(CANADIAN_CITIES).map(city => ({
    city, metro: city, source: 'statcan', country: 'CA',
  }));
  res.json({
    fredConfigured: !!apiKey,
    statCanConfigured: true, // no key needed
    cities: [...usCities, ...caCities],
  });
});

export default router;
