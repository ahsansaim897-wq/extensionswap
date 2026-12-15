import { ConversionOptions, ConvertedResult } from '../../types';
import { jsPDF } from 'jspdf';
import JSZip from 'jszip';
// Configures the pdf.js worker (locally bundled, same-origin) before any
// getDocument() call — see pdfWorkerSetup.ts.
import './pdfWorkerSetup';
import * as UTIFModule from 'utif';
import heic2anyModule from 'heic2any';

// Resolve CJS / ESM module interoperability
const UTIF: typeof import('utif') = (UTIFModule as any).default || UTIFModule;
const heic2any: (options: any) => Promise<Blob | Blob[]> =
  (heic2anyModule as any).default || heic2anyModule;

// WebP is encoded at high quality (85%) and JPG at high quality (92%)
// instead of near-lossless (100%): visually identical, but typically
// 25–40% smaller for WebP and ~70% smaller for JPG. PNG stays lossless,
// so these caps apply to WebP and JPG only.
const WEBP_QUALITY = 0.85;
const JPG_QUALITY = 0.92;
// SVG renders are capped so huge vectors don't produce giant PNGs.
const SVG_MAX_LONGEST_SIDE = 2048;

// Helper to create an HTMLImageElement from a standard Blob/File
export function loadImageFromFile(file: File | Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image. It might be corrupted or in an unsupported sub-format.'));
    };
    img.src = url;
  });
}

// Unified image source loader: supports HEIC, TIFF, PDF, Base64, SVG, and all standard formats
export async function loadImageSource(
  file: File | Blob,
  extension: string
): Promise<{ source: CanvasImageSource; width: number; height: number }> {
  const ext = extension.toLowerCase();

  // 1. HEIC / HEIF (Apple iPhone photos)
  if (ext === 'heic' || ext === 'heif' || (file instanceof File && file.type.includes('heic'))) {
    try {
      const converted = await heic2any({
        blob: file,
        toType: 'image/png',
        quality: 0.95,
      });
      const pngBlob = Array.isArray(converted) ? converted[0] : converted;
      const img = await loadImageFromFile(pngBlob);
      return { source: img, width: img.naturalWidth || img.width, height: img.naturalHeight || img.height };
    } catch (err: any) {
      throw new Error(`Failed to decode HEIC image: ${err?.message || 'Unsupported HEIC format'}`);
    }
  }

  // 2. TIFF / TIF (Tagged Image File Format)
  if (ext === 'tiff' || ext === 'tif' || (file instanceof File && file.type.includes('tiff'))) {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const ifds = UTIF.decode(arrayBuffer);
      if (!ifds || ifds.length === 0) {
        throw new Error('Invalid or unreadable TIFF file structure.');
      }
      UTIF.decodeImage(arrayBuffer, ifds[0]);
      const rgba = UTIF.toRGBA8(ifds[0]);
      const canvas = document.createElement('canvas');
      canvas.width = ifds[0].width;
      canvas.height = ifds[0].height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Could not get canvas context for TIFF decoding');
      const imgData = new ImageData(new Uint8ClampedArray(rgba.buffer), ifds[0].width, ifds[0].height);
      ctx.putImageData(imgData, 0, 0);
      return { source: canvas, width: ifds[0].width, height: ifds[0].height };
    } catch (err: any) {
      throw new Error(`Failed to decode TIFF image: ${err?.message || 'TIFF compression unsupported'}`);
    }
  }

  // 3. PDF (First page rendered to high-resolution canvas)
  if (ext === 'pdf' || (file instanceof File && file.type === 'application/pdf')) {
    try {
      const { renderPdfToCanvas } = await import('./pdfRenderer');
      const pdfCanvas = await renderPdfToCanvas(file);
      return { source: pdfCanvas, width: pdfCanvas.width, height: pdfCanvas.height };
    } catch (err: any) {
      throw new Error(`Failed to render PDF page: ${err?.message || 'PDF could not be parsed'}`);
    }
  }

  // 4. Base64 Data URL or raw base64 text file
  if (ext === 'base64' || ext === 'txt') {
    const text = (await file.text()).trim();
    if (text.startsWith('data:image/')) {
      const img = new Image();
      await new Promise((res, rej) => {
        img.onload = () => res(null);
        img.onerror = () => rej(new Error('Invalid Base64 Data URI image'));
        img.src = text;
      });
      return { source: img, width: img.naturalWidth || img.width, height: img.naturalHeight || img.height };
    } else if (text.length > 50 && !text.includes(' ') && !text.includes('\n')) {
      const img = new Image();
      await new Promise((res, rej) => {
        img.onload = () => res(null);
        img.onerror = () => rej(new Error('Invalid raw Base64 string'));
        img.src = `data:image/png;base64,${text}`;
      });
      return { source: img, width: img.naturalWidth || img.width, height: img.naturalHeight || img.height };
    }
  }

  // 5. Standard raster & vector images (JPG, PNG, WEBP, GIF, SVG, BMP, AVIF, ICO)
  const img = await loadImageFromFile(file);
  return { source: img, width: img.naturalWidth || img.width, height: img.naturalHeight || img.height };
}

