import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(__dirname, '..', 'housing.db');

const db = new Database(DB_PATH);

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS cities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    state TEXT NOT NULL,
    state_code TEXT NOT NULL,
    UNIQUE(name, state_code)
  );

  CREATE TABLE IF NOT EXISTS neighborhoods (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    city_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    FOREIGN KEY (city_id) REFERENCES cities(id),
    UNIQUE(city_id, name)
  );

  -- Overall market history (all property types combined)
  CREATE TABLE IF NOT EXISTS price_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    neighborhood_id INTEGER NOT NULL,
    year INTEGER NOT NULL,
    month INTEGER NOT NULL,
    median_price INTEGER NOT NULL,
    avg_price_sqft REAL NOT NULL,
    days_on_market INTEGER NOT NULL,
    inventory_count INTEGER NOT NULL,
    homes_sold INTEGER NOT NULL,
    FOREIGN KEY (neighborhood_id) REFERENCES neighborhoods(id),
    UNIQUE(neighborhood_id, year, month)
  );

  -- Property-type breakdown per neighborhood per month
  CREATE TABLE IF NOT EXISTS property_type_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    neighborhood_id INTEGER NOT NULL,
    year INTEGER NOT NULL,
    month INTEGER NOT NULL,
    property_type TEXT NOT NULL CHECK(property_type IN ('single_family', 'townhome', 'condo')),
    median_price INTEGER NOT NULL,
    avg_price_sqft REAL NOT NULL,
    days_on_market INTEGER NOT NULL,
    inventory_count INTEGER NOT NULL,
    homes_sold INTEGER NOT NULL,
    FOREIGN KEY (neighborhood_id) REFERENCES neighborhoods(id),
    UNIQUE(neighborhood_id, year, month, property_type)
  );
`);

export default db;
