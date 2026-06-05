# Bookmark Manager

React frontend and Node.js REST API for managing bookmarks.

## Project structure

```
bookmark-manager/
├── frontend/   # React + Vite UI
├── backend/    # Express REST API
└── README.md
```

## Prerequisites

- Node.js 18+

## Getting started

Run both apps from this folder (`bookmark-manager`).

### 1. Backend API

```bash
cd backend
npm install
npm run dev
```

API runs at `http://localhost:3001`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

UI runs at `http://localhost:5173` and proxies `/api` to the backend.

## API endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/bookmarks` | List all bookmarks |
| GET | `/api/bookmarks/:id` | Get one bookmark |
| POST | `/api/bookmarks` | Create bookmark |
| PUT | `/api/bookmarks/:id` | Update bookmark |
| PATCH | `/api/bookmarks/:id/pinned` | Toggle pinned |
| PATCH | `/api/bookmarks/:id/archived` | Toggle archived |
| DELETE | `/api/bookmarks/:id` | Delete bookmark |
| GET | `/api/health` | Health check |

Bookmark data is persisted in `backend/src/data/bookmarks.json` (created from seed data on first run).

## Production

Set `VITE_API_URL` in the frontend to your deployed API base (e.g. `https://api.example.com/api`), build with `npm run build`, and run the backend with `npm start`.
