import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import BookmarksContainer from './BookmarksContainer';
import { mockBookmarks } from '@/test/fixtures/bookmarks';

vi.mock('@/hooks/useBookmarks', () => ({
  useBookmarks: vi.fn(() => ({
    bookmarks: [],
    loading: false,
    loadingMore: false,
    hasMore: false,
    error: null,
    reloadBookmarks: vi.fn(),
    loadMoreBookmarks: vi.fn(),
    addItem: vi.fn(),
    updateItem: vi.fn(),
    deleteItem: vi.fn(),
    togglePinned: vi.fn(),
    toggleArchived: vi.fn(),
  })),
}));

vi.mock('@/context/ToastProvider', () => ({
  useToast: () => ({ showToast: vi.fn() }),
}));

describe('BookmarksContainer', () => {
  it('renders a card for each bookmark', () => {
    render(<BookmarksContainer bookmarks={mockBookmarks} />);

    expect(screen.getAllByRole('article')).toHaveLength(mockBookmarks.length);
    expect(screen.getByText('React Documentation')).toBeInTheDocument();
    expect(screen.getByText('TypeScript Handbook')).toBeInTheDocument();
  });

  it('renders an empty container when there are no bookmarks', () => {
    const { container } = render(<BookmarksContainer bookmarks={[]} />);

    expect(container.querySelector('.bookmarks-container')).toBeInTheDocument();
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
  });
});
