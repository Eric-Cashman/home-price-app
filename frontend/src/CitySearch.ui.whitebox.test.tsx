import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, test, expect, vi, afterEach } from 'vitest';

function SimpleSearch({ onSearch }: { onSearch: (q: string) => Promise<string[]> }) {
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<string[]>([]);
  const [message, setMessage] = useState('');

  async function handleSearch() {
    setMessage('');
    try {
      const res = await onSearch(query);
      setItems(res);
      if (res.length === 0) setMessage('No matches');
    } catch {
      setItems([]);
      setMessage('Search failed');
    }
  }

  return (
    <div>
      <input aria-label="City" value={query} onChange={(e) => setQuery(e.target.value)} />
      <button type="button" onClick={handleSearch}>Search</button>
      {message && <p role="alert">{message}</p>}
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

describe('SimpleSearch UI branches', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('shows matching items when search succeeds', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn().mockResolvedValue(['Seattle']);

    render(<SimpleSearch onSearch={onSearch} />);
    await user.type(screen.getByLabelText('City'), 'Seattle');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByText('Seattle')).toBeInTheDocument();
  });

  test('shows empty message when no items match', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn().mockResolvedValue([]);

    render(<SimpleSearch onSearch={onSearch} />);
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('No matches');
  });

  test('shows error message when search throws', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn().mockRejectedValue(new Error('Error'));

    render(<SimpleSearch onSearch={onSearch} />);
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Search failed');
  });
});