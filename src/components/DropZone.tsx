import React, { useRef, useState } from 'react';
import { UploadCloud, FileUp, Sparkles, Image, Table, FileCode, Music, FileText, Layers } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import {
  createSampleJpg,
  createSamplePng,
  createSampleSvg,
  createSampleTiff,
  createSamplePdf,
  createSampleBase64,
  createSampleCsv,
  createSampleJson,
} from '../utils/sampleFiles';

interface DropZoneProps {
  onFilesAdded: (files: File[]) => void;
  isCompact?: boolean;
}

export const DropZone: React.FC<DropZoneProps> = ({ onFilesAdded, isCompact = false }) => {
  const { isDark } = useTheme();
  const [isDragOver, setIsDragOver] = useState(false);
  const [isLoadingSample, setIsLoadingSample] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const filesArray = Array.from(e.dataTransfer.files);
      onFilesAdded(filesArray);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray = Array.from(e.target.files);
      onFilesAdded(filesArray);
      e.target.value = '';
    }
  };

  const loadSample = async (
    sampleType: 'jpg' | 'png' | 'svg' | 'tiff' | 'pdf' | 'base64' | 'csv' | 'json'
  ) => {
    setIsLoadingSample(true);
    try {
      let sampleFile: File;
      switch (sampleType) {
        case 'jpg':
          sampleFile = await createSampleJpg();
          break;
        case 'png':
          sampleFile = await createSamplePng();
          break;
        case 'svg':
          sampleFile = createSampleSvg();
          break;
        case 'tiff':
          sampleFile = createSampleTiff();
          break;
        case 'pdf':
          sampleFile = createSamplePdf();
          break;
        case 'base64':
          sampleFile = createSampleBase64();
          break;
        case 'csv':
          sampleFile = createSampleCsv();
          break;
        case 'json':
          sampleFile = createSampleJson();
          break;
      }
      onFilesAdded([sampleFile]);
    } catch (err) {
      console.error('Error creating sample file', err);
    } finally {
      setIsLoadingSample(false);
    }
  };

  if (isCompact) {
    return (
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`p-4 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-200 flex items-center justify-between ${
          isDragOver
            ? isDark
              ? 'border-indigo-500 bg-indigo-500/10'
              : 'border-indigo-500 bg-indigo-50'
            : isDark
            ? 'border-slate-800 hover:border-slate-700 bg-slate-900/40 hover:bg-slate-900/70'
            : 'border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 shadow-xs'
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileInputChange}
          multiple
          className="hidden"
          id="file-upload-input-compact"
        />
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center border ${
              isDark
                ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                : 'bg-indigo-50 text-indigo-600 border-indigo-200'
            }`}
          >
            <UploadCloud className="w-5 h-5" />
          </div>
          <div>
            <p
              className={`text-sm font-semibold ${
                isDark ? 'text-slate-200' : 'text-slate-900'
              }`}
            >
              Add More Files
            </p>
            <p
              className={`text-xs ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              Drag & drop or click to upload
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-indigo-600 dark:text-indigo-400 font-medium">
          <FileUp className="w-4 h-4" />
          <span>Browse</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center">
      {/* Main Drop Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        id="dropzone-container"
        className={`w-full max-w-4xl p-8 sm:p-12 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300 relative group overflow-hidden ${
          isDragOver
            ? isDark
              ? 'border-indigo-500 bg-indigo-500/10 scale-[1.01] shadow-2xl shadow-indigo-500/10 ring-4 ring-indigo-500/20'
              : 'border-indigo-500 bg-indigo-50/80 scale-[1.01] shadow-xl shadow-indigo-100 ring-4 ring-indigo-200'
            : isDark
            ? 'border-slate-800 hover:border-indigo-500/50 bg-slate-900/50 hover:bg-slate-900/80 shadow-xl shadow-black/20'
            : 'border-slate-300 hover:border-indigo-400 bg-white hover:bg-slate-50/70 shadow-md shadow-slate-200/60'
        }`}
      >
        {/* Glow accent */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl pointer-events-none transition-colors ${
            isDark
              ? 'bg-indigo-500/5 group-hover:bg-indigo-500/10'
              : 'bg-indigo-100/40 group-hover:bg-indigo-100/70'
          }`}
        />

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileInputChange}
          multiple
          className="hidden"
          id="file-upload-input-main"
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          <div
            className={`w-20 h-20 rounded-2xl border flex items-center justify-center mb-6 shadow-inner group-hover:scale-105 transition-transform duration-200 ${
              isDark
                ? 'bg-gradient-to-b from-indigo-500/20 to-slate-800/80 border-indigo-500/30 text-indigo-400 shadow-indigo-500/20'
                : 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 border-indigo-200 text-indigo-600 shadow-indigo-200/50'
            }`}
          >
            <UploadCloud className="w-10 h-10 animate-pulse" />
          </div>

          <h2
            className={`text-xl sm:text-2xl font-bold mb-2 tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            Drop your files here to convert — 100% FREE
          </h2>
          <p
            className={`text-sm sm:text-base max-w-2xl mb-6 leading-relaxed ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Convert seamlessly across{' '}
            <span
              className={`font-semibold ${
                isDark ? 'text-indigo-300' : 'text-indigo-600'
              }`}
            >
              JPG, JPEG, PNG, WEBP, HEIC, TIFF, SVG, BASE64 and PDF
            </span>{' '}
            — 100% privately in your browser with zero file uploads. Max 50 MB per file.
          </p>

          <button
            type="button"
            id="btn-choose-files"
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-md shadow-indigo-600/25 flex items-center gap-2 transition-all hover:shadow-indigo-500/35 active:scale-95 cursor-pointer"
          >
            <FileUp className="w-4 h-4" />
            <span>Choose Files to Convert — FREE</span>
          </button>

        </div>
      </div>

      {/* Quick Test Samples */}
      <div className="w-full max-w-4xl mt-6 px-2">
        <div className="flex items-center justify-between mb-3">
          <span
            className={`text-xs font-semibold tracking-wider uppercase flex items-center gap-1.5 ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Quick Test Samples (Click to load & test)
          </span>
          {isLoadingSample && (
            <span className="text-xs text-indigo-600 dark:text-indigo-400 flex items-center gap-1 animate-pulse">
              Generating sample file...
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2">
          {[
            { type: 'jpg' as const, label: 'JPG', sub: 'Sunset', icon: Image, color: 'blue' },
            { type: 'png' as const, label: 'PNG', sub: 'Transparent', icon: Image, color: 'purple' },
            { type: 'svg' as const, label: 'SVG', sub: 'Vector', icon: FileCode, color: 'emerald' },
            { type: 'tiff' as const, label: 'TIFF', sub: 'Raw Print', icon: Layers, color: 'teal' },
            { type: 'pdf' as const, label: 'PDF', sub: 'Document', icon: FileText, color: 'rose' },
            { type: 'base64' as const, label: 'BASE64', sub: 'Data URI', icon: FileCode, color: 'cyan' },
            { type: 'csv' as const, label: 'CSV', sub: 'Table', icon: Table, color: 'emerald' },
            { type: 'json' as const, label: 'JSON', sub: 'Data', icon: FileCode, color: 'amber' },
          ].map((sample) => {
            const Icon = sample.icon;
            return (
              <button
                key={sample.type}
                onClick={() => loadSample(sample.type)}
                id={`sample-btn-${sample.type}`}
                className={`p-2.5 rounded-xl border text-left transition-all group cursor-pointer ${
                  isDark
                    ? 'bg-slate-900/70 hover:bg-slate-800/90 border-slate-800 hover:border-indigo-500/40'
                    : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-indigo-300 shadow-xs'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center mb-1.5 group-hover:scale-110 transition-transform ${
                    sample.color === 'blue'
                      ? 'bg-blue-500/10 text-blue-500'
                      : sample.color === 'purple'
                      ? 'bg-purple-500/10 text-purple-500'
                      : sample.color === 'emerald'
                      ? 'bg-emerald-500/10 text-emerald-500'
                      : sample.color === 'teal'
                      ? 'bg-teal-500/10 text-teal-500'
                      : sample.color === 'rose'
                      ? 'bg-rose-500/10 text-rose-500'
                      : sample.color === 'cyan'
                      ? 'bg-cyan-500/10 text-cyan-500'
                      : 'bg-amber-500/10 text-amber-500'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <p
                  className={`text-xs font-semibold group-hover:text-indigo-600 transition-colors ${
                    isDark ? 'text-slate-200' : 'text-slate-800'
                  }`}
                >
                  {sample.label}
                </p>
                <p
                  className={`text-[10px] ${
                    isDark ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  {sample.sub}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
