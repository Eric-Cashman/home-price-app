import { useState, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell
} from 'recharts';
import { api } from '../api/client';
import type { NeighborhoodSummary } from '../api/types';
import { formatPrice as formatPriceUtil, type Currency } from '../utils/currency';
import TrendBadge from './TrendBadge';

interface Props {
  cityId: number;
  cityName: string;
  onSelectNeighborhood: (id: number, name: string) => void;
  selectedId?: number;
  currency: Currency;
}

const MONTH_NAMES = ['', 'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

const COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

export default function NeighborhoodComparison({ cityId, cityName, onSelectNeighborhood, selectedId, currency }: Props) {
  const [summaries, setSummaries] = useState<NeighborhoodSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sortBy, setSortBy] = useState<'price' | 'trend' | 'dom'>('price');
  const [view, setView] = useState<'table' | 'chart'>('chart');

  useEffect(() => {
    setLoading(true);
    setError('');
    api.getCitySummaries(cityId)
      .then(setSummaries)
      .catch(() => setError('Failed to load neighborhood data.'))
      .finally(() => setLoading(false));
  }, [cityId]);

  if (loading) return <div className="card loading-card"><div className="spinner" /></div>;
  if (error) return <div className="card error-card">{error}</div>;
  if (!summaries.length) return null;

  const sorted = [...summaries].sort((a, b) => {
    if (sortBy === 'price') return a.current_median_price - b.current_median_price;
    if (sortBy === 'trend') return b.trend_yoy - a.trend_yoy;
    return a.days_on_market - b.days_on_market;
  });

  const barData = sorted.map(s => ({
    name: s.neighborhood_name.length > 10 ? s.neighborhood_name.slice(0, 10) + '…' : s.neighborhood_name,
    fullName: s.neighborhood_name,
    price: s.current_median_price,
    id: s.neighborhood_id,
  }));

  return (
    <div className="card comparison-card">
      <div className="comparison-header">
        <h3 className="card-title">🏘 Neighborhoods in {cityName}</h3>
        <div className="view-toggle">
          <button className={view === 'chart' ? 'toggle-btn active' : 'toggle-btn'} onClick={() => setView('chart')}>Chart</button>
          <button className={view === 'table' ? 'toggle-btn active' : 'toggle-btn'} onClick={() => setView('table')}>Table</button>
        </div>
      </div>

      {view === 'chart' && (
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: '#6b7280' }}
                tickLine={false}
                angle={-20}
                textAnchor="end"
                interval={0}
              />
              <YAxis
                tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
                tick={{ fontSize: 11, fill: '#6b7280' }}
                tickLine={false}
                axisLine={false}
                width={60}
              />
              <Tooltip
                formatter={(v: number) => [formatPriceUtil(v, currency), 'Median Price']}
                cursor={{ fill: 'rgba(99,102,241,0.08)' }}
                contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
              />
              <Bar dataKey="price" radius={[4, 4, 0, 0]} onClick={d => {
                const match = summaries.find(s => s.neighborhood_id === d.id);
                if (match) onSelectNeighborhood(match.neighborhood_id, match.neighborhood_name);
              }} style={{ cursor: 'pointer' }}>
                {barData.map((entry, idx) => (
                  <Cell
                    key={entry.id}
                    fill={entry.id === selectedId ? '#f59e0b' : COLORS[idx % COLORS.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <p className="chart-hint">Click a bar to drill into that neighborhood</p>
        </div>
      )}

      {view === 'table' && (
        <>
          <div className="sort-row">
            Sort by:
            {(['price', 'trend', 'dom'] as const).map(s => (
              <button key={s} className={sortBy === s ? 'sort-btn active' : 'sort-btn'} onClick={() => setSortBy(s)}>
                {s === 'price' ? 'Price' : s === 'trend' ? 'YoY Trend' : 'Days on Market'}
              </button>
            ))}
          </div>
          <div className="comparison-table">
            <div className="ct-head">
              <span>Neighborhood</span>
              <span>Median Price</span>
              <span>$/sqft</span>
              <span>MoM</span>
              <span>YoY</span>
              <span>DOM</span>
              <span>Best Month</span>
            </div>
            {sorted.map((s, idx) => (
              <div
                key={s.neighborhood_id}
                className={`ct-row ${s.neighborhood_id === selectedId ? 'ct-selected' : ''}`}
                onClick={() => onSelectNeighborhood(s.neighborhood_id, s.neighborhood_name)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && onSelectNeighborhood(s.neighborhood_id, s.neighborhood_name)}
              >
                <span className="ct-name">
                  <span className="ct-rank" style={{ background: COLORS[idx % COLORS.length] }}>{idx + 1}</span>
                  {s.neighborhood_name}
                </span>
                <span className="ct-price">{formatPriceUtil(s.current_median_price, currency)}</span>
                <span>{formatPriceUtil(s.avg_price_sqft, currency)}</span>
                <TrendBadge value={s.trend_mom} />
                <TrendBadge value={s.trend_yoy} />
                <span>{s.days_on_market}d</span>
                <span className="ct-bestmonth">{MONTH_NAMES[s.best_month_to_buy.month]}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
