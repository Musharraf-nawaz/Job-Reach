# Job Reach

Tiny job finder: **FastAPI on Render** + **Vite UI on Vercel**.

- Search jobs (DuckDuckGo)
- Read postings (Jina Reader)
- Does **not** auto-apply

Repo: https://github.com/Musharraf-nawaz/Job-Reach  
API (live): https://job-reach.onrender.com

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

### 2) Vercel (UI)

**Option A — Dashboard (easiest)**

1. Open: https://vercel.com/new/clone?repository-url=https://github.com/Musharraf-nawaz/Job-Reach&root-directory=job_search_web
2. Or: https://vercel.com/new → Import `Musharraf-nawaz/Job-Reach`
3. Set **Root Directory** to `job_search_web`
4. Env var: `VITE_API_URL` = `https://job-reach.onrender.com` (no trailing slash)
5. Deploy

**Option B — CLI**

```powershell
cd job_search_web
npm install
npx vercel login
npx vercel --prod -e VITE_API_URL=https://job-reach.onrender.com
```

After deploy, open the Vercel URL and search.
