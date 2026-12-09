// Shared pdf.js worker setup — imported for its side effect, BEFORE any
// getDocument() call. Must be a static top-level import in imageConverter.ts
// (the only file that calls getDocument) and in pdfRenderer.ts.
//
// Why this exists: pdfjs-dist v6 (installed 6.5.438, package.json ^6.3.289)
// requires GlobalWorkerOptions.workerSrc to be set in the browser — there is
// no default outside Node.js, so an unset workerSrc throws:
//   'No "GlobalWorkerOptions.workerSrc" specified.'
// The old code set workerSrc in pdfRenderer.ts only, pointing at a CDN
// pdf.js 4.10.38 worker — wrong version for v6 AND blocked by the site's
// CSP (script-src has no CDN allowlist; a cross-origin workerSrc also makes pdf.js
// build a blob: wrapper, which CSP blocks too). And convertPdfToImages in
// imageConverter.ts called getDocument() BEFORE importing pdfRenderer, so
// the assignment never ran on the multi-page path at all.
//
// Fix: bundle the worker LOCALLY with Vite (?url). The worker file is
// emitted into dist/assets and served same-origin, so CSP script-src
// 'self' allows it and no CDN is involved.
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

if (typeof window !== 'undefined') {
  pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
}
