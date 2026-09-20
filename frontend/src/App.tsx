import { useState, useEffect } from 'react';
import CitySearch from './components/CitySearch';
import PriceDashboard from './components/PriceDashboard';
import PredictionPanel from './components/PredictionPanel';
import NeighborhoodComparison from './components/NeighborhoodComparison';
import FredPanel from './components/FredPanel';
import PropertyTypePanel from './components/PropertyTypePanel';
import { api } from './api/client';
import type { City, NeighborhoodDetail } from './api/types';

export default function App() {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [selectedNbhId, setSelectedNbhId] = useState<number | null>(null);
  const [selectedNbhName, setSelectedNbhName] = useState<string>('');
  const [nbhDetail, setNbhDetail] = useState<NeighborhoodDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [searchResetKey, setSearchResetKey] = useState(0);
  const [currency, setCurrency] = useState<'USD' | 'CAD'>('USD');

  function goHome() {
    setSelectedCity(null);
    setSelectedNbhId(null);
    setNbhDetail(null);
    setSearchResetKey(k => k + 1);
  }

  // When city is selected, pick the first neighborhood automatically
  useEffect(() => {
    if (!selectedCity) return;
    setSelectedNbhId(null);
    setNbhDetail(null);

    api.getNeighborhoods(selectedCity.id).then(hoods => {
      if (hoods.length > 0) {
        setSelectedNbhId(hoods[0].id);
        setSelectedNbhName(hoods[0].name);
      }
    });
  }, [selectedCity]);

  // Load detail when neighborhood changes
  useEffect(() => {
    if (!selectedNbhId) return;
    setDetailLoading(true);
    api.getNeighborhoodDetail(selectedNbhId)
      .then(setNbhDetail)
      .finally(() => setDetailLoading(false));
  }, [selectedNbhId]);

  function handleSelectNeighborhood(id: number, name: string) {
    setSelectedNbhId(id);
    setSelectedNbhName(name);
  }

  return (
    <div className={`app${selectedCity ? ' has-city' : ''}`}>
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="logo" onClick={goHome} style={{ cursor: 'pointer' }} role="link" aria-label="HomeScope home">
            <span className="logo-icon">🏠</span>
            <span className="logo-text">HomeScope</span>
          </div>
          <p className="header-tagline">Real-time housing market intelligence</p>
          <div className="currency-toggle" style={{ marginLeft: 'auto' }}>
            <button
              className={`currency-btn ${currency === 'USD' ? 'active' : ''}`}
              onClick={() => setCurrency('USD')}
            >
              USD
            </button>
            <button
              className={`currency-btn ${currency === 'CAD' ? 'active' : ''}`}
              onClick={() => setCurrency('CAD')}
            >
              CAD
            </button>
          </div>
        </div>
      </header>

      {/* Search + quick picks — unified section */}
      <section className="search-section">
        <div className="container">
          <h1 className="hero-title">Find your next home market</h1>
          <p className="hero-sub">Search any city in the United States or Canada to see prices, trends, predictions, and neighborhood comparisons.</p>
          <CitySearch onSelect={city => setSelectedCity(city)} resetKey={searchResetKey} />

          {!selectedCity && (
            <div className="quick-picks-section">
              <div className="quick-group">
                <span className="quick-region">🖥 Seattle / Eastside</span>
                <div className="quick-pills">
                  {['Seattle','Bellevue','Redmond','Kirkland','Sammamish','Issaquah','Mercer Island','Bothell','Renton'].map(name => (
                    <button key={name} className="quick-btn" onClick={async () => { const r = await api.searchCities(name); if (r[0]) setSelectedCity(r[0]); }}>{name}</button>
                  ))}
                </div>
              </div>
              <div className="quick-group">
                <span className="quick-region">🌉 Bay Area / Silicon Valley</span>
                <div className="quick-pills">
                  {['San Francisco','San Jose','Palo Alto','Menlo Park','Mountain View','Cupertino','Sunnyvale','Fremont','Berkeley'].map(name => (
                    <button key={name} className="quick-btn" onClick={async () => { const r = await api.searchCities(name); if (r[0]) setSelectedCity(r[0]); }}>{name}</button>
                  ))}
                </div>
              </div>
              <div className="quick-group">
                <span className="quick-region">🍁 Toronto Metro</span>
                <div className="quick-pills">
                  {['Toronto','Mississauga','Brampton','Oakville','Markham','Waterloo','Kitchener','Burlington'].map(name => (
                    <button key={name} className="quick-btn" onClick={async () => { const r = await api.searchCities(name); if (r[0]) setSelectedCity(r[0]); }}>{name}</button>
                  ))}
                </div>
              </div>
              <div className="quick-group">
                <span className="quick-region">🌲 Vancouver Metro</span>
                <div className="quick-pills">
                  {['Vancouver','Burnaby','Surrey','Richmond','Coquitlam','North Vancouver','West Vancouver'].map(name => (
                    <button key={name} className="quick-btn" onClick={async () => { const r = await api.searchCities(name); if (r[0]) setSelectedCity(r[0]); }}>{name}</button>
                  ))}
                </div>
              </div>
              <div className="quick-group">
                <span className="quick-region">🏔 More Tech Hubs</span>
                <div className="quick-pills">
                  {['Denver','New York','Portland','Boston','Austin','Chicago','San Diego','Los Angeles'].map(name => (
                    <button key={name} className="quick-btn" onClick={async () => { const r = await api.searchCities(name); if (r[0]) setSelectedCity(r[0]); }}>{name}</button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Content — only render when a city is selected */}
      {selectedCity && (
        <main className="main-content container">
          {/* City header */}
          <div className="city-banner">
            <h2 className="city-banner-title">
              {selectedCity.name}, {selectedCity.state_code}
            </h2>
            <span className="city-banner-sub">{selectedCity.state}</span>
          </div>

          {/* Live FRED data — shown at city level */}
          <FredPanel cityName={selectedCity.name} currency={currency} />

          {/* Neighborhood comparison always shown first */}
          <NeighborhoodComparison
            cityId={selectedCity.id}
            cityName={selectedCity.name}
            onSelectNeighborhood={handleSelectNeighborhood}
            selectedId={selectedNbhId ?? undefined}
            currency={currency}
          />

          {/* Drill-down */}
          {selectedNbhId && (
            <div className="detail-section">
              <PriceDashboard
                neighborhoodId={selectedNbhId}
                neighborhoodName={selectedNbhName}
                currency={currency}
              />
              {!detailLoading && nbhDetail && (
                <>
                  <PropertyTypePanel
                    data={nbhDetail}
                    neighborhoodName={selectedNbhName}
                    currency={currency}
                  />
                  <PredictionPanel
                    data={nbhDetail}
                    neighborhoodName={selectedNbhName}
                    currency={currency}
                  />
                </>
              )}
            </div>
          )}
        </main>
      )}

      <footer className="app-footer">
        <p>HomeScope · by Eric</p>
      </footer>
    </div>
  );
}


