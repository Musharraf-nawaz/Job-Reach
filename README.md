# Job Reach

Tiny job finder: FastAPI on Render + Vite UI on Netlify.

- Search jobs (DuckDuckGo)
- Read postings (Jina Reader)
- Does **not** auto-apply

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

**Render:** New Web Service → this repo → Root Directory job_search_api (or Blueprint ender.yaml).

**Netlify:** New site → base job_search_web, build 
pm run build, publish dist, env VITE_API_URL=https://YOUR-RENDER-URL.
