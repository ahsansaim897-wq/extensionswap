import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { ArrowRight, BookOpen } from 'lucide-react';

const TAG_BADGE: Record<string, string> = {
  Image: 'from-indigo-600 to-violet-600',
  Document: 'from-rose-600 to-red-500',
  Data: 'from-teal-600 to-emerald-500',
  Audio: 'from-amber-500 to-orange-500',
};

const ARTICLES = [
  {
    href: '/jpg-guide.html',
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?fm=webp&fit=crop&w=600&q=80',
    alt: 'A camera taking a photo',
    title: 'JPG',
    tag: 'Image',
    desc: 'What JPG is, why photos use it, and how to convert JPG to PNG or PDF without losing more quality than you have to.',
  },
  {
    href: '/png-guide.html',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?fm=webp&fit=crop&w=600&q=80',
    alt: 'Abstract 3D render',
    title: 'PNG',
    tag: 'Image',
    desc: 'Lossless quality and transparency explained — when PNG beats JPG and WebP, and how to convert it to a smaller file.',
  },
  {
    href: '/pdf-guide.html',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?fm=webp&fit=crop&w=600&q=80',
    alt: 'Documents and paperwork',
    title: 'PDF',
    tag: 'Document',
    desc: 'Why PDFs look the same everywhere, and how to convert every page — not just page 1 — to JPG or PNG.',
  },
  {
    href: '/heic-guide.html',
    image: 'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?fm=webp&fit=crop&w=600&q=80',
    alt: 'iPhone photography',
    title: 'HEIC',
    tag: 'Image',
    desc: 'Why iPhone photos are HEIC, when to keep them, and how to convert HEIC to JPG so anyone can open them.',
  },
  {
    href: '/webp-guide.html',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?fm=webp&fit=crop&w=600&q=80',
    alt: 'Laptop showing a website',
    title: 'WebP',
    tag: 'Image',
    desc: "The web's smallest image format: why WebP beats JPG and PNG for websites, and how to convert to it free.",
  },
  {
    href: '/csv-json-guide.html',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?fm=webp&fit=crop&w=600&q=80',
    alt: 'Data dashboard on a screen',
    title: 'CSV to JSON',
    tag: 'Data',
    desc: 'Tables vs structured data — what CSV and JSON are for, and how to convert between them without uploading your data.',
  },
  {
    href: '/tiff-guide.html',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?fm=webp&fit=crop&w=600&q=80',
    alt: 'Newspapers and print archive',
    title: 'TIFF',
    tag: 'Image',
    desc: 'The print and archive format: why scanners and printers love TIFF, and how to convert it to web-friendly PNG.',
  },
  {
    href: '/svg-guide.html',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?fm=webp&fit=crop&w=600&q=80',
    alt: 'Vector design work',
    title: 'SVG',
    tag: 'Image',
    desc: 'Vector graphics explained — why logos scale without blur, how to convert SVG to PNG, and why PNG to SVG is not offered.',
  },
  {
    href: '/audio-guide.html',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?fm=webp&fit=crop&w=600&q=80',
    alt: 'Headphones',
    title: 'Audio: MP3 vs WAV',
    tag: 'Audio',
    desc: 'Compressed vs lossless audio, when each is right, and how to convert MP3 to WAV — plus why conversion cannot improve sound quality.',
  },
];

export const ArticlesSection: React.FC = () => {
  const { isDark } = useTheme();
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
      className={`w-full mt-16 transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      <div className="text-center mb-8">
        <h2
          className={`text-3xl sm:text-4xl font-bold ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          Articles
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
        {ARTICLES.map((a, i) => (
          <div
            key={a.href}
            style={{ transitionDelay: `${i * 70}ms` }}
            className={`h-full transition-all duration-500 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
          <a
            href={a.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex flex-col h-full rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${
              isDark
                ? 'border-slate-800 bg-slate-900/60 hover:border-indigo-500/60 hover:shadow-xl hover:shadow-indigo-500/10'
                : 'border-slate-200 bg-white hover:border-indigo-400 shadow-sm hover:shadow-xl hover:shadow-indigo-500/10'
            }`}
          >
            <div className="relative overflow-hidden rounded-xl mb-3">
              <img
                src={a.image}
                srcSet={a.image.replace('w=600', 'w=400') + ' 400w, ' + a.image + ' 600w'}
                sizes="(max-width: 640px) 340px, 365px"
                alt={a.alt}
                width={600}
                height={338}
                loading="lazy"
                className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-[1.08]"
              />
              <span className={`absolute top-3 left-3 rounded-full bg-gradient-to-r ${TAG_BADGE[a.tag]} px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-lg shadow-indigo-600/40`}>
                {a.tag}
              </span>
              <span className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-950/60 to-transparent" />
            </div>
            <div className="flex items-center gap-2 mb-2">
              <BookOpen
                className={`w-4 h-4 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}
              />
              <h3
                className={`text-lg font-bold transition-colors group-hover:text-indigo-300 ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                {a.title}
              </h3>
            </div>
            <p
              className={`text-sm leading-relaxed mb-4 ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {a.desc}
            </p>
            <span
              className={`mt-auto self-start inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-all duration-300 ${
                isDark
                  ? 'border-indigo-500/40 text-indigo-300 group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-violet-600 group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-indigo-500/30'
                  : 'border-indigo-300 text-indigo-600 group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-violet-600 group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-indigo-500/30'
              }`}
            >
              Read guide
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </a>
          </div>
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
