import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initialBookmarks } from '../data/initialBookmarks.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, '../data/bookmarks.json');

async function ensureDataFile() {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify(initialBookmarks, null, 2), 'utf-8');
  }
}

async function readBookmarks() {
  await ensureDataFile();
  const raw = await fs.readFile(DATA_FILE, 'utf-8');
  return JSON.parse(raw);
}

async function writeBookmarks(bookmarks) {
  await fs.writeFile(DATA_FILE, JSON.stringify(bookmarks, null, 2), 'utf-8');
}

function nextId(bookmarks) {
  const maxId = bookmarks.reduce((max, item) => Math.max(max, item.id), 0);
  return maxId + 1;
}

export async function getAllBookmarks() {
  return readBookmarks();
}

export async function getBookmarkById(id) {
  const bookmarks = await readBookmarks();
  return bookmarks.find((item) => item.id === id) ?? null;
}

export async function createBookmark(payload) {
  const bookmarks = await readBookmarks();
  const bookmark = {
    id: nextId(bookmarks),
    title: payload.title,
    url: payload.url,
    description: payload.description,
    tags: payload.tags ?? [],
    views: payload.views ?? 0,
    time: payload.time ?? 'Today',
    date: payload.date ?? '01 May',
    pinned: payload.pinned ?? false,
    archived: payload.archived ?? false,
    timestamp: payload.timestamp ?? Date.now(),
  };
  bookmarks.push(bookmark);
  await writeBookmarks(bookmarks);
  return bookmark;
}

export async function updateBookmark(id, updates) {
  const bookmarks = await readBookmarks();
  const index = bookmarks.findIndex((item) => item.id === id);
  if (index === -1) return null;

  bookmarks[index] = { ...bookmarks[index], ...updates, id };
  await writeBookmarks(bookmarks);
  return bookmarks[index];
}

export async function deleteBookmark(id) {
  const bookmarks = await readBookmarks();
  const index = bookmarks.findIndex((item) => item.id === id);
  if (index === -1) return false;

  bookmarks.splice(index, 1);
  await writeBookmarks(bookmarks);
  return true;
}

export async function toggleBookmarkPinned(id) {
  const bookmark = await getBookmarkById(id);
  if (!bookmark) return null;
  return updateBookmark(id, { pinned: !bookmark.pinned });
}

export async function toggleBookmarkArchived(id) {
  const bookmark = await getBookmarkById(id);
  if (!bookmark) return null;
  return updateBookmark(id, { archived: !bookmark.archived });
}