// Convert an ImageData to a Windows BMP 24-bit Blob
export function imageDataToBmp(imageData: ImageData): Blob {
  const width = imageData.width;
  const height = imageData.height;
  const data = imageData.data;

  const rowSize = Math.floor((24 * width + 31) / 32) * 4;
  const pixelArraySize = rowSize * height;
  const fileHeaderSize = 14;
  const infoHeaderSize = 40;
  const fileSize = fileHeaderSize + infoHeaderSize + pixelArraySize;

  const buffer = new ArrayBuffer(fileSize);
  const view = new DataView(buffer);

  // Bitmap File Header (14 bytes)
  view.setUint16(0, 0x424d, false); // "BM" in ASCII
  view.setUint32(2, fileSize, true);
  view.setUint16(6, 0, true);
  view.setUint16(8, 0, true);
  view.setUint32(10, fileHeaderSize + infoHeaderSize, true);

  // DIB Header (BITMAPINFOHEADER - 40 bytes)
  view.setUint32(14, infoHeaderSize, true);
  view.setInt32(18, width, true);
  view.setInt32(22, height, true);
  view.setUint16(26, 1, true);
  view.setUint16(28, 24, true);
  view.setUint32(30, 0, true);
  view.setUint32(34, pixelArraySize, true);
  view.setInt32(38, 2835, true);
  view.setInt32(42, 2835, true);
  view.setUint32(46, 0, true);
  view.setUint32(50, 0, true);

  // Pixel array (bottom-to-top, BGR order)
  let pos = fileHeaderSize + infoHeaderSize;
  const padding = rowSize - width * 3;

  for (let y = height - 1; y >= 0; y--) {
    for (let x = 0; x < width; x++) {
      const srcIndex = (y * width + x) * 4;
      view.setUint8(pos++, data[srcIndex + 2]); // Blue
      view.setUint8(pos++, data[srcIndex + 1]); // Green
      view.setUint8(pos++, data[srcIndex]);     // Red
    }
    for (let p = 0; p < padding; p++) {
      view.setUint8(pos++, 0);
    }
  }

  return new Blob([buffer], { type: 'image/bmp' });
}

// Convert an image to standard Windows ICO format
export async function imageToIco(canvas: HTMLCanvasElement, size = 64): Promise<Blob> {
  const icoCanvas = document.createElement('canvas');
  icoCanvas.width = size;
  icoCanvas.height = size;
  const ctx = icoCanvas.getContext('2d');
  if (!ctx) throw new Error('Could not get canvas context');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(canvas, 0, 0, size, size);

  const pngBlob = await new Promise<Blob>((resolve, reject) => {
    icoCanvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Failed to create icon PNG data'))), 'image/png');
  });

  const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());
  const headerSize = 6;
  const dirEntrySize = 16;
  const totalSize = headerSize + dirEntrySize + pngBytes.length;

  const buffer = new ArrayBuffer(totalSize);
  const view = new DataView(buffer);

  view.setUint16(0, 0, true);
  view.setUint16(2, 1, true);
  view.setUint16(4, 1, true);

  const iconDim = size >= 256 ? 0 : size;
  view.setUint8(6, iconDim);
  view.setUint8(7, iconDim);
  view.setUint8(8, 0);
  view.setUint8(9, 0);
  view.setUint16(10, 1, true);
  view.setUint16(12, 32, true);
  view.setUint32(14, pngBytes.length, true);
  view.setUint32(18, headerSize + dirEntrySize, true);

  const destArray = new Uint8Array(buffer, headerSize + dirEntrySize);
  destArray.set(pngBytes);

  return new Blob([buffer], { type: 'image/x-icon' });
}


