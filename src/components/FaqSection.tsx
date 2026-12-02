import React, { useState, useEffect, useRef } from 'react';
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
    a: 'JPG uses high quality (92%) — it looks the same to the eye, but the file is much smaller than a full-quality export. PNG and TIFF are lossless, so you keep maximum detail. WebP uses high quality (85%) for the same reason.',
  },
];

export const FaqSection: React.FC = () => {
  const { isDark } = useTheme();
  const [open, setOpen] = useState<number | null>(0);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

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
      className={`w-full max-w-4xl mx-auto mt-16 transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      id="faq-section"
    >
      <h2 className={`text-3xl sm:text-4xl font-extrabold text-center mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
        Frequently asked questions
      </h2>
      <p className={`text-sm text-center mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
        How privacy, file size, PDF pages and supported formats actually work.
      </p>
      <div className="space-y-3">
        {FAQS.map((f, i) => (
          <div
            key={i}
            style={{ transitionDelay: `${i * 70}ms` }}
            className={`rounded-xl border overflow-hidden transition-all duration-500 ease-out hover:-translate-y-0.5 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} ${isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold cursor-pointer"
            >
              <span>{f.q}</span>
              <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} />
            </button>
            <div className={`grid transition-all duration-300 ease-in-out ${open === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
              <div className="overflow-hidden">
                <p className={`px-4 pb-4 text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{f.a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
