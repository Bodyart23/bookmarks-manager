function parseHttpUrl(raw: string): URL | null {
  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }

  try {
    const url = new URL(trimmed.includes('://') ? trimmed : `https://${trimmed}`);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return null;
    }
    return url;
  } catch {
    return null;
  }
}

function parseBookmarkUrlHost(raw: string): string | null {
  const url = parseHttpUrl(raw);
  return url ? url.hostname.replace(/^www\./i, '').toLowerCase() : null;
}

/** Compact host for storage/display on cards, e.g. frontendmentor.io */
export function formatBookmarkUrlForStorage(raw: string): string {
  const host = parseBookmarkUrlHost(raw);
  return host ?? raw.trim();
}

/** Full URL for the add/edit form, e.g. https://www.frontendmentor.io */
export function formatBookmarkUrlForInput(stored: string): string {
  const trimmed = stored.trim();
  if (!trimmed) {
    return '';
  }

  const host = parseBookmarkUrlHost(trimmed) ?? trimmed.replace(/^www\./i, '').toLowerCase();
  return `https://www.${host}`;
}

export function getSafeVisitUrl(raw: string): string | null {
  return parseHttpUrl(raw)?.href ?? null;
}

export type CopyUrlResult = 'copied' | 'invalid' | 'failed';

export async function copySafeBookmarkUrl(raw: string): Promise<CopyUrlResult> {
  const href = getSafeVisitUrl(raw);
  if (!href) {
    return 'invalid';
  }

  try {
    await navigator.clipboard.writeText(href);
    return 'copied';
  } catch {
    return 'failed';
  }
}
