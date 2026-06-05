import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { authenticateToken } from './middleware/auth.js';
import authRouter from './routes/auth.js';
import bookmarksRouter from './routes/bookmarks.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRouter);
app.use('/api/bookmarks', authenticateToken, bookmarksRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Bookmark API listening on http://localhost:${PORT}`);
});
