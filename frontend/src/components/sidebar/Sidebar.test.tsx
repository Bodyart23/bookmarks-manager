import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Sidebar from './Sidebar';
import type { PageOption } from '@/types/PageOption';

const pages: PageOption[] = [
  { name: 'Home', pageTitle: 'All bookmarks', icon: <span>home</span> },
  { name: 'Archived', pageTitle: 'Archived bookmarks', icon: <span>archive</span> },
];

const defaultProps = {
  pages,
  tags: [
    { name: 'React', count: 2 },
    { name: 'Learning', count: 1 },
  ],
  isOpen: true,
  onClose: vi.fn(),
  selectPage: vi.fn(),
  selectedPage: pages[0],
  selectedTags: [] as string[],
  onToggleTag: vi.fn(),
};

describe('Sidebar', () => {
  it('renders navigation and tags', () => {
    render(<Sidebar {...defaultProps} />);

    expect(screen.getByRole('complementary', { name: 'Bookmark navigation' })).toHaveClass('open');
    expect(screen.getByRole('button', { name: 'View Home bookmarks' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByRole('checkbox', { name: 'Filter by React, 2 bookmarks' })).toBeInTheDocument();
  });

  it('calls selectPage when a page is clicked', async () => {
    const user = userEvent.setup();
    const selectPage = vi.fn();

    render(<Sidebar {...defaultProps} selectPage={selectPage} />);
    await user.click(screen.getByRole('button', { name: 'View Archived bookmarks' }));

    expect(selectPage).toHaveBeenCalledWith(pages[1]);
  });

  it('calls onToggleTag when a tag checkbox changes', async () => {
    const user = userEvent.setup();
    const onToggleTag = vi.fn();

    render(<Sidebar {...defaultProps} onToggleTag={onToggleTag} />);
    await user.click(screen.getByRole('checkbox', { name: 'Filter by Learning, 1 bookmarks' }));

    expect(onToggleTag).toHaveBeenCalledWith('Learning');
  });

  it('calls onClose from the close button', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(<Sidebar {...defaultProps} onClose={onClose} />);
    await user.click(screen.getByRole('button', { name: 'Close navigation menu' }));

    expect(onClose).toHaveBeenCalledOnce();
  });
});
