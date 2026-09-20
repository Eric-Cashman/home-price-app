import { useState, useEffect } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Cell
} from 'recharts';
import { api } from '../api/client';
import type { MarketData, FredData, StatCanData } from '../api/types';
import { formatPrice as formatPriceUtil, type Currency } from '../utils/currency';
import { isStatCan } from '../api/types';

interface Props {
  cityName: string;
  currency: Currency;
}

const MONTH_ABBR  = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH_NAMES = ['', 'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

function fmtUSD(p: number)  { return `$${p.toLocaleString('en-US')}`; }
function fmtCAD(p: number)  { return `$${p.toLocaleString('en-CA')} CAD`; }
function fmtDate(d: string) {
  // handles "2024-01-01" and "2024-01"
  const parts = d.split('-');
  const month = parseInt(parts[1], 10);
  const year  = parts[0].slice(2);
  return `${MONTH_ABBR[month]} '${year}`;
}

// ── FRED (US) view ────────────────────────────────────────────────────────────
function FredView({ data, currency }: { data: FredData; currency: Currency }) {
  const [view, setView] = useState<'trend' | 'monthly'>('trend');

  const trendData = data.history.map(h => ({
    label: fmtDate(h.date),
    price: h.medianPrice,
  }));

  // Best month: group history by calendar month, find lowest average
  const byMonth: Record<number, number[]> = {};
  data.history.forEach(h => {
    const m = new Date(h.date).getMonth() + 1;
    if (!byMonth[m]) byMonth[m] = [];
    byMonth[m].push(h.medianPrice);
  });
  const monthlyData = Object.entries(byMonth).map(([m, vals]) => ({
    month:    MONTH_ABBR[Number(m)],
    monthNum: Number(m),
    avg:      Math.round(vals.reduce((a, b) => a + b, 0) / vals.length),
  })).sort((a, b) => a.monthNum - b.monthNum);
  const cheapestMonth = [...monthlyData].sort((a, b) => a.avg - b.avg)[0];

  const mom = data.history.length >= 2
    ? (((data.history[data.history.length - 1].medianPrice - data.history[data.history.length - 2].medianPrice)
      / data.history[data.history.length - 2].medianPrice) * 100).toFixed(1)
    : null;
  const yoy = data.history.length >= 13
    ? (((data.history[data.history.length - 1].medianPrice - data.history[data.history.length - 13].medianPrice)
      / data.history[data.history.length - 13].medianPrice) * 100).toFixed(1)
    : null;

  return (
    <>
      <div className="fred-stats">
        {data.medianListingPrice && (
          <div className="fred-stat">
            <span className="stat-label">Metro Median Price</span>
            <span className="fred-stat-value">{formatPriceUtil(data.medianListingPrice, currency)}</span>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
              {mom && <span className={`fred-trend ${parseFloat(mom) >= 0 ? 'up' : 'down'}`}>{parseFloat(mom) >= 0 ? '↑' : '↓'} {Math.abs(parseFloat(mom))}% MoM</span>}
              {yoy && <span className={`fred-trend ${parseFloat(yoy) >= 0 ? 'up' : 'down'}`}>{parseFloat(yoy) >= 0 ? '↑' : '↓'} {Math.abs(parseFloat(yoy))}% YoY</span>}
            </div>
          </div>
        )}
        {data.daysOnMarket && (
          <div className="fred-stat">
            <span className="stat-label">Days on Market</span>
            <span className="fred-stat-value">{data.daysOnMarket}d</span>
          </div>
        )}
        {data.activeListing && (
          <div className="fred-stat">
            <span className="stat-label">Active Listings</span>
            <span className="fred-stat-value">{data.activeListing.toLocaleString()}</span>
          </div>
        )}
        {cheapestMonth && (
          <div className="fred-stat">
            <span className="stat-label">Best Month to Buy</span>
            <span className="fred-stat-value" style={{ color: '#10b981' }}>{MONTH_NAMES[cheapestMonth.monthNum]}</span>
            <span className="fred-best-sub">Historically lowest metro prices</span>
          </div>
        )}
      </div>

      <div className="pt-chart-toggle" style={{ marginTop: 16 }}>
        <button className={view === 'trend'   ? 'toggle-btn active' : 'toggle-btn'} onClick={() => setView('trend')}>3yr Trend</button>
        <button className={view === 'monthly' ? 'toggle-btn active' : 'toggle-btn'} onClick={() => setView('monthly')}>Best Month</button>
      </div>

      {view === 'trend' && trendData.length > 1 && (
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={trendData} margin={{ top: 5, right: 20, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#6b7280' }} interval={5} tickLine={false} />
            <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11, fill: '#6b7280' }} tickLine={false} axisLine={false} width={60} />
            <Tooltip formatter={(v: number) => [formatPriceUtil(v, currency), 'Median Price']} contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
            <Line type="monotone" dataKey="price" stroke="#10b981" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      )}

      {view === 'monthly' && monthlyData.length > 0 && (
        <>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyData} margin={{ top: 5, right: 20, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6b7280' }} tickLine={false} />
              <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11, fill: '#6b7280' }} tickLine={false} axisLine={false} width={60} />
              <Tooltip formatter={(v: number) => [formatPriceUtil(v, currency), 'Avg Metro Price']} contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
              <Bar dataKey="avg" radius={[4, 4, 0, 0]}>
                {monthlyData.map(entry => (
                  <Cell key={entry.month} fill={entry.monthNum === cheapestMonth?.monthNum ? '#10b981' : '#6366f1'} opacity={entry.monthNum === cheapestMonth?.monthNum ? 1 : 0.55} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <p className="chart-hint">Green = historically cheapest month to buy in this metro</p>
        </>
      )}
    </>
  );
}

// ── StatCan (Canada) view ─────────────────────────────────────────────────────
function StatCanView({ data, currency }: { data: StatCanData; currency: Currency }) {
  const [view, setView] = useState<'trend' | 'monthly' | 'types'>('trend');

  const trendData = data.history.map(h => ({
    label: fmtDate(h.date),
    price: h.estimatedPrice,
    index: h.index,
  }));

  // Best month by calendar month (lowest avg estimated price)
  const byMonth: Record<number, number[]> = {};
  data.history.forEach(h => {
    const m = parseInt(h.date.split('-')[1], 10);
    if (!byMonth[m]) byMonth[m] = [];
    byMonth[m].push(h.estimatedPrice);
  });
  const monthlyData = Object.entries(byMonth).map(([m, vals]) => ({
    month:    MONTH_ABBR[Number(m)],
    monthNum: Number(m),
    avg:      Math.round(vals.reduce((a, b) => a + b, 0) / vals.length),
  })).sort((a, b) => a.monthNum - b.monthNum);
  const cheapestMonth = [...monthlyData].sort((a, b) => a.avg - b.avg)[0];

  const typeData = data.propertyTypeEstimates
    ? [
        { label: 'Single Family', value: data.propertyTypeEstimates.single_family ?? 0, color: '#6366f1' },
        { label: 'Townhome',      value: data.propertyTypeEstimates.townhome      ?? 0, color: '#f59e0b' },
        { label: 'Condo',         value: data.propertyTypeEstimates.condo         ?? 0, color: '#10b981' },
      ]
    : [];

  return (
    <>
      <div className="statcan-notice">
        <span>📊 Prices are <strong>estimated</strong> from Statistics Canada's New Housing Price Index.</span>
        <span>Values in CAD.</span>
      </div>

      <div className="fred-stats">
        {data.estimatedMedianPrice && (
          <div className="fred-stat">
            <span className="stat-label">Est. Metro Median Price</span>
            <span className="fred-stat-value">{formatPriceUtil(data.estimatedMedianPrice, currency)}</span>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
              {data.indexChange_mom != null && (
                <span className={`fred-trend ${data.indexChange_mom >= 0 ? 'up' : 'down'}`}>
                  {data.indexChange_mom >= 0 ? '↑' : '↓'} {Math.abs(data.indexChange_mom)}% MoM
                </span>
              )}
              {data.indexChange_yoy != null && (
                <span className={`fred-trend ${data.indexChange_yoy >= 0 ? 'up' : 'down'}`}>
                  {data.indexChange_yoy >= 0 ? '↑' : '↓'} {Math.abs(data.indexChange_yoy)}% YoY
                </span>
              )}
            </div>
          </div>
        )}
        {data.latestIndex && (
          <div className="fred-stat">
            <span className="stat-label">NHPI Index</span>
            <span className="fred-stat-value">{data.latestIndex.toFixed(1)}</span>
            <span className="fred-best-sub">Base: Dec 2016 = 100</span>
          </div>
        )}
        {cheapestMonth && (
          <div className="fred-stat">
            <span className="stat-label">Best Month to Buy</span>
            <span className="fred-stat-value" style={{ color: '#10b981' }}>{MONTH_NAMES[cheapestMonth.monthNum]}</span>
            <span className="fred-best-sub">{data.bestMonthToBuy.reason}</span>
          </div>
        )}
      </div>

      {typeData.length > 0 && (
        <div className="statcan-type-row">
          {typeData.map(t => t.value > 0 && (
            <div key={t.label} className="statcan-type-chip" style={{ borderColor: t.color }}>
              <span className="statcan-type-label">{t.label}</span>
              <span className="statcan-type-price" style={{ color: t.color }}>{formatPriceUtil(t.value, currency)}</span>
            </div>
          ))}
        </div>
      )}

      <div className="pt-chart-toggle" style={{ marginTop: 16 }}>
        <button className={view === 'trend'   ? 'toggle-btn active' : 'toggle-btn'} onClick={() => setView('trend')}>3yr Trend</button>
        <button className={view === 'monthly' ? 'toggle-btn active' : 'toggle-btn'} onClick={() => setView('monthly')}>Best Month</button>
      </div>

      {view === 'trend' && trendData.length > 1 && (
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={trendData} margin={{ top: 5, right: 20, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#6b7280' }} interval={5} tickLine={false} />
            <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11, fill: '#6b7280' }} tickLine={false} axisLine={false} width={64} />
            <Tooltip formatter={(v: number) => [formatPriceUtil(v, currency), 'Est. Price']} contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
            <Line type="monotone" dataKey="price" stroke="#ef4444" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      )}

      {view === 'monthly' && monthlyData.length > 0 && (
        <>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyData} margin={{ top: 5, right: 20, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6b7280' }} tickLine={false} />
              <YAxis tickFormatter={v => `$${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11, fill: '#6b7280' }} tickLine={false} axisLine={false} width={64} />
              <Tooltip formatter={(v: number) => [formatPriceUtil(v, currency), 'Avg Est. Price']} contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
              <Bar dataKey="avg" radius={[4, 4, 0, 0]}>
                {monthlyData.map(entry => (
                  <Cell key={entry.month} fill={entry.monthNum === cheapestMonth?.monthNum ? '#10b981' : '#ef4444'} opacity={entry.monthNum === cheapestMonth?.monthNum ? 1 : 0.55} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <p className="chart-hint">Green = historically lowest price index month in this metro</p>
        </>
      )}
    </>
  );
}

// ── Main FredPanel ────────────────────────────────────────────────────────────
export default function FredPanel({ cityName, currency }: Props) {
  const [data,    setData]    = useState<MarketData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState<'no-key' | 'no-mapping' | 'failed' | ''>('');

  useEffect(() => {
    setLoading(true);
    setError('');
    setData(null);
    api.getMarketData(cityName)
      .then(setData)
      .catch((err: Error & { status?: number }) => {
        if (err.status === 503) setError('no-key');
        else if (err.status === 404) setError('no-mapping');
        else setError('failed');
      })
      .finally(() => setLoading(false));
  }, [cityName]);

  const isCA      = data ? isStatCan(data) : false;
  const badgeText = isCA ? 'STATCAN' : 'FRED LIVE';
  const badgeCls  = isCA ? 'fred-badge fred-badge-ca' : 'fred-badge';
  const sourceUrl = isCA
    ? 'https://www150.statcan.gc.ca'
    : 'https://fred.stlouisfed.org';
  const sourceLabel = isCA
    ? 'Statistics Canada (NHPI) · Estimates in CAD'
    : 'Federal Reserve Economic Data (FRED) · Realtor.com via St. Louis Fed';

  if (loading) return (
    <div className="card fred-card">
      <div className="fred-header"><span className={badgeCls}>LIVE</span><h3 className="card-title" style={{ margin: 0 }}>Market Data</h3></div>
      <div className="loading-card"><div className="spinner" /></div>
    </div>
  );

  if (error === 'no-key') return (
    <div className="card fred-card">
      <div className="fred-header">
        <span className="fred-badge fred-badge-off">KEY NEEDED</span>
        <h3 className="card-title" style={{ margin: 0 }}>Federal Reserve Live Data</h3>
      </div>
      <div className="fred-setup-box">
        <p className="fred-setup-title">🔑 Add your free FRED API key to enable live US data</p>
        <ol className="fred-setup-steps">
          <li>Go to <strong>fredaccount.stlouisfed.org/apikey</strong></li>
          <li>Create a free account and request an API key</li>
          <li>Open <code>backend/.env</code></li>
          <li>Replace <code>your_fred_api_key_here</code> with your key</li>
          <li>Restart the backend</li>
        </ol>
        <p className="fred-setup-note">Free forever · No credit card · Updates monthly</p>
      </div>
    </div>
  );

  if (error === 'no-mapping' || (!loading && !data && error === '')) return null;
  if (error) return null;
  if (!data) return null;

  return (
    <div className="card fred-card">
      <div className="fred-header">
        <span className={badgeCls}>{badgeText}</span>
        <div>
          <h3 className="card-title" style={{ margin: 0 }}>
            {isCA ? 'Statistics Canada Market Data' : 'Federal Reserve Market Data'}
          </h3>
          <p className="fred-metro">{data.metroLabel}</p>
        </div>
        <span className="fred-updated">
          Updated {fmtDate(data.lastUpdated)}
        </span>
      </div>

      {isStatCan(data) ? <StatCanView data={data} currency={currency} /> : <FredView data={data as FredData} currency={currency} />}

      <p className="fred-source">
        Source: <a href={sourceUrl} target="_blank" rel="noopener noreferrer">{sourceLabel}</a>
      </p>
    </div>
  );
}
