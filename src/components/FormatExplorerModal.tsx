import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import {
  FORMAT_DEFINITIONS,
  POPULAR_PRESETS,
} from '../utils/formatRegistry';
import { FormatCategory } from '../types';
import {
  X,
  Search,
  ArrowRight,
  Sparkles,
  Layers,
  Image,
  Table,
  FileCode,
  Music,
  FileText,
  Check,
} from 'lucide-react';

interface FormatExplorerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPreset?: (from: string, to: string) => void;
}

export const FormatExplorerModal: React.FC<FormatExplorerModalProps> = ({
  isOpen,
  onClose,
  onSelectPreset,
}) => {
  const { isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | FormatCategory>('all');

  if (!isOpen) return null;

  // v74 SEO: the registry keeps alias entries (jpeg/tif/yml/heif) so uploaded
  // files are detected, and a zip "unpack" pseudo-output. The modal must show
  // only real, canonical conversion pathways: no aliases, no unpack, no
  // self-pairs (jpg -> jpeg is jpg -> jpg). Every output badge links to its
  // real conversion page (all canonical pairs have one — verified).
  const HIDDEN_EXTENSIONS = new Set(['jpeg', 'tif', 'yml', 'heif', 'zip']);
  const canonicalOutputs = (fmt: (typeof FORMAT_DEFINITIONS)[string]) =>
    Array.from(
      new Set(
        fmt.supportedOutputs
          .map((out) => (out === 'jpeg' ? 'jpg' : out))
          .filter((out) => out !== 'unpack' && out !== fmt.extension)
      )
    );
  const formats = Object.values(FORMAT_DEFINITIONS).filter(
    (fmt) => !HIDDEN_EXTENSIONS.has(fmt.extension)
  );

  const filteredFormats = formats.filter((fmt) => {
    const matchesCategory = selectedCategory === 'all' || fmt.category === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    if (!query) return matchesCategory;

    const matchesName = fmt.name.toLowerCase().includes(query);
    const matchesExt = fmt.extension.toLowerCase().includes(query);
    const matchesDesc = fmt.description.toLowerCase().includes(query);
    const matchesOutputs = canonicalOutputs(fmt).some((out) => out.toLowerCase().includes(query));

    return matchesCategory && (matchesName || matchesExt || matchesDesc || matchesOutputs);
  });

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
        id="format-explorer-modal"
      >
        {/* Header */}
        <div
          className={`p-5 border-b flex items-center justify-between transition-colors ${
            isDark ? 'border-slate-800 bg-slate-950/60' : 'border-slate-100 bg-slate-50/80'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-500/20">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Supported File Extensions & Matrix
              </h3>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Explore all client-side conversion pathways available in ExtensionSwap
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            id="btn-close-explorer"
            aria-label="Close format explorer"
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              isDark
                ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                : 'text-slate-600 hover:text-slate-700 hover:bg-slate-100'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Category Filter */}
        <div
          className={`p-4 border-b flex flex-col sm:flex-row gap-3 items-center justify-between transition-colors ${
            isDark ? 'border-slate-800/80 bg-slate-900/60' : 'border-slate-100 bg-white'
          }`}
        >
          {/* Search bar */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search extensions (e.g. jpg, png, csv)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-9 pr-3 py-2 rounded-xl text-xs focus:outline-none focus:border-indigo-500 border transition-colors ${
                isDark
                  ? 'bg-slate-950 border-slate-800 text-slate-200 placeholder-slate-400'
                  : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-600'
              }`}
            />
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            {(['all', 'image', 'data', 'document', 'audio'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : isDark
                    ? 'bg-slate-800/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                {cat === 'all' ? 'All Formats' : `${cat}s`}
              </button>
            ))}
          </div>
        </div>

        {/* Popular Presets Bar */}
        <div
          className={`px-5 py-3 border-b overflow-x-auto flex items-center gap-2 transition-colors ${
            isDark ? 'bg-slate-950/40 border-slate-800/60' : 'bg-slate-50 border-slate-100'
          }`}
        >
          <span className={`text-xs font-semibold shrink-0 flex items-center gap-1 ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            <Sparkles className="w-3 h-3 text-amber-500" />
            Popular:
          </span>
          {POPULAR_PRESETS.slice(0, 6).map((p) => (
            <a
              key={`${p.from}-${p.to}`}
              href={`/${p.from}-to-${p.to}.html`}
              className={`text-xs px-2.5 py-1 rounded-md font-mono font-medium shrink-0 flex items-center gap-1 border ${
                isDark
                  ? 'bg-slate-800 text-slate-300 border-slate-700'
                  : 'bg-white text-slate-700 border-slate-200 shadow-2xs'
              }`}
            >
              <span className="uppercase">{p.from}</span>
              <ArrowRight className="w-3 h-3 text-indigo-500" />
              <span className="uppercase text-indigo-600 dark:text-indigo-300 font-bold">{p.to}</span>
            </a>
          ))}
        </div>

        {/* Formats Grid */}
        <div
          className={`p-5 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 ${
            isDark ? 'bg-slate-900' : 'bg-slate-50/50'
          }`}
        >
          {filteredFormats.map((fmt) => (
            <div
              key={fmt.extension}
              className={`p-4 rounded-xl border transition-colors flex flex-col justify-between ${
                isDark
                  ? 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono font-bold uppercase ${
                        isDark ? 'bg-slate-800 text-indigo-400' : 'bg-indigo-50 text-indigo-700'
                      }`}
                    >
                      .{fmt.extension}
                    </span>
                    <div>
                      <h4 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {fmt.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 font-mono">{fmt.mimeType}</p>
                    </div>
                  </div>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded capitalize ${
                      isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {fmt.category}
                  </span>
                </div>

                <p className={`text-xs mb-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {fmt.description}
                </p>
              </div>

              {/* Supported output badges */}
              <div className={`pt-2.5 border-t ${isDark ? 'border-slate-800/80' : 'border-slate-100'}`}>
                <span className="text-[11px] text-slate-400 font-semibold block mb-1.5 uppercase tracking-wider">
                  Can be converted to:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {canonicalOutputs(fmt).map((target) => (
                    <a
                      key={target}
                      href={`/${fmt.extension}-to-${target}.html`}
                      className="text-xs px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20 font-mono font-semibold uppercase hover:bg-indigo-500/20"
                    >
                      .{target}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          className={`p-4 border-t flex items-center justify-between text-xs transition-colors ${
            isDark ? 'border-slate-800 bg-slate-950/60 text-slate-400' : 'border-slate-100 bg-slate-50/80 text-slate-500'
          }`}
        >
          <span>Total {filteredFormats.length} extensions listed</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-colors cursor-pointer"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
