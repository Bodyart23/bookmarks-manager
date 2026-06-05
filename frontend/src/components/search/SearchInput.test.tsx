import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import SearchInput from './SearchInput';

function ControlledSearchInput() {
  const [value, setValue] = useState('');
  return <SearchInput value={value} onSearchChange={setValue} />;
}

describe('SearchInput', () => {
  it('renders with the current value', () => {
    render(<SearchInput value="react" onSearchChange={vi.fn()} />);
    expect(screen.getByRole('searchbox', { name: 'Search bookmarks by title' })).toHaveValue(
      'react',
    );
  });

  it('calls onSearchChange when the user types', async () => {
    const user = userEvent.setup();
    render(<ControlledSearchInput />);

    await user.type(screen.getByRole('searchbox'), 'ts');

    expect(screen.getByRole('searchbox')).toHaveValue('ts');
  });
});
