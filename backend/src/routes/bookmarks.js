import { Router } from 'express';
import {
  createBookmark,
  deleteBookmark,
  getAllBookmarks,
  getBookmarkById,
  toggleBookmarkArchived,
  toggleBookmarkPinned,
  updateBookmark,
} from '../store/bookmarkStore.js';

const router = Router();

function parseId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}


function parseBoolean(value) {
  if (value === undefined || value === null) return false;
  return String(value).toLowerCase() === 'true';
}

router.get('/', async (req, res, next) => {
  try {
    const isArchived = parseBoolean(req.query.isArchived);
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.max(1, parseInt(req.query.limit, 10) || 10);

    const bookmarks = await getAllBookmarks();
    const filtered = isArchived
        ? bookmarks.filter((b) => b.archived)
        : bookmarks.filter((b) => !b.archived);
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const result = filtered.slice(startIndex, endIndex);

    res.json(
      {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
        data: result,
      }
    );
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ message: 'Invalid bookmark id' });

    const bookmark = await getBookmarkById(id);
    if (!bookmark) return res.status(404).json({ message: 'Bookmark not found' });

    res.json(bookmark);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { title, url, description, tags } = req.body;
    if (!title || !url || !description || !tags?.length) {
      return res.status(400).json({ message: 'title, url, description, and tags are required' });
    }

    const bookmark = await createBookmark(req.body);
    res.status(201).json(bookmark);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ message: 'Invalid bookmark id' });

    const bookmark = await updateBookmark(id, req.body);
    if (!bookmark) return res.status(404).json({ message: 'Bookmark not found' });

    res.json(bookmark);
  } catch (error) {
    next(error);
  }
});

router.patch('/:id/pinned', async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ message: 'Invalid bookmark id' });

    const bookmark = await toggleBookmarkPinned(id);
    if (!bookmark) return res.status(404).json({ message: 'Bookmark not found' });

    res.json(bookmark);
  } catch (error) {
    next(error);
  }
});

router.patch('/:id/archived', async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ message: 'Invalid bookmark id' });

    const bookmark = await toggleBookmarkArchived(id);
    if (!bookmark) return res.status(404).json({ message: 'Bookmark not found' });

    res.json(bookmark);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ message: 'Invalid bookmark id' });

    const deleted = await deleteBookmark(id);
    if (!deleted) return res.status(404).json({ message: 'Bookmark not found' });

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
