import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ConfirmModal from './ConfirmModal';
import type { DropdownAction } from '@/types/DropdownAction';

const deleteAction: DropdownAction = {
  action: 'Delete',
  name: 'Delete permanently',
  description: 'Are you sure you want to delete this bookmark?',
  icon: null,
  archived: true,
};

describe('ConfirmModal', () => {
  it('renders nothing when closed', () => {
    const { container } = render(
      <ConfirmModal
        isOpen={false}
        action={deleteAction}
        onClose={vi.fn()}
        onConfirm={vi.fn()}
      />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('renders action details when open', () => {
    render(
      <ConfirmModal
        isOpen
        action={deleteAction}
        onClose={vi.fn()}
        onConfirm={vi.fn()}
      />,
    );

    expect(screen.getByRole('heading', { level: 3, name: 'Delete bookmark' })).toBeInTheDocument();
    expect(screen.getByText(deleteAction.description!)).toBeInTheDocument();
  });

  it('calls onClose when cancel is clicked', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <ConfirmModal isOpen action={deleteAction} onClose={onClose} onConfirm={vi.fn()} />,
    );

    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('calls onConfirm with the action when confirmed', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();

    render(
      <ConfirmModal isOpen action={deleteAction} onClose={vi.fn()} onConfirm={onConfirm} />,
    );

    await user.click(screen.getByRole('button', { name: 'Delete permanently' }));
    expect(onConfirm).toHaveBeenCalledWith('Delete');
  });
});
