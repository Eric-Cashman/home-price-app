/**
 * FRED API integration
 * Fetches real housing market data from the Federal Reserve Economic Data API.
 * Free, no rate limit issues, auto-updated monthly.
 *
 * Series used:
 *  - MEDLISPRI<metro>  : Median listing price (Realtor.com via FRED)
 *  - ACTLISCOU<metro>  : Active listing count
 *  - MEDDAYONMAR<metro>: Median days on market
 *
 * Full series list: https://fred.stlouisfed.org/categories/32261
 */

const FRED_BASE = 'https://api.stlouisfed.org/fred';

// Map our city names to FRED metro series codes
// These are the official FRED identifiers for each metro area
export const FRED_METRO_MAP: Record<string, {
  label: string;
  medianPrice: string;      // MEDLISPRI series
  activeListing: string;    // ACTLISCOU series
  daysOnMarket: string;     // MEDDAYONMAR series
}> = {
  'Seattle':        { label: 'Seattle-Tacoma-Bellevue WA',     medianPrice: 'MEDLISPRIWA',    activeListing: 'ACTLISCOUWA',    daysOnMarket: 'MEDDAYONMARWA' },
  'Bellevue':       { label: 'Seattle-Tacoma-Bellevue WA',     medianPrice: 'MEDLISPRIWA',    activeListing: 'ACTLISCOUWA',    daysOnMarket: 'MEDDAYONMARWA' },
  'Mercer Island':  { label: 'Seattle-Tacoma-Bellevue WA',     medianPrice: 'MEDLISPRIWA',    activeListing: 'ACTLISCOUWA',    daysOnMarket: 'MEDDAYONMARWA' },
  'Kirkland':       { label: 'Seattle-Tacoma-Bellevue WA',     medianPrice: 'MEDLISPRIWA',    activeListing: 'ACTLISCOUWA',    daysOnMarket: 'MEDDAYONMARWA' },
  'Redmond':        { label: 'Seattle-Tacoma-Bellevue WA',     medianPrice: 'MEDLISPRIWA',    activeListing: 'ACTLISCOUWA',    daysOnMarket: 'MEDDAYONMARWA' },
  'Bothell':        { label: 'Seattle-Tacoma-Bellevue WA',     medianPrice: 'MEDLISPRIWA',    activeListing: 'ACTLISCOUWA',    daysOnMarket: 'MEDDAYONMARWA' },
  'Kent':           { label: 'Seattle-Tacoma-Bellevue WA',     medianPrice: 'MEDLISPRIWA',    activeListing: 'ACTLISCOUWA',    daysOnMarket: 'MEDDAYONMARWA' },
  'Renton':         { label: 'Seattle-Tacoma-Bellevue WA',     medianPrice: 'MEDLISPRIWA',    activeListing: 'ACTLISCOUWA',    daysOnMarket: 'MEDDAYONMARWA' },
  'Sammamish':      { label: 'Seattle-Tacoma-Bellevue WA',     medianPrice: 'MEDLISPRIWA',    activeListing: 'ACTLISCOUWA',    daysOnMarket: 'MEDDAYONMARWA' },
  'Issaquah':       { label: 'Seattle-Tacoma-Bellevue WA',     medianPrice: 'MEDLISPRIWA',    activeListing: 'ACTLISCOUWA',    daysOnMarket: 'MEDDAYONMARWA' },
  'Tacoma':         { label: 'Seattle-Tacoma-Bellevue WA',     medianPrice: 'MEDLISPRIWA',    activeListing: 'ACTLISCOUWA',    daysOnMarket: 'MEDDAYONMARWA' },
  'Everett':        { label: 'Seattle-Tacoma-Bellevue WA',     medianPrice: 'MEDLISPRIWA',    activeListing: 'ACTLISCOUWA',    daysOnMarket: 'MEDDAYONMARWA' },
  'Shoreline':      { label: 'Seattle-Tacoma-Bellevue WA',     medianPrice: 'MEDLISPRIWA',    activeListing: 'ACTLISCOUWA',    daysOnMarket: 'MEDDAYONMARWA' },
  'Burien':         { label: 'Seattle-Tacoma-Bellevue WA',     medianPrice: 'MEDLISPRIWA',    activeListing: 'ACTLISCOUWA',    daysOnMarket: 'MEDDAYONMARWA' },
  'Federal Way':    { label: 'Seattle-Tacoma-Bellevue WA',     medianPrice: 'MEDLISPRIWA',    activeListing: 'ACTLISCOUWA',    daysOnMarket: 'MEDDAYONMARWA' },
  'San Francisco':  { label: 'San Francisco-Oakland-Fremont CA', medianPrice: 'MEDLISPRICA',  activeListing: 'ACTLISCOUCA',    daysOnMarket: 'MEDDAYONMARCA' },
  'Oakland':        { label: 'San Francisco-Oakland-Fremont CA', medianPrice: 'MEDLISPRICA',  activeListing: 'ACTLISCOUCA',    daysOnMarket: 'MEDDAYONMARCA' },
  'Berkeley':       { label: 'San Francisco-Oakland-Fremont CA', medianPrice: 'MEDLISPRICA',  activeListing: 'ACTLISCOUCA',    daysOnMarket: 'MEDDAYONMARCA' },
  'Fremont':        { label: 'San Francisco-Oakland-Fremont CA', medianPrice: 'MEDLISPRICA',  activeListing: 'ACTLISCOUCA',    daysOnMarket: 'MEDDAYONMARCA' },
  'San Jose':       { label: 'San Jose-Sunnyvale-Santa Clara CA', medianPrice: 'MEDLISPRISJ', activeListing: 'ACTLISCOUSJ',    daysOnMarket: 'MEDDAYONMARSJ' },
  'Palo Alto':      { label: 'San Jose-Sunnyvale-Santa Clara CA', medianPrice: 'MEDLISPRISJ', activeListing: 'ACTLISCOUSJ',    daysOnMarket: 'MEDDAYONMARSJ' },
  'Menlo Park':     { label: 'San Jose-Sunnyvale-Santa Clara CA', medianPrice: 'MEDLISPRISJ', activeListing: 'ACTLISCOUSJ',    daysOnMarket: 'MEDDAYONMARSJ' },
  'Mountain View':  { label: 'San Jose-Sunnyvale-Santa Clara CA', medianPrice: 'MEDLISPRISJ', activeListing: 'ACTLISCOUSJ',    daysOnMarket: 'MEDDAYONMARSJ' },
  'Cupertino':      { label: 'San Jose-Sunnyvale-Santa Clara CA', medianPrice: 'MEDLISPRISJ', activeListing: 'ACTLISCOUSJ',    daysOnMarket: 'MEDDAYONMARSJ' },
  'Sunnyvale':      { label: 'San Jose-Sunnyvale-Santa Clara CA', medianPrice: 'MEDLISPRISJ', activeListing: 'ACTLISCOUSJ',    daysOnMarket: 'MEDDAYONMARSJ' },
  'San Diego':      { label: 'San Diego-Carlsbad CA',           medianPrice: 'MEDLISPRISD',   activeListing: 'ACTLISCOUSD',    daysOnMarket: 'MEDDAYONMARSD' },
  'Irvine':         { label: 'Los Angeles-Long Beach-Anaheim CA', medianPrice: 'MEDLISPRILA', activeListing: 'ACTLISCOULA',    daysOnMarket: 'MEDDAYONMARLA' },
  'Denver':         { label: 'Denver-Aurora-Lakewood CO',       medianPrice: 'MEDLISPRICO',   activeListing: 'ACTLISCOUCO',    daysOnMarket: 'MEDDAYONMARCO' },
  'Boulder':        { label: 'Denver-Aurora-Lakewood CO',       medianPrice: 'MEDLISPRICO',   activeListing: 'ACTLISCOUCO',    daysOnMarket: 'MEDDAYONMARCO' },
  'Aurora':         { label: 'Denver-Aurora-Lakewood CO',       medianPrice: 'MEDLISPRICO',   activeListing: 'ACTLISCOUCO',    daysOnMarket: 'MEDDAYONMARCO' },
  'Arvada':         { label: 'Denver-Aurora-Lakewood CO',       medianPrice: 'MEDLISPRICO',   activeListing: 'ACTLISCOUCO',    daysOnMarket: 'MEDDAYONMARCO' },
  'Westminster':    { label: 'Denver-Aurora-Lakewood CO',       medianPrice: 'MEDLISPRICO',   activeListing: 'ACTLISCOUCO',    daysOnMarket: 'MEDDAYONMARCO' },
  'Portland':       { label: 'Portland-Vancouver-Hillsboro OR', medianPrice: 'MEDLISPRIOR',   activeListing: 'ACTLISCOUOR',    daysOnMarket: 'MEDDAYONMAROR' },
  'Beaverton':      { label: 'Portland-Vancouver-Hillsboro OR', medianPrice: 'MEDLISPRIOR',   activeListing: 'ACTLISCOUOR',    daysOnMarket: 'MEDDAYONMAROR' },
  'Hillsboro':      { label: 'Portland-Vancouver-Hillsboro OR', medianPrice: 'MEDLISPRIOR',   activeListing: 'ACTLISCOUOR',    daysOnMarket: 'MEDDAYONMAROR' },
  'Lake Oswego':    { label: 'Portland-Vancouver-Hillsboro OR', medianPrice: 'MEDLISPRIOR',   activeListing: 'ACTLISCOUOR',    daysOnMarket: 'MEDDAYONMAROR' },
  'Boston':         { label: 'Boston-Cambridge-Newton MA',      medianPrice: 'MEDLISPRIMA',   activeListing: 'ACTLISCOUMA',    daysOnMarket: 'MEDDAYONMARMA' },
  'Cambridge':      { label: 'Boston-Cambridge-Newton MA',      medianPrice: 'MEDLISPRIMA',   activeListing: 'ACTLISCOUMA',    daysOnMarket: 'MEDDAYONMARMA' },
  'Somerville':     { label: 'Boston-Cambridge-Newton MA',      medianPrice: 'MEDLISPRIMA',   activeListing: 'ACTLISCOUMA',    daysOnMarket: 'MEDDAYONMARMA' },
  'Newton':         { label: 'Boston-Cambridge-Newton MA',      medianPrice: 'MEDLISPRIMA',   activeListing: 'ACTLISCOUMA',    daysOnMarket: 'MEDDAYONMARMA' },
  'Lexington':      { label: 'Boston-Cambridge-Newton MA',      medianPrice: 'MEDLISPRIMA',   activeListing: 'ACTLISCOUMA',    daysOnMarket: 'MEDDAYONMARMA' },
  'New York':       { label: 'New York-Newark-Jersey City NY',  medianPrice: 'MEDLISPRINY',   activeListing: 'ACTLISCOONY',    daysOnMarket: 'MEDDAYONMARNY' },
  'White Plains':   { label: 'New York-Newark-Jersey City NY',  medianPrice: 'MEDLISPRINY',   activeListing: 'ACTLISCOONY',    daysOnMarket: 'MEDDAYONMARNY' },
  'Yonkers':        { label: 'New York-Newark-Jersey City NY',  medianPrice: 'MEDLISPRINY',   activeListing: 'ACTLISCOONY',    daysOnMarket: 'MEDDAYONMARNY' },
  'Austin':         { label: 'Austin-Round Rock-Georgetown TX', medianPrice: 'MEDLISPRIATX',  activeListing: 'ACTLISCOUATX',   daysOnMarket: 'MEDDAYONMARATX' },
  'Round Rock':     { label: 'Austin-Round Rock-Georgetown TX', medianPrice: 'MEDLISPRIATX',  activeListing: 'ACTLISCOUATX',   daysOnMarket: 'MEDDAYONMARATX' },
  'Cedar Park':     { label: 'Austin-Round Rock-Georgetown TX', medianPrice: 'MEDLISPRIATX',  activeListing: 'ACTLISCOUATX',   daysOnMarket: 'MEDDAYONMARATX' },
  'Plano':          { label: 'Dallas-Fort Worth-Arlington TX',  medianPrice: 'MEDLISPRITX',   activeListing: 'ACTLISCOUTX',    daysOnMarket: 'MEDDAYONMARTX' },
  'Frisco':         { label: 'Dallas-Fort Worth-Arlington TX',  medianPrice: 'MEDLISPRITX',   activeListing: 'ACTLISCOUTX',    daysOnMarket: 'MEDDAYONMARTX' },
  'Raleigh':        { label: 'Raleigh-Cary NC',                 medianPrice: 'MEDLISPRINC',   activeListing: 'ACTLISCOUND',    daysOnMarket: 'MEDDAYONMARNC' },
  'Cary':           { label: 'Raleigh-Cary NC',                 medianPrice: 'MEDLISPRINC',   activeListing: 'ACTLISCOUND',    daysOnMarket: 'MEDDAYONMARNC' },
  'Durham':         { label: 'Durham-Chapel Hill NC',           medianPrice: 'MEDLISPRIDRNC', activeListing: 'ACTLISCOUDRNC',  daysOnMarket: 'MEDDAYONMARDRNC' },
  'Chapel Hill':    { label: 'Durham-Chapel Hill NC',           medianPrice: 'MEDLISPRIDRNC', activeListing: 'ACTLISCOUDRNC',  daysOnMarket: 'MEDDAYONMARDRNC' },
};

