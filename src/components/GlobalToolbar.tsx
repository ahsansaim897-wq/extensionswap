import React from 'react';
import { QueueItem } from '../types';
import { Play, Download, Trash2, ArrowRight, CheckCircle2, Sparkles, FolderArchive } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTheme } from '../context/ThemeContext';

interface GlobalToolbarProps {
  queue: QueueItem[];
  onConvertAll: () => void;
  onDownloadZip: () => void;
  onClearCompleted: () => void;
  onBulkSetTarget: (targetExt: string) => void;
  isConverting: boolean;
}

export const GlobalToolbar: React.FC<GlobalToolbarProps> = ({
  queue,
  onConvertAll,
  onDownloadZip,
  onClearCompleted,
  onBulkSetTarget,
  isConverting,
}) => {
  const { isDark } = useTheme();
  const completedCount = queue.filter((i) => i.status === 'completed').length;
  const pendingCount = queue.filter((i) => i.status === 'idle' || i.status === 'error').length;
  const totalCount = queue.length;

  // Determine available bulk targets based on predominant category
  const imageCount = queue.filter((i) => i.category === 'image').length;
  const dataCount = queue.filter((i) => i.category === 'data').length;

  const handleDownloadZipWithConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#6366f1', '#10b981', '#3b82f6', '#f59e0b'],
    });
    onDownloadZip();
  };

  return (
    <div
      className={`sticky top-20 z-30 mb-6 p-4 rounded-2xl backdrop-blur-md border shadow-lg flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 transition-colors ${
        isDark
          ? 'bg-slate-900/90 border-slate-800 shadow-black/40 text-slate-100'
          : 'bg-white/90 border-slate-200/90 shadow-slate-200/50 text-slate-800'
      }`}
    >
      {/* Left: Stats & Bulk target */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <span
            className={`text-sm font-bold ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            {totalCount} files in queue
          </span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium border ${
              isDark
                ? 'bg-slate-800 text-slate-300 border-slate-700'
                : 'bg-slate-100 text-slate-700 border-slate-200'
            }`}
          >
            {completedCount}/{totalCount} converted
          </span>
        </div>

        {/* Quick bulk target extension */}
        {imageCount > 0 && (
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs ${
              isDark
                ? 'bg-slate-950/80 border-slate-800 text-slate-400'
                : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}
          >
            <span>Convert images to:</span>
            <select
              onChange={(e) => {
                if (e.target.value) {
                  onBulkSetTarget(e.target.value);
                  e.target.value = '';
                }
              }}
              defaultValue=""
              className={`bg-transparent font-bold focus:outline-none cursor-pointer uppercase ${
                isDark ? 'text-indigo-400' : 'text-indigo-600'
              }`}
              id="select-bulk-images"
            >
              <option value="" disabled className={isDark ? 'bg-slate-900 text-slate-400' : 'bg-white text-slate-400'}>
                Select format...
              </option>
              <option value="png" className={isDark ? 'bg-slate-900 text-slate-200' : 'bg-white text-slate-800'}>.PNG (Lossless)</option>
              <option value="webp" className={isDark ? 'bg-slate-900 text-slate-200' : 'bg-white text-slate-800'}>.WEBP (Compressed)</option>
              <option value="jpg" className={isDark ? 'bg-slate-900 text-slate-200' : 'bg-white text-slate-800'}>.JPG (Standard)</option>
              <option value="ico" className={isDark ? 'bg-slate-900 text-slate-200' : 'bg-white text-slate-800'}>.ICO (Favicon)</option>
              <option value="pdf" className={isDark ? 'bg-slate-900 text-slate-200' : 'bg-white text-slate-800'}>.PDF (Document)</option>
              <option value="bmp" className={isDark ? 'bg-slate-900 text-slate-200' : 'bg-white text-slate-800'}>.BMP (Bitmap)</option>
            </select>
          </div>
        )}

        {dataCount > 0 && (
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs ${
              isDark
                ? 'bg-slate-950/80 border-slate-800 text-slate-400'
                : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}
          >
            <span>Convert data to:</span>
            <select
              onChange={(e) => {
                if (e.target.value) {
                  onBulkSetTarget(e.target.value);
                  e.target.value = '';
                }
              }}
              defaultValue=""
              className={`bg-transparent font-bold focus:outline-none cursor-pointer uppercase ${
                isDark ? 'text-emerald-400' : 'text-emerald-600'
              }`}
              id="select-bulk-data"
            >
              <option value="" disabled className={isDark ? 'bg-slate-900 text-slate-400' : 'bg-white text-slate-400'}>
                Select format...
              </option>
              <option value="json" className={isDark ? 'bg-slate-900 text-slate-200' : 'bg-white text-slate-800'}>.JSON</option>
              <option value="csv" className={isDark ? 'bg-slate-900 text-slate-200' : 'bg-white text-slate-800'}>.CSV</option>
              <option value="yaml" className={isDark ? 'bg-slate-900 text-slate-200' : 'bg-white text-slate-800'}>.YAML</option>
              <option value="xml" className={isDark ? 'bg-slate-900 text-slate-200' : 'bg-white text-slate-800'}>.XML</option>
              <option value="pdf" className={isDark ? 'bg-slate-900 text-slate-200' : 'bg-white text-slate-800'}>.PDF</option>
            </select>
          </div>
        )}
      </div>

      {/* Right: Actions (Convert All, Download ZIP, Clear Completed) */}
      <div className="flex flex-wrap items-center gap-2.5">
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            id="btn-clear-completed"
            className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
              isDark
                ? 'text-slate-400 hover:text-slate-200 bg-slate-800/60 hover:bg-slate-800 border-slate-700/60'
                : 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border-slate-200'
            }`}
          >
            Clear Finished
          </button>
        )}

        {completedCount > 0 && (
          <button
            onClick={handleDownloadZipWithConfetti}
            id="btn-download-all-zip"
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center gap-2 shadow-md shadow-emerald-600/20 transition-all active:scale-95 cursor-pointer"
          >
            <FolderArchive className="w-4 h-4" />
            <span>Download All as ZIP ({completedCount})</span>
          </button>
        )}

        {pendingCount > 0 && (
          <button
            onClick={onConvertAll}
            disabled={isConverting}
            id="btn-convert-all-main"
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold text-xs flex items-center gap-2 shadow-md shadow-indigo-600/25 transition-all active:scale-95 cursor-pointer"
          >
            <Play className={`w-3.5 h-3.5 fill-current ${isConverting ? 'animate-spin' : ''}`} />
            <span>{isConverting ? 'Converting...' : `Convert All — FREE (${pendingCount})`}</span>
          </button>
        )}
      </div>
    </div>
  );
};
