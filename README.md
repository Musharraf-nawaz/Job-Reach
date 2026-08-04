# Job Reach

Tiny job finder: **FastAPI on Render** + **Vite UI on Netlify**.

- Search jobs (DuckDuckGo)
- Read postings (Jina Reader)
- Does **not** auto-apply

Repo: https://github.com/Musharraf-nawaz/Job-Reach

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

### 1) Render (API)

1. Open: https://dashboard.render.com/select-repo?type=web
2. Connect `Musharraf-nawaz/Job-Reach`
3. Settings:
   - **Root Directory:** `job_search_api`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn app:app --host 0.0.0.0 --port $PORT`
   - **Health Check Path:** `/health`
4. Deploy → copy the URL (e.g. `https://job-search-api-xxxx.onrender.com`)

Or use Blueprint: New → Blueprint → this repo (`render.yaml`).

### 2) Netlify (UI)

1. Open: https://app.netlify.com/start/deploy?repository=https://github.com/Musharraf-nawaz/Job-Reach
2. Settings:
   - **Base directory:** `job_search_web`
   - **Build command:** `npm run build`
   - **Publish directory:** `job_search_web/dist`
3. Env var: `VITE_API_URL` = your Render URL (no trailing slash)
4. Deploy

After both are live, open the Netlify site and search.
