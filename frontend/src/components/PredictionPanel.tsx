import type { NeighborhoodDetail } from '../api/types';
import { formatPrice as formatPriceUtil, type Currency } from '../utils/currency';

const MONTH_NAMES = ['', 'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

interface Props {
  data: NeighborhoodDetail;
  neighborhoodName: string;
  currency: Currency;
}

export default function PredictionPanel({ data, neighborhoodName, currency }: Props) {
  const { predictions, best_month_to_buy, trend_yoy, direction } = data;

  // Find lowest predicted price in next 12 months
  const cheapest = [...predictions].sort((a, b) => a.predicted_price - b.predicted_price)[0];
  const mostExpensive = [...predictions].sort((a, b) => b.predicted_price - a.predicted_price)[0];
  const savingsOpp = mostExpensive.predicted_price - cheapest.predicted_price;

  return (
    <div className="card prediction-card">
      <h3 className="card-title">📈 Market Outlook — {neighborhoodName}</h3>

      <div className="prediction-summary">
        <div className={`outlook-badge ${direction}`}>
          {direction === 'up' && '🔺 Prices trending up'}
          {direction === 'down' && '🔻 Prices trending down'}
          {direction === 'flat' && '➡️ Prices holding steady'}
        </div>
        <p className="outlook-detail">
          Year-over-year change: <strong style={{ color: trend_yoy >= 0 ? '#10b981' : '#ef4444' }}>
            {trend_yoy >= 0 ? '+' : ''}{trend_yoy}%
          </strong>
        </p>
      </div>

      <div className="best-month-box">
        <div className="best-month-label">🗓 Best Month to Buy</div>
        <div className="best-month-value">{MONTH_NAMES[best_month_to_buy.month]}</div>
        <p className="best-month-reason">{best_month_to_buy.reason}</p>
      </div>

      <div className="prediction-table-wrap">
        <h4 className="section-subheader">Next 12-Month Price Forecast</h4>
        <div className="prediction-table">
          {predictions.map((p, i) => {
            const isCheapest = p.predicted_price === cheapest.predicted_price;
            const isExpensive = p.predicted_price === mostExpensive.predicted_price;
            return (
              <div key={i} className={`pred-row ${isCheapest ? 'pred-best' : isExpensive ? 'pred-worst' : ''}`}>
                <span className="pred-month">{MONTH_NAMES[p.month].slice(0, 3)} {p.year}</span>
                <span className="pred-price">{formatPriceUtil(p.predicted_price, currency)}</span>
                {isCheapest && <span className="pred-tag best-tag">Best Buy</span>}
                {isExpensive && <span className="pred-tag high-tag">Peak</span>}
              </div>
            );
          })}
        </div>
      </div>

      {savingsOpp > 0 && (
        <div className="savings-callout">
          💡 Buying in <strong>{MONTH_NAMES[cheapest.month]}</strong> vs peak could save you{' '}
          <strong>{formatPriceUtil(savingsOpp, currency)}</strong>
        </div>
      )}
    </div>
  );
}
