# ExtensionSwap — Free File Converter

Free, client-side file converter. Convert JPG, PNG, WebP, HEIC, TIFF, PDF,
CSV, JSON and audio in your browser — no upload, no sign-up, max 50 MB per file.

View your app in AI Studio: https://ai.studio/apps/8eee78af-4d99-460f-8870-fb8fe3515b1b

## Run locally

Prerequisites: Node.js

1. Install dependencies: `npm install`
2. Run the app: `npm run dev`
3. Build for production: `npm run build` (output in `dist/`)

Deploy `dist/` to Vercel or Netlify (free tier is fine — there is no server).

## What was fixed (25 Nov 2026)

**Fake conversions removed** — these used to return a different format with a
renamed extension, which misleads users:
- AVIF / HEIC target → was a WebP file named `.avif` / `.heic` — removed
- MP3 / WebM target → was a WAV file named `.mp3` / `.webm` — removed
- GIF target → was a PNG named `.gif` — removed
- PNG → SVG → was a PNG embedded in an `.svg` file, not a vector — removed
- PDF → TXT → was binary garbage — removed

**PDF fixed:** PDF to JPG/PNG now renders **all pages** (up to 20).
One page = one image; several pages = one ZIP with one image per page.

**Fake login removed:** there is no account system and no Pro plan in this
build. Any email used to "log in" as Pro — that whole modal is deleted.

**Limits:** max 50 MB per file, with a clear on-screen warning instead of a
frozen tab. Unused dependencies (`@google/genai`, `express`, `dotenv`) removed.

## Earning: SEO + AdSense

- 12 SEO landing pages in `public/`: `/heic-to-jpg.html`, `/png-to-webp.html`,
  `/jpg-to-pdf.html`, `/pdf-to-jpg.html`, `/csv-to-json.html`, etc. Each has its
  own title, description, canonical URL and How-To content, and links to the
  converter with `?tool=heic-to-jpg` (the app shows a banner for that tool).
- `public/robots.txt`, `public/sitemap.xml`, JSON-LD (WebApplication + FAQ)
  and an on-page FAQ section in the app.
- Privacy Policy, Terms, About and Contact pages in `public/` — required for
  AdSense approval.   `https://extensionswap.online/` with your real email and domain before launch.**
- AdSense slots are wired in `src/App.tsx` via `src/components/AdSlot.tsx`
  (hero leaderboard + after-guide). They render **nothing** until
  `VITE_ADSENSE_CLIENT` is set. Full steps: see `ADSENSE_SETUP.md`.

## Honest limits (do not re-add these silently)

- No real AVIF / HEIC / MP3 / vector-SVG export in-browser. That needs a
  server encoder (e.g. ffmpeg.wasm or a small API) — roadmap, not a rename.
- No DOCX / XLSX / video conversion yet. Those are the highest-traffic
  additions to build next.

## Articles (added 25 Nov 2026)

9 SEO article pages in `public/`, each 500-700 words with JSON-LD Article schema, plus an index at `public/articles.html` (also added to `public/sitemap.xml`):
- `jpg-guide.html` — JPG Guide
- `png-guide.html` — PNG Guide
- `pdf-guide.html` — PDF Guide
- `heic-guide.html` — HEIC Guide
- `webp-guide.html` — WebP Guide
- `csv-json-guide.html` — CSV to JSON Guide
- `tiff-guide.html` — TIFF Guide
- `svg-guide.html` — SVG Guide
- `audio-guide.html` — Audio Guide: MP3 vs WAV
