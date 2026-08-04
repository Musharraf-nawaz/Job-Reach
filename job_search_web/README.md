# Job Reach (web)

Tiny Vite frontend for the Job Search API.

**Live:** https://job-reach-ten.vercel.app  
**API:** https://job-reach.onrender.com

## Local

```powershell
# Terminal 1 — API (or use https://job-reach.onrender.com)
cd ..\job_search_api
python -m uvicorn app:app --host 127.0.0.1 --port 8080

# Terminal 2 — UI
cd ..\job_search_web
npm install
npm run dev
```

Production builds use `.env.production` → `VITE_API_URL=https://job-reach.onrender.com`.

## Deploy (Vercel)

Root directory: `job_search_web`  
Build: `npm run build`  
Output: `dist`  
Env: `VITE_API_URL=https://job-reach.onrender.com`
