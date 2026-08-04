# Job Reach

Tiny job finder: **FastAPI on Render** + **Vite UI on Vercel**.

- Search jobs (DuckDuckGo)
- Read postings (Jina Reader)
- Does **not** auto-apply

| | Live URL |
|---|---|
| **UI (Vercel)** | https://job-reach-ten.vercel.app |
| **API (Render)** | https://job-reach.onrender.com |
| **Repo** | https://github.com/Musharraf-nawaz/Job-Reach |

## Local

```powershell
cd job_search_api
pip install -r requirements.txt
python -m uvicorn app:app --host 127.0.0.1 --port 8080

cd ..\job_search_web
npm install
npm run dev
```

## Deploy

### 1) Render (API) — already live

https://job-reach.onrender.com

Health: `/health` · Docs: `/docs`

### 2) Vercel (UI) — already live

https://job-reach-ten.vercel.app

Wired to the Render API via `VITE_API_URL=https://job-reach.onrender.com`.

**Re-deploy / new project (if needed)**

1. https://vercel.com/new → Import `Musharraf-nawaz/Job-Reach`
2. **Root Directory:** `job_search_web`
3. Env: `VITE_API_URL` = `https://job-reach.onrender.com` (no trailing slash)
4. Deploy

```powershell
cd job_search_web
npm install
npx vercel login
npx vercel --prod
```
