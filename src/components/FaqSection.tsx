import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'Is this file converter really free?',
    a: 'Yes. Every conversion on this page is free, with no sign-up. Files are converted in your browser, so there is no server cost per file and no account needed.',
  },
  {
    q: 'Are my files uploaded to a server?',
    a: 'No. Conversion happens 100% client-side, in your browser memory. Your photos, documents and audio never leave your device. Close the tab and the files are gone from memory.',
  },
  {
    q: 'What is the maximum file size?',
    a: '50 MB per file. Larger files can freeze a browser tab because everything runs in memory. For bigger files, compress or split them first, then convert.',
  },
  {
    q: 'How do I convert HEIC photos from my iPhone to JPG?',
    a: 'Drop the HEIC file above, choose JPG as the target, and click Convert. The photo is decoded in your browser and downloaded as a JPG you can share anywhere.',
  },
  {
    q: 'Can I convert a multi-page PDF to JPG?',
    a: 'Yes. Every page (up to 20 pages) is rendered as an image. If the PDF has more than one page you get a ZIP file with one image per page, named page-1, page-2, and so on.',
  },
  {
    q: 'Why can I not convert to AVIF, MP3 or SVG?',
    a: 'Browsers cannot honestly encode those formats from a web page. Some converters return a different format with a renamed extension — we removed those options instead of misleading you. Real AVIF, MP3 and vector SVG export need a server encoder, which is on the roadmap.',
  },
  {
    q: 'Can I convert many files at once?',
    a: 'Yes. Drop multiple files, set each target format, click Convert All, then download everything together as one ZIP file.',
  },
  {
    q: 'Does converting reduce image quality?',
    a: 'JPG and WebP are lossy, so quality depends on the slider (default 90%). PNG and TIFF are lossless. Use the quality slider in each file card to balance size and quality.',
  },
];

export const FaqSection: React.FC = () => {
  const { isDark } = useTheme();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="max-w-3xl mx-auto mt-16" id="faq-section">
      <h2 className={`text-2xl font-extrabold text-center mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
        Frequently asked questions
      </h2>
      <p className={`text-sm text-center mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
        How privacy, file size, PDF pages and supported formats actually work.
      </p>
      <div className="space-y-3">
        {FAQS.map((f, i) => (
          <div key={i} className={`rounded-xl border overflow-hidden ${isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold cursor-pointer"
            >
              <span>{f.q}</span>
              <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} />
            </button>
            {open === i && (
              <p className={`px-4 pb-4 text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{f.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
