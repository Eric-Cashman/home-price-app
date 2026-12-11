# Home Price App — AD361 Software Testing Final Project

**Repository:** https://github.com/Eric-Cashman/home-price-app  
**Team Members:** Amde Wubshet, Eric Cashman    
**Course:** AD361 — Software Testing  
**FINAL PRESENTATION SLIDES:** https://docs.google.com/presentation/d/1bRLV3rB3Yu3SUo2R3ssFXkwgb3MhHgE2ihzzIP5zADY/edit?usp=sharing

## Project Description & Features Under Test

**Home Price App** is a full-stack housing market tracker for exploring home prices, historical trends, 12-month forecasts, and neighborhood comparisons across 72+ US and Canadian cities. It combines seeded SQLite data with live economic feeds from FRED (Federal Reserve Economic Data) and Statistics Canada, along with real-time USD/CAD currency conversion.

For this final project, our team created a formal test plan and applied **static testing**, **black-box testing**, **white-box testing**, **defect management**, and **AI-assisted testing** to verify:
- City search and regional quick-pick discovery
- Neighborhood pricing, 3x estimated annual income, and USD/CAD currency conversion (`1 USD = 1.36 CAD`)
- Historical price trends (MoM / YoY), best-month-to-buy analysis, and 12-month price forecasts
- Backend REST API validation and fallback behavior when external FRED or Statistics Canada APIs are unavailable

---

## Testing Documentation & Deliverables

| Deliverable | File / Location | Owner |
| :--- | :--- | :--- |
| Test Plan | [`docs/TEST_PLAN.md`](./docs/TEST_PLAN.md) | Eric & Amde |
| Static Testing Report & Fixes | [`docs/STATIC_TESTING.md`](./docs/STATIC_TESTING.md) | Eric Cashman |
| Black-Box Testing Report | [`docs/BLACK_BOX_TESTING.md`](./docs/BLACK_BOX_TESTING.md) | Eric Cashman |
| White-Box Testing & Coverage | [`docs/WHITE_BOX_TESTING.md`](./docs/WHITE_BOX_TESTING.md) | Amde Wubshet |
| Defect Reports | [`docs/DEFECT_REPORTS.md`](./docs/DEFECT_REPORTS.md) | Amde Wubshet |
| AI-Assisted Testing Log | [`docs/AI_TESTING_LOG.md`](./docs/AI_TESTING_LOG.md) | Eric & Amde |
| Presentation Slides & Partner Summary | [`docs/`](./docs/) | Both Partners |

---

## Tech Stack

- **Frontend:** React 18 + TypeScript + Vite + Recharts
- **Backend:** Node.js + Express + TypeScript + SQLite (`better-sqlite3`)
- **Data Sources:** FRED API (US cities) + Statistics Canada WDS API (Canadian cities)
- **Testing & Analysis Tools:** ESLint (`typescript-eslint`), TypeScript Compiler (`tsc --noEmit`), Vitest, `curl`, Browser DevTools

---

## Getting Started

### 1. Install dependencies
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Set up environment variables
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and add your free FRED API key (https://fredaccount.stlouisfed.org/apikey):
```env
FRED_API_KEY=your_api_key_here
PORT=3001
```
*Note: Statistics Canada data works without an API key. The FRED key is optional—the app falls back to seeded SQLite data if unavailable.*

### 3. Start the backend
```bash
cd backend
npm run dev
# Runs on http://localhost:3001
```

### 4. Start the frontend (in a separate terminal)
```bash
cd frontend
npm run dev
# Runs on http://localhost:5173
```

Open `http://localhost:5173` in your browser.

---

## Application Features

- **Search & Discovery:** Autocomplete across 72+ US and Canadian cities plus regional quick-pick buttons (Seattle/Eastside, Bay Area, Toronto, Vancouver, Tech Hubs).
- **Price Insights:** Median price, $/sqft, days on market, inventory, homes sold, 3x recommended annual income, MoM/YoY trend badges, and a 3-year history + 12-month forecast chart.
- **Market Analysis:** Sortable neighborhood comparison table and bar chart, best-month-to-buy calculator, and single-family/townhome/condo breakdown.
- **Real-Time Data:** Live US median listing prices via FRED (Realtor.com) and Canadian NHPI estimates via Statistics Canada WDS.
- **Convenience:** Real-time USD/CAD currency toggle (`1 USD = 1.36 CAD`) and dark theme UI.

---

## API Endpoints

| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/api/cities/search?q=` | Search cities by name, state, or country |
| `GET` | `/api/neighborhoods?cityId=` | Get all neighborhoods for a city |
| `GET` | `/api/prices/neighborhood/:id` | Full detail: current price, history, predictions, property types |
| `GET` | `/api/prices/city/:cityId` | Summary for all neighborhoods in a city |
| `GET` | `/api/fred/:cityName` | Live market data from FRED (US) or StatCan (CA) |

### Example Requests
```bash
curl "http://localhost:3001/api/cities/search?q=seattle"
curl "http://localhost:3001/api/neighborhoods?cityId=1"
curl "http://localhost:3001/api/prices/neighborhood/1"
curl "http://localhost:3001/api/fred/Seattle"
```

---

## Database Schema & Seeded Data

Seeded SQLite dataset covers **72 cities** (36 US, 36 Canadian) × **6 neighborhoods** × **36 months** (Jan 2023 – Dec 2025) across **3 property types** (`single_family`, `townhome`, `condo`):
- **`cities`**: `id`, `name`, `state`, `state_code`, `country`
- **`neighborhoods`**: `id`, `city_id`, `name`
- **`price_history`**: `neighborhood_id`, `year`, `month`, `median_price`, `avg_price_sqft`, `days_on_market`, `inventory_count`, `homes_sold`
- **`property_type_history`**: `neighborhood_id`, `property_type`, `year`, `month`, `median_price`, `avg_price_sqft`
- **`predictions`**: `neighborhood_id`, `year`, `month`, `predicted_price`, `confidence`

---

## Building

```bash
# Build frontend (output: frontend/dist/)
cd frontend && npm run build

# Build backend (output: backend/dist/)
cd backend && npm run build
```

## License
MIT