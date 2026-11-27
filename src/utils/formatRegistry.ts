import { FormatCategory, FormatDefinition, PresetConversion, ConversionOptions } from '../types';

export const DEFAULT_OPTIONS: ConversionOptions = {
  imageQuality: 0.9,
  maintainAspectRatio: true,
  backgroundColor: '#ffffff',
  grayscale: false,
  icoSize: 64,
  csvDelimiter: ',',
  csvHeader: true,
  jsonIndent: 2,
  audioChannels: 'stereo',
  audioSampleRate: 44100,
  normalizeAudio: true,
  pdfOrientation: 'portrait',
  pdfPageSize: 'a4',
};

export const DEFAULT_CONVERSION_OPTIONS = DEFAULT_OPTIONS;

export const FORMAT_DEFINITIONS: Record<string, FormatDefinition> = {
  // Images
  jpg: {
    extension: 'jpg',
    name: 'JPEG Image',
    category: 'image',
    mimeType: 'image/jpeg',
    description: 'Joint Photographic Experts Group standard lossy image',
    supportedOutputs: ['png', 'jpeg', 'base64', 'tiff', 'webp', 'pdf', 'ico', 'bmp'],
    iconName: 'Image',
    popular: true,
  },
  jpeg: {
    extension: 'jpeg',
    name: 'JPEG Image',
    category: 'image',
    mimeType: 'image/jpeg',
    description: 'Joint Photographic Experts Group standard lossy image',
    supportedOutputs: ['jpg', 'png', 'base64', 'tiff', 'webp', 'pdf', 'ico', 'bmp'],
    iconName: 'Image',
  },
  png: {
    extension: 'png',
    name: 'PNG Image',
    category: 'image',
    mimeType: 'image/png',
    description: 'Portable Network Graphics with alpha transparency',
    supportedOutputs: ['jpg', 'jpeg', 'webp', 'base64', 'tiff', 'pdf', 'ico', 'bmp'],
    iconName: 'Image',
    popular: true,
  },
  webp: {
    extension: 'webp',
    name: 'WebP Image',
    category: 'image',
    mimeType: 'image/webp',
    description: 'Modern high-compression image format for web',
    supportedOutputs: ['png', 'jpg', 'jpeg', 'base64', 'tiff', 'pdf', 'ico', 'bmp'],
    iconName: 'Image',
    popular: true,
  },
  svg: {
    extension: 'svg',
    name: 'SVG Vector',
    category: 'image',
    mimeType: 'image/svg+xml',
    description: 'Scalable Vector Graphics XML format',
    supportedOutputs: ['png', 'jpg', 'jpeg', 'webp', 'base64', 'tiff', 'pdf', 'ico'],
    iconName: 'Image',
    popular: true,
  },
  avif: {
    extension: 'avif',
    name: 'AVIF Image',
    category: 'image',
    mimeType: 'image/avif',
    description: 'AV1 Image File Format high efficiency next-gen compression',
    supportedOutputs: ['png', 'jpg', 'jpeg', 'webp', 'base64', 'tiff', 'pdf'],
    iconName: 'Image',
    popular: true,
  },
  gif: {
    extension: 'gif',
    name: 'GIF Image',
    category: 'image',
    mimeType: 'image/gif',
    description: 'Graphics Interchange Format',
    supportedOutputs: ['png', 'jpg', 'jpeg', 'webp', 'base64', 'tiff', 'pdf'],
    iconName: 'Image',
    popular: true,
  },
  tiff: {
    extension: 'tiff',
    name: 'TIFF Image',
    category: 'image',
    mimeType: 'image/tiff',
    description: 'Tagged Image File Format uncompressed high-fidelity graphics',
    supportedOutputs: ['jpg', 'jpeg', 'png', 'webp', 'base64', 'pdf'],
    iconName: 'Image',
    popular: true,
  },
  tif: {
    extension: 'tif',
    name: 'TIFF Image',
    category: 'image',
    mimeType: 'image/tiff',
    description: 'Tagged Image File Format',
    supportedOutputs: ['jpg', 'jpeg', 'png', 'webp', 'base64', 'pdf'],
    iconName: 'Image',
  },
  heic: {
    extension: 'heic',
    name: 'HEIC Image',
    category: 'image',
    mimeType: 'image/heic',
    description: 'Apple High Efficiency Image Container (iPhone/iPad photos)',
    supportedOutputs: ['jpg', 'jpeg', 'png', 'webp', 'tiff', 'base64', 'pdf'],
    iconName: 'Image',
    popular: true,
  },
  heif: {
    extension: 'heif',
    name: 'HEIF Image',
    category: 'image',
    mimeType: 'image/heif',
    description: 'High Efficiency Image File Format',
    supportedOutputs: ['jpg', 'jpeg', 'png', 'webp', 'tiff', 'base64', 'pdf'],
    iconName: 'Image',
  },
  base64: {
    extension: 'base64',
    name: 'Base64 Data URI',
    category: 'image',
    mimeType: 'text/plain',
    description: 'ASCII Base64 Data URI image string representation',
    supportedOutputs: ['png', 'jpg', 'jpeg', 'webp', 'tiff', 'pdf'],
    iconName: 'FileCode',
    popular: true,
  },
  bmp: {
    extension: 'bmp',
    name: 'Bitmap Image',
    category: 'image',
    mimeType: 'image/bmp',
    description: 'Uncompressed raster graphics format',
    supportedOutputs: ['png', 'jpg', 'webp', 'ico', 'pdf', 'base64'],
    iconName: 'Image',
  },
  ico: {
    extension: 'ico',
    name: 'ICO Icon',
    category: 'image',
    mimeType: 'image/x-icon',
    description: 'Windows icon format for web favicons (16px to 256px)',
    supportedOutputs: ['png', 'jpg', 'webp'],
    iconName: 'Image',
  },

  // Documents
  pdf: {
    extension: 'pdf',
    name: 'PDF Document',
    category: 'document',
    mimeType: 'application/pdf',
    description: 'Portable Document Format',
    supportedOutputs: ['png', 'jpg', 'jpeg', 'webp', 'base64'], // NOTE: all pages -> ZIP, not just page 1
    iconName: 'FileText',
    popular: true,
  },

  // Data
  json: {
    extension: 'json',
    name: 'JSON Data',
    category: 'data',
    mimeType: 'application/json',
    description: 'JavaScript Object Notation data format',
    supportedOutputs: ['csv', 'tsv', 'yaml', 'xml', 'txt'],
    iconName: 'FileCode',
    popular: true,
  },
  csv: {
    extension: 'csv',
    name: 'CSV Spreadsheet',
    category: 'data',
    mimeType: 'text/csv',
    description: 'Comma-Separated Values table data',
    supportedOutputs: ['json', 'tsv', 'yaml', 'xml', 'html', 'txt', 'pdf'],
    iconName: 'Table',
    popular: true,
  },
  tsv: {
    extension: 'tsv',
    name: 'TSV Spreadsheet',
    category: 'data',
    mimeType: 'text/tab-separated-values',
    description: 'Tab-Separated Values table data',
    supportedOutputs: ['csv', 'json', 'yaml', 'xml', 'txt'],
    iconName: 'Table',
  },
  yaml: {
    extension: 'yaml',
    name: 'YAML Data',
    category: 'data',
    mimeType: 'text/yaml',
    description: 'Human-friendly YAML Ain\'t Markup Language format',
    supportedOutputs: ['json', 'csv', 'xml', 'txt'],
    iconName: 'FileCode',
    popular: true,
  },
  yml: {
    extension: 'yml',
    name: 'YAML Data',
    category: 'data',
    mimeType: 'text/yaml',
    description: 'YAML configuration format',
    supportedOutputs: ['json', 'csv', 'xml', 'txt'],
    iconName: 'FileCode',
  },
  xml: {
    extension: 'xml',
    name: 'XML Document',
    category: 'data',
    mimeType: 'application/xml',
    description: 'eXtensible Markup Language data document',
    supportedOutputs: ['json', 'csv', 'yaml', 'txt'],
    iconName: 'FileCode',
  },
  txt: {
    extension: 'txt',
    name: 'Plain Text',
    category: 'document',
    mimeType: 'text/plain',
    description: 'Standard plain text document',
    supportedOutputs: ['html', 'md', 'pdf', 'base64'],
    iconName: 'FileText',
  },
  md: {
    extension: 'md',
    name: 'Markdown Text',
    category: 'document',
    mimeType: 'text/markdown',
    description: 'Markdown formatted rich text document',
    supportedOutputs: ['html', 'txt', 'pdf'],
    iconName: 'FileText',
    popular: true,
  },
  html: {
    extension: 'html',
    name: 'HTML Document',
    category: 'document',
    mimeType: 'text/html',
    description: 'HyperText Markup Language file',
    supportedOutputs: ['txt', 'md', 'pdf'],
    iconName: 'Globe',
  },

  // Audio
  wav: {
    extension: 'wav',
    name: 'WAV Audio',
    category: 'audio',
    mimeType: 'audio/wav',
    description: 'Waveform Audio File Format uncompressed audio',
    supportedOutputs: ['base64'],
    iconName: 'Music',
    popular: true,
  },
  mp3: {
    extension: 'mp3',
    name: 'MP3 Audio',
    category: 'audio',
    mimeType: 'audio/mpeg',
    description: 'MPEG Audio Layer III standard compressed audio',
    supportedOutputs: ['wav', 'base64'],
    iconName: 'Music',
    popular: true,
  },
  ogg: {
    extension: 'ogg',
    name: 'OGG Vorbis Audio',
    category: 'audio',
    mimeType: 'audio/ogg',
    description: 'Ogg Vorbis open source audio format',
    supportedOutputs: ['wav', 'base64'],
    iconName: 'Music',
  },
  webm: {
    extension: 'webm',
    name: 'WebM Media',
    category: 'audio',
    mimeType: 'audio/webm',
    description: 'WebM open audio/video media format',
    supportedOutputs: ['wav', 'base64'],
    iconName: 'Music',
  },
  m4a: {
    extension: 'm4a',
    name: 'M4A Audio',
    category: 'audio',
    mimeType: 'audio/mp4',
    description: 'MPEG-4 Audio container format',
    supportedOutputs: ['wav'],
    iconName: 'Music',
  },
  flac: {
    extension: 'flac',
    name: 'FLAC Audio',
    category: 'audio',
    mimeType: 'audio/flac',
    description: 'Free Lossless Audio Codec',
    supportedOutputs: ['wav'],
    iconName: 'Music',
  },

  // Archive
  zip: {
    extension: 'zip',
    name: 'ZIP Archive',
    category: 'archive',
    mimeType: 'application/zip',
    description: 'ZIP compressed file archive (can extract internal files)',
    supportedOutputs: ['unpack'],
    iconName: 'Archive',
  },
};

