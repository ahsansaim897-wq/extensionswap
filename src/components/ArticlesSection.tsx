import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { ArrowRight, BookOpen } from 'lucide-react';

const ARTICLES = [
  {
    href: '/jpg-guide.html',
    title: 'JPG Guide',
    desc: 'What JPG is, why photos use it, and how to convert JPG to PNG or PDF without losing more quality than you have to.',
  },
  {
    href: '/png-guide.html',
    title: 'PNG Guide',
    desc: 'Lossless quality and transparency explained — when PNG beats JPG and WebP, and how to convert it to a smaller file.',
  },
  {
    href: '/pdf-guide.html',
    title: 'PDF Guide',
    desc: 'Why PDFs look the same everywhere, and how to convert every page — not just page 1 — to JPG or PNG.',
  },
  {
    href: '/heic-guide.html',
    title: 'HEIC Guide',
    desc: 'Why iPhone photos are HEIC, when to keep them, and how to convert HEIC to JPG so anyone can open them.',
  },
  {
    href: '/webp-guide.html',
    title: 'WebP Guide',
    desc: "The web's smallest image format: why WebP beats JPG and PNG for websites, and how to convert to it free.",
  },
  {
    href: '/csv-json-guide.html',
    title: 'CSV to JSON Guide',
    desc: 'Tables vs structured data — what CSV and JSON are for, and how to convert between them without uploading your data.',
  },
  {
    href: '/tiff-guide.html',
    title: 'TIFF Guide',
    desc: 'The print and archive format: why scanners and printers love TIFF, and how to convert it to web-friendly PNG.',
  },
  {
    href: '/svg-guide.html',
    title: 'SVG Guide',
    desc: 'Vector graphics explained — why logos scale without blur, how to convert SVG to PNG, and why PNG to SVG is not offered.',
  },
  {
    href: '/audio-guide.html',
    title: 'Audio Guide: MP3 vs WAV',
    desc: 'Compressed vs lossless audio, when each is right, and how to convert MP3 to WAV — plus why conversion cannot improve sound quality.',
  },
];

export const ArticlesSection: React.FC = () => {
  const { isDark } = useTheme();
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
      <div className="text-center mb-8">
        <h2
          className={`text-2xl sm:text-3xl font-bold ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          Articles &amp; Guides
        </h2>
        <p
          className={`mt-2 text-sm sm:text-base ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          Plain-language guides to the formats this converter handles — free forever, no sign-up.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ARTICLES.map((a) => (
          <a
            key={a.href}
            href={a.href}
            className={`group rounded-2xl border p-5 transition-colors ${
              isDark
                ? 'border-slate-800 bg-slate-900/60 hover:border-indigo-500/60'
                : 'border-slate-200 bg-white hover:border-indigo-400 shadow-sm'
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <BookOpen
                className={`w-4 h-4 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}
              />
              <h3
                className={`font-semibold ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                {a.title}
              </h3>
            </div>
            <p
              className={`text-sm leading-relaxed ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {a.desc}
            </p>
            <span
              className={`mt-3 inline-flex items-center gap-1 text-sm font-medium ${
                isDark
                  ? 'text-indigo-400 group-hover:text-indigo-300'
                  : 'text-indigo-600 group-hover:text-indigo-700'
              }`}
            >
              Read guide
              <ArrowRight className="w-4 h-4" />
            </span>
          </a>
        ))}
      </div>
      <div className="text-center mt-6">
        <a
          href="/articles.html"
          className={`text-sm font-medium ${
            isDark
              ? 'text-indigo-400 hover:text-indigo-300'
              : 'text-indigo-600 hover:text-indigo-700'
          }`}
        >
          View all articles →
        </a>
      </div>
    </section>
  );
};
