import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import {
  Cpu,
  ShieldCheck,
  Zap,
  SlidersHorizontal,
  FileCheck2,
  Maximize2,
  ArrowRight,
  Sparkles,
  Database,
  Layers,
  CheckCircle2,
  Eye,
  BarChart3,
  Code2,
} from 'lucide-react';

interface ConversionCaseStudy {
  id: string;
  title: string;
  sourceFormat: string;
  targetFormat: string;
  category: string;
  originalSize: string;
  convertedSize: string;
  reductionPercentage: number;
  engine: string;
  durationMs: number;
  highlights: string[];
  originalVisual: string;
  convertedVisual: string;
  description: string;
}

const CASE_STUDIES: ConversionCaseStudy[] = [  {
    id: 'heic-to-jpg',
    title: 'Apple iPhone HEIC to Web JPEG',
    sourceFormat: 'HEIC',
    targetFormat: 'JPG',
    category: 'Mobile Photography',
    originalSize: '12.8 MB',
    convertedSize: '1.4 MB',
    reductionPercentage: 89,
    engine: 'heic2any + Canvas 2D Pipeline',
    durationMs: 420,
    highlights: [
      'Decoded via client-side libheif WebAssembly',
      'Lossy DCT quantization at 85% compression',
      'EXIF orientation auto-corrected',
      'Universal compatibility across Windows and Android',
    ],
    originalVisual: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?fm=webp&fit=crop&w=600&q=80',
    convertedVisual: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?fm=webp&fit=crop&w=600&q=80',
    description: 'Converts proprietary iOS high-efficiency camera captures into lightweight, universally compatible JPEG images without uploading private photos to any server.',
  },
  {
    id: 'png-to-webp',
    title: 'Transparent PNG to Next-Gen WebP',
    sourceFormat: 'PNG',
    targetFormat: 'WEBP',
    category: 'Web Performance',
    originalSize: '4.6 MB',
    convertedSize: '580 KB',
    reductionPercentage: 87,
    engine: 'HTML5 Canvas WebP Encoder',
    durationMs: 180,
    highlights: [
      'Full 8-bit alpha transparency retained',
      'Predictive macroblock spatial coding',
      'Substantially reduces web page Largest Contentful Paint (LCP)',
      'Zero noticeable chromatic artifacting',
    ],
    originalVisual: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?fm=webp&fit=crop&w=600&q=80',
    convertedVisual: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?fm=webp&fit=crop&w=600&q=80',
    description: 'Dramatically cuts payload size for transparent UI elements, illustrations, and logos while preserving transparent cutouts with mathematical precision.',
  },
  {
    id: 'tiff-to-png',
    title: 'Print Archival TIFF to Clean PNG',
    sourceFormat: 'TIFF',
    targetFormat: 'PNG',
    category: 'Graphic Design',
    originalSize: '24.2 MB',
    convertedSize: '2.1 MB',
    reductionPercentage: 91,
    engine: 'UTIF.js Binary IFD Tag Parser',
    durationMs: 340,
    highlights: [
      'Parses raw baseline TIFF directory tags',
      'Converts 32-bit floating point / CMYK channels to RGB',
      'Quantized DEFLATE compression for compact footprint',
      'Perfect for emailing previews of design proofs',
    ],
    originalVisual: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?fm=webp&fit=crop&w=600&q=80',
    convertedVisual: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?fm=webp&fit=crop&w=600&q=80',
    description: 'Decodes heavy desktop-publishing TIFF files in pure JavaScript and outputs optimized PNGs suitable for instant web embedding and client distribution.',
  },
  {
    id: 'svg-to-png',
    title: 'Vector SVG to High-Resolution PNG',
    sourceFormat: 'SVG',
    targetFormat: 'PNG',
    category: 'Vector Graphics',
    originalSize: '340 KB',
    convertedSize: '1.2 MB',
    reductionPercentage: 0,
    engine: 'Image Element DOM Rasterizer',
    durationMs: 95,
    highlights: [
      'Smooth sub-pixel antialiasing',
      'High-resolution rasterization (up to 2048px)',
      'Clean alpha channel preservation',
      'Ready for social media banners and non-vector apps',
    ],
    originalVisual: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?fm=webp&fit=crop&w=600&q=80',
    convertedVisual: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?fm=webp&fit=crop&w=600&q=80',
    description: 'Renders XML vector definitions onto a high-resolution canvas (up to 2048px on the longest side), producing crisp, pixel-perfect raster graphics with zero jagged edges.',
  },
];

