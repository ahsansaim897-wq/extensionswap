import * as pdfjsLib from 'pdfjs-dist';
// Worker is configured in pdfWorkerSetup.ts (locally bundled worker,
// same-origin, CSP-safe) — imported here too so this module works
// standalone if ever imported without imageConverter.ts.
import './pdfWorkerSetup';

type PdfDocument = Awaited<ReturnType<typeof pdfjsLib.getDocument>['promise']>;

// Pages render at 2x for sharp output, but the canvas is capped so a
// pathological page (e.g. a tall design-export page of 1536x8306 pt, which
// at 2x would need a 3072x16612 canvas — beyond browser canvas limits)
// scales down to a safe size instead of stalling silently with no error.
// Normal pages are unaffected: A4/A3/A2/A1 at 2x all stay under both caps
// and render exactly as before. The area cap matches iOS Safari's canvas
// limit, so capped pages also convert on phones.
const PDF_RENDER_SCALE = 2.0;
const MAX_CANVAS_DIMENSION = 8192;
const MAX_CANVAS_AREA = 16_777_216; // 4096 x 4096

// Generous watchdogs: opening/rendering a capped page takes seconds, so if
// either ever exceeds this the conversion fails with a visible error
// instead of leaving the Convert spinner running forever.
const OPEN_TIMEOUT_MS = 120_000;
const RENDER_TIMEOUT_MS = 120_000;

export function pdfRenderScale(pageWidthPt: number, pageHeightPt: number): number {
  let scale = PDF_RENDER_SCALE;
  const longestSide = Math.max(pageWidthPt, pageHeightPt);
  if (longestSide * scale > MAX_CANVAS_DIMENSION) {
    scale = MAX_CANVAS_DIMENSION / longestSide;
  }
  if (pageWidthPt * pageHeightPt * scale * scale > MAX_CANVAS_AREA) {
    scale = Math.sqrt(MAX_CANVAS_AREA / (pageWidthPt * pageHeightPt));
  }
  return scale;
}

export function withTimeout<T>(promise: Promise<T>, ms: number, message: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(message)), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

const PASSWORD_ERROR =
  'This PDF is password-protected, so it cannot be converted here. Remove the password first, then try again.';

function friendlyPdfError(err: any): Error {
  if (err?.name === 'PasswordException') return new Error(PASSWORD_ERROR);
  if (err?.name === 'InvalidPDFException' || err?.name === 'MissingPDFException') {
    return new Error('This PDF file appears to be damaged or is not a valid PDF.');
  }
  return err instanceof Error ? err : new Error('This PDF could not be opened.');
}

// Open a PDF once so all pages render from the same document (previously
// the file was re-read and re-parsed for every page). Password-protected
// and damaged PDFs fail with a clear, visible error.
export async function openPdf(
  file: File | Blob
): Promise<{ pdf: PdfDocument; destroy: () => Promise<void> }> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  try {
    const pdf = await withTimeout(
      new Promise<PdfDocument>((resolve, reject) => {
        loadingTask.onPassword = () => reject(new Error(PASSWORD_ERROR));
        loadingTask.promise.then(resolve, reject);
      }),
      OPEN_TIMEOUT_MS,
      'Opening this PDF took too long. It may be damaged or too complex to convert in the browser.'
    );
    return { pdf, destroy: () => loadingTask.destroy() };
  } catch (err) {
    await loadingTask.destroy().catch(() => {});
    throw friendlyPdfError(err);
  }
}

export async function renderPdfPageToCanvas(
  pdf: PdfDocument,
  pageNumber: number
): Promise<HTMLCanvasElement> {
  const page = await pdf.getPage(Math.min(pageNumber, pdf.numPages));
  try {
    const baseViewport = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({
      scale: pdfRenderScale(baseViewport.width, baseViewport.height),
    });
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Could not create canvas context for PDF rendering');

    const renderTask = page.render({
      canvas: canvas,
      canvasContext: context,
      viewport: viewport,
    });
    try {
      await withTimeout(
        renderTask.promise,
        RENDER_TIMEOUT_MS,
        'Rendering this PDF page took too long. The page may be too complex to convert in the browser.'
      );
    } catch (err) {
      renderTask.cancel();
      throw err;
    }
    return canvas;
  } finally {
    page.cleanup();
  }
}

export async function renderPdfToCanvas(file: File | Blob, pageNumber = 1): Promise<HTMLCanvasElement> {
  const { pdf, destroy } = await openPdf(file);
  try {
    return await renderPdfPageToCanvas(pdf, pageNumber);
  } finally {
    await destroy().catch(() => {});
  }
}
