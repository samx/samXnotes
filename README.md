# samX notes

A dependency-light, mobile-friendly engineering notes website with original demo content. Inspired by the navigation and study interactions of IITM Code Vistara, not a copy of its source, branding or content.

## Run locally
Open the folder in VS Code and open `index.html` using Live Server, or run `python -m http.server 8000` in the folder and visit `http://localhost:8000`.

## Publish free
Create a GitHub repository (e.g. `samx-notes`) and upload the contents of this folder, not the enclosing folder. Import it in Vercel, select Other as framework preset, leave Build Command blank and use the repository root as output (no build step). Deploy. GitHub Pages is another option: Settings > Pages > Deploy from a branch > main > / (root).

## Add your own content
Open Studio. Add subject, add unit, select New chapter, edit the JSON and save. Optional images can be uploaded directly (stored as base64), or placed in `assets/` and referenced as `assets/filename.png`. For formulas use LaTeX without surrounding dollar signs in `formula`. To publish, export `content.js`, replace the repository file and commit/push. Export JSON for backups. Existing browser-local edits take precedence over the published content; after publishing, use a fresh browser or clear the site's `samx:content` localStorage entry to see the published content. Do not clear all localStorage if you want to preserve bookmarks and progress.

Example question format: `{"question":"...","options":["A","B"],"answer":0,"explanation":"..."}`. `answer` is zero-based. Chapter text is plain text (newlines supported); code, diagrams, tables, formulas and examples have separate fields. English/Hinglish toggles apply to main text, summary and translated solution fields; headings, tips and quiz text are shared.

No database, account login, server grading, or cross-device sync is included. Studio and reading progress are stored locally. Google Fonts and MathJax are loaded from public CDNs, so full typesetting requires internet. Demo subjects and units are illustrative, not an official syllabus. This version focuses on the notes section rather than the reference site's separate timed exam portal.
