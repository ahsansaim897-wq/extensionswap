import React from 'react';
import {
  ArrowLeftRight,
  ShieldCheck,
  Layers,
  History,
  Cpu,
  Sun,
  Moon,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onOpenExplorer: () => void;
  queueCount: number;
  onClearQueue: () => void;
  recentJobsCount?: number;
  onScrollToRecent?: () => void;
  onScrollToConcepts?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenExplorer,
  queueCount,
  onClearQueue,
  recentJobsCount = 0,
  onScrollToRecent,
  onScrollToConcepts,
}) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header
      className={`border-b sticky top-0 z-40 backdrop-blur-md transition-colors duration-200 ${
        isDark
          ? 'border-slate-800/80 bg-slate-950/80'
          : 'border-slate-200/90 bg-white/90 shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/25 ring-1 ring-indigo-400/20">
            <ArrowLeftRight className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`font-bold text-lg tracking-tight ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                ExtensionSwap
              </span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  isDark
                    ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                    : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                }`}
              >
                Universal
              </span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                  isDark
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                }`}
              >
                100% FREE
              </span>
            </div>
            <p
              className={`text-xs hidden sm:block ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              Instant Client-Side Format & Extension Converter
            </p>
          </div>
        </div>


        {/* Center / Security badge */}
        <div
          className={`hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
            isDark
              ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
              : 'bg-emerald-50 border border-emerald-200 text-emerald-700'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>100% Private</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Toggle (Light / Dark) */}
          <button
            onClick={toggleTheme}
            id="btn-toggle-theme"
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              isDark
                ? 'text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800 border-slate-800'
                : 'text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 border-slate-300/80 shadow-xs'
            }`}
            title={isDark ? 'Switch to White / Light Theme' : 'Switch to Dark Theme'}
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          {onScrollToConcepts && (
            <button
              onClick={onScrollToConcepts}
              id="btn-nav-concepts"
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                isDark
                  ? 'text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800 border-slate-800'
                  : 'text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border-slate-200 shadow-xs'
              }`}
              title="Learn how ExtensionSwap works and view converted images"
            >
              <Cpu className={`w-3.5 h-3.5 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`} />
              <span className="hidden md:inline">How It Works</span>
            </button>
          )}

          {recentJobsCount > 0 && onScrollToRecent && (
            <button
              onClick={onScrollToRecent}
              id="btn-nav-recent"
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                isDark
                  ? 'text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800 border-slate-800'
                  : 'text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border-slate-200 shadow-xs'
              }`}
              title="Jump to recent conversions"
            >
              <History className="w-3.5 h-3.5 text-emerald-500" />
              <span className="hidden sm:inline">Recent</span>
              <span
                className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center ${
                  isDark
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {recentJobsCount}
              </span>
            </button>
          )}

          <button
            onClick={onOpenExplorer}
            id="btn-format-explorer"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              isDark
                ? 'text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800 border-slate-800'
                : 'text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border-slate-200 shadow-xs'
            }`}
            title="Browse all supported format conversions"
          >
            <Layers className={`w-3.5 h-3.5 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`} />
            <span className="hidden sm:inline">Directory</span>
          </button>

          {queueCount > 0 && (
            <button
              onClick={onClearQueue}
              id="btn-clear-queue-nav"
              className={`text-xs font-medium px-2 py-1 transition-colors cursor-pointer ${
                isDark ? 'text-slate-400 hover:text-rose-400' : 'text-slate-600 hover:text-rose-600'
              }`}
            >
              Clear ({queueCount})
            </button>
          )}

        </div>
      </div>

    </header>
  );
};
