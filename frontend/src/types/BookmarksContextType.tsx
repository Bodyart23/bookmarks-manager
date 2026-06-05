import type { CreateBookmarkPayload, UpdateBookmarkPayload } from '@/api/bookmarksApi';
import type { Bookmark } from './Bookmark';

export type BookmarksContextType = {
  bookmarks: Bookmark[];
  loading: boolean;
  loadingMore: boolean;
  hasMore: boolean;
  error: string | null;
  reloadBookmarks: (isArchived: boolean) => Promise<void>;
  loadMoreBookmarks: () => Promise<void>;
  addItem: (item: CreateBookmarkPayload) => Promise<Bookmark>;
  updateItem: (id: number, updatedFields: UpdateBookmarkPayload) => Promise<Bookmark>;
  deleteItem: (id: number) => Promise<void>;
  togglePinned: (id: number) => Promise<Bookmark>;
  toggleArchived: (id: number) => Promise<Bookmark>;
};
