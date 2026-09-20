import { useState, useEffect, useRef } from 'react';
import { api } from '../api/client';
import type { City } from '../api/types';

interface Props {
  onSelect: (city: City) => void;
  resetKey?: number; // increment to clear the input
}

export default function CitySearch({ onSelect, resetKey }: Props) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Clear input when parent navigates home
  useEffect(() => {
    setQuery('');
    setResults([]);
    setOpen(false);
  }, [resetKey]);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      setOpen(false);
      return;
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await api.searchCities(query);
        setResults(data);
        setOpen(data.length > 0);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);
  }, [query]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function handleSelect(city: City) {
    setQuery(`${city.name}, ${city.state_code}`);
    setOpen(false);
    onSelect(city);
  }

  return (
    <div ref={containerRef} className="search-container">
      <div className="search-input-wrap">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search city, e.g. Seattle, San Francisco..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          aria-label="Search for a city"
          aria-autocomplete="list"
          aria-expanded={open}
        />
        {loading && <span className="search-spinner" aria-hidden="true" />}
      </div>
      {open && (
        <ul className="search-dropdown" role="listbox">
          {results.map(city => (
            <li
              key={city.id}
              role="option"
              className="search-dropdown-item"
              onMouseDown={() => handleSelect(city)}
            >
              <span className="city-name">{city.name}</span>
              <span className="city-state">{city.state}, {city.state_code}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
