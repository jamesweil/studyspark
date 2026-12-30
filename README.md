# StudySpark — Middle School Study Hub

Self-contained multi-language web service for Grades 6–8 (**English**, **简体中文**, **Español**) featuring 24 illustrated lessons, subject quick-reference cheat sheets, 36 interactive flashcards, a 36-question practice quiz engine, a focus timer, a homework checklist, and a light/dark theme toggle.

Zero external runtime dependencies — works both as a **static site** (`public/`) and as a **containerized Node.js web service** (`server.js`).

## Run Locally

```bash
npm start
# Listening on http://0.0.0.0:8080
# Health check: http://127.0.0.1:8080/health
```

## Run with Docker

```bash
docker build -t studyspark .
docker run -p 8080:8080 studyspark
```

## Deploy Publicly

- **GitHub Pages (free, static):** Push this repository to GitHub and serve the `public/` folder via GitHub Pages.
- **Netlify / Cloudflare Pages (free, static):** Set publish directory to `public` (no build command needed).
- **Render / Railway / Fly.io / Google Cloud Run (web service):** Point directly to this folder — uses `npm start` or the included `Dockerfile`, binds `0.0.0.0:$PORT`, and exposes `/health`.
