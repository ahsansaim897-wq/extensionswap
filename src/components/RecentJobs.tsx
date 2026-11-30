import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { SessionRecent } from '../types';
import { formatBytes } from '../utils/formatRegistry';
import { triggerDownload } from '../utils/converters';
import { Download } from 'lucide-react';

interface RecentJobsProps {
  recentJobs: SessionRecent[];
}

const formatTime = (timestamp: number): string => {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
};

export const RecentJobs: React.FC<RecentJobsProps> = ({ recentJobs }) => {
  const { isDark } = useTheme();

  if (recentJobs.length === 0) return null;

  return (
    <section className="w-full mt-12 mb-6" id="recent-conversions-section">
      <div className="mb-4">
        <h3
          className={`text-sm font-bold ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          Recent conversions
        </h3>
        <p
          className={`text-xs mt-0.5 ${
            isDark ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          Finished in this session. Files are processed in your browser only, so
          this list clears when you close the tab.
        </p>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-3">
        {recentJobs.map((job) => (
          <div
            key={job.id}
            id={`recent-job-${job.id}`}
            className={`p-3.5 rounded-xl border flex flex-col gap-2 ${
              isDark
                ? 'bg-slate-950/70 border-slate-800/80'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <p
              className={`text-sm font-semibold truncate ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              {job.convertedFilename}
            </p>
            <p
              className={`text-xs ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              → .{job.targetExtension} · {formatTime(job.timestamp)} ·{' '}
              {formatBytes(job.convertedSize)}
            </p>
            <button
              onClick={() => triggerDownload(job.blob, job.convertedFilename)}
              id={`btn-redownload-${job.id}`}
              className={`mt-1 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 self-start transition-all active:scale-95 cursor-pointer ${
                isDark
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download again</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
