import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import SortDropdown from './SortDropdown';

const sortActions = [
  { action: 'Recently added' as const },
  { action: 'Most viewed' as const },
];

describe('SortDropdown', () => {
  it('opens the menu and selects a sort option', async () => {
    const user = userEvent.setup();
    const sortHandler = vi.fn();

    render(
      <SortDropdown
        sortActions={sortActions}
        sortHandler={sortHandler}
        selectedAction="Recently added"
      />,
    );

    await user.click(screen.getByRole('button', { name: /Sort by/i }));
    await user.click(screen.getByRole('option', { name: 'Most viewed' }));

    expect(sortHandler).toHaveBeenCalledWith('Most viewed');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('marks the selected option', async () => {
    const user = userEvent.setup();

    render(
      <SortDropdown
        sortActions={sortActions}
        sortHandler={vi.fn()}
        selectedAction="Recently added"
      />,
    );

    await user.click(screen.getByRole('button', { name: /Sort by/i }));

    expect(screen.getByRole('option', { name: /Recently added/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });
});
