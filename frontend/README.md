# Paper Tracker — Frontend

React 19 + Vite + Tailwind v4 + shadcn/ui + React Router + React Query + Recharts.

## Local development

```bash
npm install
cp .env.example .env.local
# set VITE_API_BASE_URL=http://localhost:8000/api/v1
npm run dev
```

App: `http://localhost:5173`

## Deploying to Vercel

1. Push the repo to GitHub.
2. Vercel dashboard → **Add New** → **Project** → import your repo.
3. Root directory: `frontend`
4. Framework preset: **Vite** (auto-detected)
5. Build command: `npm run build`
6. Output directory: `dist`
7. Environment variable:
   - `VITE_API_BASE_URL=https://<your-render-service>.onrender.com/api/v1`
8. Deploy. Note the URL (e.g. `https://paper-tracker.vercel.app`) and add it to the backend's `CORS_ORIGIN` env var on Render, then redeploy the backend.