async function convertPdfToImages(
  file: File,
  baseName: string,
  ext: string,
  options: ConversionOptions,
  onProgress?: (page: number, total: number) => void
): Promise<ConvertedResult> {
  const { openPdf, renderPdfPageToCanvas, withTimeout } = await import('./pdfRenderer');
  const { pdf, destroy } = await openPdf(file);
  try {
    const total = Math.min(pdf.numPages, 20);
    const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : ext === 'webp' ? 'image/webp' : ext === 'bmp' ? 'image/bmp' : ext === 'tiff' ? 'image/tiff' : 'image/png';
    // Same quality caps as every other export path (JPG 92%, WebP 85%) —
    // this path previously encoded at quality 1.0, which is slower and
    // much larger for no visible gain.
    const quality =
      ext === 'jpg' || ext === 'jpeg'
        ? Math.min(options.imageQuality ?? 1.0, JPG_QUALITY)
        : ext === 'webp'
          ? Math.min(options.imageQuality ?? 1.0, WEBP_QUALITY)
          : options.imageQuality ?? 1.0;
    const blobs: { name: string; blob: Blob }[] = [];
    for (let i = 1; i <= total; i++) {
      onProgress?.(i, total);
      const canvas = await renderPdfPageToCanvas(pdf, i);
      try {
        const blob = await withTimeout(
          new Promise<Blob>((resolve, reject) => {
            if (ext === 'tiff') {
              const ctx = canvas.getContext('2d')!;
              const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
              const rgba = new Uint8Array(imgData.data.buffer);
              const buf = UTIF.encodeImage(rgba, canvas.width, canvas.height);
              resolve(new Blob([new Uint8Array(buf)], { type: 'image/tiff' }));
            } else if (ext === 'base64') {
              resolve(new Blob([canvas.toDataURL('image/png')], { type: 'text/plain' }));
            } else {
              canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('PDF page export failed'))), mime, quality);
            }
          }),
          120_000,
          `Converting page ${i} of this PDF took too long. The page may be too complex to convert in the browser.`
        );
        const pageExt = ext === 'base64' ? 'txt' : ext === 'jpeg' ? 'jpg' : ext;
        blobs.push({ name: `${baseName}-page-${i}.${pageExt}`, blob });
      } finally {
        // Release the canvas backing store promptly — 20 rendered pages
        // held at once can exhaust memory on smaller devices.
        canvas.width = 0;
        canvas.height = 0;
      }
    }
    if (blobs.length === 1) {
      return { blob: blobs[0].blob, dataUrl: URL.createObjectURL(blobs[0].blob), size: blobs[0].blob.size, filename: blobs[0].name, extension: ext, mimeType: mime };
    }
    const zip = new JSZip();
    blobs.forEach((b) => zip.file(b.name, b.blob));
    const zipBlob = await zip.generateAsync({ type: 'blob' });
    return { blob: zipBlob, size: zipBlob.size, filename: `${baseName}-${ext}.zip`, extension: 'zip', mimeType: 'application/zip' };
  } finally {
    await destroy().catch(() => {});
  }
}

