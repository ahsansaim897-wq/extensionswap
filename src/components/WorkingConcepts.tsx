import React, { useState } from 'react';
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

const CASE_STUDIES: ConversionCaseStudy[] = [
  {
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
    originalVisual: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    convertedVisual: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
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
    originalVisual: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
    convertedVisual: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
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
    originalVisual: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    convertedVisual: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    description: 'Decodes heavy desktop-publishing TIFF files in pure JavaScript and outputs optimized PNGs suitable for instant web embedding and client distribution.',
  },
  {
    id: 'svg-to-png',
    title: 'Vector SVG to 4K High-DPI PNG',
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
      'Configurable canvas resolution rasterization',
      'Clean alpha channel preservation',
      'Ready for social media banners and non-vector apps',
    ],
    originalVisual: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80',
    convertedVisual: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80',
    description: 'Renders XML vector definitions onto arbitrary canvas resolutions, producing crisp, pixel-perfect raster graphics with zero jagged edges.',
  },
];

export const WorkingConcepts: React.FC = () => {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'concepts' | 'showcase' | 'matrix'>('concepts');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<ConversionCaseStudy>(CASE_STUDIES[0]);
  const [viewMode, setViewMode] = useState<'converted' | 'original' | 'split'>('converted');

  return (
    <section
      id="working-concepts-section"
      className={`mt-20 pt-12 border-t transition-colors ${
        isDark ? 'border-slate-800/80' : 'border-slate-200'
      }`}
    >
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-3">
          <Code2 className="w-3.5 h-3.5" />
          <span>Engineering & Architecture</span>
        </div>
        <h2
          className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          How ExtensionSwap Works
        </h2>
        <p className={`mt-2 text-sm sm:text-base ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          State-of-the-art client-side transcoding: 100% in-browser memory execution, zero cloud latency, and mathematical compression algorithms.
        </p>

        {/* Section Navigation Tabs */}
        <div
          className={`mt-6 inline-flex p-1 rounded-xl border text-xs font-medium ${
            isDark
              ? 'bg-slate-900/90 border-slate-800'
              : 'bg-slate-100 border-slate-200 shadow-xs'
          }`}
        >
          <button
            onClick={() => setActiveTab('concepts')}
            id="tab-concepts"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === 'concepts'
                ? 'bg-indigo-600 text-white shadow-md font-semibold'
                : isDark
                ? 'text-slate-400 hover:text-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>Architecture & Concepts</span>
          </button>
          <button
            onClick={() => setActiveTab('showcase')}
            id="tab-showcase"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === 'showcase'
                ? 'bg-indigo-600 text-white shadow-md font-semibold'
                : isDark
                ? 'text-slate-400 hover:text-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>Converted Images Showcase</span>
          </button>
          <button
            onClick={() => setActiveTab('matrix')}
            id="tab-matrix"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === 'matrix'
                ? 'bg-indigo-600 text-white shadow-md font-semibold'
                : isDark
                ? 'text-slate-400 hover:text-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Format Capabilities Matrix</span>
          </button>
        </div>
      </div>

      {/* TAB 1: ARCHITECTURE CONCEPTS */}
      {activeTab === 'concepts' && (
        <div className="space-y-8 animate-in fade-in duration-300">
          {/* 4 Core Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Pillar 1 */}
            <div
              className={`p-5 rounded-2xl border transition-all flex flex-col ${
                isDark
                  ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3
                className={`text-sm font-bold mb-1.5 ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                Zero-Server Isolation
              </h3>
              <p className={`text-xs leading-relaxed flex-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Your documents, camera rolls, and confidential data never leave your computer. Transcoding is performed directly in client RAM via HTML5 ArrayBuffers and Blob streams.
              </p>
              <div
                className={`mt-4 pt-3 border-t text-[11px] text-emerald-500 font-medium flex items-center gap-1.5 ${
                  isDark ? 'border-slate-800/80' : 'border-slate-100'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>GDPR & HIPAA Compliant</span>
              </div>
            </div>

            {/* Pillar 2 */}
            <div
              className={`p-5 rounded-2xl border transition-all flex flex-col ${
                isDark
                  ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 flex items-center justify-center mb-4">
                <Cpu className="w-5 h-5" />
              </div>
              <h3
                className={`text-sm font-bold mb-1.5 ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                Canvas 2D Graphics Engine
              </h3>
              <p className={`text-xs leading-relaxed flex-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Utilizes high-throughput GPU-accelerated rasterization. Images are decompressed into 32-bit RGBA pixel matrices, enabling instant resizing, aspect-ratio scaling, and alpha channel preservation.
              </p>
              <div
                className={`mt-4 pt-3 border-t text-[11px] text-indigo-500 font-medium flex items-center gap-1.5 ${
                  isDark ? 'border-slate-800/80' : 'border-slate-100'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Hardware Accelerated</span>
              </div>
            </div>

            {/* Pillar 3 */}
            <div
              className={`p-5 rounded-2xl border transition-all flex flex-col ${
                isDark
                  ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-500 flex items-center justify-center mb-4">
                <SlidersHorizontal className="w-5 h-5" />
              </div>
              <h3
                className={`text-sm font-bold mb-1.5 ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                Adaptive Quantization
              </h3>
              <p className={`text-xs leading-relaxed flex-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                JPEG uses customizable Discrete Cosine Transform (DCT) frequency matrix scaling. For PNG, color levels are dynamically quantized to enhance DEFLATE run-length compression.
              </p>
              <div
                className={`mt-4 pt-3 border-t text-[11px] text-purple-500 font-medium flex items-center gap-1.5 ${
                  isDark ? 'border-slate-800/80' : 'border-slate-100'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Up to 90% file shrinkage</span>
              </div>
            </div>

            {/* Pillar 4 */}
            <div
              className={`p-5 rounded-2xl border transition-all flex flex-col ${
                isDark
                  ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center mb-4">
                <Layers className="w-5 h-5" />
              </div>
              <h3
                className={`text-sm font-bold mb-1.5 ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                WebAssembly Decoders
              </h3>
              <p className={`text-xs leading-relaxed flex-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Decodes heavy formats natively: compiled C/C++ libheif for Apple HEIC photos, binary IFD tag parser for multi-page TIFF, and PDF.js canvas rendering for PDF vector documents.
              </p>
              <div
                className={`mt-4 pt-3 border-t text-[11px] text-amber-500 font-medium flex items-center gap-1.5 ${
                  isDark ? 'border-slate-800/80' : 'border-slate-100'
                }`}
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>Zero Server Uploads Needed</span>
              </div>
            </div>
          </div>

          {/* Interactive Flow Diagram Banner */}
          <div
            className={`p-6 rounded-2xl border flex flex-col lg:flex-row items-center justify-between gap-6 ${
              isDark
                ? 'bg-slate-900/40 border-slate-800'
                : 'bg-white border-slate-200 shadow-xs'
            }`}
          >
            <div className="space-y-1.5 text-center lg:text-left">
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                Client-Side Processing Pipeline
              </span>
              <h4
                className={`text-lg font-bold ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                How a File is Converted in Seconds
              </h4>
              <p className={`text-xs max-w-xl ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                File Input → FileReader Buffer → Format Decoder (WASM/UTIF/DOM) → RGBA Canvas Pixel Transform (Quality & Resizing) → Target Serializer (JPEG/PNG/WebP/PDF) → Instant Blob Download.
              </p>
            </div>

            {/* Step badges */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <div
                className={`px-3 py-1.5 rounded-lg border text-xs font-mono flex items-center gap-1.5 ${
                  isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-300'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                <span>1. Ingest</span>
              </div>
              <ArrowRight
                className={`w-3.5 h-3.5 hidden sm:block ${
                  isDark ? 'text-slate-600' : 'text-slate-400'
                }`}
              />
              <div
                className={`px-3 py-1.5 rounded-lg border text-xs font-mono flex items-center gap-1.5 ${
                  isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-300'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-indigo-400" />
                <span>2. Decode</span>
              </div>
              <ArrowRight
                className={`w-3.5 h-3.5 hidden sm:block ${
                  isDark ? 'text-slate-600' : 'text-slate-400'
                }`}
              />
              <div
                className={`px-3 py-1.5 rounded-lg border text-xs font-mono flex items-center gap-1.5 ${
                  isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-300'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-purple-400" />
                <span>3. Quantize</span>
              </div>
              <ArrowRight
                className={`w-3.5 h-3.5 hidden sm:block ${
                  isDark ? 'text-slate-600' : 'text-slate-400'
                }`}
              />
              <div
                className={`px-3 py-1.5 rounded-lg border text-xs font-mono flex items-center gap-1.5 ${
                  isDark
                    ? 'bg-slate-950 border-slate-800 text-slate-300'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>4. Deliver</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CONVERTED IMAGES SHOWCASE */}
      {activeTab === 'showcase' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Selector pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CASE_STUDIES.map((study) => {
              const isSelected = selectedCaseStudy.id === study.id;
              return (
                <button
                  key={study.id}
                  onClick={() => setSelectedCaseStudy(study)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/20'
                      : isDark
                      ? 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] px-1.5 py-0.5 rounded ${
                      isSelected ? 'bg-black/30' : isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {study.sourceFormat} → {study.targetFormat}
                  </span>
                  <span>{study.title}</span>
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
                      Processed in {selectedCaseStudy.durationMs}ms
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
                    <span className="block text-[10px] text-slate-500 uppercase font-semibold">Original</span>
                    <span
                      className={`font-mono text-sm font-bold ${
                        isDark ? 'text-slate-300' : 'text-slate-800'
                      }`}
                    >
                      {selectedCaseStudy.originalSize}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase font-semibold">Converted</span>
                    <span className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
                      {selectedCaseStudy.convertedSize}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase font-semibold">Saved</span>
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
                  <span className="text-[11px] text-slate-500">
                    Engine: <strong className={isDark ? 'text-slate-300' : 'text-slate-800'}>{selectedCaseStudy.engine}</strong>
                  </span>
                </div>
              </div>

              {/* Right Visual Showcase */}
              <div className="lg:col-span-7 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    High-Resolution Conversion Preview
                  </span>
                  {/* View mode toggle */}
                  <div
                    className={`flex items-center p-0.5 rounded-lg border text-xs ${
                      isDark
                        ? 'bg-slate-950 border-slate-800'
                        : 'bg-slate-100 border-slate-200'
                    }`}
                  >
                    <button
                      onClick={() => setViewMode('converted')}
                      className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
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
                      className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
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
                    alt={selectedCaseStudy.title}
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
      )}

      {/* TAB 3: FORMAT CAPABILITIES MATRIX */}
      {activeTab === 'matrix' && (
        <div
          className={`overflow-x-auto rounded-2xl border p-4 sm:p-6 animate-in fade-in duration-300 transition-colors ${
            isDark
              ? 'border-slate-800 bg-slate-900/50'
              : 'border-slate-200 bg-white shadow-xs'
          }`}
        >
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr
                className={`border-b font-semibold uppercase tracking-wider ${
                  isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'
                }`}
              >
                <th className="py-3 px-3">Format</th>
                <th className="py-3 px-3">Compression Type</th>
                <th className="py-3 px-3">Alpha Transparency</th>
                <th className="py-3 px-3">Browser Engine</th>
                <th className="py-3 px-3">Recommended Use Case</th>
              </tr>
            </thead>
            <tbody
              className={`divide-y ${
                isDark
                  ? 'divide-slate-800/60 text-slate-300'
                  : 'divide-slate-200/80 text-slate-700'
              }`}
            >
              <tr>
                <td className={`py-3 px-3 font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 font-mono">
                    JPEG / JPG
                  </span>
                </td>
                <td className="py-3 px-3">Lossy DCT (Adjustable 10%-100%)</td>
                <td className="py-3 px-3 text-slate-400">No (Solid matte fill)</td>
                <td className={`py-3 px-3 font-mono text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Canvas.toBlob('image/jpeg')
                </td>
                <td className="py-3 px-3">Photographs, digital camera rolls, mobile snapshots</td>
              </tr>
              <tr>
                <td className={`py-3 px-3 font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-mono">
                    PNG
                  </span>
                </td>
                <td className="py-3 px-3">Lossless / Quantized DEFLATE</td>
                <td className="py-3 px-3 text-emerald-600 dark:text-emerald-400 font-semibold">Yes (Full 8-bit Alpha)</td>
                <td className={`py-3 px-3 font-mono text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Canvas 2D Color Quantizer
                </td>
                <td className="py-3 px-3">Logos, UI cutouts, graphics requiring transparent backdrops</td>
              </tr>
              <tr>
                <td className={`py-3 px-3 font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 font-mono">
                    WEBP
                  </span>
                </td>
                <td className="py-3 px-3">Lossy & Lossless VP8/VP8L</td>
                <td className="py-3 px-3 text-emerald-600 dark:text-emerald-400 font-semibold">Yes (Transparent support)</td>
                <td className={`py-3 px-3 font-mono text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Native Browser WebP API
                </td>
                <td className="py-3 px-3">Modern web design, fast CDN asset loading, mobile web apps</td>
              </tr>
              <tr>
                <td className={`py-3 px-3 font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 font-mono">
                    HEIC / HEIF
                  </span>
                </td>
                <td className="py-3 px-3">High Efficiency Video Coding (HEVC)</td>
                <td className="py-3 px-3 text-emerald-600 dark:text-emerald-400 font-semibold">Yes</td>
                <td className={`py-3 px-3 font-mono text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  WebAssembly libheif runtime
                </td>
                <td className="py-3 px-3">Apple iOS iPhone camera photos & ProRAW transfers</td>
              </tr>
              <tr>
                <td className={`py-3 px-3 font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 font-mono">
                    TIFF
                  </span>
                </td>
                <td className="py-3 px-3">Uncompressed / LZW / PackBits</td>
                <td className="py-3 px-3 text-slate-400">Yes (32-bit channel)</td>
                <td className={`py-3 px-3 font-mono text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  UTIF.js binary tag decoder
                </td>
                <td className="py-3 px-3">Print publishing, medical scans, archival imaging</td>
              </tr>
              <tr>
                <td className={`py-3 px-3 font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  <span className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 font-mono">
                    PDF (Raster)
                  </span>
                </td>
                <td className="py-3 px-3">Multi-page Vector / PostScript</td>
                <td className="py-3 px-3 text-slate-400">No (Standard canvas white)</td>
                <td className={`py-3 px-3 font-mono text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  PDF.js Canvas Viewport Engine
                </td>
                <td className="py-3 px-3">Extracting document pages into high-res images for presentations</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
