import React, { useRef, useState } from 'react';
import { UploadCloud, FileUp, Link as LinkIcon, Sparkles, Image, Table, FileCode, Music, FileText, Layers } from 'lucide-react';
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
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [fileUrl, setFileUrl] = useState('');
  const [urlError, setUrlError] = useState('');
  const [isLoadingUrl, setIsLoadingUrl] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddFromUrl = async () => {
    const url = fileUrl.trim();
    if (!url) {
      setUrlError('Please paste a file link first.');
      return;
    }
    setUrlError('');
    setIsLoadingUrl(true);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Could not load the file (status ${response.status}).`);
      const blob = await response.blob();
      let name = 'downloaded-file';
      try {
        const pathname = new URL(url).pathname;
        const last = pathname.split('/').filter(Boolean).pop();
        if (last) name = decodeURIComponent(last);
      } catch {
        // keep default name
      }
      const file = new File([blob], name, { type: blob.type || undefined });
      onFilesAdded([file]);
      setFileUrl('');
      setShowUrlInput(false);
    } catch {
      setUrlError('Could not load that link. Some websites block direct downloads — try downloading the file to your device first.');
    } finally {
      setIsLoadingUrl(false);
    }
  };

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


  if (isCompact) {
    return (
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`p-4 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-200 flex flex-col items-center justify-center text-center gap-2 ${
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
        <div className="flex flex-col items-center gap-1">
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
        className={`w-full max-w-4xl p-12 sm:p-16 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300 relative group overflow-hidden ${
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
            className={`w-24 h-24 rounded-2xl border flex items-center justify-center mb-6 shadow-inner group-hover:scale-105 transition-transform duration-200 ${
              isDark
                ? 'bg-gradient-to-b from-indigo-500/20 to-slate-800/80 border-indigo-500/30 text-indigo-400 shadow-indigo-500/20'
                : 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 border-indigo-200 text-indigo-600 shadow-indigo-200/50'
            }`}
          >
            <UploadCloud className="w-12 h-12 animate-pulse" />
          </div>

          <h2
            className={`text-2xl sm:text-3xl font-bold mb-2 tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            Drop Your Files
          </h2>

          <p
            className={`text-xs max-w-xl mb-4 leading-relaxed ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            By using this converter, you confirm these files are yours to convert and you accept our{' '}
            <a href="/terms.html" onClick={(e) => e.stopPropagation()} className="text-indigo-600 dark:text-indigo-400 underline hover:text-indigo-500">
              Terms of Use
            </a>
            .
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              id="btn-choose-files"
              className="px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-base shadow-md shadow-indigo-600/25 flex items-center gap-2 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/40 active:scale-95 cursor-pointer"
            >
              <FileUp className="w-4 h-4" />
              <span>Choose Files</span>
            </button>
            <button
              type="button"
              id="btn-from-url"
              onClick={(e) => {
                e.stopPropagation();
                setShowUrlInput((v) => !v);
                setUrlError('');
              }}
              className={`px-6 py-3.5 rounded-xl font-semibold text-base flex items-center gap-2 border transition-all active:scale-95 cursor-pointer ${
                isDark
                  ? 'bg-slate-900/80 hover:bg-slate-800 text-slate-200 border-slate-700'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-300 shadow-xs'
              }`}
            >
              <LinkIcon className="w-4 h-4" />
              <span>From URL</span>
            </button>
          </div>

          {showUrlInput && (
            <div
              className="w-full max-w-xl mt-4 flex flex-col gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex gap-2">
                <input
                  type="url"
                  value={fileUrl}
                  onChange={(e) => setFileUrl(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAddFromUrl();
                  }}
                  placeholder="Paste a direct file link, e.g. https://example.com/photo.jpg"
                  className={`flex-1 px-3 py-2.5 rounded-xl text-sm border focus:outline-none focus:border-indigo-500 ${
                    isDark
                      ? 'bg-slate-950 border-slate-700 text-slate-200 placeholder-slate-500'
                      : 'bg-white border-slate-300 text-slate-800 placeholder-slate-400'
                  }`}
                />
                <button
                  type="button"
                  onClick={handleAddFromUrl}
                  disabled={isLoadingUrl}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold text-sm cursor-pointer"
                >
                  {isLoadingUrl ? 'Loading…' : 'Add'}
                </button>
              </div>
              {urlError && (
                <p className="text-xs text-rose-500 text-left">{urlError}</p>
              )}
            </div>
          )}

        </div>
      </div>

    </div>
  );
};
