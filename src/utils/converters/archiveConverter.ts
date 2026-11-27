import JSZip from 'jszip';
import { ConvertedResult } from '../../types';

// Pack multiple converted results into a single download .zip archive
export async function bundleConvertedFilesToZip(
  items: { filename: string; blob: Blob }[],
  zipFilename = 'converted_files.zip'
): Promise<Blob> {
  const zip = new JSZip();

  // Handle duplicate filenames gracefully
  const usedNames = new Map<string, number>();

  for (const item of items) {
    let name = item.filename;
    if (usedNames.has(name)) {
      const count = usedNames.get(name)! + 1;
      usedNames.set(name, count);
      const dotIndex = name.lastIndexOf('.');
      if (dotIndex > 0) {
        name = `${name.substring(0, dotIndex)}_${count}${name.substring(dotIndex)}`;
      } else {
        name = `${name}_${count}`;
      }
    } else {
      usedNames.set(name, 1);
    }

    zip.file(name, item.blob);
  }

  return await zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });
}

// Unpack an uploaded ZIP file into individual File objects
export async function unpackZipFile(zipFile: File): Promise<File[]> {
  const zip = new JSZip();
  const loadedZip = await zip.loadAsync(zipFile);
  const extractedFiles: File[] = [];

  const entries = Object.keys(loadedZip.files);
  for (const filename of entries) {
    const zipEntry = loadedZip.files[filename];
    if (zipEntry.dir) continue; // Skip folders

    const blob = await zipEntry.async('blob');
    // Extract base filename without directories
    const cleanName = filename.split('/').pop() || filename;
    const extractedFile = new File([blob], cleanName, {
      type: blob.type || 'application/octet-stream',
      lastModified: Date.now(),
    });
    extractedFiles.push(extractedFile);
  }

  return extractedFiles;
}
