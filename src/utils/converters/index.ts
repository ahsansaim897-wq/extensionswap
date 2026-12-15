import { QueueItem, ConvertedResult } from '../../types';
import { getFileCategory, extractFileExtension } from '../formatRegistry';

// NOTE: the converter modules are dynamically imported inside
// processConversion (below) so their heavy libraries (heic2any, pdfjs,
// jspdf, UTIF, JSZip) are NOT in the first-load bundle. They download only
// when the user actually converts a file — before that, the homepage loads
// ~1.6 MB less JavaScript.

export async function processConversion(
  item: QueueItem,
  onProgress?: (page: number, total: number) => void
): Promise<ConvertedResult> {
  const ext = (item.originalExtension || extractFileExtension(item.file.name)).toLowerCase();
  const target = item.targetExtension.toLowerCase();
  const category = item.category || getFileCategory(ext);

  const imageTargets = [
    'png',
    'jpg',
    'jpeg',
    'webp',
    'tiff',
    'tif',
    'ico',
    'bmp',
    'base64',
    'pdf',
  ];

  // If source is an image format, OR if source is PDF converting to an image/base64 format
  if (category === 'image' || (ext === 'pdf' && imageTargets.includes(target) && target !== 'txt')) {
    const { convertImage } = await import('./imageConverter');
    return await convertImage(item.file, target, item.options, onProgress);
  } else if (category === 'audio') {
    const { convertAudio } = await import('./audioConverter');
    return await convertAudio(item.file, target, item.options);
  } else if (category === 'data' || category === 'document') {
    const { convertDataOrDoc } = await import('./dataConverter');
    return await convertDataOrDoc(item.file, ext, target, item.options);
  } else {
    // Fallback: try as data/document
    const { convertDataOrDoc } = await import('./dataConverter');
    return await convertDataOrDoc(item.file, ext, target, item.options);
  }
}
