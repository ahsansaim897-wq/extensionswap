import * as pdfjsLib from 'pdfjs-dist';
// Worker is configured in pdfWorkerSetup.ts (locally bundled worker,
// same-origin, CSP-safe) — imported here too so this module works
// standalone if ever imported without imageConverter.ts.
import './pdfWorkerSetup';

export async function renderPdfToCanvas(file: File | Blob, pageNumber = 1): Promise<HTMLCanvasElement> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;
  const page = await pdf.getPage(Math.min(pageNumber, pdf.numPages));

  const viewport = page.getViewport({ scale: 2.0 }); // 2x for sharp rendering
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Could not create canvas context for PDF rendering');

  canvas.height = viewport.height;
  canvas.width = viewport.width;

  await page.render({
    canvas: canvas,
    canvasContext: context,
    viewport: viewport,
  }).promise;

  return canvas;
}
