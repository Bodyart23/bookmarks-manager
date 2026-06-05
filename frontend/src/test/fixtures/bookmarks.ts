import type { Bookmark } from '@/types/Bookmark';

export const activeBookmark: Bookmark = {
  id: 1,
  title: 'React Documentation',
  url: 'https://react.dev',
  description: 'Official React docs',
  tags: ['Learning', 'React'],
  views: 120,
  time: 'Today',
  date: '01 May',
  timestamp: 2_000,
  pinned: true,
  archived: false,
};

export const secondActiveBookmark: Bookmark = {
  id: 2,
  title: 'TypeScript Handbook',
  url: 'https://typescriptlang.org',
  description: 'TS language guide',
  tags: ['Learning'],
  views: 80,
  time: 'Yesterday',
  date: '30 Apr',
  timestamp: 1_000,
  pinned: false,
  archived: false,
};

export const archivedBookmark: Bookmark = {
  id: 3,
  title: 'Retired Design Tool',
  url: 'https://example.com',
  description: 'No longer used',
  tags: ['Design'],
  views: 10,
  time: 'Last week',
  date: '20 Apr',
  timestamp: 500,
  pinned: false,
  archived: true,
};

export const mockBookmarks: Bookmark[] = [
  activeBookmark,
  secondActiveBookmark,
  archivedBookmark,
];
