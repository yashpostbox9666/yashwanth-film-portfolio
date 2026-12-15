import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { KITBASH_LETTERS, MAKING_OF_CHAPTERS } from '../data/portfolioData';
import type { KitbashLetterItem, MakingOfChapter } from '../types/portfolio';

interface MakingOfSectionProps {
  onSelectChapter: (chapter: MakingOfChapter) => void;
}

function getKitbashKeyStyle(letter: string, isActive: boolean): string {
  if (isActive) {
    return 'bg-slate-950 text-[#A3FF12] border-[#A3FF12] shadow-[0_16px_28px_-6px_rgba(11,19,36,0.65)] letter-active-pop';
  }
  switch (letter) {
    case 'M':
      return 'bg-gradient-to-b from-slate-200 to-slate-400 text-slate-950 border-slate-600 shadow-lg';
    case 'A':
      return 'bg-gradient-to-b from-slate-900 to-slate-950 text-amber-300 border-amber-400/70 shadow-lg';
    case 'K':
      return 'bg-[#A3FF12] text-slate-950 border-slate-950 shadow-lg';
    case 'I':
      return 'bg-gradient-to-b from-rose-600 to-rose-800 text-white border-rose-950 shadow-lg';
    case 'N':
      return 'manila-card text-slate-950 border-amber-700/50 shadow-lg';
    case 'G':
      return 'bg-gradient-to-b from-zinc-800 to-zinc-950 text-white border-zinc-600 rounded-2xl shadow-lg';
    case 'O':
      return 'bg-gradient-to-tr from-sky-900 via-slate-900 to-indigo-950 text-sky-200 border-sky-400 rounded-full shadow-lg';
    case 'F':
      return 'bg-gradient-to-b from-emerald-800 to-emerald-950 text-[#A3FF12] border-emerald-500 shadow-lg';
    default:
      return 'crt-bezel text-slate-950';
  }
}

