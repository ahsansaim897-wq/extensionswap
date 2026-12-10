import React from 'react';
import {
  ArrowLeftRight,
  Layers,
  Cpu,
  Sun,
  Moon,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onOpenExplorer: () => void;
  queueCount: number;
  onClearQueue: () => void;
  onScrollToConcepts?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenExplorer,
  queueCount,
  onClearQueue,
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-16 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2">
        {/* Brand */}
        <a href="/" className="flex items-center gap-3 cursor-pointer" title="ExtensionSwap — Home">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/25 ring-1 ring-indigo-400/20">
            <ArrowLeftRight className="w-5 h-5 text-white" />
          </div>
          <div>
            <span
              className={`font-bold text-lg tracking-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              ExtensionSwap
            </span>
          </div>
        </a>

        {/* Main menu links */}
        <nav
          className={`hidden lg:flex items-center gap-5 text-sm font-medium ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          <a href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Converter</a>
          <a href="/image-compressor.html" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Compressor</a>
          <a href="/converters.html" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">All Converters</a>
          <a href="/articles.html" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Articles</a>
          <a href="/privacy-policy.html" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy Policy</a>
          <a href="/terms.html" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Terms</a>
          <a href="/about.html" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About</a>
          <a href="/contact.html" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Toggle (Light / Dark) */}
          <button
            onClick={toggleTheme}
            id="btn-toggle-theme"
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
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
              aria-label="How it works"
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

          <button
            onClick={onOpenExplorer}
            id="btn-format-explorer"
            aria-label="Browse supported format conversions"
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
