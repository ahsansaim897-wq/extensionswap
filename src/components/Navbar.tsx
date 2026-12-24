import React, { useEffect, useRef, useState } from 'react';
import {
  Layers,
  Cpu,
  Sun,
  Moon,
  ChevronDown,
  Image as ImageIcon,
  FileText,
  Database,
  Music,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

// v79 header dropdowns (Ahsan, 11 Dec 2026): Converter gets a FreeConvert-style
// mega menu (4 columns by real category, all links are real pages from
// converters.html); Compressor gets a simple list (tool + 6 compress guides).
// The labels stay links: first click/tap opens the menu, second click follows it.
type MenuLink = [string, string];
const MEGA_COLS: { title: string; icon: LucideIcon; links: MenuLink[] }[] = [
  {
    title: 'Image',
    icon: ImageIcon,
    links: [
      ['HEIC to JPG', '/heic-to-jpg.html'],
      ['JPG to PNG', '/jpg-to-png.html'],
      ['PNG to WebP', '/png-to-webp.html'],
      ['JPG to WebP', '/jpg-to-webp.html'],
      ['WebP to JPG', '/webp-to-jpg.html'],
      ['HEIC to PNG', '/heic-to-png.html'],
      ['PNG to JPG', '/png-to-jpg.html'],
      ['WebP to PNG', '/webp-to-png.html'],
      ['SVG to PNG', '/svg-to-png.html'],
    ],
  },
  {
    title: 'Document',
    icon: FileText,
    links: [
      ['PDF to JPG', '/pdf-to-jpg.html'],
      ['JPG to PDF', '/jpg-to-pdf.html'],
      ['PNG to PDF', '/png-to-pdf.html'],
      ['PDF to PNG', '/pdf-to-png.html'],
      ['HEIC to PDF', '/heic-to-pdf.html'],
      ['HTML to PDF', '/html-to-pdf.html'],
      ['TXT to PDF', '/txt-to-pdf.html'],
      ['Markdown to PDF', '/md-to-pdf.html'],
      ['PDF to WebP', '/pdf-to-webp.html'],
    ],
  },
  {
    title: 'Data',
    icon: Database,
    links: [
      ['CSV to JSON', '/csv-to-json.html'],
      ['JSON to CSV', '/json-to-csv.html'],
      ['CSV to YAML', '/csv-to-yaml.html'],
      ['YAML to JSON', '/yaml-to-json.html'],
      ['JSON to YAML', '/json-to-yaml.html'],
      ['XML to JSON', '/xml-to-json.html'],
      ['CSV to XML', '/csv-to-xml.html'],
      ['TSV to JSON', '/tsv-to-json.html'],
      ['CSV to TSV', '/csv-to-tsv.html'],
    ],
  },
  {
    title: 'Audio',
    icon: Music,
    links: [
      ['MP3 to WAV', '/mp3-to-wav.html'],
      ['WebM to WAV', '/webm-to-wav.html'],
      ['OGG to WAV', '/ogg-to-wav.html'],
      ['M4A to WAV', '/m4a-to-wav.html'],
      ['FLAC to WAV', '/flac-to-wav.html'],
      ['MP3 to Base64', '/mp3-to-base64.html'],
      ['WAV to Base64', '/wav-to-base64.html'],
      ['OGG to Base64', '/ogg-to-base64.html'],
      ['WebM to Base64', '/webm-to-base64.html'],
    ],
  },
];
const COMPRESS_LINKS: MenuLink[] = [
  ['Image Compressor', '/image-compressor.html'],
  ['Compress JPG', '/compress-jpg.html'],
  ['Compress PNG', '/compress-png.html'],
  ['Compress WebP', '/compress-webp.html'],
  ['Compress GIF', '/compress-gif.html'],
  ['Compress BMP', '/compress-bmp.html'],
  ['Compress SVG', '/compress-svg.html'],
];
// Form-Photo cluster (21 Dec 2026): section inside the Compressor dropdown;
// links added as each cluster page is approved and built.
const FORM_PHOTO_LINKS: MenuLink[] = [
  ['Compress to 20KB', '/compress-image-to-20kb.html'],
  ['Compress to 50KB', '/compress-image-to-50kb.html'],
  ['Photo + Signature Resizer', '/photo-signature-resizer.html'],
  ['Passport Photo Maker', '/passport-photo-maker.html'],
  ['Signature Generator', '/signature-generator.html'],
];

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

  // v79 header dropdowns: which menu is open (null = none). Hover opens with
  // a 150ms close delay so moving into the panel never closes it; first
  // click/tap on a label opens it, second click follows the link; Escape and
  // outside click close it.
  const [openMenu, setOpenMenu] = useState<'converter' | 'compressor' | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
  };
  const handleTriggerClick =
    (menu: 'converter' | 'compressor') =>
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (openMenu !== menu) {
        e.preventDefault();
        cancelClose();
        setOpenMenu(menu);
      }
    };
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [openMenu]);

  return (
    <header
      className={`border-b sticky top-0 z-40 backdrop-blur-md transition-colors duration-200 ${
        isDark
          ? 'border-slate-800/80 bg-slate-950/80'
          : 'border-slate-200/90 bg-white/90 shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-16 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2">
        {/* Brand — theme-aware logo image (logo-dark.webp / logo-light.webp) */}
        <a href="/" className="flex items-center cursor-pointer" title="ExtensionSwap — Home">
          <img
            src={isDark ? '/logo-dark.webp' : '/logo-light.webp'}
            alt="ExtensionSwap — Free File Converter"
            className="h-10 w-auto"
            width={176}
            height={40}
          />
        </a>

        {/* Main menu links */}
        <nav
          ref={navRef}
          className={`relative hidden lg:flex items-center gap-5 text-sm font-medium ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
          onMouseLeave={scheduleClose}
          onFocusCapture={(e) => {
            const t = (e.target as HTMLElement).closest('[data-menu]');
            if (t) {
              cancelClose();
              setOpenMenu(t.getAttribute('data-menu') as 'converter' | 'compressor');
            }
          }}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) scheduleClose();
          }}
        >
          {/* Converter — mega menu (FreeConvert style) */}
          <div
            className="flex items-center gap-1"
            data-menu="converter"
            onMouseEnter={() => {
              cancelClose();
              setOpenMenu('converter');
            }}
          >
            <a
              href="/"
              aria-haspopup="true"
              aria-expanded={openMenu === 'converter'}
              onClick={handleTriggerClick('converter')}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              Converter
            </a>
            <button
              type="button"
              aria-label="Show converter options"
              aria-expanded={openMenu === 'converter'}
              onClick={() => {
                cancelClose();
                setOpenMenu(openMenu === 'converter' ? null : 'converter');
              }}
              className="cursor-pointer rounded p-0.5 transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openMenu === 'converter' ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
          {/* Compressor — simple dropdown */}
          <div
            className="relative flex items-center gap-1"
            data-menu="compressor"
            onMouseEnter={() => {
              cancelClose();
              setOpenMenu('compressor');
            }}
          >
            <a
              href="/image-compressor.html"
              aria-haspopup="true"
              aria-expanded={openMenu === 'compressor'}
              onClick={handleTriggerClick('compressor')}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              Compressor
            </a>
            <button
              type="button"
              aria-label="Show compressor options"
              aria-expanded={openMenu === 'compressor'}
              onClick={() => {
                cancelClose();
                setOpenMenu(openMenu === 'compressor' ? null : 'compressor');
              }}
              className="cursor-pointer rounded p-0.5 transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  openMenu === 'compressor' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openMenu === 'compressor' && (
              <div
                className="absolute left-0 top-full z-50 pt-2"
                onMouseEnter={cancelClose}
              >
                <div
                  className={`w-64 rounded-xl border py-2 shadow-2xl ${
                    isDark
                      ? 'border-slate-800 bg-slate-900'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  {COMPRESS_LINKS.map(([label, href]) => (
                    <a
                      key={href}
                      href={href}
                      className={`block px-4 py-2 text-sm transition-colors ${
                        isDark
                          ? 'text-slate-300 hover:bg-indigo-500/10 hover:text-indigo-400'
                          : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
                      }`}
                    >
                      {label}
                    </a>
                  ))}
                  <div
                    className={`mx-4 mt-1 border-t pt-2 text-[0.72rem] font-extrabold uppercase tracking-wider ${
                      isDark
                        ? 'border-slate-800 text-indigo-400'
                        : 'border-slate-200 text-indigo-600'
                    }`}
                  >
                    Form Photo Tools
                  </div>
                  {FORM_PHOTO_LINKS.map(([label, href]) => (
                    <a
                      key={href}
                      href={href}
                      className={`block px-4 py-2 text-sm transition-colors ${
                        isDark
                          ? 'text-slate-300 hover:bg-indigo-500/10 hover:text-indigo-400'
                          : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
                      }`}
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
          <a
            href="/converters.html"
            onMouseEnter={scheduleClose}
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            All Converters
          </a>
          <a
            href="/articles.html"
            onMouseEnter={scheduleClose}
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            Articles
          </a>
          {/* Converter mega panel — centred under the nav */}
          {openMenu === 'converter' && (
            <div
              className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2"
              onMouseEnter={cancelClose}
            >
              <div
                className={`w-[880px] max-w-[calc(100vw-2rem)] rounded-2xl border shadow-2xl ${
                  isDark
                    ? 'border-slate-800 bg-slate-900'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div
                  className={`grid grid-cols-4 divide-x ${
                    isDark ? 'divide-slate-800' : 'divide-slate-200'
                  }`}
                >
                  {MEGA_COLS.map((col) => (
                    <div key={col.title} className="px-5 py-4">
                      <div
                        className={`mb-2 flex items-center gap-2 text-sm font-bold ${
                          isDark ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        <col.icon className="h-4 w-4 shrink-0 text-indigo-500" />
                        {col.title}
                      </div>
                      {col.links.map(([label, href]) => (
                        <a
                          key={href}
                          href={href}
                          className={`block rounded-lg px-2 py-1.5 text-sm transition-colors ${
                            isDark
                              ? 'text-slate-300 hover:bg-indigo-500/10 hover:text-indigo-400'
                              : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
                          }`}
                        >
                          {label}
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
                <div
                  className={`border-t px-5 py-3 ${
                    isDark ? 'border-slate-800' : 'border-slate-200'
                  }`}
                >
                  <a
                    href="/converters.html"
                    className="text-sm font-semibold text-indigo-500 transition-colors hover:text-indigo-400"
                  >
                    View all converters →
                  </a>
                </div>
              </div>
            </div>
          )}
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
