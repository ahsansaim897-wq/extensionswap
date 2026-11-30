/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, lazy, Suspense } from 'react';
import { QueueItem, ConversionOptions, SavedJob } from './types';
import {
  extractFileExtension,
  getFileCategory,
  getSupportedTargets,
  DEFAULT_CONVERSION_OPTIONS,
} from './utils/formatRegistry';
import { processConversion, triggerDownload } from './utils/converters';
import { bundleConvertedFilesToZip, unpackZipFile } from './utils/converters/archiveConverter';
import {
  getSavedJobs,
  saveConversionJob,
  recreateFileFromJob,
} from './utils/historyStorage';
import { Navbar } from './components/Navbar';
import { DropZone } from './components/DropZone';
import { ConversionCard } from './components/ConversionCard';
import { GlobalToolbar } from './components/GlobalToolbar';
import { RecentJobs } from './components/RecentJobs';
import { PreviewModal } from './components/PreviewModal';
import { FormatExplorerModal } from './components/FormatExplorerModal';
const WorkingConcepts = lazy(() => import('./components/WorkingConcepts').then(m => ({ default: m.WorkingConcepts })));
import {
  ShieldCheck,
  Zap,
  ArrowRight,
  Layers,
  FileCheck2,
  Lock,
  Cpu,
  RefreshCw,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTheme } from './context/ThemeContext';
import { AdSlot } from './components/AdSlot';
import { FaqSection } from './components/FaqSection';
import { ArticlesSection } from './components/ArticlesSection';

