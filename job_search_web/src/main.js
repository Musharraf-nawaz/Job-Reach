const API_BASE = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8080").replace(/\/$/, "");

const form = document.getElementById("search-form");
const input = document.getElementById("q");
const btn = document.getElementById("search-btn");
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");
const dialog = document.getElementById("reader");
const readerTitle = document.getElementById("reader-title");
const readerBody = document.getElementById("reader-body");

function setStatus(msg, isError = false) {
  statusEl.textContent = msg;
  statusEl.classList.toggle("error", isError);
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function readJob(url, title) {
  setStatus("Reading posting…");
  try {
    const res = await fetch(`${API_BASE}/read?url=${encodeURIComponent(url)}`);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || `Read failed (${res.status})`);
    readerTitle.textContent = title || "Job details";
    readerBody.textContent = data.content || "(empty)";
    dialog.showModal();
    setStatus("");
  } catch (err) {
    setStatus(err.message || "Could not read page", true);
  }
}

function renderResults(items) {
  resultsEl.innerHTML = "";
  if (!items.length) {
    setStatus("No results. Try a broader query.");
    return;
  }

  for (const item of items) {
    const title = item.title || "Untitled";
    const url = item.url || "";
    const snippet = item.snippet || "";
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h2>${url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(title)}</a>` : escapeHtml(title)}</h2>
      ${snippet ? `<p>${escapeHtml(snippet)}</p>` : ""}
      <div class="actions">
        ${url ? `<button type="button" class="primary" data-read>Read posting</button>` : ""}
        ${url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">Open link</a>` : ""}
      </div>
    `;
    const readBtn = card.querySelector("[data-read]");
    if (readBtn) {
      readBtn.addEventListener("click", () => readJob(url, title));
    }
    resultsEl.appendChild(card);
  }
  setStatus(`${items.length} result${items.length === 1 ? "" : "s"}`);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const q = input.value.trim();
  if (!q) return;

  btn.disabled = true;
  resultsEl.innerHTML = "";
  setStatus("Searching…");

  try {
    const res = await fetch(
      `${API_BASE}/search?q=${encodeURIComponent(q)}&limit=8`,
    );
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || `Search failed (${res.status})`);
    renderResults(Array.isArray(data.results) ? data.results : []);
  } catch (err) {
    setStatus(err.message || "Search failed", true);
  } finally {
    btn.disabled = false;
  }
});

// Quick connectivity hint on load
fetch(`${API_BASE}/health`)
  .then((r) => r.json())
  .then((d) => {
    if (d.status === "ok") setStatus("Ready — search for a role.");
    else setStatus("API is up but degraded.", true);
  })
  .catch(() =>
    setStatus(`Cannot reach API at ${API_BASE}. Start the backend or set VITE_API_URL.`, true),
  );
