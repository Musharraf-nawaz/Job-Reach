# Job Search API

Tiny FastAPI service for **finding** and **reading** job listings.

- `GET /search?q=...&limit=5` — web search via [Jina Search](https://s.jina.ai/)
- `GET /read?url=...` — page text via [Jina Reader](https://r.jina.ai/)
- Does **not** auto-apply

## Local run

```powershell
cd job_search_api
python -m pip install -r requirements.txt
python -m uvicorn app:app --host 127.0.0.1 --port 8080
```

## Deploy (Render)

Connect this repo on [Render](https://render.com), set **Root Directory** to `job_search_api`, or use `render.yaml`.
