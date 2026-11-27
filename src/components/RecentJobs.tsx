import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { SavedJob } from '../types';
import { formatBytes } from '../utils/formatRegistry';
import {
  downloadSavedJob,
  deleteSavedJob,
  clearSavedJobs,
  formatRelativeTime,
} from '../utils/historyStorage';
import {
  History,
  Download,
  RotateCcw,
  Trash2,
  ArrowRight,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Music,
  Table,
  Archive,
  Check,
  Sparkles,
} from 'lucide-react';

interface RecentJobsProps {
  recentJobs: SavedJob[];
  onJobsChange: (jobs: SavedJob[]) => void;
  onReprocessJob: (job: SavedJob) => void;
}

export const RecentJobs: React.FC<RecentJobsProps> = ({
  recentJobs,
  onJobsChange,
  onReprocessJob,
}) => {
  const { isDark } = useTheme();
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  if (recentJobs.length === 0) return null;

  const handleDownload = (job: SavedJob) => {
    setDownloadingId(job.id);
    const success = downloadSavedJob(job);
    setTimeout(() => setDownloadingId(null), 1500);
  };

  const handleDelete = (id: string) => {
    const updated = deleteSavedJob(id);
    onJobsChange(updated);
  };

  const handleClearAll = () => {
    clearSavedJobs();
    onJobsChange([]);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'image':
        return <ImageIcon className="w-4 h-4 text-blue-500" />;
      case 'data':
        return <Table className="w-4 h-4 text-emerald-500" />;
      case 'audio':
        return <Music className="w-4 h-4 text-rose-500" />;
      case 'archive':
        return <Archive className="w-4 h-4 text-amber-500" />;
      default:
        return <FileText className="w-4 h-4 text-indigo-500" />;
    }
  };

  return (
    <section className="w-full max-w-5xl mx-auto mt-12 mb-6" id="recent-conversions-section">
      <div
        className={`border rounded-2xl p-5 sm:p-6 shadow-sm transition-colors ${
          isDark
            ? 'bg-slate-900/60 border-slate-800/90 shadow-xl backdrop-blur-sm'
            : 'bg-white border-slate-200'
        }`}
      >
        {/* Header */}
        <div
          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b ${
            isDark ? 'border-slate-800' : 'border-slate-100'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-500/20">
              <History className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3
                  className={`text-sm font-bold ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  Recent Conversions
                </h3>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full border ${
                    isDark
                      ? 'bg-slate-800 text-slate-400 border-slate-700'
                      : 'bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                >
                  {recentJobs.length} of 5 saved
                </span>
              </div>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Stored locally in browser storage for quick re-download or re-processing
              </p>
            </div>
          </div>

          <button
            onClick={handleClearAll}
            id="btn-clear-recent-jobs"
            className="text-xs text-slate-400 hover:text-rose-500 font-medium transition-colors self-start sm:self-center flex items-center gap-1 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear History</span>
          </button>
        </div>

        {/* List of 5 jobs */}
        <div className="space-y-2.5">
          {recentJobs.map((job) => (
            <div
              key={job.id}
              id={`recent-job-${job.id}`}
              className={`p-3.5 rounded-xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-3 group ${
                isDark
                  ? 'bg-slate-950/70 border-slate-800/80 hover:border-slate-700'
                  : 'bg-slate-50 border-slate-200 hover:border-slate-300'
              }`}
            >
              {/* Left meta */}
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${
                    isDark
                      ? 'bg-slate-900 border-slate-800'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  {getCategoryIcon(job.category)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`text-xs font-semibold truncate max-w-[180px] sm:max-w-[240px] ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {job.convertedFilename}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono uppercase font-bold border border-indigo-500/20">
                      .{job.targetExtension}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {formatRelativeTime(job.timestamp)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                    <span>From: {job.originalName}</span>
                    <span>•</span>
                    <span>{formatBytes(job.convertedSize)}</span>
                  </div>
                </div>
              </div>

              {/* Right actions */}
              <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                {/* Re-process / Load to queue button */}
                <button
                  onClick={() => onReprocessJob(job)}
                  id={`btn-reprocess-${job.id}`}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 border transition-colors cursor-pointer ${
                    isDark
                      ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border-slate-700'
                      : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200 shadow-xs'
                  }`}
                  title="Load file back into queue to convert to another format or change settings"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Re-process</span>
                </button>

                {/* Re-download button */}
                <button
                  onClick={() => handleDownload(job)}
                  disabled={!job.canRedownload}
                  id={`btn-redownload-${job.id}`}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
                    job.canRedownload
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20'
                      : isDark
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300'
                  }`}
                  title={
                    job.canRedownload
                      ? 'Download file directly from local storage'
                      : 'File was larger than storage quota; click Re-process to regenerate'
                  }
                >
                  {downloadingId === job.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-white" />
                      <span>Downloaded!</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>Re-download</span>
                    </>
                  )}
                </button>

                {/* Delete button */}
                <button
                  onClick={() => handleDelete(job.id)}
                  id={`btn-delete-recent-${job.id}`}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                  title="Remove from history"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
