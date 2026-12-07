# AURA — Frontend and Backend

This repository contains the AURA React frontend and Express/Prisma backend. The intended hosted setup is GitHub Pages (frontend) + Render (Express API) + TiDB Cloud (MySQL-compatible database).

## Project structure

- `frontend/` — React, TypeScript, Vite application.
- `backend/` — Express API, Prisma schema, migrations, and authentication routes.
- `render.yaml` — Render Blueprint for the backend service.
- `.github/workflows/main.yml` — GitHub Pages frontend deployment.

## Important security rules

- Never commit `.env`, database passwords, API keys, or JWT secrets.
- The uploaded development `.env` is intentionally not included in this cleaned package.
- If credentials were previously committed or shared, rotate the TiDB password and JWT secret before deployment.
- `VITE_API_URL` is public frontend configuration, not a secret. Never put `DATABASE_URL` or `JWT_SECRET` in frontend variables.

## 1. Deploy the backend to Render

1. Push this repository to GitHub.
2. In Render, choose **New → Blueprint** and connect this repository, or create a Web Service using the settings below.
3. The backend service settings are:
   - Root Directory: `backend`
   - Build Command: `npm ci && npx prisma generate`
   - Start Command: `npm start`
   - Health Check Path: `/health`
4. Set these environment variables in Render:
   - `DATABASE_URL`: the TiDB Cloud connection string (keep private).
   - `JWT_SECRET`: a random private string of at least 32 characters.
   - `FRONTEND_URL`: `https://justinpenamante.github.io`
   - `NODE_ENV`: `production`
   - `NODE_VERSION`: `24.14.1`
5. Deploy. The service root should respond with `AURA Backend API is running!`; `/health` should return `{"status":"ok","service":"aura-backend"}`.

### Database migration warning

The repository includes an initial Prisma migration. Before running `npx prisma migrate deploy` against the shared TiDB database, confirm with the database owner whether this migration has already been applied and whether the existing tables match `backend/prisma/schema.prisma`. Do not reset, drop, or recreate the shared database. If it is a new empty database and the migration has not been applied, run `npx prisma migrate deploy` once from the backend environment after setting `DATABASE_URL`.

Also confirm TiDB Cloud network access permits connections from the backend host. Keep TLS/SSL enabled.

## 2. Connect GitHub Pages to the deployed backend

After Render deploys, copy the public backend URL, for example `https://aura-backend.onrender.com`. In GitHub, open:

**Settings → Secrets and variables → Actions → Variables → New repository variable**

Create this variable:

- Name: `VITE_API_URL`
- Value: your actual Render URL, without a trailing slash.

The GitHub Actions workflow checks that this variable exists, builds the frontend with it, and deploys `frontend/dist` to GitHub Pages. If it is missing, the workflow intentionally fails rather than publishing a site that calls each visitor's `localhost`.

The frontend is configured with React Router `basename="/AURA"` and a `404.html` fallback for direct links such as `/AURA/login`.

## 3. Local development

Backend:

```bash
cd backend
cp .env.example .env
npm ci
npx prisma generate
npm run dev
```

Frontend in a second terminal:

```bash
cd frontend
cp .env.example .env
npm ci
npm run dev
```

For local development, the frontend `.env` points to `http://localhost:5001`. The production API URL is supplied by the GitHub Actions repository variable.

## Current application scope

The integrated authentication flow currently supports teacher registration, teacher login, and current-session validation. Student self-registration is not enabled. The schema includes users, classes, sections, enrollments, and attendance records. Other workspace pages still contain sample/local state and are not yet fully connected to database-backed APIs.