export async function convertImage(
  file: File,
  targetExt: string,
  options: ConversionOptions,
  onProgress?: (page: number, total: number) => void
): Promise<ConvertedResult> {
  const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
  const sourceExt = (file.name.split('.').pop() || '').toLowerCase();
  const ext = targetExt.toLowerCase();
  if (['avif','gif','svg','heic','heif'].includes(ext)) {
    throw new Error(`.${ext} export is not honestly supported in-browser yet. Choose PNG, JPG, WebP, TIFF, BMP, ICO or PDF instead.`);
  }

  // PDF -> image: convert ALL pages (max 20). 1 page = single image, 2+ pages = ZIP.
  // Previously only page 1 was returned, silently dropping the rest.
  if (sourceExt === 'pdf' && ['png','jpg','jpeg','webp','base64','tiff','bmp'].includes(ext)) {
    return await convertPdfToImages(file, baseName, ext, options, onProgress);
  }

  // Load source image (handles HEIC, TIFF, PDF, SVG, Base64, JPG, PNG, WEBP, GIF, etc.)
  const { source, width: srcWidth, height: srcHeight } = await loadImageSource(file, sourceExt);

  let targetWidth = srcWidth;
  let targetHeight = srcHeight;

  // Custom resize options
  if (options.resizeWidth && options.resizeHeight) {
    targetWidth = options.resizeWidth;
    targetHeight = options.resizeHeight;
  } else if (options.resizeWidth) {
    const ratio = targetHeight / targetWidth;
    targetWidth = options.resizeWidth;
    targetHeight = Math.round(targetWidth * ratio);
  } else if (options.resizeHeight) {
    const ratio = targetWidth / targetHeight;
    targetHeight = options.resizeHeight;
    targetWidth = Math.round(targetHeight * ratio);
  }

  // SVG → PNG: cap the render size (longest side ≤ 2048px) unless the user
  // set explicit resize options, so large vectors don't produce huge PNGs.
  // Small SVGs are never upscaled.
  if (sourceExt === 'svg' && !options.resizeWidth && !options.resizeHeight) {
    const longestSide = Math.max(targetWidth, targetHeight);
    if (longestSide > SVG_MAX_LONGEST_SIDE) {
      const scale = SVG_MAX_LONGEST_SIDE / longestSide;
      targetWidth = Math.round(targetWidth * scale);
      targetHeight = Math.round(targetHeight * scale);
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  // Handle background color for formats that do not support transparency (JPG, JPEG, BMP, Base64-as-JPEG)
  if (ext === 'jpg' || ext === 'jpeg' || ext === 'bmp' || ext === 'base64' || ext === 'txt') {
    ctx.fillStyle = options.backgroundColor || '#ffffff';
    ctx.fillRect(0, 0, targetWidth, targetHeight);
  }

  // Draw image
  ctx.drawImage(source, 0, 0, targetWidth, targetHeight);

  // Grayscale filter if enabled
  if (options.grayscale) {
    const imgData = ctx.getImageData(0, 0, targetWidth, targetHeight);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const gray = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      d[i] = gray;
      d[i + 1] = gray;
      d[i + 2] = gray;
    }
    ctx.putImageData(imgData, 0, 0);
  }

  let finalBlob: Blob;
  let mimeType = 'image/png';
  let outFilename = `${baseName}.${ext}`;
  const quality = options.imageQuality ?? 1.0;

  // 1. PNG
  if (ext === 'png') {
    mimeType = 'image/png';
    // If user reduced PNG quality to optimize file size, adaptively quantize color levels to enhance DEFLATE compression
    if (quality < 0.98) {
      const imgData = ctx.getImageData(0, 0, targetWidth, targetHeight);
      const d = imgData.data;
      // Step size scales smoothly from 2 (at ~0.92 quality) up to 24 (at 0.10 quality)
      const step = Math.max(1, Math.round((1 - quality) * 24));
      if (step > 1) {
        for (let i = 0; i < d.length; i += 4) {
          // Keep transparent pixels intact
          if (d[i + 3] === 0) continue;
          d[i] = Math.min(255, Math.floor(d[i] / step) * step);
          d[i + 1] = Math.min(255, Math.floor(d[i + 1] / step) * step);
          d[i + 2] = Math.min(255, Math.floor(d[i + 2] / step) * step);
        }
        ctx.putImageData(imgData, 0, 0);
      }
    }
    finalBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('PNG export failed'))), 'image/png');
    });
  }
  // 2. JPG / JPEG — encoded at high quality (92%), never higher: at quality
  // 1.0 canvas JPEG is near-lossless, so a 1 MB HEIC photo became a ~13 MB
  // JPG. 92% looks the same and is typically ~70% smaller.
  else if (ext === 'jpg' || ext === 'jpeg') {
    mimeType = 'image/jpeg';
    finalBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('JPG export failed'))), 'image/jpeg', Math.min(quality, JPG_QUALITY));
    });
  }
  // 3. WEBP — encoded at high quality (85%), never higher: at quality 1.0
  // canvas WebP is near-lossless, so outputs were often as big as (or bigger
  // than) the source JPG. 85% looks the same and is typically 25–40% smaller.
  else if (ext === 'webp') {
    mimeType = 'image/webp';
    finalBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('WebP export failed'))), 'image/webp', Math.min(quality, WEBP_QUALITY));
    });
  }
  // 4. AVIF — REMOVED: browsers cannot honestly encode AVIF; a WebP file named .avif would mislead users.
  // 5. GIF — REMOVED: browsers cannot encode GIF from canvas; the old fallback returned a PNG named .gif.
  // 6. TIFF / TIF (Full native binary TIFF encoding via UTIF)
  else if (ext === 'tiff' || ext === 'tif') {
    mimeType = 'image/tiff';
    outFilename = `${baseName}.tiff`;
    const imgData = ctx.getImageData(0, 0, targetWidth, targetHeight);
    const rgba = new Uint8Array(imgData.data.buffer);
    const tiffBuffer = UTIF.encodeImage(rgba, targetWidth, targetHeight);
    finalBlob = new Blob([new Uint8Array(tiffBuffer)], { type: 'image/tiff' });
  }
  // 7. SVG — REMOVED: the old code embedded a PNG inside an .svg file; that is not a real vector conversion.
  // 8. PDF — the photo is embedded as a JPEG, capped at high quality (92%)
  // like JPG export: a full-quality embed made PDFs balloon the same way.
  else if (ext === 'pdf') {
    mimeType = 'application/pdf';
    const pdf = new jsPDF({
      orientation: targetWidth > targetHeight ? 'landscape' : 'portrait',
      unit: 'px',
      format: [targetWidth, targetHeight],
    });
    const imgData = canvas.toDataURL('image/jpeg', Math.min(options.imageQuality ?? 1.0, JPG_QUALITY));
    pdf.addImage(imgData, 'JPEG', 0, 0, targetWidth, targetHeight);
    const pdfArrayBuffer = pdf.output('arraybuffer');
    finalBlob = new Blob([pdfArrayBuffer], { type: 'application/pdf' });
  }
  // 9. BASE64 / TXT — encoded as a JPEG (92%) data URL, not PNG: a PNG
  // data URL of a 12 MP photo is ~33 MB of text; JPEG 92% is ~4 MB and
  // still a valid embeddable image. Transparency becomes white, like JPG.
  else if (ext === 'base64' || ext === 'txt') {
    mimeType = 'text/plain';
    const dataUrl = canvas.toDataURL('image/jpeg', Math.min(quality, JPG_QUALITY));
    finalBlob = new Blob([dataUrl], { type: 'text/plain' });
    outFilename = `${baseName}_base64.txt`;
  }
  // 10. BMP
  else if (ext === 'bmp') {
    mimeType = 'image/bmp';
    const imgData = ctx.getImageData(0, 0, targetWidth, targetHeight);
    finalBlob = imageDataToBmp(imgData);
  }
  // 11. ICO
  else if (ext === 'ico') {
    mimeType = 'image/x-icon';
    finalBlob = await imageToIco(canvas, options.icoSize || 64);
  }
  // 12. HEIC / HEIF — REMOVED: no in-browser HEIC encoder; the old code returned WebP named .heic.
  else {
    // Fallback to PNG
    mimeType = 'image/png';
    finalBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Export failed'))), 'image/png');
    });
  }

  // Create preview data URL
  let previewDataUrl: string | undefined;
  if (['png', 'jpg', 'jpeg', 'webp', 'bmp'].includes(ext)) {
    previewDataUrl = URL.createObjectURL(finalBlob);
  } else if (ext === 'ico') {
    previewDataUrl = canvas.toDataURL('image/png');
  } else if (ext === 'tiff' || ext === 'tif') {
    previewDataUrl = canvas.toDataURL('image/png');
  }

  return {
    blob: finalBlob,
    dataUrl: previewDataUrl,
    size: finalBlob.size,
    filename: outFilename,
    extension: ext,
    mimeType,
  };
}
