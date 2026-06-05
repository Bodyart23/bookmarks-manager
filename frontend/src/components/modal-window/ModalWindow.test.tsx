import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ModalWindow from './ModalWindow';

describe('ModalWindow', () => {
  it('renders nothing when closed', () => {
    const { container } = render(
      <ModalWindow isOpen={false} onClose={vi.fn()}>
        <p>Modal body</p>
      </ModalWindow>,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('renders dialog content when open', () => {
    render(
      <ModalWindow isOpen onClose={vi.fn()} ariaLabel="Add bookmark">
        <p>Modal body</p>
      </ModalWindow>,
    );

    expect(screen.getByRole('dialog', { name: 'Add bookmark' })).toBeInTheDocument();
    expect(screen.getByText('Modal body')).toBeInTheDocument();
  });

  it('calls onClose when the close button is clicked', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <ModalWindow isOpen onClose={onClose}>
        <p>Modal body</p>
      </ModalWindow>,
    );

    await user.click(screen.getByRole('button', { name: 'Close dialog' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('calls onClose when the overlay is clicked', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    const { container } = render(
      <ModalWindow isOpen onClose={onClose}>
        <p>Modal body</p>
      </ModalWindow>,
    );

    await user.click(container.querySelector('.modal-overlay')!);
    expect(onClose).toHaveBeenCalledOnce();
  });
});
