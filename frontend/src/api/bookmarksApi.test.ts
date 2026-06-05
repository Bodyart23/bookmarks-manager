import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { activeBookmark, mockBookmarks } from '@/test/fixtures/bookmarks';

const { requestMock } = vi.hoisted(() => ({
  requestMock: vi.fn(),
}));

vi.mock('axios', async (importOriginal) => {
  const actual = await importOriginal<typeof import('axios')>();
  return {
    default: {
      ...actual.default,
      create: vi.fn(() => ({
        request: requestMock,
        interceptors: {
          request: { use: vi.fn(), eject: vi.fn() },
          response: { use: vi.fn(), eject: vi.fn() },
        },
      })),
      isAxiosError: actual.default.isAxiosError,
    },
    isAxiosError: actual.isAxiosError,
  };
});

import {
  createBookmark,
  deleteBookmark,
  fetchBookmark,
  fetchBookmarks,
  toggleArchived,
  togglePinned,
  updateBookmark,
  type CreateBookmarkPayload,
} from './bookmarksApi';

function mockAxiosResponse({
  status = 200,
  data = {},
}: {
  status?: number;
  data?: unknown;
}) {
  return { status, data, headers: {}, config: {}, statusText: 'OK' };
}

function mockAxiosError({
  status = 500,
  data = {},
}: {
  status?: number;
  data?: unknown;
}) {
  return {
    isAxiosError: true,
    message: 'Request failed',
    response: {
      status,
      data,
      headers: {},
      config: {},
      statusText: 'Error',
    },
  };
}

describe('bookmarksApi', () => {
  beforeEach(() => {
    requestMock.mockReset();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('fetchBookmarks', () => {
    it('fetches all bookmarks from the API', async () => {
      const paginatedResponse = {
        page: 1,
        limit: 10,
        total: mockBookmarks.length,
        totalPages: 1,
        data: mockBookmarks,
      };
      requestMock.mockResolvedValue(mockAxiosResponse({ data: paginatedResponse }));

      const result = await fetchBookmarks({ isArchived: false, page: 2, limit: 5 });

      expect(requestMock).toHaveBeenCalledWith({
        url: '/bookmarks',
        params: { isArchived: false, page: 2, limit: 5 },
      });
      expect(result).toEqual(paginatedResponse);
    });

    it('returns an empty page when the response body is null', async () => {
      requestMock.mockResolvedValue(mockAxiosResponse({ status: 204, data: null }));

      await expect(fetchBookmarks({ isArchived: true })).resolves.toEqual({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
        data: [],
      });
    });
  });

  describe('fetchBookmark', () => {
    it('fetches a single bookmark by id', async () => {
      requestMock.mockResolvedValue(mockAxiosResponse({ data: activeBookmark }));

      const result = await fetchBookmark(activeBookmark.id);

      expect(requestMock).toHaveBeenCalledWith({ url: `/bookmarks/${activeBookmark.id}` });
      expect(result).toEqual(activeBookmark);
    });
  });

  describe('createBookmark', () => {
    it('posts a new bookmark and returns the created record', async () => {
      const payload: CreateBookmarkPayload = {
        title: activeBookmark.title,
        url: activeBookmark.url,
        description: activeBookmark.description,
        tags: activeBookmark.tags,
        views: activeBookmark.views,
        time: activeBookmark.time,
        date: activeBookmark.date,
        timestamp: activeBookmark.timestamp,
        pinned: activeBookmark.pinned,
        archived: activeBookmark.archived,
      };

      requestMock.mockResolvedValue(mockAxiosResponse({ status: 201, data: activeBookmark }));

      const result = await createBookmark(payload);

      expect(requestMock).toHaveBeenCalledWith({
        url: '/bookmarks',
        method: 'POST',
        data: payload,
      });
      expect(result).toEqual(activeBookmark);
    });
  });

  describe('updateBookmark', () => {
    it('puts updates for an existing bookmark', async () => {
      const updates = { title: 'Updated title' };
      const updatedBookmark = { ...activeBookmark, ...updates };

      requestMock.mockResolvedValue(mockAxiosResponse({ data: updatedBookmark }));

      const result = await updateBookmark(activeBookmark.id, updates);

      expect(requestMock).toHaveBeenCalledWith({
        url: `/bookmarks/${activeBookmark.id}`,
        method: 'PUT',
        data: updates,
      });
      expect(result).toEqual(updatedBookmark);
    });
  });

  describe('deleteBookmark', () => {
    it('sends a delete request and returns null', async () => {
      requestMock.mockResolvedValue(mockAxiosResponse({ status: 204, data: null }));

      const result = await deleteBookmark(activeBookmark.id);

      expect(requestMock).toHaveBeenCalledWith({
        url: `/bookmarks/${activeBookmark.id}`,
        method: 'DELETE',
      });
      expect(result).toBeNull();
    });
  });

  describe('togglePinned', () => {
    it('patches the pinned state', async () => {
      const toggled = { ...activeBookmark, pinned: false };
      requestMock.mockResolvedValue(mockAxiosResponse({ data: toggled }));

      const result = await togglePinned(activeBookmark.id);

      expect(requestMock).toHaveBeenCalledWith({
        url: `/bookmarks/${activeBookmark.id}/pinned`,
        method: 'PATCH',
      });
      expect(result).toEqual(toggled);
    });
  });

  describe('toggleArchived', () => {
    it('patches the archived state', async () => {
      const toggled = { ...activeBookmark, archived: true };
      requestMock.mockResolvedValue(mockAxiosResponse({ data: toggled }));

      const result = await toggleArchived(activeBookmark.id);

      expect(requestMock).toHaveBeenCalledWith({
        url: `/bookmarks/${activeBookmark.id}/archived`,
        method: 'PATCH',
      });
      expect(result).toEqual(toggled);
    });
  });

  describe('request error handling', () => {
    it('throws an error with the API message when the request fails', async () => {
      requestMock.mockRejectedValue(
        mockAxiosError({
          status: 404,
          data: { message: 'Bookmark not found' },
        }),
      );

      await expect(fetchBookmark(999)).rejects.toThrow('Bookmark not found');
    });

    it('throws a fallback error when the API response has no message', async () => {
      requestMock.mockRejectedValue(
        mockAxiosError({
          status: 500,
          data: {},
        }),
      );

      await expect(fetchBookmarks({ isArchived: false })).rejects.toThrow('Request failed (500)');
    });

    it('throws a fallback error when the error body is not valid JSON', async () => {
      requestMock.mockRejectedValue(
        mockAxiosError({
          status: 502,
          data: 'Bad Gateway',
        }),
      );

      await expect(fetchBookmarks({ isArchived: false })).rejects.toThrow('Request failed (502)');
    });
  });
});