export const POPULAR_PRESETS: PresetConversion[] = [
  { from: 'heic', to: 'jpg', title: 'HEIC to JPG', category: 'image', description: 'Convert Apple iPhone HEIC photos to universal JPG format' },
  { from: 'heic', to: 'png', title: 'HEIC to PNG', category: 'image', description: 'Convert HEIC images to crisp transparent PNG format' },
  { from: 'jpg', to: 'png', title: 'JPG to PNG', category: 'image', description: 'Convert JPEG to lossless PNG format with transparent canvas readiness' },
  { from: 'png', to: 'jpg', title: 'PNG to JPG', category: 'image', description: 'Reduce image file size with adjustable compression quality' },
  { from: 'png', to: 'webp', title: 'PNG to WebP', category: 'image', description: 'Compress images up to 80% smaller while keeping crisp details for web' },
  { from: 'svg', to: 'png', title: 'SVG to PNG', category: 'image', description: 'Rasterize SVG vector illustrations to high-res PNG' },
  { from: 'tiff', to: 'png', title: 'TIFF to PNG', category: 'image', description: 'Decode raw/print TIFF graphics to universal web PNG' },
  { from: 'png', to: 'tiff', title: 'PNG to TIFF', category: 'image', description: 'Export images to uncompressed 32-bit TIFF' },
  { from: 'png', to: 'base64', title: 'PNG to Base64', category: 'image', description: 'Encode image directly to clean Base64 Data URI string' },
  { from: 'jpg', to: 'pdf', title: 'JPG to PDF', category: 'image', description: 'Compile images into a clean PDF document' },
  { from: 'pdf', to: 'jpg', title: 'PDF to JPG', category: 'document', description: 'Extract and render PDF pages to crisp JPG images' },
  { from: 'gif', to: 'png', title: 'GIF to PNG', category: 'image', description: 'Extract GIF frames into lossless PNG' },
  { from: 'png', to: 'ico', title: 'PNG to ICO', category: 'image', description: 'Create website favicons and desktop icon files (16px to 256px)' },
  { from: 'csv', to: 'json', title: 'CSV to JSON', category: 'data', description: 'Transform spreadsheet rows into structured JSON arrays' },
  { from: 'json', to: 'csv', title: 'JSON to CSV', category: 'data', description: 'Flatten JSON arrays and objects into tabular CSV format' },
];

