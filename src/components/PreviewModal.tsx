import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { QueueItem } from '../types';
import { formatBytes } from '../utils/formatRegistry';
import { triggerDownload } from '../utils/converters';
import {
  X,
  Download,
  Copy,
  Check,
  ArrowRight,
  Maximize2,
  FileText,
  Music,
  Columns,
  Square,
  Sparkles,
} from 'lucide-react';

interface PreviewModalProps {
  item: QueueItem | null;
  onClose: () => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({ item, onClose }) => {
  const { isDark } = useTheme();
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<'split' | 'convertedOnly'>('split');

  if (!item || !item.result) return null;

  const isImage = item.category === 'image';
  const isData = item.category === 'data' || item.category === 'document';
  const isAudio = item.category === 'audio';

  const handleCopy = async () => {
    if (item.result?.textContent) {
      await navigator.clipboard.writeText(item.result.textContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (item.result) {
      triggerDownload(item.result.blob, item.result.filename);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className={`border rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden transition-colors ${
          isDark
            ? 'bg-slate-900 border-slate-800'
            : 'bg-white border-slate-200'
        }`}
        onClick={(e) => e.stopPropagation()}
        id="preview-modal"
      >
        {/* Header */}
        <div
          className={`p-4 sm:p-5 border-b flex items-center justify-between transition-colors ${
            isDark
              ? 'border-slate-800 bg-slate-950/60'
              : 'border-slate-100 bg-slate-50/80'
          }`}
        >
          <div className="flex items-center gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h3
                  className={`text-base font-bold truncate max-w-sm sm:max-w-md ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {item.result.filename}
                </h3>
                <span className="text-xs px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono uppercase font-bold border border-indigo-500/20">
                  {item.result.extension}
                </span>
              </div>
              <p className={`text-xs mt-0.5 flex items-center gap-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                <span>Original: {formatBytes(item.file.size)}</span>
                <ArrowRight className="w-3 h-3 text-slate-400" />
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                  Converted: {formatBytes(item.result.size)}
                </span>
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            {isImage && (
              <div
                className={`hidden sm:flex items-center rounded-lg p-0.5 border text-xs ${
                  isDark
                    ? 'bg-slate-800 border-slate-700'
                    : 'bg-slate-100 border-slate-200'
                }`}
              >
                <button
                  onClick={() => setViewMode('split')}
                  className={`px-2.5 py-1 rounded-md flex items-center gap-1 transition-colors cursor-pointer ${
                    viewMode === 'split'
                      ? isDark
                        ? 'bg-slate-700 text-white font-medium'
                        : 'bg-white text-slate-900 font-medium shadow-xs'
                      : isDark
                      ? 'text-slate-400 hover:text-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Columns className="w-3.5 h-3.5" />
                  <span>Side-by-Side</span>
                </button>
                <button
                  onClick={() => setViewMode('convertedOnly')}
                  className={`px-2.5 py-1 rounded-md flex items-center gap-1 transition-colors cursor-pointer ${
                    viewMode === 'convertedOnly'
                      ? isDark
                        ? 'bg-slate-700 text-white font-medium'
                        : 'bg-white text-slate-900 font-medium shadow-xs'
                      : isDark
                      ? 'text-slate-400 hover:text-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Square className="w-3.5 h-3.5" />
                  <span>Converted Only</span>
                </button>
              </div>
            )}

            {item.result.textContent && (
              <button
                onClick={handleCopy}
                id="modal-btn-copy"
                className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 border transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-500">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            )}

            <button
              onClick={handleDownload}
              id="modal-btn-download"
              className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-emerald-600/20 transition-all active:scale-95 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>

            <button
              onClick={onClose}
              id="modal-btn-close"
              className={`p-1.5 rounded-lg transition-colors ml-1 cursor-pointer ${
                isDark
                  ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                  : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Preview Body */}
        <div
          className={`p-6 overflow-y-auto flex-1 flex flex-col items-center justify-center min-h-[360px] ${
            isDark ? 'bg-slate-950/40' : 'bg-slate-50/50'
          }`}
        >
          {/* IMAGE PREVIEW */}
          {isImage && (
            <div className="w-full flex flex-col items-center">
              {viewMode === 'split' && item.previewUrl ? (
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Original */}
                  <div className="flex flex-col items-center">
                    <span className={`text-xs font-semibold mb-2 uppercase tracking-wider ${
                      isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                      Original ({item.originalExtension.toUpperCase()} • {formatBytes(item.file.size)})
                    </span>
                    <div
                      className={`w-full h-72 rounded-xl border p-2 flex items-center justify-center overflow-hidden ${
                        isDark
                          ? 'bg-slate-950 border-slate-800 [background-size:12px_12px] bg-[radial-gradient(#1e293b_1px,transparent_1px)]'
                          : 'bg-white border-slate-200 [background-size:12px_12px] bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] shadow-xs'
                      }`}
                    >
                      <img
                        src={item.previewUrl}
                        alt="Original source"
                        className="max-h-full max-w-full object-contain rounded-lg shadow-md"
                      />
                    </div>
                  </div>

                  {/* Converted */}
                  <div className="flex flex-col items-center">
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-2 uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Converted ({item.result.extension.toUpperCase()} • {formatBytes(item.result.size)})
                    </span>
                    <div
                      className={`w-full h-72 rounded-xl border p-2 flex items-center justify-center overflow-hidden ${
                        isDark
                          ? 'bg-slate-950 border-emerald-500/30 [background-size:12px_12px] bg-[radial-gradient(#1e293b_1px,transparent_1px)]'
                          : 'bg-white border-emerald-500/40 [background-size:12px_12px] bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] shadow-xs'
                      }`}
                    >
                      {item.result.dataUrl ? (
                        <img
                          src={item.result.dataUrl}
                          alt="Converted output"
                          className="max-h-full max-w-full object-contain rounded-lg shadow-md"
                        />
                      ) : (
                        <div className={`text-center text-xs p-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                          <p className={`font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Format ready for download</p>
                          <p className="mt-1">Use the download button above to save your {item.result.extension.toUpperCase()} file.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-full flex flex-col items-center">
                  <div
                    className={`w-full max-w-2xl h-96 rounded-xl border p-4 flex items-center justify-center overflow-hidden ${
                      isDark
                        ? 'bg-slate-950 border-slate-800 [background-size:12px_12px] bg-[radial-gradient(#1e293b_1px,transparent_1px)]'
                        : 'bg-white border-slate-200 [background-size:12px_12px] bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] shadow-xs'
                    }`}
                  >
                    {item.result.dataUrl ? (
                      <img
                        src={item.result.dataUrl}
                        alt="Converted output"
                        className="max-h-full max-w-full object-contain rounded-lg shadow-lg"
                      />
                    ) : (
                      <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Converted image ready</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* CODE / DATA / TEXT PREVIEW */}
          {isData && (
            <div className="w-full h-full flex flex-col">
              <div className={`flex items-center justify-between text-xs mb-2 px-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                <span>Output Formatted Text Preview ({item.result.extension.toUpperCase()})</span>
                <span>{item.result.textContent?.length || 0} characters</span>
              </div>
              <div
                className={`w-full max-h-96 overflow-y-auto p-4 rounded-xl border font-mono text-xs leading-relaxed select-text whitespace-pre-wrap ${
                  isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-200'
                    : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                {item.result.textContent || 'No preview available'}
              </div>
            </div>
          )}

          {/* AUDIO PREVIEW */}
          {isAudio && (
            <div
              className={`w-full max-w-lg flex flex-col items-center text-center p-6 rounded-2xl border ${
                isDark
                  ? 'bg-slate-950 border-slate-800'
                  : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <div className="w-16 h-16 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center mb-4 border border-rose-500/20">
                <Music className="w-8 h-8" />
              </div>

              <h4 className={`text-base font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {item.result.filename}
              </h4>
              <p className={`text-xs mb-6 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                16-Bit PCM Decoded Audio • {formatBytes(item.result.size)}
              </p>

              {item.result.dataUrl && (
                <audio
                  controls
                  src={item.result.dataUrl}
                  className="w-full accent-rose-500 rounded-lg"
                />
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className={`p-4 border-t flex items-center justify-between text-xs transition-colors ${
            isDark
              ? 'border-slate-800 bg-slate-950/60 text-slate-400'
              : 'border-slate-100 bg-slate-50/80 text-slate-500'
          }`}
        >
          <span>Processed locally in-browser memory</span>
          <button
            onClick={onClose}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              isDark
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
            }`}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
