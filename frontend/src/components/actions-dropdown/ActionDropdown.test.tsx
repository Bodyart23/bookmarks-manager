import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ActionDropdown from './ActionDropdown';
import type { DropdownAction } from '@/types/DropdownAction';

const actions: DropdownAction[] = [
  { action: 'Edit', name: 'Edit', icon: <span>edit</span> },
  { action: 'Pin', name: 'Pin', icon: <span>pin</span> },
];

describe('ActionDropdown', () => {
  it('opens the menu and fires onActionClicked', async () => {
    const user = userEvent.setup();
    const onActionClicked = vi.fn();

    render(<ActionDropdown actions={actions} onActionClicked={onActionClicked} />);

    await user.click(screen.getByRole('img', { name: 'More actions' }));
    await user.click(screen.getByText('Pin'));

    expect(onActionClicked).toHaveBeenCalledWith('Pin');
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });
});
