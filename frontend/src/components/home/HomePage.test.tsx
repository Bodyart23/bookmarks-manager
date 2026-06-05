import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import HomePage from './HomePage';
import { useBookmarks } from '@/hooks/useBookmarks';
import type { BookmarksContextType } from '@/types/BookmarksContextType';
import {
  activeBookmark,
  archivedBookmark,
  mockBookmarks,
  secondActiveBookmark,
} from '@/test/fixtures/bookmarks';
import { createBookmarksContext } from '@/test/mocks/bookmarksContext';

vi.mock('@/hooks/useBookmarks');
vi.mock('@/hooks/useAuth', () => ({
  useAuth: () => ({
    user: {
      id: 1,
      fullName: 'Test User',
      email: 'test@example.com',
    },
    isAuthenticated: true,
    loading: false,
    login: vi.fn(),
    register: vi.fn(),
    logout: vi.fn(),
  }),
}));
vi.mock('@/context/ToastProvider', () => ({
  useToast: () => ({ showToast: vi.fn() }),
}));

const mockUseBookmarks = vi.mocked(useBookmarks);

function renderHomePage(overrides: Partial<BookmarksContextType> = {}) {
  mockUseBookmarks.mockReturnValue(
    createBookmarksContext({ bookmarks: mockBookmarks, ...overrides }),
  );
  return render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );
}

function getBookmarkTitles(): string[] {
  return screen.getAllByRole('article').map((article) => {
    const title = within(article).getByText(
      (_, element) => element?.classList.contains('title') ?? false,
    );
    return title.textContent ?? '';
  });
}

describe('HomePage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the default home heading and active bookmarks', () => {
    renderHomePage();

    expect(screen.getByRole('heading', { level: 3, name: 'All bookmarks' })).toBeInTheDocument();
    expect(getBookmarkTitles()).toEqual([
      activeBookmark.title,
      secondActiveBookmark.title,
    ]);
    expect(screen.queryByText(archivedBookmark.title)).not.toBeInTheDocument();
  });

  it('shows a loading message while bookmarks are loading', () => {
    renderHomePage({ loading: true, bookmarks: [] });

    expect(screen.getByText('Loading bookmarks…')).toBeInTheDocument();
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
  });

  it('shows an error message and retries loading', async () => {
    const user = userEvent.setup();
    const reloadBookmarks = vi.fn().mockResolvedValue(undefined);

    renderHomePage({
      error: 'Failed to fetch',
      bookmarks: [],
      reloadBookmarks,
    });

    expect(screen.getByText(/Failed to fetch/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Retry' }));

    expect(reloadBookmarks).toHaveBeenCalledOnce();
    expect(reloadBookmarks).toHaveBeenCalledWith(false);
  });

  it('filters bookmarks by search input', async () => {
    const user = userEvent.setup();
    renderHomePage();

    await user.type(
      screen.getByRole('searchbox', { name: 'Search bookmarks by title' }),
      'typescript',
    );

    expect(getBookmarkTitles()).toEqual([secondActiveBookmark.title]);
  });

  it('switches to archived bookmarks from the sidebar', async () => {
    const user = userEvent.setup();
    renderHomePage();

    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }));
    await user.click(screen.getByRole('button', { name: 'View Archived bookmarks' }));

    expect(
      screen.getByRole('heading', { level: 3, name: 'Archived bookmarks' }),
    ).toBeInTheDocument();
    expect(getBookmarkTitles()).toEqual([archivedBookmark.title]);
    expect(screen.queryByText(activeBookmark.title)).not.toBeInTheDocument();
  });

  it('filters bookmarks by selected tag and updates the heading', async () => {
    const user = userEvent.setup();
    renderHomePage();

    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }));
    await user.click(
      screen.getByRole('checkbox', { name: 'Filter by React, 1 bookmarks' }),
    );

    expect(
      screen.getByRole('heading', { level: 3, name: /Bookmarks tagged:/ }),
    ).toHaveTextContent('React');
    expect(getBookmarkTitles()).toEqual([activeBookmark.title]);
  });

  it('clears search and tag filters when changing page', async () => {
    const user = userEvent.setup();
    renderHomePage();

    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }));
    await user.type(
      screen.getByRole('searchbox', { name: 'Search bookmarks by title' }),
      'react',
    );
    await user.click(
      screen.getByRole('checkbox', { name: 'Filter by React, 1 bookmarks' }),
    );
    await user.click(screen.getByRole('button', { name: 'View Archived bookmarks' }));
    await user.click(screen.getByRole('button', { name: 'View Home bookmarks' }));

    expect(screen.getByRole('heading', { level: 3, name: 'All bookmarks' })).toBeInTheDocument();
    expect(screen.getByRole('searchbox', { name: 'Search bookmarks by title' })).toHaveValue('');
    expect(getBookmarkTitles()).toHaveLength(2);
  });

  it('opens the add bookmark modal', async () => {
    const user = userEvent.setup();
    renderHomePage();

    await user.click(screen.getByRole('button', { name: /Add Bookmark/i }));

    expect(screen.getByText('Add a bookmark')).toBeInTheDocument();
  });

  it('sorts bookmarks by most viewed when selected', async () => {
    const user = userEvent.setup();
    renderHomePage();

    await user.click(screen.getByRole('button', { name: /Sort by/i }));
    await user.click(screen.getByRole('option', { name: 'Most viewed' }));

    expect(getBookmarkTitles()).toEqual([
      activeBookmark.title,
      secondActiveBookmark.title,
    ]);
  });

  it('lists pinned bookmarks before unpinned on the home page', () => {
    renderHomePage();

    const titles = getBookmarkTitles();
    expect(titles[0]).toBe(activeBookmark.title);
    expect(activeBookmark.pinned).toBe(true);
  });

  it('closes the sidebar from the close button', async () => {
    const user = userEvent.setup();
    renderHomePage();

    const sidebar = screen.getByRole('complementary', { name: 'Bookmark navigation' });

    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }));
    expect(sidebar).toHaveClass('open');

    await user.click(within(sidebar).getByRole('button', { name: 'Close navigation menu' }));
    expect(sidebar).not.toHaveClass('open');
  });
});
