import { describe, expect, it, vi } from 'vitest';
import {
  copySafeBookmarkUrl,
  formatBookmarkUrlForInput,
  formatBookmarkUrlForStorage,
  getSafeVisitUrl,
} from './bookmarkUrl';

describe('formatBookmarkUrlForStorage', () => {
  it('strips protocol and www from full URLs', () => {
    expect(formatBookmarkUrlForStorage('https://www.frontendmentor.io ')).toBe('frontendmentor.io');
  });

  it('keeps host-only values unchanged', () => {
    expect(formatBookmarkUrlForStorage('frontendmentor.io')).toBe('frontendmentor.io');
  });
});

describe('formatBookmarkUrlForInput', () => {
  it('expands stored host to https://www. form', () => {
    expect(formatBookmarkUrlForInput('frontendmentor.io')).toBe('https://www.frontendmentor.io');
  });

  it('normalizes stored full URLs for editing', () => {
    expect(formatBookmarkUrlForInput('https://react.dev')).toBe('https://www.react.dev');
  });
});

describe('getSafeVisitUrl', () => {
  it('accepts full https URLs', () => {
    expect(getSafeVisitUrl('https://react.dev')).toBe('https://react.dev/');
  });

  it('adds https for host-only values', () => {
    expect(getSafeVisitUrl('frontendmentor.io')).toBe('https://frontendmentor.io/');
  });

  it('rejects javascript URLs', () => {
    expect(getSafeVisitUrl('javascript:alert(1)')).toBeNull();
  });

  it('rejects empty values', () => {
    expect(getSafeVisitUrl('   ')).toBeNull();
  });
});

describe('copySafeBookmarkUrl', () => {
  it('copies a validated URL to the clipboard', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });

    await expect(copySafeBookmarkUrl('https://react.dev')).resolves.toBe('copied');
    expect(writeText).toHaveBeenCalledWith('https://react.dev/');

    vi.unstubAllGlobals();
  });

  it('returns false for unsafe URLs', async () => {
    const writeText = vi.fn();
    vi.stubGlobal('navigator', { clipboard: { writeText } });

    await expect(copySafeBookmarkUrl('javascript:alert(1)')).resolves.toBe('invalid');
    expect(writeText).not.toHaveBeenCalled();

    vi.unstubAllGlobals();
  });
});