export const WorkingConcepts: React.FC = () => {
  const { isDark } = useTheme();
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<ConversionCaseStudy>(CASE_STUDIES[0]);
  const [viewMode, setViewMode] = useState<'converted' | 'original' | 'split'>('converted');
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  // v75 PageSpeed: showcase image is 332 CSS px on mobile, up to 653 px on
  // desktop — serve 600w / 700w candidates so each viewport gets its size.
  const showcaseSrcSet = (u: string) =>
    u.replace('w=600', 'w=700') + ' 700w, ' + u + ' 600w';

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="working-concepts-section"
      className={`mt-20 pt-12 border-t transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} ${
        isDark ? 'border-slate-800/80' : 'border-slate-200'
      }`}
    >
      {/* Header */}
      <div className="text-center w-full mb-10">
        <h2
          className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          Converted Images
        </h2>
        <p className={`mt-2 text-sm sm:text-base ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          See real examples — pick one to see the before and after.
        </p>
      </div>

      {/* CONVERTED IMAGES SHOWCASE */}
      <div
        style={{ transitionDelay: '150ms' }}
        className={`space-y-6 animate-in fade-in duration-300 transition-all duration-500 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      >
          {/* Selector pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CASE_STUDIES.map((study) => {
              const isSelected = selectedCaseStudy.id === study.id;
              return (
                <button
                  key={study.id}
                  onClick={() => setSelectedCaseStudy(study)}
                  className={`px-5 py-3 rounded-xl text-sm font-semibold border transition-all cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/20'
                      : isDark
                      ? 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`font-mono text-base px-3 py-1.5 rounded ${
                      isSelected ? 'bg-black/30' : isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {study.sourceFormat} → {study.targetFormat}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Case Study Detail Card */}
          <div
            className={`border rounded-2xl overflow-hidden p-6 lg:p-8 transition-colors ${
              isDark
                ? 'bg-slate-900/60 border-slate-800'
                : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Details */}
              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 font-medium">
                      {selectedCaseStudy.category}
                    </span>
                    <span className={`text-xs font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Processed in{' '}{selectedCaseStudy.durationMs}ms
                    </span>
                  </div>
                  <h3
                    className={`text-xl font-bold ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {selectedCaseStudy.title}
                  </h3>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {selectedCaseStudy.description}
                  </p>
                </div>

                {/* Compression Metrics Box */}
                <div
                  className={`grid grid-cols-3 gap-2 p-3 rounded-xl border text-center ${
                    isDark
                      ? 'bg-slate-950/80 border-slate-800/80'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div>
                    <span className={`block text-[10px] uppercase font-semibold ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Original</span>
                    <span
                      className={`font-mono text-sm font-bold ${
                        isDark ? 'text-slate-300' : 'text-slate-800'
                      }`}
                    >
                      {selectedCaseStudy.originalSize}
                    </span>
                  </div>
                  <div>
                    <span className={`block text-[10px] uppercase font-semibold ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Converted</span>
                    <span className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400">
                      {selectedCaseStudy.convertedSize}
                    </span>
                  </div>
                  <div>
                    <span className={`block text-[10px] uppercase font-semibold ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Saved</span>
                    <span className="font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">
                      {selectedCaseStudy.reductionPercentage > 0
                        ? `-${selectedCaseStudy.reductionPercentage}%`
                        : 'Pixel Match'}
                    </span>
                  </div>
                </div>

                {/* Technical Highlights */}
                <div className="space-y-2">
                  <span
                    className={`text-xs font-semibold uppercase tracking-wider block ${
                      isDark ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    Technical Specifications:
                  </span>
                  <ul className={`space-y-1.5 text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {selectedCaseStudy.highlights.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <span className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    Engine: <strong className={isDark ? 'text-slate-300' : 'text-slate-800'}>{selectedCaseStudy.engine}</strong>
                  </span>
                </div>
              </div>

              {/* Right Visual Showcase */}
              <div className="lg:col-span-7 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-semibold ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    High-Resolution Conversion Preview
                  </span>
                  {/* View mode toggle */}
                  <div
                    className={`flex items-center p-0.5 rounded-lg border text-sm ${
                      isDark
                        ? 'bg-slate-950 border-slate-800'
                        : 'bg-slate-100 border-slate-200'
                    }`}
                  >
                    <button
                      onClick={() => setViewMode('converted')}
                      className={`px-3.5 py-2 rounded-md transition-colors cursor-pointer ${
                        viewMode === 'converted'
                          ? 'bg-indigo-600 text-white font-medium'
                          : isDark
                          ? 'text-slate-400 hover:text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Converted ({selectedCaseStudy.targetFormat})
                    </button>
                    <button
                      onClick={() => setViewMode('original')}
                      className={`px-3.5 py-2 rounded-md transition-colors cursor-pointer ${
                        viewMode === 'original'
                          ? 'bg-indigo-600 text-white font-medium'
                          : isDark
                          ? 'text-slate-400 hover:text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Original ({selectedCaseStudy.sourceFormat})
                    </button>
                  </div>
                </div>

                {/* Image Display Frame */}
                <div
                  className={`relative rounded-2xl overflow-hidden border aspect-[16/10] shadow-inner flex items-center justify-center ${
                    isDark
                      ? 'border-slate-800 bg-slate-950'
                      : 'border-slate-200 bg-slate-100'
                  }`}
                >
                  <img
                    src={viewMode === 'original' ? selectedCaseStudy.originalVisual : selectedCaseStudy.convertedVisual}
                    srcSet={showcaseSrcSet(viewMode === 'original' ? selectedCaseStudy.originalVisual : selectedCaseStudy.convertedVisual)}
                    sizes="(max-width: 1024px) 332px, 653px"
                    alt={selectedCaseStudy.title}
                    width={640}
                    height={400}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />

                  {/* Overlay Badge */}
                  <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-lg border border-slate-700/60 text-xs flex items-center gap-2 text-white">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        viewMode === 'converted' ? 'bg-emerald-400' : 'bg-blue-400'
                      }`}
                    />
                    <span className="font-semibold uppercase">
                      {viewMode === 'converted'
                        ? `Optimized Output (${selectedCaseStudy.targetFormat})`
                        : `Source Capture (${selectedCaseStudy.sourceFormat})`}
                    </span>
                    <span className="text-slate-400">•</span>
                    <span className="font-mono text-slate-300">
                      {viewMode === 'converted'
                        ? selectedCaseStudy.convertedSize
                        : selectedCaseStudy.originalSize}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

    </section>
  );
};
