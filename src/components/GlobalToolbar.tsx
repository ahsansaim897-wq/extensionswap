import React from 'react';
import { QueueItem } from '../types';
import { Play, Download, Trash2, ArrowRight, ArrowLeftRight, CheckCircle2, Sparkles, FolderArchive } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTheme } from '../context/ThemeContext';

interface GlobalToolbarProps {
  queue: QueueItem[];
  onConvertAll: () => void;
  onDownloadZip: () => void;
  onClearCompleted: () => void;
  isConverting: boolean;
}

export const GlobalToolbar: React.FC<GlobalToolbarProps> = ({
  queue,
  onConvertAll,
  onDownloadZip,
  onClearCompleted,
  isConverting,
}) => {
  const { isDark } = useTheme();
  const completedCount = queue.filter((i) => i.status === 'completed').length;
  const pendingCount = queue.filter((i) => i.status === 'idle' || i.status === 'error').length;
  const totalCount = queue.length;

  const handleDownloadZipWithConfetti = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
            Added {totalCount} {totalCount === 1 ? 'file' : 'files'}
          </span>
        </div>


      </div>

      {/* Right: Actions (Convert All, Download ZIP, Clear Completed) */}
      <div className="flex flex-wrap items-center gap-2.5">
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            id="btn-clear-completed"
            className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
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
            className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-sm flex items-center gap-2 shadow-md shadow-emerald-700/20 transition-all active:scale-95 cursor-pointer"
          >
            <FolderArchive className="w-5 h-5" />
            <span>Download All as ZIP ({completedCount})</span>
          </button>
        )}

        {pendingCount > 0 && (
          <button
            onClick={onConvertAll}
            disabled={isConverting}
            id="btn-convert-all-main"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 text-white font-semibold text-sm flex items-center gap-2 shadow-md shadow-indigo-600/25 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/40 active:scale-95 cursor-pointer"
          >
            <ArrowLeftRight className={`w-4 h-4 ${isConverting ? 'animate-spin' : ''}`} />
            <span>{isConverting ? 'Converting...' : totalCount > 1 ? 'Convert All' : 'Convert'}</span>
          </button>
        )}
      </div>
    </div>
  );
};
