import db from './db';

// ── City + neighborhood data ──────────────────────────────────────────────────
const cityData = [

  // ── Washington State ──────────────────────────────────────────────────────
  {
    name: 'Seattle', state: 'Washington', state_code: 'WA',
    neighborhoods: ['South Lake Union', 'Capitol Hill', 'Fremont', 'Ballard', 'Queen Anne', 'Beacon Hill'],
    basePrice: 820000, sqftBase: 440, volatility: 0.08
  },
  {
    name: 'Mercer Island', state: 'Washington', state_code: 'WA',
    neighborhoods: ['North End', 'South End', 'Town Center', 'West Mercer', 'East Mercer', 'Mercerdale'],
    basePrice: 1650000, sqftBase: 520, volatility: 0.07
  },
  {
    name: 'Bellevue', state: 'Washington', state_code: 'WA',
    neighborhoods: ['Downtown Bellevue', 'Medina', 'Crossroads', 'Somerset', 'Factoria', 'Eastgate'],
    basePrice: 1250000, sqftBase: 490, volatility: 0.08
  },
  {
    name: 'Kirkland', state: 'Washington', state_code: 'WA',
    neighborhoods: ['Downtown Kirkland', 'Juanita', 'Totem Lake', 'Rose Hill', 'Finn Hill', 'Norkirk'],
    basePrice: 1050000, sqftBase: 460, volatility: 0.07
  },
  {
    name: 'Redmond', state: 'Washington', state_code: 'WA',
    neighborhoods: ['Overlake', 'Education Hill', 'Grass Lawn', 'Willows', 'Downtown Redmond', 'Idylwood'],
    basePrice: 1100000, sqftBase: 470, volatility: 0.07
  },
  {
    name: 'Bothell', state: 'Washington', state_code: 'WA',
    neighborhoods: ['Downtown Bothell', 'Canyon Park', 'North Creek', 'Kenmore', 'Woodinville', 'Inglewood'],
    basePrice: 780000, sqftBase: 360, volatility: 0.07
  },
  {
    name: 'Kent', state: 'Washington', state_code: 'WA',
    neighborhoods: ['Downtown Kent', 'East Hill', 'West Hill', 'Meridian', 'Panther Lake', 'Scenic Hill'],
    basePrice: 560000, sqftBase: 270, volatility: 0.07
  },
  {
    name: 'Renton', state: 'Washington', state_code: 'WA',
    neighborhoods: ['Downtown Renton', 'Highlands', 'Talbot Hill', 'Kennydale', 'Fairwood', 'Cascade'],
    basePrice: 620000, sqftBase: 290, volatility: 0.07
  },
  {
    name: 'Sammamish', state: 'Washington', state_code: 'WA',
    neighborhoods: ['Trossachs', 'Plateau', 'East Lake Sammamish', 'Pine Lake', 'Klahanie', 'Sahalee'],
    basePrice: 1150000, sqftBase: 480, volatility: 0.07
  },
  {
    name: 'Issaquah', state: 'Washington', state_code: 'WA',
    neighborhoods: ['Downtown Issaquah', 'Highlands', 'Talus', 'Tibbetts Valley', 'Central Issaquah', 'Squak Mountain'],
    basePrice: 980000, sqftBase: 450, volatility: 0.07
  },
  {
    name: 'Tacoma', state: 'Washington', state_code: 'WA',
    neighborhoods: ['Stadium District', 'North End', 'Proctor District', 'South End', 'Hilltop', 'East Side'],
    basePrice: 470000, sqftBase: 240, volatility: 0.08
  },
  {
    name: 'Everett', state: 'Washington', state_code: 'WA',
    neighborhoods: ['Downtown Everett', 'Riverside', 'Mukilteo', 'Silver Lake', 'Pinehurst', 'Lowell'],
    basePrice: 510000, sqftBase: 250, volatility: 0.07
  },
  {
    name: 'Shoreline', state: 'Washington', state_code: 'WA',
    neighborhoods: ['Aurora', 'Ridgecrest', 'Richmond Highlands', 'Briarcrest', 'Parkwood', 'Meridian Park'],
    basePrice: 730000, sqftBase: 340, volatility: 0.07
  },
  {
    name: 'Burien', state: 'Washington', state_code: 'WA',
    neighborhoods: ['Downtown Burien', 'Three Tree Point', 'North Burien', 'Seahurst', 'White Center', 'Gregory Heights'],
    basePrice: 620000, sqftBase: 295, volatility: 0.07
  },
  {
    name: 'Federal Way', state: 'Washington', state_code: 'WA',
    neighborhoods: ['City Center', 'Twin Lakes', 'Dash Point', 'Steel Lake', 'Woodmont', 'Lakota'],
    basePrice: 510000, sqftBase: 250, volatility: 0.07
  },

  // ── California ────────────────────────────────────────────────────────────
  {
    name: 'San Francisco', state: 'California', state_code: 'CA',
    neighborhoods: ['SoMa', 'Mission District', 'Pacific Heights', 'Castro', 'Noe Valley', 'Hayes Valley'],
    basePrice: 1250000, sqftBase: 870, volatility: 0.09
  },
  {
    name: 'San Jose', state: 'California', state_code: 'CA',
    neighborhoods: ['Willow Glen', 'Almaden Valley', 'Evergreen', 'Rose Garden', 'Santana Row', 'Berryessa'],
    basePrice: 1150000, sqftBase: 720, volatility: 0.09
  },
  {
    name: 'San Diego', state: 'California', state_code: 'CA',
    neighborhoods: ['La Jolla', 'North Park', 'Hillcrest', 'Sorrento Valley', 'Kearny Mesa', 'Del Mar'],
    basePrice: 890000, sqftBase: 530, volatility: 0.07
  },
  {
    name: 'Palo Alto', state: 'California', state_code: 'CA',
    neighborhoods: ['Downtown', 'Midtown', 'Old Palo Alto', 'Crescent Park', 'Barron Park', 'Duveneck'],
    basePrice: 3200000, sqftBase: 1400, volatility: 0.08
  },
  {
    name: 'Menlo Park', state: 'California', state_code: 'CA',
    neighborhoods: ['Allied Arts', 'Sharon Heights', 'Downtown', 'Belle Haven', 'Central Menlo Park', 'Stanford Hills'],
    basePrice: 2800000, sqftBase: 1300, volatility: 0.08
  },
  {
    name: 'Mountain View', state: 'California', state_code: 'CA',
    neighborhoods: ['Castro City', 'Shoreline West', 'Old Mountain View', 'Cuernavaca', 'Sylvan Park', 'Rex Manor'],
    basePrice: 1900000, sqftBase: 980, volatility: 0.08
  },
  {
    name: 'Cupertino', state: 'California', state_code: 'CA',
    neighborhoods: ['Monta Vista', 'Garden Gate', 'Rancho Rinconada', 'Seven Springs', 'De Anza', 'Sunnyvale Border'],
    basePrice: 2600000, sqftBase: 1200, volatility: 0.08
  },
  {
    name: 'Sunnyvale', state: 'California', state_code: 'CA',
    neighborhoods: ['Downtown Sunnyvale', 'Murphy Ave', 'Lakewood', 'Cherry Chase', 'Borregas', 'Fair Oaks'],
    basePrice: 1800000, sqftBase: 900, volatility: 0.08
  },
  {
    name: 'Fremont', state: 'California', state_code: 'CA',
    neighborhoods: ['Warm Springs', 'Irvington', 'Mission San Jose', 'Centerville', 'Niles', 'Ardenwood'],
    basePrice: 1350000, sqftBase: 650, volatility: 0.08
  },
  {
    name: 'Oakland', state: 'California', state_code: 'CA',
    neighborhoods: ['Temescal', 'Rockridge', 'Jack London Square', 'Montclair', 'Fruitvale', 'Grand Lake'],
    basePrice: 780000, sqftBase: 520, volatility: 0.09
  },
  {
    name: 'Berkeley', state: 'California', state_code: 'CA',
    neighborhoods: ['Elmwood', 'North Berkeley', 'South Berkeley', 'Claremont', 'Downtown Berkeley', 'Gourmet Ghetto'],
    basePrice: 1100000, sqftBase: 700, volatility: 0.08
  },
  {
    name: 'Irvine', state: 'California', state_code: 'CA',
    neighborhoods: ['Woodbridge', 'Northwood', 'Turtle Rock', 'University Park', 'Westpark', 'Great Park'],
    basePrice: 1400000, sqftBase: 620, volatility: 0.07
  },

  // ── Oregon ────────────────────────────────────────────────────────────────
  {
    name: 'Portland', state: 'Oregon', state_code: 'OR',
    neighborhoods: ['Pearl District', 'Alberta Arts', 'Hawthorne', 'Mississippi Ave', 'Division Street', 'Sellwood'],
    basePrice: 540000, sqftBase: 320, volatility: 0.06
  },
  {
    name: 'Beaverton', state: 'Oregon', state_code: 'OR',
    neighborhoods: ['Downtown Beaverton', 'Cedar Hills', 'Cooper Mountain', 'Raleigh Hills', 'Aloha', 'Murrayhill'],
    basePrice: 520000, sqftBase: 280, volatility: 0.06
  },
  {
    name: 'Hillsboro', state: 'Oregon', state_code: 'OR',
    neighborhoods: ['Downtown Hillsboro', 'Tanasbourne', 'South Hillsboro', 'Jackson School', 'Amberglen', 'Orenco'],
    basePrice: 490000, sqftBase: 265, volatility: 0.06
  },
  {
    name: 'Lake Oswego', state: 'Oregon', state_code: 'OR',
    neighborhoods: ['Lakewood', 'Uplands', 'Palisades', 'Westlake', 'Bryant', 'Lake Grove'],
    basePrice: 830000, sqftBase: 380, volatility: 0.06
  },

  // ── Colorado ─────────────────────────────────────────────────────────────
  {
    name: 'Denver', state: 'Colorado', state_code: 'CO',
    neighborhoods: ['RiNo', 'Cherry Creek', 'Highlands', 'LoDo', 'Capitol Hill', 'Washington Park'],
    basePrice: 610000, sqftBase: 310, volatility: 0.07
  },
  {
    name: 'Boulder', state: 'Colorado', state_code: 'CO',
    neighborhoods: ['Pearl Street', 'University Hill', 'Mapleton', 'Newlands', 'Martin Acres', 'Table Mesa'],
    basePrice: 1100000, sqftBase: 520, volatility: 0.07
  },
  {
    name: 'Aurora', state: 'Colorado', state_code: 'CO',
    neighborhoods: ['Stapleton', 'Southlands', 'Heather Ridge', 'Tollgate', 'Meadowood', 'Tallyn\'s Reach'],
    basePrice: 480000, sqftBase: 235, volatility: 0.07
  },
  {
    name: 'Arvada', state: 'Colorado', state_code: 'CO',
    neighborhoods: ['Olde Town', 'Ralston Valley', 'Sunridge', 'West Woods', 'Meadows', 'Oberon'],
    basePrice: 560000, sqftBase: 265, volatility: 0.07
  },
  {
    name: 'Westminster', state: 'Colorado', state_code: 'CO',
    neighborhoods: ['Legacy Ridge', 'Hyland Hills', 'Bradburn', 'Shaw Heights', 'Countryside', 'Stratford Lakes'],
    basePrice: 530000, sqftBase: 255, volatility: 0.07
  },

  // ── Texas ─────────────────────────────────────────────────────────────────
  {
    name: 'Austin', state: 'Texas', state_code: 'TX',
    neighborhoods: ['Domain', 'East Austin', 'South Congress', 'Westlake', 'Mueller', 'Hyde Park'],
    basePrice: 540000, sqftBase: 275, volatility: 0.08
  },
  {
    name: 'Round Rock', state: 'Texas', state_code: 'TX',
    neighborhoods: ['Downtown Round Rock', 'Forest Creek', 'Teravista', 'Mayfield Ranch', 'Old Settlers', 'Stone Canyon'],
    basePrice: 420000, sqftBase: 210, volatility: 0.08
  },
  {
    name: 'Cedar Park', state: 'Texas', state_code: 'TX',
    neighborhoods: ['Brushy Creek', 'Twin Creeks', 'Buttercup Creek', 'Ranch at Brushy Creek', 'Oakmont', 'Forest Oaks'],
    basePrice: 430000, sqftBase: 215, volatility: 0.08
  },
  {
    name: 'Plano', state: 'Texas', state_code: 'TX',
    neighborhoods: ['Legacy West', 'Downtown Plano', 'Willow Bend', 'Haggard', 'Parker Road', 'Independence'],
    basePrice: 490000, sqftBase: 240, volatility: 0.07
  },
  {
    name: 'Frisco', state: 'Texas', state_code: 'TX',
    neighborhoods: ['Frisco Square', 'Stonebriar', 'Starwood', 'Plantation Resort', 'Chapel Creek', 'Hillcrest'],
    basePrice: 530000, sqftBase: 255, volatility: 0.07
  },

  // ── Massachusetts ─────────────────────────────────────────────────────────
  {
    name: 'Boston', state: 'Massachusetts', state_code: 'MA',
    neighborhoods: ['Back Bay', 'South End', 'Cambridge', 'Seaport', 'Fenway', 'Beacon Hill'],
    basePrice: 980000, sqftBase: 680, volatility: 0.06
  },
  {
    name: 'Cambridge', state: 'Massachusetts', state_code: 'MA',
    neighborhoods: ['Harvard Square', 'Central Square', 'Kendall Square', 'Inman Square', 'Porter Square', 'East Cambridge'],
    basePrice: 1050000, sqftBase: 730, volatility: 0.06
  },
  {
    name: 'Somerville', state: 'Massachusetts', state_code: 'MA',
    neighborhoods: ['Davis Square', 'Union Square', 'Assembly Row', 'Magoun Square', 'Ball Square', 'East Somerville'],
    basePrice: 820000, sqftBase: 600, volatility: 0.06
  },
  {
    name: 'Newton', state: 'Massachusetts', state_code: 'MA',
    neighborhoods: ['Newton Centre', 'Newton Highlands', 'Chestnut Hill', 'Waban', 'Auburndale', 'West Newton'],
    basePrice: 1400000, sqftBase: 580, volatility: 0.06
  },
  {
    name: 'Lexington', state: 'Massachusetts', state_code: 'MA',
    neighborhoods: ['Lexington Center', 'East Lexington', 'Hastings', 'Follen Hill', 'Munroe', 'Bowman'],
    basePrice: 1250000, sqftBase: 520, volatility: 0.06
  },

  // ── New York ──────────────────────────────────────────────────────────────
  {
    name: 'New York', state: 'New York', state_code: 'NY',
    neighborhoods: ['Manhattan', 'Brooklyn', 'Astoria', 'Jersey City', 'Hoboken', 'Long Island City'],
    basePrice: 1100000, sqftBase: 1100, volatility: 0.07
  },
  {
    name: 'White Plains', state: 'New York', state_code: 'NY',
    neighborhoods: ['Downtown', 'Battle Hill', 'Gedney', 'Fisher Hill', 'Bryant Gardens', 'Highlands'],
    basePrice: 620000, sqftBase: 340, volatility: 0.06
  },
  {
    name: 'Yonkers', state: 'New York', state_code: 'NY',
    neighborhoods: ['Northwest Yonkers', 'Southwest Yonkers', 'Northeast Yonkers', 'Nodine Hill', 'Getty Square', 'Park Hill'],
    basePrice: 510000, sqftBase: 320, volatility: 0.06
  },

  // ── North Carolina ────────────────────────────────────────────────────────
  {
    name: 'Raleigh', state: 'North Carolina', state_code: 'NC',
    neighborhoods: ['Research Triangle', 'Five Points', 'North Hills', 'Glenwood South', 'Cameron Village', 'Brier Creek'],
    basePrice: 460000, sqftBase: 230, volatility: 0.07
  },
  {
    name: 'Cary', state: 'North Carolina', state_code: 'NC',
    neighborhoods: ['Downtown Cary', 'Kildaire Farm', 'MacGregor', 'Preston', 'Regency', 'Swift Creek'],
    basePrice: 490000, sqftBase: 235, volatility: 0.07
  },
  {
    name: 'Durham', state: 'North Carolina', state_code: 'NC',
    neighborhoods: ['American Tobacco', 'Brightleaf', 'Hope Valley', 'Old West Durham', 'Northgate Park', 'Southpoint'],
    basePrice: 420000, sqftBase: 215, volatility: 0.07
  },
  {
    name: 'Chapel Hill', state: 'North Carolina', state_code: 'NC',
    neighborhoods: ['Downtown', 'Eastwood', 'Northern Area', 'Southern Village', 'Meadowmont', 'Briar Chapel'],
    basePrice: 560000, sqftBase: 270, volatility: 0.06
  },

  // ── Ontario (Canada) ──────────────────────────────────────────────────────
  {
    name: 'Toronto', state: 'Ontario', state_code: 'ON',
    neighborhoods: ['Downtown Core', 'Leslieville', 'Annex', 'North York', 'Scarborough', 'Etobicoke'],
    basePrice: 1050000, sqftBase: 780, volatility: 0.09
  },
  {
    name: 'Mississauga', state: 'Ontario', state_code: 'ON',
    neighborhoods: ['Port Credit', 'Streetsville', 'City Centre', 'Clarkson', 'Lorne Park', 'Cooksville'],
    basePrice: 870000, sqftBase: 580, volatility: 0.09
  },
  {
    name: 'Brampton', state: 'Ontario', state_code: 'ON',
    neighborhoods: ['Downtown Brampton', 'Heart Lake', 'Springdale', 'Bramalea', 'Mount Pleasant', 'Castlemore'],
    basePrice: 760000, sqftBase: 480, volatility: 0.09
  },
  {
    name: 'Oakville', state: 'Ontario', state_code: 'ON',
    neighborhoods: ['Old Oakville', 'Bronte', 'Glen Abbey', 'River Oaks', 'Uptown Core', 'Palermo'],
    basePrice: 1250000, sqftBase: 620, volatility: 0.08
  },
  {
    name: 'Markham', state: 'Ontario', state_code: 'ON',
    neighborhoods: ['Unionville', 'Markham Village', 'Cornell', 'Berczy', 'Cathedraltown', 'Wismer'],
    basePrice: 1100000, sqftBase: 590, volatility: 0.09
  },
  {
    name: 'Waterloo', state: 'Ontario', state_code: 'ON',
    neighborhoods: ['Uptown Waterloo', 'University District', 'Beechwood', 'Columbia Hills', 'Lakeshore', 'Vista Hills'],
    basePrice: 680000, sqftBase: 430, volatility: 0.09
  },
  {
    name: 'Kitchener', state: 'Ontario', state_code: 'ON',
    neighborhoods: ['Downtown Kitchener', 'Rockway', 'Stanley Park', 'Forest Hill', 'Doon', 'Pioneer Park'],
    basePrice: 620000, sqftBase: 390, volatility: 0.09
  },
  {
    name: 'Burlington', state: 'Ontario', state_code: 'ON',
    neighborhoods: ['Downtown Burlington', 'Alton', 'Millcroft', 'Appleby', 'Headon', 'Brant Hills'],
    basePrice: 980000, sqftBase: 540, volatility: 0.08
  },

  // ── British Columbia (Canada) ─────────────────────────────────────────────
  {
    name: 'Vancouver', state: 'British Columbia', state_code: 'BC',
    neighborhoods: ['Yaletown', 'Kitsilano', 'Mount Pleasant', 'Coal Harbour', 'Commercial Drive', 'Burnaby'],
    basePrice: 1300000, sqftBase: 940, volatility: 0.1
  },
  {
    name: 'Richmond', state: 'British Columbia', state_code: 'BC',
    neighborhoods: ['Steveston', 'City Centre', 'Broadmoor', 'Sea Island', 'Hamilton', 'West Cambie'],
    basePrice: 1050000, sqftBase: 720, volatility: 0.1
  },
  {
    name: 'Surrey', state: 'British Columbia', state_code: 'BC',
    neighborhoods: ['City Centre', 'South Surrey', 'Cloverdale', 'Newton', 'Fleetwood', 'Whalley'],
    basePrice: 820000, sqftBase: 580, volatility: 0.1
  },
  {
    name: 'Burnaby', state: 'British Columbia', state_code: 'BC',
    neighborhoods: ['Brentwood', 'Metrotown', 'Lougheed', 'Capitol Hill', 'Deer Lake', 'Central Park'],
    basePrice: 980000, sqftBase: 680, volatility: 0.1
  },
  {
    name: 'Coquitlam', state: 'British Columbia', state_code: 'BC',
    neighborhoods: ['Town Centre', 'Maillardville', 'Ranch Park', 'Burke Mountain', 'Scott Creek', 'Harbour Chines'],
    basePrice: 880000, sqftBase: 610, volatility: 0.1
  },
  {
    name: 'North Vancouver', state: 'British Columbia', state_code: 'BC',
    neighborhoods: ['Lower Lonsdale', 'Edgemont', 'Lynn Valley', 'Delbrook', 'Deep Cove', 'Mosquito Creek'],
    basePrice: 1100000, sqftBase: 740, volatility: 0.09
  },
  {
    name: 'West Vancouver', state: 'British Columbia', state_code: 'BC',
    neighborhoods: ['Ambleside', 'Dundarave', 'British Properties', 'Horseshoe Bay', 'Caulfeild', 'Cypress Park'],
    basePrice: 2800000, sqftBase: 1100, volatility: 0.1
  },
  {
    name: 'Victoria', state: 'British Columbia', state_code: 'BC',
    neighborhoods: ['James Bay', 'Fairfield', 'Oak Bay', 'Saanich', 'Langford', 'Esquimalt'],
    basePrice: 930000, sqftBase: 620, volatility: 0.08
  },
];

