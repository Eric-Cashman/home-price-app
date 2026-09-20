import { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Cell, Legend
} from 'recharts';
import type { NeighborhoodDetail, PropertyTypeDetail, Prediction } from '../api/types';
import { formatPrice as formatPriceUtil, type Currency } from '../utils/currency';
import TrendBadge from './TrendBadge';

interface Props {
  data: NeighborhoodDetail;
  neighborhoodName: string;
  currency: Currency;
}

type PropType = 'single_family' | 'townhome' | 'condo';

const TYPE_LABELS: Record<PropType, string> = {
  single_family: '🏡 Single Family',
  townhome:      '🏘 Townhome',
  condo:         '🏢 Condo',
};

const TYPE_COLORS: Record<PropType, string> = {
  single_family: '#6366f1',
  townhome:      '#f59e0b',
  condo:         '#10b981',
};

const MONTH_NAMES = ['', 'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];
const MONTH_ABBR  = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function fmt(p: number, currency: Currency = 'USD') {
  return formatPriceUtil(p, currency);
}

// Build chart data merging actual history + predictions for one type
function buildChartData(detail: PropertyTypeDetail) {
  const hist = detail.history.map(r => ({
    label:     `${MONTH_ABBR[r.month]} '${String(r.year).slice(2)}`,
    price:     r.median_price,
    predicted: null as number | null,
  }));
  const bridge = hist.length ? hist[hist.length - 1].price : null;
  const preds: typeof hist = detail.predictions.map((p, i) => ({
    label:     `${MONTH_ABBR[p.month]} '${String(p.year).slice(2)}`,
    price:     null as unknown as number,
    predicted: i === 0 ? bridge : p.predicted_price,
  }));
  return [...hist, ...preds];
}

// Best month bar chart data — average price per calendar month
function buildMonthlyAvg(detail: PropertyTypeDetail) {
  const byMonth: Record<number, number[]> = {};
  detail.history.forEach(r => {
    if (!byMonth[r.month]) byMonth[r.month] = [];
    byMonth[r.month].push(r.median_price);
  });
  return Object.entries(byMonth).map(([m, vals]) => ({
    month: MONTH_ABBR[Number(m)],
    monthNum: Number(m),
    avg: Math.round(vals.reduce((a, b) => a + b, 0) / vals.length),
  })).sort((a, b) => a.monthNum - b.monthNum);
}

function TypeDetail({ detail, type, currency }: { detail: PropertyTypeDetail; type: PropType; currency: Currency }) {
  const [view, setView] = useState<'trend' | 'monthly'>('trend');
  const chartData   = buildChartData(detail);
  const monthlyData = buildMonthlyAvg(detail);
  const splitIdx    = detail.history.length - 1;
  const color       = TYPE_COLORS[type];
  const minMonth    = [...monthlyData].sort((a, b) => a.avg - b.avg)[0];

  return (
    <div className="pt-detail">
      <div className="pt-detail-header">
        <div>
          <span className="pt-price">{fmt(detail.median_price, currency)}</span>
          <span className="pt-sqft">${detail.avg_price_sqft.toFixed(0)}/sqft</span>
        </div>
        <div className="pt-stats-mini">
          <TrendBadge value={detail.trend_mom} label="MoM" />
          <TrendBadge value={detail.trend_yoy} label="YoY" />
          <span className="pt-stat-chip">{detail.days_on_market}d on market</span>
          <span className="pt-stat-chip">{detail.inventory_count} listings</span>
        </div>
      </div>

      <div className="pt-best-month">
        <span className="pt-best-label">🗓 Best month to buy</span>
        <strong className="pt-best-value">{MONTH_NAMES[detail.best_month_to_buy.month]}</strong>
        <span className="pt-best-reason">{detail.best_month_to_buy.reason}</span>
      </div>

      <div className="pt-chart-toggle">
        <button className={view === 'trend' ? 'toggle-btn active' : 'toggle-btn'} onClick={() => setView('trend')}>Price Trend</button>
        <button className={view === 'monthly' ? 'toggle-btn active' : 'toggle-btn'} onClick={() => setView('monthly')}>Best Month</button>
      </div>

      {view === 'trend' && (
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={chartData} margin={{ top: 5, right: 16, left: 8, bottom: 0 }}>
            <defs>
              <linearGradient id={`grad-${type}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={color} stopOpacity={0.2} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#9ca3af' }} interval={7} tickLine={false} />
            <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} tick={{ fontSize: 10, fill: '#9ca3af' }} tickLine={false} axisLine={false} width={52} />
            <Tooltip
              formatter={(v: number, name: string) => [fmt(v, currency), name === 'price' ? 'Actual' : 'Predicted']}
              contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: 12 }}
            />
            <Area type="monotone" dataKey="price"     stroke={color}   strokeWidth={2} fill={`url(#grad-${type})`} dot={false} connectNulls={false} />
            <Area type="monotone" dataKey="predicted" stroke={color}   strokeWidth={2} strokeDasharray="4 3" fill="none" dot={false} connectNulls />
          </AreaChart>
        </ResponsiveContainer>
      )}

      {view === 'monthly' && (
        <>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={monthlyData} margin={{ top: 5, right: 16, left: 8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#9ca3af' }} tickLine={false} />
              <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} tick={{ fontSize: 10, fill: '#9ca3af' }} tickLine={false} axisLine={false} width={52} />
              <Tooltip formatter={(v: number) => [fmt(v, currency), 'Avg Price']} contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Bar dataKey="avg" radius={[3, 3, 0, 0]}>
                {monthlyData.map(entry => (
                  <Cell
                    key={entry.month}
                    fill={entry.monthNum === minMonth?.monthNum ? '#10b981' : color}
                    opacity={entry.monthNum === minMonth?.monthNum ? 1 : 0.6}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <p className="chart-hint">Green bar = historically cheapest month to buy</p>
        </>
      )}
    </div>
  );
}

export default function PropertyTypePanel({ data, neighborhoodName, currency }: Props) {
  const [activeType, setActiveType] = useState<PropType>('single_family');
  const types = Object.keys(data.by_property_type) as PropType[];

  // Side-by-side price comparison bar
  const compData = types.map(t => ({
    type: TYPE_LABELS[t].split(' ')[1], // just the word, no emoji
    price: data.by_property_type[t]?.median_price ?? 0,
    key: t,
  }));

  return (
    <div className="card pt-card">
      <h3 className="card-title">🏠 By Property Type — {neighborhoodName}</h3>

      {/* Price comparison overview */}
      <div className="pt-compare-bar">
        {types.map(t => {
          const d = data.by_property_type[t];
          if (!d) return null;
          return (
            <button
              key={t}
              className={`pt-type-btn ${activeType === t ? 'active' : ''}`}
              style={{ '--type-color': TYPE_COLORS[t] } as React.CSSProperties}
              onClick={() => setActiveType(t)}
            >
              <span className="pt-type-emoji">{TYPE_LABELS[t].split(' ')[0]}</span>
              <span className="pt-type-label">{TYPE_LABELS[t].split(' ').slice(1).join(' ')}</span>
              <span className="pt-type-price">{fmt(d.median_price, currency)}</span>
              <TrendBadge value={d.trend_mom} />
            </button>
          );
        })}
      </div>

      {/* Side-by-side mini chart */}
      <div className="pt-overview-chart">
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={compData} margin={{ top: 5, right: 16, left: 8, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
            <XAxis dataKey="type" tick={{ fontSize: 11, fill: '#6b7280' }} tickLine={false} />
            <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} tick={{ fontSize: 10, fill: '#9ca3af' }} tickLine={false} axisLine={false} width={52} />
            <Tooltip formatter={(v: number) => [fmt(v, currency), 'Median Price']} contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: 12 }} />
            <Bar dataKey="price" radius={[4, 4, 0, 0]}>
              {compData.map(entry => (
                <Cell key={entry.key} fill={TYPE_COLORS[entry.key as PropType]} opacity={activeType === entry.key ? 1 : 0.4} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Detail for selected type */}
      <div className="pt-type-header">
        <span style={{ color: TYPE_COLORS[activeType] }}>{TYPE_LABELS[activeType]}</span>
        <span className="pt-type-detail-sub">— detailed view</span>
      </div>
      {data.by_property_type[activeType] && (
        <TypeDetail
          detail={data.by_property_type[activeType]}
          type={activeType}
          currency={currency}
        />
      )}
    </div>
  );
}
