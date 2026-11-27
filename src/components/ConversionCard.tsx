import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import {
  QueueItem,
  ConversionOptions,
} from '../types';
import {
  formatBytes,
  getSupportedTargets,
  FORMAT_DEFINITIONS,
} from '../utils/formatRegistry';
import { triggerDownload } from '../utils/converters';
import {
  FileText,
  Image as ImageIcon,
  Music,
  Table,
  FileCode,
  Archive,
  SlidersHorizontal,
  Download,
  Eye,
  Trash2,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Copy,
  Check,
} from 'lucide-react';

interface ConversionCardProps {
  item: QueueItem;
  onUpdateTarget: (id: string, targetExt: string) => void;
  onOptionsChange: (id: string, options: Partial<ConversionOptions>) => void;
  onConvertSingle: (id: string) => void;
  onRemove: (id: string) => void;
  onOpenPreview: (item: QueueItem) => void;
}

export const ConversionCard: React.FC<ConversionCardProps> = ({
  item,
  onUpdateTarget,
  onOptionsChange,
  onConvertSingle,
  onRemove,
  onOpenPreview,
}) => {
  const { isDark } = useTheme();
  const [showOptions, setShowOptions] = useState(false);
  const [copied, setCopied] = useState(false);

  const supportedTargets = getSupportedTargets(item.originalExtension);
  const targetExt = (item.targetExtension || '').toLowerCase();
  const isJpg = targetExt === 'jpg' || targetExt === 'jpeg';
  const isPng = targetExt === 'png';
  const isWebp = targetExt === 'webp';
  const hasQualitySlider = isJpg || isPng || isWebp;

  const isImage = item.category === 'image';
  const isData = item.category === 'data';
  const isAudio = item.category === 'audio';

  // Calculate size change
  const renderSizeDiff = () => {
    if (!item.result) return null;
    const diff = item.result.size - item.file.size;
    const percent = Math.round((diff / item.file.size) * 100);

    if (diff < 0) {
      return (
        <span className="text-xs px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-500 font-medium">
          {Math.abs(percent)}% smaller
        </span>
      );
    } else if (diff > 0) {
      return (
        <span
          className={`text-xs px-2 py-0.5 rounded-md font-medium ${
            isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-600'
          }`}
        >
          +{percent}%
        </span>
      );
    }
    return (
      <span
        className={`text-xs px-2 py-0.5 rounded-md font-medium ${
          isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-600'
        }`}
      >
        Same size
      </span>
    );
  };

  const getCategoryIcon = () => {
    switch (item.category) {
      case 'image':
        return <ImageIcon className="w-5 h-5 text-blue-500" />;
      case 'data':
        return <Table className="w-5 h-5 text-emerald-500" />;
      case 'audio':
        return <Music className="w-5 h-5 text-rose-500" />;
      case 'archive':
        return <Archive className="w-5 h-5 text-amber-500" />;
      default:
        return <FileText className="w-5 h-5 text-indigo-500" />;
    }
  };

  const handleCopy = async () => {
    if (item.result?.textContent) {
      await navigator.clipboard.writeText(item.result.textContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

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
      <div className="p-4 sm:p-5 flex flex-col gap-4">
        {/* Top row: Thumbnail/Icon, Name, Source Ext, Target Selector, Status */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* File Meta */}
          <div className="flex items-center gap-3 min-w-0">
            {/* Visual thumbnail or Icon */}
            <div
              className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 overflow-hidden ${
                isDark
                  ? 'bg-slate-800/90 border-slate-700/60'
                  : 'bg-slate-100 border-slate-200'
              }`}
            >
              {item.previewUrl ? (
                <img
                  src={item.previewUrl}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                getCategoryIcon()
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p
                  className={`text-sm font-semibold truncate max-w-[200px] sm:max-w-[280px] ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {item.name}
                </p>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded font-mono uppercase font-bold shrink-0 ${
                    isDark
                      ? 'bg-slate-800 text-slate-300'
                      : 'bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  {item.originalExtension || 'FILE'}
                </span>
              </div>
              <p
                className={`text-xs mt-0.5 flex items-center gap-2 ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                <span>{formatBytes(item.file.size)}</span>
                <span>•</span>
                <span className="capitalize">{item.category}</span>
              </p>
            </div>
          </div>

          {/* Target Extension Selector & Conversion controls */}
          <div className="flex items-center gap-2 sm:self-center">
            <div
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border ${
                isDark
                  ? 'bg-slate-950/70 border-slate-800'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span
                className={`text-xs font-medium flex items-center gap-1 ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                <span>to</span>
                <ArrowRight
                  className={`w-3.5 h-3.5 ${
                    isDark ? 'text-indigo-400' : 'text-indigo-600'
                  }`}
                />
              </span>

              <select
                value={item.targetExtension}
                onChange={(e) => onUpdateTarget(item.id, e.target.value)}
                disabled={item.status === 'converting'}
                id={`select-target-${item.id}`}
                className={`bg-transparent text-sm font-bold focus:outline-none cursor-pointer uppercase ${
                  isDark ? 'text-indigo-300' : 'text-indigo-600'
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
                    .{target} {FORMAT_DEFINITIONS[target]?.name ? `(${FORMAT_DEFINITIONS[target].name.split(' ')[0]})` : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Quick settings gear */}
            <button
              onClick={() => setShowOptions(!showOptions)}
              id={`btn-options-${item.id}`}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                showOptions
                  ? isDark
                    ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
                    : 'bg-indigo-50 text-indigo-600 border-indigo-200'
                  : isDark
                  ? 'bg-slate-800/80 text-slate-400 hover:text-slate-200 border-slate-700/60 hover:bg-slate-800'
                  : 'bg-slate-100 text-slate-500 hover:text-slate-800 border-slate-200 hover:bg-slate-200/70'
              }`}
              title="Conversion options and tuning"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>

            {/* Remove item */}
            <button
              onClick={() => onRemove(item.id)}
              disabled={item.status === 'converting'}
              id={`btn-remove-${item.id}`}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isDark
                  ? 'bg-slate-800/60 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 border-slate-700/60'
                  : 'bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 border-slate-200'
              }`}
              title="Remove file"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quality & File Size Optimization Range Slider for JPEG and PNG */}
        {hasQualitySlider && (
          <div
            id={`quality-tuning-${item.id}`}
            className={`p-3 sm:p-3.5 rounded-xl border flex flex-col gap-2.5 transition-colors ${
              isDark
                ? 'bg-slate-950/50 border-slate-800/80'
                : 'bg-slate-50/80 border-slate-200'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center border ${
                    isDark
                      ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                      : 'bg-indigo-50 text-indigo-600 border-indigo-200'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span
                    className={`text-xs font-semibold ${
                      isDark ? 'text-slate-200' : 'text-slate-900'
                    }`}
                  >
                    {isPng
                      ? 'PNG Quality & Size Optimization'
                      : isWebp
                      ? 'WebP Quality & Compression'
                      : 'JPEG Quality & Compression'}
                  </span>
                  <span
                    className={`text-[11px] ml-2 hidden sm:inline ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {isPng
                      ? 'Optimize palette quantization & DEFLATE compression'
                      : 'Optimize compression ratio to reduce file size'}
                  </span>
                </div>
              </div>

              {/* Quality value & compression level pill */}
              <div className="flex items-center gap-2">
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${
                    (item.options.imageQuality ?? 0.9) >= 0.95
                      ? 'bg-purple-500/10 text-purple-600 dark:text-purple-300 border-purple-500/30'
                      : (item.options.imageQuality ?? 0.9) >= 0.75
                      ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border-indigo-500/30'
                      : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/30'
                  }`}
                >
                  {(item.options.imageQuality ?? 0.9) >= 0.95
                    ? (isPng ? 'Lossless / Maximum Fidelity' : 'Maximum Quality')
                    : (item.options.imageQuality ?? 0.9) >= 0.75
                    ? 'Balanced (Recommended)'
                    : 'Max Compression (Smallest File)'}
                </span>

                <span
                  className={`font-mono text-xs font-bold px-2 py-0.5 rounded border ${
                    isDark
                      ? 'text-indigo-300 bg-slate-900 border-slate-800'
                      : 'text-indigo-700 bg-white border-slate-200'
                  }`}
                >
                  {Math.round((item.options.imageQuality ?? 0.9) * 100)}%
                </span>
              </div>
            </div>

            {/* Slider track and quick presets */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex-1 flex items-center gap-2.5">
                <span
                  className={`text-[10px] font-medium shrink-0 ${
                    isDark ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  10% (Smaller)
                </span>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.05"
                  value={item.options.imageQuality ?? 0.9}
                  onChange={(e) =>
                    onOptionsChange(item.id, { imageQuality: parseFloat(e.target.value) })
                  }
                  disabled={item.status === 'converting'}
                  id={`quality-slider-${item.id}`}
                  className={`w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-indigo-600 disabled:opacity-50 ${
                    isDark ? 'bg-slate-800' : 'bg-slate-200'
                  }`}
                  title={`${isPng ? 'PNG' : 'JPEG'} Quality: ${Math.round((item.options.imageQuality ?? 0.9) * 100)}%`}
                />
                <span
                  className={`text-[10px] font-medium shrink-0 ${
                    isDark ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  100% (High Res)
                </span>
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex items-center gap-1 shrink-0 self-end sm:self-center">
                {[
                  { label: '60%', value: 0.6, tip: 'Compact' },
                  { label: '80%', value: 0.8, tip: 'Balanced' },
                  { label: '90%', value: 0.9, tip: 'High' },
                  { label: '100%', value: 1.0, tip: 'Max' },
                ].map((preset) => {
                  const isActive = Math.abs((item.options.imageQuality ?? 0.9) - preset.value) < 0.03;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      disabled={item.status === 'converting'}
                      onClick={() => onOptionsChange(item.id, { imageQuality: preset.value })}
                      id={`btn-preset-${preset.label.replace('%', '')}-${item.id}`}
                      className={`px-2 py-0.5 text-[10px] rounded-md font-medium border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                          : isDark
                          ? 'bg-slate-900 text-slate-400 hover:text-slate-200 border-slate-800 hover:border-slate-700'
                          : 'bg-white text-slate-600 hover:text-slate-900 border-slate-200 hover:bg-slate-100'
                      }`}
                      title={`Quick set to ${preset.label} (${preset.tip})`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Options drawer (Collapsible) */}
        {showOptions && (
          <div
            className={`pt-3 border-t grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs p-3 rounded-xl transition-colors ${
              isDark
                ? 'border-slate-800/80 bg-slate-950/40 text-slate-300'
                : 'border-slate-200 bg-slate-50 text-slate-700'
            }`}
          >
            {/* Image options */}
            {(isImage || hasQualitySlider) && (
              <>
                {['jpg', 'jpeg', 'webp', 'png'].includes(item.targetExtension) && (
                  <div>
                    <div
                      className={`flex justify-between mb-1 font-medium ${
                        isDark ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      <span>{item.targetExtension.toUpperCase()} Quality</span>
                      <span className="font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                        {Math.round((item.options.imageQuality ?? 0.9) * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0.1"
                      max="1.0"
                      step="0.05"
                      value={item.options.imageQuality ?? 0.9}
                      onChange={(e) =>
                        onOptionsChange(item.id, { imageQuality: parseFloat(e.target.value) })
                      }
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                    <p className={`text-[10px] mt-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                      {item.targetExtension === 'png'
                        ? 'Quantizes color levels to minimize PNG file size.'
                        : 'Adjusts compression to minimize file size.'}
                    </p>
                  </div>
                )}

                {['jpg', 'jpeg', 'bmp'].includes(item.targetExtension) && (
                  <div>
                    <span
                      className={`block mb-1 font-medium ${
                        isDark ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      Fill Transparent Canvas
                    </span>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={item.options.backgroundColor}
                        onChange={(e) =>
                          onOptionsChange(item.id, { backgroundColor: e.target.value })
                        }
                        className="w-7 h-7 rounded border border-slate-300 dark:border-slate-700 bg-transparent cursor-pointer"
                      />
                      <span className="text-slate-500 font-mono text-[11px]">
                        {item.options.backgroundColor}
                      </span>
                    </div>
                  </div>
                )}

                {item.targetExtension === 'ico' && (
                  <div>
                    <span
                      className={`block mb-1 font-medium ${
                        isDark ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      Icon Dimension
                    </span>
                    <select
                      value={item.options.icoSize}
                      onChange={(e) =>
                        onOptionsChange(item.id, { icoSize: parseInt(e.target.value) })
                      }
                      className={`w-full rounded-lg p-1.5 border font-medium ${
                        isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-200'
                          : 'bg-white border-slate-300 text-slate-800'
                      }`}
                    >
                      <option value="16">16 x 16 px (Browser tab)</option>
                      <option value="32">32 x 32 px (Standard favicon)</option>
                      <option value="48">48 x 48 px (Windows desktop)</option>
                      <option value="64">64 x 64 px (Hi-DPI display)</option>
                      <option value="128">128 x 128 px (Large icon)</option>
                      <option value="256">256 x 256 px (Ultra HD icon)</option>
                    </select>
                  </div>
                )}

                <div className="flex items-center gap-2 self-center pt-2">
                  <label
                    className={`flex items-center gap-2 cursor-pointer font-medium ${
                      isDark ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={item.options.grayscale}
                      onChange={(e) =>
                        onOptionsChange(item.id, { grayscale: e.target.checked })
                      }
                      className="rounded border-slate-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span>Convert to Grayscale (B&W)</span>
                  </label>
                </div>
              </>
            )}

            {/* Data options */}
            {isData && (
              <>
                {['csv', 'tsv'].includes(item.targetExtension) && (
                  <div>
                    <span
                      className={`block mb-1 font-medium ${
                        isDark ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      CSV Delimiter
                    </span>
                    <select
                      value={item.options.csvDelimiter}
                      onChange={(e) =>
                        onOptionsChange(item.id, { csvDelimiter: e.target.value as any })
                      }
                      className={`w-full rounded-lg p-1.5 border font-medium ${
                        isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-200'
                          : 'bg-white border-slate-300 text-slate-800'
                      }`}
                    >
                      <option value=",">Comma (,)</option>
                      <option value=";">Semicolon (;)</option>
                      <option value="&#9;">Tab (\t)</option>
                      <option value="|">Pipe (|)</option>
                    </select>
                  </div>
                )}

                {['json', 'yaml'].includes(item.targetExtension) && (
                  <div>
                    <span
                      className={`block mb-1 font-medium ${
                        isDark ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      Code Formatting
                    </span>
                    <select
                      value={item.options.jsonIndent}
                      onChange={(e) =>
                        onOptionsChange(item.id, { jsonIndent: parseInt(e.target.value) })
                      }
                      className={`w-full rounded-lg p-1.5 border font-medium ${
                        isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-200'
                          : 'bg-white border-slate-300 text-slate-800'
                      }`}
                    >
                      <option value="2">2 Spaces (Standard)</option>
                      <option value="4">4 Spaces (Readable)</option>
                      <option value="0">Minified (Compact)</option>
                    </select>
                  </div>
                )}
              </>
            )}

            {/* Audio options */}
            {isAudio && (
              <>
                <div>
                  <span
                    className={`block mb-1 font-medium ${
                      isDark ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    Channels
                  </span>
                  <select
                    value={item.options.audioChannels}
                    onChange={(e) =>
                      onOptionsChange(item.id, { audioChannels: e.target.value as any })
                    }
                    className={`w-full rounded-lg p-1.5 border font-medium ${
                      isDark
                        ? 'bg-slate-900 border-slate-700 text-slate-200'
                        : 'bg-white border-slate-300 text-slate-800'
                    }`}
                  >
                    <option value="stereo">Stereo (2 Channels)</option>
                    <option value="mono">Mono (Single Channel)</option>
                  </select>
                </div>

                <div>
                  <span
                    className={`block mb-1 font-medium ${
                      isDark ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    Sample Rate
                  </span>
                  <select
                    value={item.options.audioSampleRate}
                    onChange={(e) =>
                      onOptionsChange(item.id, {
                        audioSampleRate: parseInt(e.target.value) as any,
                      })
                    }
                    className={`w-full rounded-lg p-1.5 border font-medium ${
                      isDark
                        ? 'bg-slate-900 border-slate-700 text-slate-200'
                        : 'bg-white border-slate-300 text-slate-800'
                    }`}
                  >
                    <option value="48000">48,000 Hz (Studio Pro)</option>
                    <option value="44100">44,100 Hz (CD Standard)</option>
                    <option value="22050">22,050 Hz (Low Size)</option>
                  </select>
                </div>
              </>
            )}
          </div>
        )}

        {/* Bottom row: Conversion status / Results and action buttons */}
        <div
          className={`pt-3 border-t flex flex-wrap items-center justify-between gap-3 ${
            isDark ? 'border-slate-800/80' : 'border-slate-200'
          }`}
        >
          {/* Status info */}
          <div className="flex items-center gap-2">
            {item.status === 'idle' && (
              <span
                className={`text-xs flex items-center gap-1.5 ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-slate-400" />
                Ready to convert to .{item.targetExtension}
              </span>
            )}

            {item.status === 'converting' && (
              <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium flex items-center gap-1.5">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                Converting extension to .{item.targetExtension}...
              </span>
            )}

            {item.status === 'completed' && item.result && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Converted:
                </span>
                <span
                  className={`text-xs font-mono font-medium ${
                    isDark ? 'text-slate-200' : 'text-slate-800'
                  }`}
                >
                  {item.result.filename}
                </span>
                <span className="text-xs text-slate-500">
                  ({formatBytes(item.result.size)})
                </span>
                {renderSizeDiff()}
              </div>
            )}

            {item.status === 'error' && (
              <span className="text-xs text-rose-500 font-medium flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                {item.error || 'Conversion failed'}
              </span>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 ml-auto">
            {item.status === 'completed' && item.result ? (
              <>
                {/* Preview button */}
                <button
                  onClick={() => onOpenPreview(item)}
                  id={`btn-preview-${item.id}`}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 border transition-colors cursor-pointer ${
                    isDark
                      ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview</span>
                </button>

                {/* Copy if text content */}
                {item.result.textContent && (
                  <button
                    onClick={handleCopy}
                    id={`btn-copy-${item.id}`}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 border transition-colors cursor-pointer ${
                      isDark
                        ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                    }`}
                    title="Copy text to clipboard"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-emerald-500 font-medium">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}

                {/* Download button */}
                <button
                  onClick={() => triggerDownload(item.result!.blob, item.result!.filename)}
                  id={`btn-download-${item.id}`}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-emerald-600/20 transition-all active:scale-95 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>
              </>
            ) : item.status === 'error' ? (
              <button
                onClick={() => onConvertSingle(item.id)}
                id={`btn-retry-${item.id}`}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
            ) : (
              <button
                onClick={() => onConvertSingle(item.id)}
                disabled={item.status === 'converting'}
                id={`btn-convert-${item.id}`}
                className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-indigo-600/20 transition-all active:scale-95 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${item.status === 'converting' ? 'animate-spin' : ''}`} />
                <span>Convert</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
