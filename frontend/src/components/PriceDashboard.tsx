import { useState, useEffect } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine
} from 'recharts';
import { api } from '../api/client';
import type { NeighborhoodDetail, PriceRecord, Prediction } from '../api/types';
import { formatPrice as formatPriceUtil, type Currency } from '../utils/currency';
import TrendBadge from './TrendBadge';

interface Props {
  neighborhoodId: number;
  neighborhoodName: string;
  currency: Currency;
}

const MONTH_ABBR = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

type ChartPoint = {
  label: string;
  price: number | null;
  predicted: number | null;
  isPrediction: boolean;
};

function buildChartData(history: PriceRecord[], predictions: Prediction[]): ChartPoint[] {
  const hist: ChartPoint[] = history.map(r => ({
    label: `${MONTH_ABBR[r.month]} '${String(r.year).slice(2)}`,
    price: r.median_price,
    predicted: null,
    isPrediction: false,
  }));

  // Bridge: last actual price carries into prediction
  const bridge = hist.length > 0 ? hist[hist.length - 1].price : null;
  const preds: ChartPoint[] = predictions.map((p, i) => ({
    label: `${MONTH_ABBR[p.month]} '${String(p.year).slice(2)}`,
    price: null,
    predicted: i === 0 ? bridge : p.predicted_price, // smooth join
    isPrediction: true,
  }));
  if (preds.length > 0) preds[0].predicted = bridge;

  return [...hist, ...preds];
}

export default function PriceDashboard({ neighborhoodId, neighborhoodName, currency }: Props) {
  const [data, setData] = useState<NeighborhoodDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api.getNeighborhoodDetail(neighborhoodId)
      .then(setData)
      .catch(() => setError('Failed to load price data.'))
      .finally(() => setLoading(false));
  }, [neighborhoodId]);

  if (loading) return <div className="card loading-card"><div className="spinner" /></div>;
  if (error) return <div className="card error-card">{error}</div>;
  if (!data) return null;

  const { current, trend_mom, trend_yoy, history, predictions } = data;
  const chartData = buildChartData(history, predictions);
  const splitIndex = history.length - 1;

  return (
    <div className="card dashboard-card">
      <div className="dashboard-header">
        <div>
          <h2 className="dashboard-title">{neighborhoodName}</h2>
          <p className="dashboard-subtitle">
            {MONTH_ABBR[current.month]} {current.year} · Median Price
          </p>
        </div>
        <div className="price-hero">{formatPriceUtil(current.median_price, currency)}</div>
      </div>

      <div className="stat-row">
        <div className="stat-item">
          <span className="stat-label">Mo/Mo</span>
          <TrendBadge value={trend_mom} />
        </div>
        <div className="stat-item">
          <span className="stat-label">Yr/Yr</span>
          <TrendBadge value={trend_yoy} />
        </div>
        <div className="stat-item">
          <span className="stat-label">$/sqft</span>
          <span className="stat-value">{formatPriceUtil(current.avg_price_sqft, currency)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Days on Market</span>
          <span className="stat-value">{current.days_on_market}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Inventory</span>
          <span className="stat-value">{current.inventory_count}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Homes Sold</span>
          <span className="stat-value">{current.homes_sold}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Est. Annual Income</span>
          <span className="stat-value">{formatPriceUtil(current.median_price / 3, currency)}</span>
          <span style={{ fontSize: '11px', color: 'var(--color-muted)', marginTop: '2px' }}>3x rule</span>
        </div>
      </div>

      <div className="chart-wrap">
        <div className="chart-legend">
          <span className="legend-dot actual" /> Actual
          <span className="legend-dot predicted" /> Predicted
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: '#6b7280' }}
              interval={5}
              tickLine={false}
            />
            <YAxis
              tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
              tick={{ fontSize: 11, fill: '#6b7280' }}
              tickLine={false}
              axisLine={false}
              width={60}
            />
            <Tooltip
              formatter={(value: number, name: string) => [
                formatPriceUtil(value, currency),
                name === 'price' ? 'Actual' : 'Predicted'
              ]}
              labelStyle={{ fontWeight: 600 }}
              contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
            />
            <ReferenceLine
              x={chartData[splitIndex]?.label}
              stroke="#94a3b8"
              strokeDasharray="4 4"
              label={{ value: 'Today', position: 'top', fontSize: 11, fill: '#94a3b8' }}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke="#6366f1"
              strokeWidth={2}
              fill="url(#colorActual)"
              connectNulls={false}
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Area
              type="monotone"
              dataKey="predicted"
              stroke="#f59e0b"
              strokeWidth={2}
              strokeDasharray="5 3"
              fill="url(#colorPredicted)"
              connectNulls
              dot={false}
              activeDot={{ r: 4 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
