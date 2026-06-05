import { describe, expect, it } from 'vitest';
import {
  bookmarkToFormValues,
  formValuesToCreatePayload,
  validateBookmarkForm,
} from './bookmarkForm';
import { activeBookmark } from '@/test/fixtures/bookmarks';

describe('bookmarkForm', () => {
  it('maps edit bookmark to expanded URL in form values', () => {
    expect(bookmarkToFormValues(activeBookmark, 'edit').websiteUrl).toBe('https://www.react.dev');
  });

  it('validates required fields', () => {
    const errors = validateBookmarkForm({
      title: '',
      description: '',
      websiteUrl: '',
      tags: '',
    });

    expect(errors.title).toBeDefined();
    expect(errors.websiteUrl).toBeDefined();
    expect(errors.tags).toBeDefined();
  });

  it('stores compact host on create payload', () => {
    const payload = formValuesToCreatePayload({
      title: 'FM',
      description: 'Challenges',
      websiteUrl: 'https://www.frontendmentor.io',
      tags: 'Learning',
    });

    expect(payload.url).toBe('frontendmentor.io');
  });
});