export function extractFileExtension(filename: string): string {
  const parts = filename.split('.');
  if (parts.length <= 1) return '';
  return parts.pop()!.toLowerCase().trim();
}

export function getFileCategory(ext: string): FormatCategory {
  const normalized = ext.toLowerCase().trim();
  const def = FORMAT_DEFINITIONS[normalized];
  if (def) return def.category;
  
  if (['jpg', 'jpeg', 'png', 'webp', 'bmp', 'gif', 'svg', 'ico', 'avif', 'tiff', 'tif', 'heic', 'heif', 'base64'].includes(normalized)) {
    return 'image';
  }
  if (['json', 'csv', 'tsv', 'yaml', 'yml', 'xml', 'sql'].includes(normalized)) {
    return 'data';
  }
  if (['txt', 'md', 'html', 'pdf', 'rtf', 'log'].includes(normalized)) {
    return 'document';
  }
  if (['wav', 'mp3', 'ogg', 'webm', 'm4a', 'aac', 'flac'].includes(normalized)) {
    return 'audio';
  }
  if (['zip', 'tar', 'gz', 'rar', '7z'].includes(normalized)) {
    return 'archive';
  }
  return 'document';
}

export function getSupportedTargets(sourceExt: string): string[] {
  const ext = sourceExt.toLowerCase().trim();
  const def = FORMAT_DEFINITIONS[ext];
  if (def && def.supportedOutputs.length > 0) {
    return def.supportedOutputs;
  }
  
  const category = getFileCategory(ext);
  if (category === 'image') {
    return ['png', 'jpg', 'jpeg', 'webp', 'tiff', 'pdf', 'base64', 'ico', 'bmp'].filter(e => e !== ext);
  }
  if (category === 'data') {
    return ['json', 'csv', 'yaml', 'xml', 'txt'].filter(e => e !== ext);
  }
  if (category === 'document') {
    return ['html', 'txt', 'md', 'pdf', 'png', 'jpg'].filter(e => e !== ext);
  }
  if (category === 'audio') {
    return ['wav', 'base64'].filter(e => e !== ext);
  }
  return ['txt', 'base64'];
}

export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}
