# Home Price App — Housing Market Tracker

A full-stack app to explore housing prices, trends, predictions, and neighborhood comparisons across major US and Canadian cities. Real-time data from FRED (US Federal Reserve) and Statistics Canada, with currency conversion (USD/CAD).

## Stack

- **Frontend**: React 18 + TypeScript + Vite + Recharts
- **Backend**: Node.js + Express + TypeScript + SQLite (better-sqlite3)
- **Data**: FRED API (US cities) + Statistics Canada WDS API (Canadian cities)

## Getting Started

### 1. Install dependencies

```bash
# From the repo root
cd backend && npm install
cd ../frontend && npm install
```

### 2. Set up environment variables

#### Backend (.env)

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and add your **FRED API key** (get it free at [https://fredaccount.stlouisfed.org/apikey](https://fredaccount.stlouisfed.org/apikey)):

```env
FRED_API_KEY=your_api_key_here
PORT=3001
```

**Note:** Statistics Canada data (Canadian cities) works without a key. FRED key is optional—the app will fall back to seeded data if unavailable.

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

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Features

### Search & Discovery
- **City search** — autocomplete across 72+ US and Canadian cities
- **Quick-pick buttons** — pre-organized by metro region (Seattle/Eastside, Bay Area, Toronto, Vancouver, Tech Hubs)

### Price Insights
- **Live price dashboard** — current median price, $/sqft, days on market, inventory, homes sold
- **Estimated annual income** — recommended income to afford the home (3x rule)
- **Trend indicators** — month-over-month and year-over-year % change with directional badges
- **Price history chart** — 3 years of data + 12-month AI forecast (linear regression + seasonal adjustment)

### Market Analysis
- **Neighborhood comparison** — bar chart + sortable table with price rankings
- **Best month to buy** — calculated from historical price + inventory patterns
- **Property type breakdown** — prices by single family, townhome, condo with individual trends
- **Predictions** — savings opportunity analysis for buying at peak vs. low months

### Real-Time Data
- **FRED (US cities)** — live median listing prices from Federal Reserve Economic Data via Realtor.com
- **Statistics Canada (Canadian cities)** — estimated prices from New Housing Price Index (NHPI)
- **Market metadata** — days on market, active listings, inventory counts

### Convenience
- **Currency toggle** — switch between USD and CAD (all prices convert in real-time, 1 USD = 1.36 CAD)
- **Dark theme** — modern, easy-on-the-eyes interface

## Data Sources

### FRED (US Cities)
- **Provider**: St. Louis Federal Reserve (free API)
- **Data**: Median listing prices via Realtor.com
- **Coverage**: 50+ US metros
- **Update frequency**: Monthly
- **Setup**: Add your free API key to `backend/.env`

### Statistics Canada (Canadian Cities)
- **Provider**: Statistics Canada WDS API (free, no key required)
- **Data**: New Housing Price Index (NHPI) estimates
- **Coverage**: 20+ Canadian metros
- **Update frequency**: Monthly
- **Setup**: No configuration needed; uses synthetic fallback if API is unavailable

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/cities/search?q=` | Search cities (name, state, country) |
| GET | `/api/neighborhoods?cityId=` | Get all neighborhoods for a city |
| GET | `/api/prices/neighborhood/:id` | Full detail: current price, history, predictions, property types |
| GET | `/api/prices/city/:cityId` | Summary for all neighborhoods in a city |
| GET | `/api/fred/:cityName` | Live market data from FRED or StatCan |

### Example Requests

```bash
# Search for Seattle
curl http://localhost:3001/api/cities/search?q=seattle

# Get neighborhoods in Seattle (cityId from search)
curl http://localhost:3001/api/neighborhoods?cityId=1

# Get detailed pricing for a neighborhood
curl http://localhost:3001/api/prices/neighborhood/1

# Get live FRED/StatCan data
curl http://localhost:3001/api/fred/Seattle
```

## Database Schema

### cities
- `id` — unique identifier
- `name` — city name
- `state` — state/province
- `state_code` — abbreviation
- `country` — US or CA

### neighborhoods
- `id` — unique identifier
- `city_id` — foreign key to cities
- `name` — neighborhood name

### price_history
- `neighborhood_id` — foreign key
- `year`, `month` — date
- `median_price` — median home price
- `avg_price_sqft` — price per square foot
- `days_on_market` — average days on market
- `inventory_count` — active listings
- `homes_sold` — sales volume

### property_type_history
- `neighborhood_id` — foreign key
- `property_type` — 'single_family', 'townhome', 'condo'
- `year`, `month` — date
- `median_price` — median by type
- `avg_price_sqft` — price/sqft by type
- ... (trend and market metrics)

### predictions
- `neighborhood_id` — foreign key
- `year`, `month` — forecast date
- `predicted_price` — AI forecast
- `confidence` — prediction confidence level

## Seeded Data

**72 cities** × **6 neighborhoods** × **36 months** (Jan 2023 – Dec 2025) + **3 property types** per month:

**US Cities (36 total)**: Seattle, Bellevue, Redmond, Kirkland, Sammamish, Issaquah, Mercer Island, Bothell, Renton, San Francisco, San Jose, Palo Alto, Menlo Park, Mountain View, Cupertino, Sunnyvale, Fremont, Berkeley, Denver, New York, Portland, Boston, Austin, Chicago, San Diego, Los Angeles, ...

**Canadian Cities (36 total)**: Toronto, Mississauga, Brampton, Oakville, Markham, Waterloo, Kitchener, Burlington, Vancouver, Burnaby, Surrey, Richmond, Coquitlam, North Vancouver, West Vancouver, ...

## Building & Deployment

### Build frontend

```bash
cd frontend
npm run build
# Output: dist/
```

### Build backend

```bash
cd backend
npm run build
# Output: dist/
```

## Environment Variables

### Backend (`backend/.env`)

```env
# FRED API Key (get free from https://fredaccount.stlouisfed.org/apikey)
FRED_API_KEY=your_api_key_here

# Server port
PORT=3001
```

### Frontend (Vite)

Frontend uses Vite's default proxy (configured in `vite.config.ts`) to forward API requests to `http://localhost:3001`.

## Contributing

Feel free to fork, extend, and customize. Some ideas:

- Add more cities to the seed data
- Integrate additional data sources (Zillow, Redfin, local MLS)
- Improve forecast accuracy with ML models
- Add rental market data
- Export neighborhoods to CSV/PDF
- User accounts & favorites

## License

MIT