export default function App() {
  const { isDark } = useTheme();

  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [previewItem, setPreviewItem] = useState<QueueItem | null>(null);
  const [isExplorerOpen, setIsExplorerOpen] = useState(false);
  const [recentJobs, setRecentJobs] = useState<SavedJob[]>(() => getSavedJobs());
  const [notice, setNotice] = useState<string | null>(null);
  const [toolHint, setToolHint] = useState<string | null>(null);
  useEffect(() => {
    const tool = new URLSearchParams(window.location.search).get('tool');
    if (!tool) return;
    const label = tool.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    setToolHint(label);
  }, []);

  // Pick smart default target extension
  const getDefaultTarget = (ext: string, category: string): string => {
    const e = ext.toLowerCase();
    if (e === 'jpg' || e === 'jpeg') return 'png';
    if (e === 'png') return 'webp';
    if (e === 'heic' || e === 'heif') return 'jpg';
    if (e === 'tiff' || e === 'tif') return 'png';
    if (e === 'pdf') return 'png';
    if (e === 'base64') return 'png';
    if (e === 'avif') return 'png';
    if (e === 'gif') return 'png';
    if (e === 'webp') return 'png';
    if (e === 'svg') return 'png';
    if (e === 'bmp') return 'png';
    if (e === 'ico') return 'png';
    if (e === 'csv') return 'json';
    if (e === 'tsv') return 'csv';
    if (e === 'json') return 'csv';
    if (e === 'yaml' || e === 'yml') return 'json';
    if (e === 'xml') return 'json';
    if (e === 'md') return 'html';
    if (e === 'html') return 'txt';
    if (e === 'txt') return 'pdf';
    if (e === 'wav') return 'base64';
    if (e === 'mp3') return 'wav';
    if (e === 'ogg') return 'wav';

    const targets = getSupportedTargets(e);
    return targets[0] || 'txt';
  };

  // Add files to the conversion queue
  const handleFilesAdded = async (files: File[]) => {
    const newItems: QueueItem[] = [];

    const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB — larger files can crash the browser tab
    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        setNotice(`"${file.name}" is ${(file.size / 1024 / 1024).toFixed(1)} MB — max 50 MB per file. Try a smaller file or compress it first.`);
        continue;
      }
      // Check if it's a zip archive that needs unpacking
      if (file.name.toLowerCase().endsWith('.zip')) {
        try {
          const unpacked = await unpackZipFile(file);
          for (const uFile of unpacked) {
            const ext = extractFileExtension(uFile.name);
            const category = getFileCategory(ext);
            const target = getDefaultTarget(ext, category);
            let previewUrl: string | undefined;
            if (category === 'image') {
              previewUrl = URL.createObjectURL(uFile);
            }

            newItems.push({
              id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
              file: uFile,
              name: uFile.name,
              originalExtension: ext,
              category,
              targetExtension: target,
              status: 'idle',
              progress: 0,
              options: { ...DEFAULT_CONVERSION_OPTIONS },
              previewUrl,
              timestamp: Date.now(),
            });
          }
          continue;
        } catch (err) {
          console.warn('Could not unpack zip, processing as normal file', err);
        }
      }

      const ext = extractFileExtension(file.name);
      const category = getFileCategory(ext);
      const target = getDefaultTarget(ext, category);
      let previewUrl: string | undefined;
      if (category === 'image') {
        previewUrl = URL.createObjectURL(file);
      }

      newItems.push({
        id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        file,
        name: file.name,
        originalExtension: ext,
        category,
        targetExtension: target,
        status: 'idle',
        progress: 0,
        options: { ...DEFAULT_CONVERSION_OPTIONS },
        previewUrl,
        timestamp: Date.now(),
      });
    }

    setQueue((prev) => [...prev, ...newItems]);
  };

  const handleUpdateTarget = (id: string, targetExtension: string) => {
    setQueue((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, targetExtension, status: 'idle', error: undefined, result: undefined }
          : item
      )
    );
  };

  const handleOptionsChange = (id: string, options: Partial<ConversionOptions>) => {
    setQueue((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              options: { ...item.options, ...options },
              status: 'idle',
              error: undefined,
            }
          : item
      )
    );
  };

  const handleRemove = (id: string) => {
    setQueue((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item?.previewUrl) {
        URL.revokeObjectURL(item.previewUrl);
      }
      return prev.filter((i) => i.id !== id);
    });
  };

  const handleClearQueue = () => {
    queue.forEach((item) => {
      if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
      if (item.result?.dataUrl) URL.revokeObjectURL(item.result.dataUrl);
    });
    setQueue([]);
  };

  const handleClearCompleted = () => {
    setQueue((prev) => prev.filter((i) => i.status !== 'completed'));
  };

  // Convert a single item
  const handleConvertSingle = async (id: string) => {
    const item = queue.find((i) => i.id === id);
    if (!item) return;

    setQueue((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: 'converting', error: undefined } : i))
    );

    try {
      const result = await processConversion(item);
      setQueue((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: 'completed', result } : i))
      );

      // Persist to localStorage (last 5 jobs)
      saveConversionJob({ ...item, result }).then((updated) => {
        setRecentJobs(updated);
      });

    } catch (err: any) {
      console.error('Conversion error:', err);
      setQueue((prev) =>
        prev.map((i) =>
          i.id === id
            ? { ...i, status: 'error', error: err?.message || 'Conversion failed' }
            : i
        )
      );
    }
  };

  // Batch convert all pending items
  const handleConvertAll = async () => {
    const pendingItems = queue.filter((i) => i.status === 'idle' || i.status === 'error');
    if (pendingItems.length === 0) return;

    setIsConverting(true);

    for (const item of pendingItems) {
      setQueue((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, status: 'converting', error: undefined } : i))
      );

      try {
        const result = await processConversion(item);
        setQueue((prev) =>
          prev.map((i) => (i.id === item.id ? { ...i, status: 'completed', result } : i))
        );

        // Persist to localStorage
        const updated = await saveConversionJob({ ...item, result });
        setRecentJobs(updated);
      } catch (err: any) {
        console.error(`Conversion failed for ${item.name}:`, err);
        setQueue((prev) =>
          prev.map((i) =>
            i.id === item.id
              ? { ...i, status: 'error', error: err?.message || 'Conversion failed' }
              : i
          )
        );
      }
    }

    setIsConverting(false);

    // Trigger celebration if all succeeded
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.8 },
    });
  };

  // Re-process a saved job from localStorage back into the active queue
  const handleReprocessJob = async (job: SavedJob) => {
    try {
      const reconstructedFile = await recreateFileFromJob(job);
      if (!reconstructedFile) {
        alert('File data is not stored in cache. Please drop the original file to re-process.');
        return;
      }

      const ext = job.originalExtension || extractFileExtension(reconstructedFile.name);
      const category = job.category || getFileCategory(ext);
      let previewUrl: string | undefined;
      if (category === 'image') {
        previewUrl = URL.createObjectURL(reconstructedFile);
      }

      const newItem: QueueItem = {
        id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        file: reconstructedFile,
        name: job.originalName || reconstructedFile.name,
        originalExtension: ext,
        category,
        targetExtension: job.targetExtension,
        status: 'idle',
        progress: 0,
        options: { ...job.options },
        previewUrl,
        timestamp: Date.now(),
      };

      setQueue((prev) => [newItem, ...prev]);

      // Scroll to queue
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Failed to reconstruct file from saved job:', err);
    }
  };

  const handleScrollToRecent = () => {
    const el = document.getElementById('recent-conversions-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Bulk set target extension

  // Download all completed files as a ZIP archive
  const handleDownloadZip = async () => {
    const completedItems = queue.filter((i) => i.status === 'completed' && i.result);
    if (completedItems.length === 0) return;

    const filesToBundle = completedItems.map((i) => ({
      filename: i.result!.filename,
      blob: i.result!.blob,
    }));

    try {
      const zipBlob = await bundleConvertedFilesToZip(filesToBundle, 'converted_files.zip');
      triggerDownload(zipBlob, 'converted_files.zip');
    } catch (err) {
      console.error('Error generating zip:', err);
    }
  };

  const handleScrollToConcepts = () => {
    const el = document.getElementById('working-concepts-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col font-['Plus_Jakarta_Sans',sans-serif] transition-colors duration-200 ${
        isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50/70 text-slate-800'
      }`}
    >
      {/* Header */}
      <Navbar
        onOpenExplorer={() => setIsExplorerOpen(true)}
        queueCount={queue.length}
        onClearQueue={handleClearQueue}
        recentJobsCount={recentJobs.length}
        onScrollToRecent={handleScrollToRecent}
        onScrollToConcepts={handleScrollToConcepts}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h1
            className={`text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-4 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            <span className="text-emerald-600 dark:text-emerald-400">FREE</span>{' — '}Convert Any File Extension <br />
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-400 dark:via-purple-300 dark:to-pink-400 bg-clip-text text-transparent">
              Privately In Your Browser
            </span>
          </h1>

          <p
            className={`text-sm sm:text-base leading-relaxed max-w-2xl mx-auto ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Convert JPG, PNG, WebP, HEIC, PDF, CSV and JSON — free and private. Your files never leave your browser.
          </p>
        </div>


        {toolHint && (
          <div className="max-w-2xl mx-auto mb-4 p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-sm">
            Converting <strong>{toolHint}</strong> — drop your file below. It never leaves your browser.
          </div>
        )}

        {notice && (
          <div className="max-w-2xl mx-auto mb-6 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-sm flex items-start justify-between gap-3">
            <span>{notice}</span>
            <button onClick={() => setNotice(null)} className="font-bold cursor-pointer">×</button>
          </div>
        )}

        {/* AdSense: leaderboard below hero — shows only after VITE_ADSENSE_CLIENT is set */}
        <AdSlot slot="hero-leaderboard" format="horizontal" label="Advertisement" />

        {/* Studio Workspace */}
        <div id="niche-workspace" className="scroll-mt-20">
          <div className="mb-12" id="extension-swap-section">

              {/* Global Toolbar when Queue has items */}
              {queue.length > 0 && (
                <GlobalToolbar
                  queue={queue}
                  onConvertAll={handleConvertAll}
                  onDownloadZip={handleDownloadZip}
                  onClearCompleted={handleClearCompleted}
                  isConverting={isConverting}
                />
              )}

              {/* Drop Zone Area */}
              <div className="mb-8">
                <DropZone
                  onFilesAdded={handleFilesAdded}
                  isCompact={queue.length > 0}
                />
              </div>

              {/* Active Queue List */}
              {queue.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <h3
                      className={`text-sm font-bold uppercase tracking-wider ${
                        isDark ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      Conversion Queue ({queue.length})
                    </h3>
                    <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Configure target extensions & click Convert
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5">
                    {queue.map((item) => (
                      <ConversionCard
                        key={item.id}
                        item={item}
                        onUpdateTarget={handleUpdateTarget}
                        onOptionsChange={handleOptionsChange}
                        onConvertSingle={handleConvertSingle}
                        onRemove={handleRemove}
                        onOpenPreview={(i) => setPreviewItem(i)}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                /* Empty State / Capabilities Showcase */
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                  <div
                    className={`p-6 rounded-2xl border flex flex-col items-start text-left transition-colors ${
                      isDark
                        ? 'bg-slate-900/40 border-slate-800/80'
                        : 'bg-white border-slate-200 shadow-xs'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4 border border-blue-500/20">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <h4 className={`text-base font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      100% Private & Local
                    </h4>
                    <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      Your photos, spreadsheets, documents, and audio never touch external cloud servers. Conversion happens purely inside your web browser's memory.
                    </p>
                  </div>

                  <div
                    className={`p-6 rounded-2xl border flex flex-col items-start text-left transition-colors ${
                      isDark
                        ? 'bg-slate-900/40 border-slate-800/80'
                        : 'bg-white border-slate-200 shadow-xs'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 border border-indigo-500/20">
                      <Zap className="w-5 h-5" />
                    </div>
                    <h4 className={`text-base font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      Instant Batch Conversion
                    </h4>
                    <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      Drop multiple files at once, tune image quality or icon resolutions, and download all completed conversions in a single organized ZIP archive.
                    </p>
                  </div>

                  <div
                    className={`p-6 rounded-2xl border flex flex-col items-start text-left transition-colors ${
                      isDark
                        ? 'bg-slate-900/40 border-slate-800/80'
                        : 'bg-white border-slate-200 shadow-xs'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4 border border-emerald-500/20">
                      <Layers className="w-5 h-5" />
                    </div>
                    <h4 className={`text-base font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      All Extension Pathways
                    </h4>
                    <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      JPG, PNG, WEBP, ICO, BMP, SVG, PDF, CSV, TSV, JSON, YAML, XML, TXT, Markdown, HTML, WAV, and audio decoding supported out of the box.
                    </p>
                  </div>
                </div>
              )}

              {/* Recent Conversions (Saved in localStorage) */}
              <RecentJobs
                recentJobs={recentJobs}
                onJobsChange={setRecentJobs}
                onReprocessJob={handleReprocessJob}
              />
            </div>
        </div>

        {/* Technical Guide & Working Concepts */}
        <Suspense fallback={<div className="text-center text-sm text-slate-500 py-8">Loading guide…</div>}>
          <WorkingConcepts />
        </Suspense>

        <ArticlesSection />

        <FaqSection />

        {/* SEO copy: what this converter is, who it is for, and how to use it */}
        <section className="max-w-3xl mx-auto mt-16 px-4 sm:px-0">
          <h2 className={`text-2xl font-extrabold text-center mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Free online file converter — no upload, no sign-up</h2>
          <p className={`text-sm leading-relaxed mb-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            ExtensionSwap is a free file converter that runs entirely in your browser. Convert HEIC photos from your iPhone to JPG, PNG images to WebP, JPG files to PDF, multi-page PDFs to JPG or PNG, and CSV tables to JSON — without uploading anything to a server. Your files never leave your device, so private photos and documents stay private.
          </p>
          <p className={`text-sm leading-relaxed mb-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            To convert a file, drop it above, pick the format you need, and click Convert. You can convert many files at once and download them together as one ZIP file. The converter supports more than 25 formats across images, documents, data and audio, with a 50 MB limit per file. There is no account to create, no queue to wait in, and no cost — every conversion is free, forever.
          </p>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            It is made for anyone who needs a quick format change: designers sharing images, students turning documents into PDFs, and anyone moving data between CSV and JSON. If you are unsure which format to pick, the guides below explain each one in plain language.
          </p>
        </section>

        {/* AdSense: in-feed ad after the guide, before the footer */}
        <AdSlot slot="after-guide" format="rectangle" label="Advertisement" />
      </main>

      {/* Footer */}
      <footer
        className={`border-t mt-16 transition-colors ${
          isDark
            ? 'border-slate-800/80 bg-slate-950/60 text-slate-400'
            : 'border-slate-200 bg-slate-50 text-slate-500'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/25 ring-1 ring-indigo-400/20">
                <span className="text-white text-base leading-none">⇄</span>
              </div>
              <span className={`font-bold text-base tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                ExtensionSwap
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              A free file converter that runs entirely in your browser. Files are processed on your device and are never uploaded to a server.
            </p>
            <p className="mt-3 text-sm font-semibold text-emerald-500">
              100% Free Forever • No sign-up required
            </p>
            <p className="mt-2 text-sm">
              <a href="mailto:creatorsofficaltakes@gmail.com" className="hover:text-indigo-500 transition-colors">creatorsofficaltakes@gmail.com</a>
            </p>
          </div>

          {/* Popular conversions */}
          <div>
            <h3 className={`text-sm font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>Popular conversions</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/jpg-to-png.html" className="hover:text-indigo-500 transition-colors">JPG to PNG</a></li>
              <li><a href="/png-to-jpg.html" className="hover:text-indigo-500 transition-colors">PNG to JPG</a></li>
              <li><a href="/heic-to-jpg.html" className="hover:text-indigo-500 transition-colors">HEIC to JPG</a></li>
              <li><a href="/pdf-to-jpg.html" className="hover:text-indigo-500 transition-colors">PDF to JPG</a></li>
              <li><a href="/png-to-webp.html" className="hover:text-indigo-500 transition-colors">PNG to WebP</a></li>
              <li><a href="/csv-to-json.html" className="hover:text-indigo-500 transition-colors">CSV to JSON</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className={`text-sm font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/articles.html" className="hover:text-indigo-500 transition-colors">Articles</a></li>
              <li><a href="/about.html" className="hover:text-indigo-500 transition-colors">About</a></li>
              <li><a href="/contact.html" className="hover:text-indigo-500 transition-colors">Contact</a></li>
              <li>
                <button
                  onClick={() => setIsExplorerOpen(true)}
                  className="hover:text-indigo-500 transition-colors cursor-pointer"
                >
                  Supported Extensions Matrix
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className={`text-sm font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/privacy-policy.html" className="hover:text-indigo-500 transition-colors">Privacy Policy</a></li>
              <li><a href="/terms.html" className="hover:text-indigo-500 transition-colors">Terms of Use</a></li>
            </ul>
          </div>
        </div>

        <div className={`border-t ${isDark ? 'border-slate-800/80' : 'border-slate-200'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <span>© 2026 ExtensionSwap — Free forever, no sign-up.</span>
            <a href="https://websitelaunches.com/site/extensionswap.online" target="_blank" rel="noopener noreferrer">
              <img src="https://websitelaunches.com/badge/extensionswap.online.svg" alt="Established online - Public launch record" width="255" height="55" />
            </a>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <PreviewModal
        item={previewItem}
        onClose={() => setPreviewItem(null)}
      />

      <FormatExplorerModal
        isOpen={isExplorerOpen}
        onClose={() => setIsExplorerOpen(false)}
      />

    </div>
  );
}