// Neighborhood price multipliers (relative to city base)
const neighborhoodMultipliers = [1.35, 0.85, 1.55, 1.1, 0.9, 1.0];

// Seasonal factors — spring peaks, winter dips
const seasonalFactors = [0.96, 0.97, 1.0, 1.03, 1.05, 1.04, 1.02, 1.01, 1.0, 0.99, 0.97, 0.96];

// Property type multipliers relative to overall median
// SFH is most expensive, condo cheapest, townhome in between
const propertyTypeMultipliers = {
  single_family: 1.25,
  townhome:      1.0,
  condo:         0.72,
};

// Property type sqft multipliers
const propertyTypeSqft = {
  single_family: 1.4,
  townhome:      1.0,
  condo:         0.65,
};

// DOM varies by type — condos sell faster in urban markets
const propertyTypeDomFactor = {
  single_family: 1.2,
  townhome:      1.0,
  condo:         0.85,
};

// Inventory split by type
const propertyTypeInventoryShare = {
  single_family: 0.35,
  townhome:      0.25,
  condo:         0.40,
};

// Market trend: simulate 3 years of data (2023-01 → 2025-12)
function generatePriceHistory(
  neighborhoodId: number,
  basePrice: number,
  sqftBase: number,
  volatility: number,
  multiplier: number
) {
  const insertOverall = db.prepare(`
    INSERT OR IGNORE INTO price_history
      (neighborhood_id, year, month, median_price, avg_price_sqft, days_on_market, inventory_count, homes_sold)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertPropType = db.prepare(`
    INSERT OR IGNORE INTO property_type_history
      (neighborhood_id, year, month, property_type, median_price, avg_price_sqft, days_on_market, inventory_count, homes_sold)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  let currentPrice = basePrice * multiplier;
  const startYear = 2023;

  for (let y = 0; y < 3; y++) {
    const year = startYear + y;
    const annualTrend = 1 + (0.04 + (Math.random() - 0.5) * volatility);
    if (y > 0) currentPrice *= annualTrend;

    for (let m = 0; m < 12; m++) {
      const month = m + 1;
      const seasonal = seasonalFactors[m];
      const noise = 1 + (Math.random() - 0.5) * 0.03;
      const medianPrice = Math.round(currentPrice * seasonal * noise);
      const avgSqft = parseFloat((sqftBase * multiplier * seasonal * noise * (0.95 + Math.random() * 0.1)).toFixed(2));
      const dom = Math.round(28 - seasonal * 10 + Math.random() * 12);
      const inventory = Math.round(80 + (1 / seasonal) * 60 + Math.random() * 40);
      const sold = Math.round(30 + seasonal * 25 + Math.random() * 15);

      insertOverall.run(neighborhoodId, year, month, medianPrice, avgSqft, dom, inventory, sold);

      // Generate per-property-type rows
      for (const [ptype, priceMult] of Object.entries(propertyTypeMultipliers)) {
        const typeNoise = 1 + (Math.random() - 0.5) * 0.04;
        const typePrice = Math.round(medianPrice * priceMult * typeNoise);
        const typeSqft = parseFloat((avgSqft * propertyTypeSqft[ptype as keyof typeof propertyTypeSqft]).toFixed(2));
        const typeDom = Math.round(dom * propertyTypeDomFactor[ptype as keyof typeof propertyTypeDomFactor] * (0.9 + Math.random() * 0.2));
        const typeInv = Math.round(inventory * propertyTypeInventoryShare[ptype as keyof typeof propertyTypeInventoryShare] * (0.9 + Math.random() * 0.2));
        const typeSold = Math.round(sold * propertyTypeInventoryShare[ptype as keyof typeof propertyTypeInventoryShare] * (0.9 + Math.random() * 0.2));

        insertPropType.run(neighborhoodId, year, month, ptype, typePrice, typeSqft, typeDom, typeInv, typeSold);
      }
    }
  }
}

// ── Seed ──────────────────────────────────────────────────────────────────────
const insertCity = db.prepare(`INSERT OR IGNORE INTO cities (name, state, state_code) VALUES (?, ?, ?)`);
const insertNeighborhood = db.prepare(`INSERT OR IGNORE INTO neighborhoods (city_id, name) VALUES (?, ?)`);
const getCityId = db.prepare(`SELECT id FROM cities WHERE name = ? AND state_code = ?`);
const getNeighborhoodId = db.prepare(`SELECT id FROM neighborhoods WHERE city_id = ? AND name = ?`);

const seedAll = db.transaction(() => {
  for (const city of cityData) {
    insertCity.run(city.name, city.state, city.state_code);
    const cityRow = getCityId.get(city.name, city.state_code) as { id: number };

    city.neighborhoods.forEach((neighborhoodName, idx) => {
      insertNeighborhood.run(cityRow.id, neighborhoodName);
      const nRow = getNeighborhoodId.get(cityRow.id, neighborhoodName) as { id: number };
      const multiplier = neighborhoodMultipliers[idx % neighborhoodMultipliers.length];
      generatePriceHistory(nRow.id, city.basePrice, city.sqftBase, city.volatility, multiplier);
    });
  }
});

seedAll();
console.log('✅ Database seeded successfully!');
