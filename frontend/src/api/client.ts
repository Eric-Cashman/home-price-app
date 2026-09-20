import type { City, Neighborhood, NeighborhoodDetail, NeighborhoodSummary, MarketData } from './types';

const BASE = '/api';

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) {
    const body = await res.json().catch(() => ({})) as { hint?: string };
    const err = new Error(`${res.status}: ${res.statusText}`) as Error & { status: number; hint?: string };
    err.status = res.status;
    err.hint   = body.hint;
    throw err;
  }
  return res.json() as Promise<T>;
}

export const api = {
  searchCities: (q: string) =>
    get<City[]>(`/cities/search?q=${encodeURIComponent(q)}`),

  getNeighborhoods: (cityId: number) =>
    get<Neighborhood[]>(`/neighborhoods?cityId=${cityId}`),

  getNeighborhoodDetail: (neighborhoodId: number) =>
    get<NeighborhoodDetail>(`/prices/neighborhood/${neighborhoodId}`),

  getCitySummaries: (cityId: number) =>
    get<NeighborhoodSummary[]>(`/prices/city/${cityId}`),

  getMarketData: (cityName: string) =>
    get<MarketData>(`/fred/${encodeURIComponent(cityName)}`),
};
