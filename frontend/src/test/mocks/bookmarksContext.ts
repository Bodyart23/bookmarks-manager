import { vi } from 'vitest';
import type { BookmarksContextType } from '@/types/BookmarksContextType';
import { activeBookmark } from '@/test/fixtures/bookmarks';

export function createBookmarksContext(
  overrides: Partial<BookmarksContextType> = {},
): BookmarksContextType {
  return {
    bookmarks: [],
    loading: false,
    loadingMore: false,
    hasMore: false,
    error: null,
    reloadBookmarks: vi.fn().mockResolvedValue(undefined),
    loadMoreBookmarks: vi.fn().mockResolvedValue(undefined),
    addItem: vi.fn().mockResolvedValue(activeBookmark),
    updateItem: vi.fn().mockResolvedValue(activeBookmark),
    deleteItem: vi.fn().mockResolvedValue(undefined),
    togglePinned: vi.fn().mockResolvedValue(activeBookmark),
    toggleArchived: vi.fn().mockResolvedValue(activeBookmark),
    ...overrides,
  };
}