export interface FredObservation {
  date: string;   // "2024-01-01"
  value: string;  // numeric string or "." if missing
}

export interface FredMetroData {
  cityName: string;
  metroLabel: string;
  medianListingPrice: number | null;
  activeListing: number | null;
  daysOnMarket: number | null;
  lastUpdated: string;
  history: Array<{ date: string; medianPrice: number }>;
}

async function fetchSeries(seriesId: string, apiKey: string, limit = 36): Promise<FredObservation[]> {
  const url = `${FRED_BASE}/series/observations?series_id=${seriesId}&api_key=${apiKey}&file_type=json&sort_order=desc&limit=${limit}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`FRED API error ${res.status} for series ${seriesId}`);
  const json = await res.json() as { observations: FredObservation[] };
  return json.observations.filter(o => o.value !== '.');
}

function parseValue(obs: FredObservation[]): number | null {
  if (!obs.length) return null;
  const v = parseFloat(obs[0].value);
  return isNaN(v) ? null : v;
}

export async function fetchFredData(cityName: string, apiKey: string): Promise<FredMetroData | null> {
  const metro = FRED_METRO_MAP[cityName];
  if (!metro) return null;

  try {
    const [priceObs, listingObs, domObs] = await Promise.all([
      fetchSeries(metro.medianPrice, apiKey, 36),
      fetchSeries(metro.activeListing, apiKey, 1),
      fetchSeries(metro.daysOnMarket, apiKey, 1),
    ]);

    // Build history array from price series (oldest → newest)
    const history = [...priceObs]
      .reverse()
      .map(o => ({ date: o.value, medianPrice: parseFloat(o.value) * 1000 })) // FRED reports in thousands
      .filter(o => !isNaN(o.medianPrice));

    // Re-fetch price observations in order for history
    const priceObsOrdered = await fetchSeries(metro.medianPrice, apiKey, 36);
    const orderedHistory = [...priceObsOrdered]
      .reverse()
      .filter(o => o.value !== '.')
      .map(o => ({
        date: o.date,
        // MEDLISPRI values are in actual dollars (not thousands) from Realtor.com
        medianPrice: Math.round(parseFloat(o.value))
      }));

    const latestPrice = priceObs.length ? Math.round(parseFloat(priceObs[0].value)) : null;

    return {
      cityName,
      metroLabel: metro.label,
      medianListingPrice: latestPrice,
      activeListing: parseValue(listingObs),
      daysOnMarket: parseValue(domObs) ? Math.round(parseValue(domObs)!) : null,
      lastUpdated: priceObs[0]?.date ?? '',
      history: orderedHistory,
    };
  } catch (err) {
    console.error(`FRED fetch failed for ${cityName}:`, err);
    return null;
  }
}
