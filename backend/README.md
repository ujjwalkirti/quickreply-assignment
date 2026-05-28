# Paper Tracker API

Express + MongoDB + JWT modular monolith.

## Local development

```bash
npm install
cp .env.example .env
# fill MONGODB_URI, generate JWT_SECRET:
# node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
npm run dev
```

API: `http://localhost:8000/api/v1`

## Endpoints

- `GET /api/v1/health` — public health/ping
- `POST /api/v1/auth/signup` — `{ email, password }`
- `POST /api/v1/auth/login` — `{ email, password }`
- `GET /api/v1/auth/me` — current user (Bearer)
- `GET /api/v1/papers` — list (Bearer); query: `stages`, `domains`, `impacts`, `dateRange`
- `POST /api/v1/papers` — create
- `PATCH /api/v1/papers/:id` — update
- `DELETE /api/v1/papers/:id` — delete
- `GET /api/v1/papers/analytics` — aggregations

## Deploying to Render (free tier)

1. Push the repo to GitHub.
2. Render dashboard → **New** → **Web Service** → connect your repo.
3. Root directory: `backend`
4. Build command: `npm install`
5. Start command: `npm start`
6. Environment variables:
   - `NODE_ENV=production`
   - `MONGODB_URI=<your Atlas connection string>`
   - `MONGODB_DB_NAME=paper_tracker`
   - `JWT_SECRET=<random 64-char hex>`
   - `JWT_EXPIRES_IN=7d`
   - `CORS_ORIGIN=https://<your-vercel-domain>` (update after Vercel deploy)
7. Deploy. Note the generated URL (e.g. `https://paper-tracker-api.onrender.com`).

Free tier sleeps after 15 minutes idle; the frontend's `BootGate` pings `/health` on load to wake it.
