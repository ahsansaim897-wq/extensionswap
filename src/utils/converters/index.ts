import { QueueItem, ConvertedResult } from '../../types';
import { getFileCategory, extractFileExtension } from '../formatRegistry';
import { convertImage } from './imageConverter';
import { convertDataOrDoc } from './dataConverter';
import { convertAudio } from './audioConverter';

export async function processConversion(item: QueueItem): Promise<ConvertedResult> {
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
    return await convertImage(item.file, target, item.options);
  } else if (category === 'audio') {
    return await convertAudio(item.file, target, item.options);
  } else if (category === 'data' || category === 'document') {
    return await convertDataOrDoc(item.file, ext, target, item.options);
  } else {
    // Fallback: try as data/document
    return await convertDataOrDoc(item.file, ext, target, item.options);
  }
}

export function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
