# Kushal Kumar Potta: portfolio site

An impact-led portfolio: a bold homepage that leads with numbers, deep-dive project pages, and live demos.
No backend, no API keys, nothing to configure. Fully static.

## Pages

- `index.html`: homepage with a hero and stat strip, four featured projects, a grid of smaller projects, an
  experience and education timeline, skills, and contact.
- `case-study-migration.html`: the JPMorgan cost-center migration, AI chatbot, Confluence RAG assistant and
  infra work (AWS ECS, Airflow/EMR, S3, GBIQ/CBCMP, PII masking).
- `case-study-hierarchy.html`: the Financial Sponsors ownership-hierarchy tool, with a live, click-to-edit
  recreation of the interaction pattern.
- `project-lob-engine.html`: the C++20 matching engine, with measured throughput, latency and testing.
- `project-estately.html`: the Bengaluru home-buying site, with the price, sentiment and retrieval results.
- `hierarchy.js`: the interactive demo logic (pure SVG and vanilla JS). All company names and values in it are
  intentionally fictional; see the comment at the top of the file before changing them.
- `styles.css`: the whole design system.

## Deploy steps (GitHub Pages)

This is still a fully static site, multiple HTML files work with GitHub Pages with zero
configuration:

1. `github.com/PottaKushal/ask-kushal` → **Settings** → **Pages**.
2. Source: **Deploy from a branch** → branch `main`, folder `/ (root)` → **Save**.
3. Your live URL (e.g. `pottakushal.github.io/ask-kushal`) updates automatically on every push to `main`.

## Testing locally

```bash
cd ask-kushal
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Check `index.html` and each project page, and click into the hierarchy demo.

## Updating content later

- **Homepage copy, stats, project cards**: edit `index.html` directly.
- **Case study narrative**: edit the relevant `case-study-*.html` file: each follows a Problem → What I
  built → Impact structure; keep that shape when you add detail.
- **Colors/type/spacing**: everything lives in the `:root` variables at the top of `styles.css`.
- **Hierarchy demo data**: `hierarchy.js`, the `tree` object near the top. Keep names obviously fictional.
