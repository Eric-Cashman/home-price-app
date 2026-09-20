export interface City {
  id: number;
  name: string;
  state: string;
  state_code: string;
}

export interface Neighborhood {
  id: number;
  city_id: number;
  name: string;
}

export interface PriceRecord {
  year: number;
  month: number;
  median_price: number;
  avg_price_sqft: number;
  days_on_market: number;
  inventory_count: number;
  homes_sold: number;
}

export interface Prediction {
  year: number;
  month: number;
  predicted_price: number;
}

export interface BestMonthToBuy {
  month: number;
  reason: string;
}

export interface PropertyTypeDetail {
  median_price: number;
  avg_price_sqft: number;
  days_on_market: number;
  inventory_count: number;
  homes_sold: number;
  trend_mom: number;
  trend_yoy: number;
  best_month_to_buy: BestMonthToBuy;
  history: PriceRecord[];
  predictions: Prediction[];
}

export interface PropertyTypeSummary {
  median_price: number;
  trend_mom: number;
  best_month_to_buy: BestMonthToBuy;
}

export interface NeighborhoodDetail {
  current: PriceRecord;
  trend_mom: number;
  trend_yoy: number;
  direction: 'up' | 'down' | 'flat';
  history: PriceRecord[];
  predictions: Prediction[];
  best_month_to_buy: BestMonthToBuy;
  by_property_type: {
    single_family: PropertyTypeDetail;
    townhome: PropertyTypeDetail;
    condo: PropertyTypeDetail;
  };
}

export interface NeighborhoodSummary {
  neighborhood_id: number;
  neighborhood_name: string;
  current_median_price: number;
  avg_price_sqft: number;
  days_on_market: number;
  inventory_count: number;
  trend_mom: number;
  trend_yoy: number;
  direction: 'up' | 'down' | 'flat';
  next_month_prediction: number | null;
  best_month_to_buy: BestMonthToBuy;
  by_property_type: {
    single_family: PropertyTypeSummary | null;
    townhome: PropertyTypeSummary | null;
    condo: PropertyTypeSummary | null;
  };
}

// ── FRED (US) ─────────────────────────────────────────────────────────────────
export interface FredHistoryPoint {
  date: string;
  medianPrice: number;
}

export interface FredData {
  source?: 'fred';
  cityName: string;
  metroLabel: string;
  medianListingPrice: number | null;
  activeListing: number | null;
  daysOnMarket: number | null;
  lastUpdated: string;
  history: FredHistoryPoint[];
}

// ── StatCan (Canada) ──────────────────────────────────────────────────────────
export interface StatCanHistoryPoint {
  date: string;
  index: number;
  estimatedPrice: number;
}

export interface StatCanData {
  source: 'statcan';
  cityName: string;
  metroLabel: string;
  latestIndex: number | null;
  estimatedMedianPrice: number | null;
  indexChange_mom: number | null;
  indexChange_yoy: number | null;
  lastUpdated: string;
  history: StatCanHistoryPoint[];
  bestMonthToBuy: { month: number; monthName: string; reason: string };
  propertyTypeEstimates: {
    single_family: number | null;
    townhome: number | null;
    condo: number | null;
  };
}

export type MarketData = FredData | StatCanData;

export function isStatCan(d: MarketData): d is StatCanData {
  return d.source === 'statcan';
}
