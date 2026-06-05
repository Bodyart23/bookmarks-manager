import { useState, useMemo, useEffect, useCallback, useRef, type ReactNode } from 'react';
import { BookmarkContext } from './BookmarkContext';
import { useAuth } from '@/hooks/useAuth';
import * as bookmarksApi from '@/api/bookmarksApi';
import type { CreateBookmarkPayload, UpdateBookmarkPayload } from '@/api/bookmarksApi';
import type { Bookmark } from '@/types/Bookmark';

type BookmarksProviderProps = {
  children: ReactNode;
};

function getErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}

function assertBookmark(bookmark: Bookmark | null, action: string): Bookmark {
  if (!bookmark) {
    throw new Error(`Failed to ${action} bookmark`);
  }
  return bookmark;
}

export function BookmarksProvider({ children }: BookmarksProviderProps) {
  const { isAuthenticated } = useAuth();
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const isArchivedRef = useRef(false);

  const hasMore = page < totalPages;

  const loadBookmarks = useCallback(async (isArchived: boolean, pageNum: number, append: boolean) => {
    if (append) {
      setLoadingMore(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const response = await bookmarksApi.fetchBookmarks({ isArchived, page: pageNum });
      isArchivedRef.current = isArchived;
      setBookmarks((prev) => (append ? [...prev, ...response.data] : response.data));
      setPage(response.page);
      setTotalPages(response.totalPages);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load bookmarks'));
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  const reloadBookmarks = useCallback(
    (isArchived: boolean) => loadBookmarks(isArchived, 1, false),
    [loadBookmarks],
  );

  const loadMoreBookmarks = useCallback(async () => {
    if (loading || loadingMore || page >= totalPages) {
      return;
    }
    await loadBookmarks(isArchivedRef.current, page + 1, true);
  }, [loading, loadingMore, page, totalPages, loadBookmarks]);

  useEffect(() => {
    if (!isAuthenticated) {
      setBookmarks([]);
      setLoading(false);
      setLoadingMore(false);
      setError(null);
      setPage(1);
      setTotalPages(1);
      return;
    }

    reloadBookmarks(false);
  }, [isAuthenticated, reloadBookmarks]);

  const addItem = useCallback(async (item: CreateBookmarkPayload): Promise<Bookmark> => {
    const created = assertBookmark(await bookmarksApi.createBookmark(item), 'create');
    if (!created.archived && !isArchivedRef.current) {
      setBookmarks((prev) => [...prev, created]);
    }
    return created;
  }, []);

  const updateItem = useCallback(
    async (id: number, updatedFields: UpdateBookmarkPayload): Promise<Bookmark> => {
      const updated = assertBookmark(await bookmarksApi.updateBookmark(id, updatedFields), 'update');
      setBookmarks((prev) => prev.map((item) => (item.id === id ? updated : item)));
      return updated;
    },
    [],
  );

  const deleteItem = useCallback(async (id: number): Promise<void> => {
    await bookmarksApi.deleteBookmark(id);
    setBookmarks((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const togglePinned = useCallback(async (id: number): Promise<Bookmark> => {
    const updated = assertBookmark(await bookmarksApi.togglePinned(id), 'update');
    setBookmarks((prev) => prev.map((item) => (item.id === id ? updated : item)));
    return updated;
  }, []);

  const toggleArchived = useCallback(async (id: number): Promise<Bookmark> => {
    const updated = assertBookmark(await bookmarksApi.toggleArchived(id), 'update');
    setBookmarks((prev) =>
      prev
        .map((item) => (item.id === id ? updated : item))
        .filter((item) =>
          isArchivedRef.current ? item.archived : !item.archived,
        ),
    );
    return updated;
  }, []);

  const value = useMemo(
    () => ({
      bookmarks,
      loading,
      loadingMore,
      hasMore,
      error,
      reloadBookmarks,
      loadMoreBookmarks,
      addItem,
      updateItem,
      deleteItem,
      togglePinned,
      toggleArchived,
    }),
    [
      bookmarks,
      loading,
      loadingMore,
      hasMore,
      error,
      reloadBookmarks,
      loadMoreBookmarks,
      addItem,
      updateItem,
      deleteItem,
      togglePinned,
      toggleArchived,
    ],
  );

  return <BookmarkContext.Provider value={value}>{children}</BookmarkContext.Provider>;
}
