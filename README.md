# Kushal Kumar Potta: portfolio site

A plain portfolio: who I am, what I built, and how each result was measured.
No backend, no API keys, nothing to configure. Fully static.

## Pages

- `index.html`: intro, BreakProof, experience, other projects, about, education, publications, contact.
- `project-breakproof.html`: BreakProof write-up with results, what failed and the inference engine.
- `project-estately.html`, `project-lob-engine.html`: project write-ups.
- `case-study-migration.html`, `case-study-hierarchy.html`: JPMorgan work; the second has a live demo.
- `styles.css`, `theme.js`: the design (dark by default, with a light switch).
- `banner.js`: the original banner artwork, drawn on a canvas.
- `resume.pdf`: web copy of the resume, without a phone number.
- `photo.jpg` (optional): a square photo here appears beside the name on the homepage.

## Deploy steps (GitHub Pages)

This is still a fully static site, multiple HTML files work with GitHub Pages with zero
configuration:

1. `github.com/PottaKushal/ask-kushal` → **Settings** → **Pages**.
2. Source: **Deploy from a branch** → branch `main`, folder `/ (root)` → **Save**.
3. Your live URL (e.g. `kushalpotta.com`) updates automatically on every push to `main`.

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

`experience-*.html` are the pages behind each entry in the homepage timeline.
- `skyline.js`: the pixel skyline on the Penn page.
