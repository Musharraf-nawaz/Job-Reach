"""Tiny job-search API: DuckDuckGo search + Jina Reader."""

from __future__ import annotations

import os
from typing import Any
from urllib.parse import quote, urlparse

import requests
from ddgs import DDGS
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Job Search API",
    description="Find and read job listings. Does not auto-apply.",
    version="0.3.0",
)

_cors = os.getenv("CORS_ORIGINS", "*").strip()
_origins = [o.strip() for o in _cors.split(",") if o.strip()] if _cors != "*" else ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

JINA_TIMEOUT = 45
JINA_READER = "https://r.jina.ai/"


def _validate_http_url(url: str) -> str:
    parsed = urlparse(url.strip())
    if parsed.scheme not in ("http", "https"):
        raise HTTPException(status_code=400, detail="URL must start with http:// or https://")
    if not parsed.netloc:
        raise HTTPException(status_code=400, detail="URL is missing a host")
    return url.strip()


@app.get("/")
def root() -> dict[str, str]:
    return {"service": "job-search-api", "docs": "/docs", "health": "/health"}


@app.get("/health")
def health() -> dict[str, Any]:
    return {
        "status": "ok",
        "checks": {
            "search": {"available": True, "provider": "duckduckgo"},
            "jina_reader": {"available": True, "endpoint": JINA_READER},
        },
    }


@app.get("/search")
def search(
    q: str = Query(..., min_length=1, description="Search query"),
    limit: int = Query(5, ge=1, le=20, description="Max results"),
) -> dict[str, Any]:
    """Web search via DuckDuckGo (no API key)."""
    try:
        with DDGS() as ddgs:
            raw = list(ddgs.text(q, max_results=limit))
    except Exception as exc:  # noqa: BLE001 - surface upstream errors cleanly
        raise HTTPException(status_code=502, detail=f"Search failed: {exc}") from exc

    results = [
        {
            "title": item.get("title") or "Untitled",
            "url": item.get("href") or item.get("link") or "",
            "snippet": item.get("body") or item.get("description") or "",
        }
        for item in raw
        if item.get("href") or item.get("link")
    ]
    return {"query": q, "results": results}


@app.get("/read")
def read_page(url: str = Query(..., min_length=8, description="Page URL to read")) -> dict[str, Any]:
    """Read a page via Jina Reader (https://r.jina.ai/{url})."""
    clean = _validate_http_url(url)
    jina_url = JINA_READER + quote(clean, safe=":/?#[]@!$&'()*+,;=%")

    try:
        resp = requests.get(
            jina_url,
            timeout=JINA_TIMEOUT,
            headers={"Accept": "text/plain, text/markdown, */*"},
        )
        resp.raise_for_status()
    except requests.Timeout as exc:
        raise HTTPException(status_code=504, detail="Jina Reader timed out") from exc
    except requests.RequestException as exc:
        raise HTTPException(status_code=502, detail=f"Failed to read URL: {exc}") from exc

    return {"url": clean, "content": resp.text}


if __name__ == "__main__":
    import uvicorn

    port = int(os.getenv("PORT", "8080"))
    uvicorn.run("app:app", host="0.0.0.0", port=port, reload=False)
