# Job Reach (web)

Tiny Vite frontend for the Job Search API.

## Local

```powershell
# Terminal 1 — API
cd ..\job_search_api
python -m uvicorn app:app --host 127.0.0.1 --port 8080

# Terminal 2 — UI
cd ..\job_search_web
npm install
npm run dev
```

## Build for Netlify

Set env `VITE_API_URL` to your Render API URL (e.g. `https://job-search-api.onrender.com`).

```powershell
npm run build
```

Netlify: base dir `job_search_web`, build `npm run build`, publish `dist`.
