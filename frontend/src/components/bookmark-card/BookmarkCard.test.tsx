import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import BookmarkCard from './BookmarkCard';
import { useBookmarks } from '@/hooks/useBookmarks';
import { activeBookmark } from '@/test/fixtures/bookmarks';
import { createBookmarksContext } from '@/test/mocks/bookmarksContext';

vi.mock('@/hooks/useBookmarks');
vi.mock('@/context/ToastProvider', () => ({
  useToast: () => ({ showToast: vi.fn() }),
}));

const mockUseBookmarks = vi.mocked(useBookmarks);

describe('BookmarkCard', () => {
  beforeEach(() => {
    mockUseBookmarks.mockReturnValue(createBookmarksContext());
  });

  it('renders bookmark details', () => {
    render(<BookmarkCard bookmark={activeBookmark} />);

    expect(
      screen.getByRole('article', {
        name: `${activeBookmark.title}, ${activeBookmark.url}`,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(activeBookmark.description)).toBeInTheDocument();
    expect(screen.getByText('Learning')).toBeInTheDocument();
  });

  it('pins the bookmark from the actions menu', async () => {
    const user = userEvent.setup();
    const togglePinned = vi.fn().mockResolvedValue(activeBookmark);
    mockUseBookmarks.mockReturnValue(
      createBookmarksContext({
        togglePinned,
      }),
    );

    const unpinned = { ...activeBookmark, id: 4, pinned: false };
    render(<BookmarkCard bookmark={unpinned} />);

    await user.click(screen.getByRole('img', { name: 'More actions' }));
    await user.click(screen.getByText('Pin'));

    expect(togglePinned).toHaveBeenCalledWith(unpinned.id);
  });

  it('opens the edit modal from the actions menu', async () => {
    const user = userEvent.setup();
    render(<BookmarkCard bookmark={activeBookmark} />);

    await user.click(screen.getByRole('img', { name: 'More actions' }));
    await user.click(screen.getByText('Edit'));

    expect(screen.getByText('Edit bookmark')).toBeInTheDocument();
  });

  it('opens a validated URL from the actions menu', async () => {
    const user = userEvent.setup();
    const openSpy = vi.spyOn(window, 'open').mockReturnValue({} as Window);

    render(<BookmarkCard bookmark={activeBookmark} />);

    await user.click(screen.getByRole('img', { name: 'More actions' }));
    await user.click(screen.getByText('Visit'));

    expect(openSpy).toHaveBeenCalledWith(
      'https://react.dev/',
      '_blank',
      'noopener,noreferrer',
    );

    openSpy.mockRestore();
  });

  it('copies a validated URL from the actions menu', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });

    render(<BookmarkCard bookmark={activeBookmark} />);

    await user.click(screen.getByRole('img', { name: 'More actions' }));
    await user.click(screen.getByText('Copy URL'));

    expect(writeText).toHaveBeenCalledWith('https://react.dev/');

    vi.unstubAllGlobals();
  });
});
