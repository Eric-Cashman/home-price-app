import request from 'supertest';
import { describe, test, expect, vi, afterEach } from 'vitest';
import { app } from './src/index';
import { fetchFredData } from './src/fred';

describe('GET /api/fred/:cityName white-box branches', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('returns 503 when FRED_API_KEY is missing', async () => {
    vi.stubEnv('FRED_API_KEY', '');

    const res = await request(app).get('/api/fred/Seattle');

    expect(res.status).toBe(503);
    expect(res.body.error).toMatch(/api key/i);
  });

  test('returns 404 for an unknown city', async () => {
    const res = await request(app).get('/api/fred/NotACity');

    expect(res.status).toBe(404);
  });

  test('returns 200 when FRED responds with valid data', async () => {
    vi.stubEnv('FRED_API_KEY', 'test-key');

    const mockObs = { observations: [{ date: '2026-01-01', value: '850000' }] };
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => mockObs,
    } as Response);

    const res = await request(app).get('/api/fred/Seattle');

    expect(res.status).toBe(200);
    expect(res.body.cityName).toBe('Seattle');
    expect(res.body.medianListingPrice).toBe(850000);
  });

  test('returns null from fetchFredData when fetch fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network error'));

    const result = await fetchFredData('Seattle', 'test-key');

    expect(result).toBeNull();
  });
});