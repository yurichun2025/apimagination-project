
# Project 2: APImagination — Full Stack DeCal

This repository implements a minimal full‑stack app that **meets the assignment requirements**:

- React + Vite + TypeScript (Frontend)
- React Router (multiple pages)
- `useState` + `useEffect` hooks
- Axios calling an **HTTPS external API** (PokéAPI) via **Express proxy**
- Express.js backend
- **SQLite** database (via better‑sqlite3) for Favorites
- Clear separation of frontend and backend with a dev proxy

## Quick Start

### 1) Backend
```bash
cd server
npm install
npm run start
# Server starts at http://localhost:5174
```

### 2) Frontend
```bash
cd client
npm install
npm run dev
# Vite dev server at http://localhost:5173
# API requests to /api/* are proxied to http://localhost:5174
```

## Features

- **Search Page**: Look up Pokémon by name (e.g., `pikachu`, `bulbasaur`). Data is fetched from the external **PokéAPI** through our Express server (`/api/pokemon/:name`).  
- **Favorites Page**: Save/remove favorites in a local **SQLite** DB (`data.db`).  
- **Home Page**: Brief overview and navigation.

## Submission Notes

- Do **NOT** commit `node_modules/` (already in `.gitignore`).
- Do **NOT** commit secrets (no API key is needed for PokéAPI).
- Submit your **GitHub repo link** for Implementation and bring the app to **OH** for checkoff.
- For the Design part, include/submit your **Figma** hifi mockups + simple system diagram.

## File Tree

```
apimagination/
├── client/               # React + Vite + TS
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.js
│   └── src/
│       ├── api.ts
│       ├── main.tsx
│       ├── components/
│       │   └── PokemonCard.tsx
│       └── pages/
│           ├── App.tsx
│           ├── Home.tsx
│           ├── Search.tsx
│           └── Favorites.tsx
└── server/               # Express + SQLite (better‑sqlite3)
    ├── index.js
    ├── package.json
    └── .gitignore
```

## System Design (Brief)

**Frontend** (Vite React TS) → **Axios** → `/api/*`  
**Backend** (Express) → External **PokéAPI** + **SQLite** for favorites

- `/api/pokemon/:name` → fetch + normalize Pokémon details
- `/api/favorites` (GET, POST) → list/add favorites
- `/api/favorites/:name` (DELETE) → remove favorite

## Notes

- Keep the servers running in two terminals during development.
- If port conflicts occur, update `PORT` in `server/index.js` and `proxy` target in `client/vite.config.js`.
