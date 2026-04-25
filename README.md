# FashionAI Marketplace (MERN)

This repo is organized by category for easier understanding:

```text
fashionai-marketplace-main/
├── frontend/   # React app (UI)
├── backend/    # Node + Express API
├── db/         # Database-related docs and seed snapshot
└── package.json  # Root workspace scripts
```

## Folder Guide

### `frontend/`
- React + Vite app (`.js/.jsx`)
- Main files:
  - `frontend/src/` (pages, components, context, services)
  - `frontend/vite.config.js`
  - `frontend/tailwind.config.js`
  - `frontend/.env`

### `backend/`
- Express API + auth + product + chat routes
- Main files:
  - `backend/src/index.js`
  - `backend/src/routes/`
  - `backend/src/services/`
  - `backend/.env`

### `db/`
- DB-focused references and artifacts
- Files:
  - `db/seed-products.json`
  - `db/README.md`

Runtime DB code used by the API is in:
- `backend/src/models/`
- `backend/src/config/db.js`
- `backend/src/data/seedProducts.js`

## Environment Setup

```bash
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env
```

Default values:
- Frontend API: `http://localhost:5000/api`
- Backend API: `http://localhost:5000`
- MongoDB: `mongodb://127.0.0.1:27017/fashionai_marketplace`

## Install

From repo root:

```bash
npm install
npm run install:all
```

## Run (from root)

```bash
npm run dev
```

This starts:
- Frontend: `http://localhost:8080`
- Backend: `http://localhost:5000`

## Useful Commands (from root)

```bash
npm run build
npm run test
npm run lint
npm run seed:backend
npm run start:backend
```
