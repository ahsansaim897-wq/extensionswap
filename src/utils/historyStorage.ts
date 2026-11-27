import { QueueItem, SavedJob } from '../types';
import { triggerDownload } from './converters';

const STORAGE_KEY = 'extensionswap_recent_jobs_v1';
const MAX_JOBS = 5;
const MAX_DATA_URL_BYTES = 2.5 * 1024 * 1024; // 2.5MB max per saved payload for localStorage

// Convert Blob to DataURL
export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// Convert DataURL to Blob
export function dataUrlToBlob(dataUrl: string, fallbackMime = 'application/octet-stream'): Blob {
  const arr = dataUrl.split(',');
  const mimeMatch = arr[0].match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : fallbackMime;
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], { type: mime });
}

// Load the saved 5 jobs
export function getSavedJobs(): SavedJob[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: SavedJob[] = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, MAX_JOBS);
  } catch (err) {
    console.warn('Failed to load recent jobs from localStorage:', err);
    return [];
  }
}

// Save a newly converted item to the top of the recent 5 jobs
export async function saveConversionJob(item: QueueItem): Promise<SavedJob[]> {
  if (!item.result) return getSavedJobs();

  let dataUrl: string | undefined = undefined;
  let textContent: string | undefined = item.result.textContent;
  let canRedownload = false;

  // If text data exists, store it
  if (textContent && textContent.length < 500000) {
    canRedownload = true;
  }

  // If blob is small enough, store dataUrl so it can be re-downloaded
  if (item.result.size <= MAX_DATA_URL_BYTES) {
    try {
      dataUrl = await blobToDataUrl(item.result.blob);
      canRedownload = true;
    } catch {
      // ignore
    }
  }

  const newJob: SavedJob = {
    id: `saved-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    originalName: item.name,
    originalExtension: item.originalExtension,
    originalSize: item.file.size,
    targetExtension: item.targetExtension,
    convertedFilename: item.result.filename,
    convertedSize: item.result.size,
    category: item.category,
    timestamp: Date.now(),
    options: { ...item.options },
    mimeType: item.result.mimeType,
    dataUrl,
    textContent,
    canRedownload,
  };

  const existing = getSavedJobs();
  // Filter out any duplicate with same convertedFilename
  const filtered = existing.filter((j) => j.convertedFilename !== newJob.convertedFilename);
  const updated = [newJob, ...filtered].slice(0, MAX_JOBS);

  // Attempt to persist to localStorage, strip dataUrls from older jobs if quota is exceeded
  const trySave = (jobsToSave: SavedJob[]): boolean => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(jobsToSave));
      return true;
    } catch (e) {
      return false;
    }
  };

  if (!trySave(updated)) {
    // Strip dataUrls from older items to fit in quota
    for (let i = updated.length - 1; i >= 0; i--) {
      if (updated[i].dataUrl && i > 0) {
        updated[i] = { ...updated[i], dataUrl: undefined, canRedownload: !!updated[i].textContent };
        if (trySave(updated)) break;
      }
    }
  }

  return updated;
}

// Delete a saved job
export function deleteSavedJob(id: string): SavedJob[] {
  const current = getSavedJobs();
  const updated = current.filter((j) => j.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.warn('Failed to update localStorage after deletion:', err);
  }
  return updated;
}

// Clear all saved jobs
export function clearSavedJobs(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.warn('Failed to clear localStorage:', err);
  }
}

// Re-download directly from saved job
export function downloadSavedJob(job: SavedJob): boolean {
  if (job.dataUrl) {
    const blob = dataUrlToBlob(job.dataUrl, job.mimeType);
    triggerDownload(blob, job.convertedFilename);
    return true;
  } else if (job.textContent) {
    const blob = new Blob([job.textContent], { type: job.mimeType || 'text/plain' });
    triggerDownload(blob, job.convertedFilename);
    return true;
  }
  return false;
}

// Recreate a File object from the saved job so it can be loaded into the queue for re-processing
export async function recreateFileFromJob(job: SavedJob): Promise<File | null> {
  if (job.dataUrl) {
    const blob = dataUrlToBlob(job.dataUrl, job.mimeType);
    return new File([blob], job.originalName || job.convertedFilename, {
      type: job.mimeType,
      lastModified: Date.now(),
    });
  } else if (job.textContent) {
    const blob = new Blob([job.textContent], { type: job.mimeType || 'text/plain' });
    return new File([blob], job.originalName || job.convertedFilename, {
      type: job.mimeType || 'text/plain',
      lastModified: Date.now(),
    });
  }
  return null;
}

// Time formatting helper
export function formatRelativeTime(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
