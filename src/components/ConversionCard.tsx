import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { QueueItem } from '../types';
import { formatBytes, getSupportedTargets } from '../utils/formatRegistry';
import { triggerDownload } from '../utils/download';
import {
  Download,
  Trash2,
  ArrowLeftRight,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

interface ConversionCardProps {
  item: QueueItem;
  onUpdateTarget: (id: string, targetExt: string) => void;
  onConvertSingle: (id: string) => void;
  onRemove: (id: string) => void;
}

export const ConversionCard: React.FC<ConversionCardProps> = ({
  item,
  onUpdateTarget,
  onConvertSingle,
  onRemove,
}) => {
  const { isDark } = useTheme();

  const supportedTargets = getSupportedTargets(item.originalExtension);

  return (
    <div
      id={`conversion-card-${item.id}`}
      className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
        item.status === 'completed'
          ? isDark
            ? 'bg-slate-900/80 border-emerald-500/30 shadow-lg shadow-emerald-500/5'
            : 'bg-emerald-50/30 border-emerald-300 shadow-sm'
          : item.status === 'error'
          ? isDark
            ? 'bg-slate-900/80 border-rose-500/30'
            : 'bg-rose-50/30 border-rose-300 shadow-sm'
          : item.status === 'converting'
          ? isDark
            ? 'bg-slate-900/90 border-indigo-500/50 shadow-lg shadow-indigo-500/10'
            : 'bg-indigo-50/30 border-indigo-300 shadow-sm'
          : isDark
          ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
          : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
      }`}
    >
      <div className="p-4 sm:p-5 flex flex-col gap-3">
        {/* Row: extension badge, name + size, Output select, actions */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          {/* File meta: text-only extension badge + name/size */}
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <span
              className={`file-ic shrink-0 inline-flex items-center justify-center min-w-12 h-12 px-2 rounded-xl border font-mono text-xs font-bold uppercase ${
                isDark
                  ? 'bg-slate-800/90 border-slate-700/60 text-indigo-300'
                  : 'bg-slate-100 border-slate-200 text-indigo-600'
              }`}
            >
              {item.originalExtension || 'FILE'}
            </span>

            <div className="min-w-0 flex-1">
              <p
                className={`text-sm font-semibold truncate ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                {item.name}
              </p>
              <p
                className={`text-xs mt-0.5 ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {formatBytes(item.file.size)}
              </p>
            </div>
          </div>

          {/* Done badge in the middle of the row */}
          {item.status === 'completed' && (
            <span className="inline-flex items-center gap-1.5 self-center sm:self-auto shrink-0 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              Done
            </span>
          )}

          {/* Output selector + action buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <label
              htmlFor={`select-target-${item.id}`}
              className={`text-xs font-medium ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              Output:
            </label>

            <select
              value={item.targetExtension}
              onChange={(e) => onUpdateTarget(item.id, e.target.value)}
              disabled={item.status === 'converting'}
              id={`select-target-${item.id}`}
              aria-label={`Output format for ${item.name}`}
              className={`bg-transparent text-sm font-bold focus:outline-none cursor-pointer uppercase border rounded-lg px-3 py-2.5 ${
                isDark
                  ? 'text-indigo-300 border-slate-700'
                  : 'text-indigo-600 border-slate-300'
              }`}
            >
              {supportedTargets.map((target) => (
                <option
                  key={target}
                  value={target}
                  className={
                    isDark
                      ? 'bg-slate-900 text-slate-200 uppercase'
                      : 'bg-white text-slate-800 uppercase'
                  }
                >
                  {target.toUpperCase()}
                </option>
              ))}
            </select>

            {item.status === 'completed' && item.result ? (
              <button
                onClick={() => triggerDownload(item.result!.blob, item.result!.filename)}
                id={`btn-download-${item.id}`}
                className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-sm font-semibold flex items-center gap-1.5 shadow-md shadow-indigo-600/25 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/40 active:scale-95 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            ) : item.status === 'error' ? (
              <button
                onClick={() => onConvertSingle(item.id)}
                id={`btn-retry-${item.id}`}
                className="px-5 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <ArrowLeftRight className="w-4 h-4" />
                <span>Retry</span>
              </button>
            ) : (
              <button
                onClick={() => onConvertSingle(item.id)}
                disabled={item.status === 'converting'}
                id={`btn-convert-${item.id}`}
                className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 text-white text-sm font-semibold flex items-center gap-1.5 shadow-md shadow-indigo-600/25 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/40 active:scale-95 cursor-pointer"
              >
                <ArrowLeftRight className={`w-4 h-4 ${item.status === 'converting' ? 'animate-spin' : ''}`} />
                <span>Convert</span>
              </button>
            )}

            {/* Remove item */}
            <button
              onClick={() => onRemove(item.id)}
              disabled={item.status === 'converting'}
              id={`btn-remove-${item.id}`}
              aria-label={`Remove ${item.name}`}
              className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                isDark
                  ? 'bg-slate-800/60 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 border-slate-700/60'
                  : 'bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 border-slate-200'
              }`}
              title="Remove file"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Status line */}
        {item.status === 'converting' && (
          <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium flex items-center gap-1.5">
            <ArrowLeftRight className="w-3.5 h-3.5 animate-spin" />
            {item.progressText || `Converting extension to .${item.targetExtension}...`}
          </p>
        )}

        {item.status === 'error' && (
          <p className="text-xs text-rose-600 dark:text-rose-400 font-medium flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5" />
            {item.error || 'Conversion failed'}
          </p>
        )}
      </div>
    </div>
  );
};
