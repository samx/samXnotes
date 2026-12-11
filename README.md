# samX notes — MDU first-year revision edition

Static, mobile-friendly notes app (HTML/CSS/JS). 9 first-year subjects, 36 units, 72 chapter groups. The first-year catalogue uses samXstudy's nine subjects; it does not imply that every branch takes all nine in semester one. See `sources.html` for scope and PYQ provenance.

## Run and deploy

1. Extract this ZIP. Open the folder containing `index.html` in VS Code.
2. Use Live Server, or run `python -m http.server 8000` in the folder and visit `http://localhost:8000`.
3. Push the folder's files (not the ZIP itself) to the root of a new GitHub repository. On Vercel choose Other/static, no build command, root output directory `.`. No API key or database is needed. MathJax loads from a CDN.

## Content and updates

- `content.js`: library loaded by the app. `content-backup.json`: equivalent JSON, importable through Notes Studio.
- `assets/`: original SVG teaching diagrams. `sources.html`: syllabus and PYQ provenance and limitations.
- Summary is the default on a fresh browser; switch to Full notes and English/Hinglish. Questions/technical labels are mostly English; explanations are bilingual. Worked solutions, memory aids, text memes and diagrams are rendered by the reader.
- Studio changes are saved locally in the browser; export content.js and commit it to publish. Studio is not a secure admin panel. Local storage keys are versioned for the new library; previous local edits are not automatically migrated. Export old edits from v1 if you need them.
- Deploying content updates does not replace a locally edited v2 library; export any local changes first, then clear only the samx:content-v2 localStorage entry to load the deployed version.

## Academic quality and limitations

Aligned at unit level to MDU H-Scheme and repository subject list; coverage is compact and grouped, not a full verified textbook. Source library contains OCR drafts; PYQ examples are adapted, not guaranteed verbatim or verified against scans. Some numerical values are newly created and labeled accordingly. IoT examples are original. No guarantee of error-free content; validate all notes against official syllabus and instructor guidance. UHV first four modules only plus an ethics overview. Some formulas and graphics are schematic. Practical workshop/science notes are conceptual, not operating instructions. No copyrighted memes or reference website content copied. All jokes are original text.
