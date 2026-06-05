import { request } from '@/api/apiClient';
import type { Bookmark } from '@/types/Bookmark';
import type { BookmarksPaginationResp } from '@/types/BookmarksPaginationResp';

export type CreateBookmarkPayload = Omit<Bookmark, 'id'>;
export type UpdateBookmarkPayload = Partial<Omit<Bookmark, 'id'>>;

export const BOOKMARKS_PAGE_SIZE = 10;

export type FetchBookmarksParams = {
  isArchived: boolean;
  page?: number;
  limit?: number;
};

const EMPTY_BOOKMARKS_PAGE: BookmarksPaginationResp = {
  page: 1,
  limit: BOOKMARKS_PAGE_SIZE,
  total: 0,
  totalPages: 0,
  data: [],
};

export async function fetchBookmarks({
  isArchived,
  page = 1,
  limit = BOOKMARKS_PAGE_SIZE,
}: FetchBookmarksParams): Promise<BookmarksPaginationResp> {
  const data = await request<BookmarksPaginationResp>('/bookmarks', {
    params: { isArchived, page, limit },
  });
  return data ?? EMPTY_BOOKMARKS_PAGE;
}

export function fetchBookmark(id: number): Promise<Bookmark | null> {
  return request<Bookmark>(`/bookmarks/${id}`);
}

export function createBookmark(bookmark: CreateBookmarkPayload): Promise<Bookmark | null> {
  return request<Bookmark>('/bookmarks', {
    method: 'POST',
    data: bookmark,
  });
}

export function updateBookmark(
  id: number,
  updates: UpdateBookmarkPayload,
): Promise<Bookmark | null> {
  return request<Bookmark>(`/bookmarks/${id}`, {
    method: 'PUT',
    data: updates,
  });
}

export function deleteBookmark(id: number): Promise<null> {
  return request<null>(`/bookmarks/${id}`, { method: 'DELETE' });
}

export function togglePinned(id: number): Promise<Bookmark | null> {
  return request<Bookmark>(`/bookmarks/${id}/pinned`, { method: 'PATCH' });
}

export function toggleArchived(id: number): Promise<Bookmark | null> {
  return request<Bookmark>(`/bookmarks/${id}/archived`, { method: 'PATCH' });
}
