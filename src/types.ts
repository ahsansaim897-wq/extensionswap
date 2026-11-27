export type FormatCategory = 'image' | 'document' | 'data' | 'audio' | 'archive';

export interface FormatDefinition {
  extension: string;
  name: string;
  category: FormatCategory;
  mimeType: string;
  description: string;
  supportedOutputs: string[];
  iconName: string;
  popular?: boolean;
}

export interface ConversionOptions {
  // Image options
  imageQuality: number; // 0.1 to 1.0 (10% to 100%)
  resizeWidth?: number;
  resizeHeight?: number;
  maintainAspectRatio: boolean;
  backgroundColor: string; // For JPG/BMP when source has transparency (e.g. #ffffff)
  icoSize: number; // 16, 32, 48, 64, 128, 256
  grayscale: boolean;

  // Data / Text options
  jsonIndent: number; // 2, 4, or 0 (minify)
  csvDelimiter: ',' | ';' | '\t' | '|';
  csvHeader: boolean;

  // Audio options
  audioChannels: 'stereo' | 'mono';
  audioSampleRate: 44100 | 48000 | 22050 | 16000;
  normalizeAudio: boolean;

  // PDF options
  pdfOrientation: 'portrait' | 'landscape';
  pdfPageSize: 'a4' | 'letter';
}

export type ConversionStatus = 'idle' | 'converting' | 'completed' | 'error';

export interface ConvertedResult {
  blob: Blob;
  dataUrl?: string;
  textContent?: string;
  size: number;
  filename: string;
  extension: string;
  mimeType: string;
}

export interface QueueItem {
  id: string;
  file: File;
  name: string;
  originalExtension: string;
  category: FormatCategory;
  targetExtension: string;
  status: ConversionStatus;
  progress: number; // 0 to 100
  error?: string;
  options: ConversionOptions;
  previewUrl?: string;
  result?: ConvertedResult;
  timestamp: number;
}

export interface PresetConversion {
  from: string;
  to: string;
  title: string;
  category: FormatCategory;
  description: string;
}

export interface SavedJob {
  id: string;
  originalName: string;
  originalExtension: string;
  originalSize: number;
  targetExtension: string;
  convertedFilename: string;
  convertedSize: number;
  category: FormatCategory;
  timestamp: number;
  options: ConversionOptions;
  mimeType: string;
  dataUrl?: string;
  textContent?: string;
  canRedownload: boolean;
}

