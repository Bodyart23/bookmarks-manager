import type { CreateBookmarkPayload, UpdateBookmarkPayload } from '@/api/bookmarksApi';
import type { Bookmark } from '@/types/Bookmark';
import {
  formatBookmarkUrlForInput,
  formatBookmarkUrlForStorage,
  getSafeVisitUrl,
} from '@/lib/bookmarkUrl';

export type BookmarkFormValues = {
  title: string;
  description: string;
  websiteUrl: string;
  tags: string;
};

export type BookmarkFormField = keyof BookmarkFormValues;
export type BookmarkFormErrors = Partial<Record<BookmarkFormField, string>>;

export const EMPTY_BOOKMARK_FORM: BookmarkFormValues = {
  title: '',
  description: '',
  websiteUrl: '',
  tags: '',
};

export function bookmarkToFormValues(
  bookmark: Bookmark | undefined,
  mode: 'add' | 'edit',
): BookmarkFormValues {
  if (mode !== 'edit' || !bookmark) {
    return EMPTY_BOOKMARK_FORM;
  }

  return {
    title: bookmark.title,
    description: bookmark.description,
    websiteUrl: bookmark.url ? formatBookmarkUrlForInput(bookmark.url) : '',
    tags: bookmark.tags.join(', '),
  };
}

export function parseTagsInput(tags: string): string[] {
  return tags
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export function validateBookmarkForm(values: BookmarkFormValues): BookmarkFormErrors {
  const errors: BookmarkFormErrors = {};
  const storedUrl = formatBookmarkUrlForStorage(values.websiteUrl);

  if (!values.title.trim()) {
    errors.title = 'Title required';
  }
  if (!values.description.trim()) {
    errors.description = 'Description required';
  }
  if (!storedUrl) {
    errors.websiteUrl = 'Website url required';
  } else if (!getSafeVisitUrl(storedUrl)) {
    errors.websiteUrl = 'Enter a valid http or https URL';
  }
  if (parseTagsInput(values.tags).length === 0) {
    errors.tags = 'Tags required';
  }

  return errors;
}

export function formValuesToCreatePayload(values: BookmarkFormValues): CreateBookmarkPayload {
  return {
    title: values.title.trim(),
    url: formatBookmarkUrlForStorage(values.websiteUrl),
    description: values.description.trim(),
    tags: parseTagsInput(values.tags),
    views: 0,
    time: 'Today',
    date: '01 May',
    timestamp: Date.now(),
    pinned: false,
    archived: false,
  };
}

export function formValuesToUpdatePayload(values: BookmarkFormValues): UpdateBookmarkPayload {
  return {
    title: values.title.trim(),
    url: formatBookmarkUrlForStorage(values.websiteUrl),
    description: values.description.trim(),
    tags: parseTagsInput(values.tags),
  };
}