export function MakingOfSection({ onSelectChapter }: MakingOfSectionProps) {
  const [activeLetter, setActiveLetter] = useState<KitbashLetterItem | null>(null);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const shelfRef = useRef<HTMLDivElement>(null);
  const userScrolledManuallyRef = useRef(false);

  // Scroll-choreographed subtle horizontal drift when user scrolls down into the shelf
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (userScrolledManuallyRef.current) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const sec = sectionRef.current;
        const shelf = shelfRef.current;
        if (!sec || !shelf) return;
        const rect = sec.getBoundingClientRect();
        const winH = window.innerHeight || 900;
        const progress = Math.min(1, Math.max(0, (winH - rect.top) / (rect.height + winH * 0.45)));
        const maxScroll = shelf.scrollWidth - shelf.clientWidth;
        if (maxScroll > 20 && progress > 0.25 && progress < 0.95) {
          shelf.scrollLeft = (progress - 0.25) * 0.85 * maxScroll;
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleScrollShelf = (direction: 'prev' | 'next') => {
    userScrolledManuallyRef.current = true;
    const nextIdx =
      direction === 'next'
        ? Math.min(MAKING_OF_CHAPTERS.length - 1, activeChapterIdx + 1)
        : Math.max(0, activeChapterIdx - 1);
    setActiveChapterIdx(nextIdx);
    const el = shelfRef.current;
    if (el) {
      const cardWidth = el.scrollWidth / MAKING_OF_CHAPTERS.length;
      el.scrollTo({ left: Math.max(0, nextIdx * cardWidth - 36), behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="makingOfSection"
      className="scroll-mt-24 sm:scroll-mt-28 relative pt-12 pb-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12 relative z-10">
        {/* Chapter Title Header ("The MAKING OF cinema") with Side Notes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <p className="lg:col-span-3 font-editorial italic text-base sm:text-lg text-slate-950/90 text-center lg:text-left order-2 lg:order-1">
            From college stages to late-night location shoots — a shelf of moments that turned curiosity into cinema.
          </p>

          <div className="lg:col-span-6 flex flex-col items-center text-center space-y-4 order-1 lg:order-2">
            <span className="font-editorial text-2xl sm:text-3xl italic text-slate-950">The</span>

            {/* Multi-Material Interactive Kitbashed Hardware Keys: M A K I N G   O F */}
            <div className="grid grid-cols-4 sm:flex sm:flex-wrap items-center justify-items-center justify-center gap-2 sm:gap-2.5">
              {KITBASH_LETTERS.map((item, idx) => {
                const isActive =
                  activeLetter?.letter === item.letter && idx === KITBASH_LETTERS.indexOf(item);
                const spacer = idx === 6 ? 'sm:ml-5' : '';
                const slightTilt = idx % 2 === 0 ? '-rotate-1' : 'rotate-1';
                return (
                  <button
                    key={`${item.letter}-${idx}`}
                    type="button"
                    onClick={() => setActiveLetter(item)}
                    title={`Power on ${item.letter} (${item.word})`}
                    className={`relative w-12 h-14 sm:w-13 sm:h-16 rounded-xl border-2 font-mono-hud font-bold text-xl sm:text-2xl flex flex-col items-center justify-between py-1.5 transition-all duration-200 cursor-pointer select-none hover:-translate-y-1.5 ${slightTilt} ${spacer} ${getKitbashKeyStyle(
                      item.letter,
                      isActive
                    )}`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isActive ? 'bg-[#A3FF12] shadow-[0_0_8px_#A3FF12]' : 'bg-current opacity-55'
                      }`}
                    />
                    <span className="leading-none">{item.letter}</span>
                    <span className="font-mono-hud text-[6.5px] uppercase tracking-tighter opacity-70 truncate max-w-full px-1">
                      {item.hardwareHint.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="font-editorial text-2xl sm:text-3xl italic text-slate-950">cinema</span>

            {/* Translucent Status Readout + Tilted Neon-Lime Tape Label */}
            <div className="flex flex-col items-center gap-2 pt-1">
              <div
                id="kitbashLetterStatusPill"
                className="glass-panel px-4 py-1.5 rounded-full font-mono-hud text-[11px] sm:text-xs font-bold text-slate-950 transition-all"
              >
                {activeLetter
                  ? `${activeLetter.letter} · ${activeLetter.word} — ${activeLetter.detail}`
                  : 'CLICK ANY LETTER TO POWER IT ON'}
              </div>
              <div className="inline-block px-3.5 py-1 bg-[#A3FF12] text-slate-950 font-mono-hud text-[11px] font-bold tracking-wider uppercase shadow-md transform -rotate-2 border border-slate-950/20">
                THAT SHAPED THE FILMMAKER
              </div>
            </div>
          </div>

          <p className="lg:col-span-3 font-editorial italic text-base sm:text-lg text-slate-950/90 text-center lg:text-right order-3">
            Seven chapters behind the lens. Pan the shelf or click any cover to inspect the frame &amp; tape notes.
          </p>
        </div>

        {/* 3D Perspective Zine / BTS Bookshelf Bar */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Barcode + Monospace Index Counter */}
            <div className="flex items-center gap-4">
              <div
                className="h-9 w-24 flex items-stretch gap-[2px] opacity-85 select-none"
                aria-hidden="true"
              >
                {[3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 2, 3].map((w, i) => (
                  <span
                    key={i}
                    className="bg-slate-950 h-full block"
                    style={{ width: `${w}px` }}
                  />
                ))}
              </div>
              <div>
                <div className="font-mono-hud text-xs font-bold text-slate-950 tracking-wider">
                  THE MAKING OF — {String(activeChapterIdx + 1).padStart(3, '0')}/007
                </div>
                <div className="font-mono-hud text-[10px] text-slate-900/80 tracking-widest">
                  SCAN · OPEN · FLIP →
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleScrollShelf('prev')}
                disabled={activeChapterIdx === 0}
                className="metallic-pill p-2.5 rounded-full text-slate-900 disabled:opacity-45 cursor-pointer hover:scale-105 transition-transform"
                aria-label="Previous zine cover"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollShelf('next')}
                disabled={activeChapterIdx === MAKING_OF_CHAPTERS.length - 1}
                className="metallic-pill p-2.5 rounded-full text-slate-900 disabled:opacity-45 cursor-pointer hover:scale-105 transition-transform"
                aria-label="Next zine cover"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Horizontal 3D Perspective Cover Shelf with Alternating Coverflow Depth */}
          <div
            ref={shelfRef}
            onScroll={(e) => {
              const el = e.currentTarget;
              const ratio = el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth);
              const idx = Math.min(
                MAKING_OF_CHAPTERS.length - 1,
                Math.max(0, Math.round(ratio * (MAKING_OF_CHAPTERS.length - 1)))
              );
              setActiveChapterIdx(idx);
            }}
            className="flex items-stretch gap-5 sm:gap-7 overflow-x-auto no-scrollbar py-5 px-2 snap-x snap-mandatory"
          >
            {MAKING_OF_CHAPTERS.map((chapter, idx) => {
              const isFocus = idx === activeChapterIdx;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => {
                    userScrolledManuallyRef.current = true;
                    setActiveChapterIdx(idx);
                    onSelectChapter(chapter);
                  }}
                  style={{
                    transform: isFocus
                      ? 'perspective(1100px) rotateY(-2deg) translateY(-4px)'
                      : 'perspective(1100px) rotateY(-8deg)'
                  }}
                  className="book-3d snap-start shrink-0 w-[228px] sm:w-[285px] h-[305px] sm:h-[380px] rounded-xl overflow-hidden text-left relative border-l-8 border-slate-950 shadow-2xl cursor-pointer group focus:outline-none"
                >
                  <img
                    src={chapter.coverImage}
                    alt={chapter.title}
                    className="w-full h-full object-cover opacity-92 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-black/35" />

                  <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 bg-[#A3FF12] text-slate-950 font-mono-hud text-[10px] font-bold tracking-wider -rotate-2 shadow">
                      {chapter.tapeLabel}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-black/80 text-white font-mono-hud text-[10px] font-bold">
                      {chapter.index}
                    </span>
                  </div>

                  {chapter.videoSrc && (
                    <span className="absolute top-12 right-3 w-8 h-8 rounded-full bg-[#A3FF12] text-slate-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-4 h-4 fill-slate-950 ml-0.5" />
                    </span>
                  )}

                  <div className="absolute bottom-3 inset-x-3 space-y-2 text-white">
                    <div className="inline-block px-2 py-0.5 rounded bg-amber-100 text-slate-900 font-editorial italic text-xs shadow transform rotate-1">
                      “{chapter.captionHandwritten}”
                    </div>
                    <div>
                      <h3 className="font-mono-hud text-sm sm:text-base font-bold leading-snug tracking-tight">
                        {chapter.title}
                      </h3>
                      <p className="text-[11px] text-white/85 truncate">{chapter.subtitle}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Cloud Horizon Frame */}
      <div className="clouds-drift pointer-events-none absolute bottom-0 inset-x-0 select-none">
        <svg viewBox="0 0 1440 130" className="w-full h-auto block" fill="none">
          <ellipse cx="140" cy="125" rx="220" ry="70" fill="white" fillOpacity="0.92" />
          <ellipse cx="440" cy="135" rx="240" ry="65" fill="white" fillOpacity="0.88" />
          <ellipse cx="780" cy="132" rx="280" ry="62" fill="white" fillOpacity="0.92" />
          <ellipse cx="1140" cy="130" rx="250" ry="68" fill="white" fillOpacity="0.9" />
          <ellipse cx="1390" cy="120" rx="180" ry="65" fill="white" fillOpacity="0.94" />
        </svg>
      </div>
    </section>
  );
}
