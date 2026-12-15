import { useState } from 'react';
import { Award, Check, FileText, Film, Instagram, Mail, Phone, Sparkles, X } from 'lucide-react';
import { ARTIST_PROFILE } from '../data/portfolioData';

interface FloatingNavbarProps {
  onOpenWallOfWork: () => void;
  onSelectHighlightFilm: (projectId: string) => void;
  onToast: (msg: string) => void;
}

export function FloatingNavbar({
  onOpenWallOfWork,
  onSelectHighlightFilm,
  onToast
}: FloatingNavbarProps) {
  const [creditsExpanded, setCreditsExpanded] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onToast(`Copied ${label}: ${text}`);
      if (label === 'email') {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 1800);
      }
    } catch {
      onToast(`${label}: ${text}`);
    }
  };

  return (
    <div
      style={{ isolation: 'isolate', transform: 'translateZ(0)' }}
      className="fixed top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none flex justify-center"
    >
      <div className="relative pointer-events-auto w-full max-w-5xl">
        <nav
          id="floatingPillNavbar"
          aria-label="Primary portfolio navigation"
          className="metallic-pill rounded-2xl md:rounded-full px-3 sm:px-5 py-2 flex flex-col sm:flex-row sm:flex-wrap md:flex-nowrap items-stretch sm:items-center justify-between gap-1.5 sm:gap-3 transition-all"
        >
          {/* Left Identity */}
          <a href="#top" className="flex flex-col leading-tight min-w-0 group focus:outline-none pr-10 sm:pr-0">
            <span className="font-semibold text-xs sm:text-sm text-slate-900 group-hover:text-slate-950 truncate">
              {ARTIST_PROFILE.fullName}
            </span>
            <span className="text-[10px] sm:text-[11px] text-slate-600 truncate">
              {ARTIST_PROFILE.roleTitle}
            </span>
          </a>

          {/* Normal vs Inline-Morphed Credits Links */}
          {creditsExpanded ? (
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-800 ml-auto pr-8 sm:pr-11">
              <a
                href={ARTIST_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-600 to-amber-500 text-white font-semibold shadow hover:opacity-95 transition-opacity"
              >
                <Instagram className="w-3 h-3" />
                <span>{ARTIST_PROFILE.instagramHandle} ↗</span>
              </a>
              <a
                href={ARTIST_PROFILE.instagramVisionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900 text-[#A3FF12] font-semibold hover:bg-slate-800 transition-colors"
              >
                <span>{ARTIST_PROFILE.instagramVisionsHandle} ↗</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setCreditsExpanded(false);
                  onSelectHighlightFilm('the-destiny');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 border border-slate-300 text-slate-900 hover:bg-white transition-colors cursor-pointer"
              >
                <Award className="w-3 h-3 text-emerald-700" />
                <span>IIITDM Club ↗</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCreditsExpanded(false);
                  onSelectHighlightFilm('mad-x-808');
                }}
                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 border border-slate-300 text-slate-900 hover:bg-white transition-colors cursor-pointer"
              >
                <Film className="w-3 h-3 text-orange-600" />
                <span>Skibidi Squad</span>
              </button>
              <button
                type="button"
                onClick={() => void handleCopy(ARTIST_PROFILE.phone, 'phone')}
                className="hidden md:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 border border-slate-300 text-slate-900 hover:bg-white transition-colors cursor-pointer"
                title="Copy phone number"
              >
                <Phone className="w-3 h-3 text-emerald-700" />
                <span>{ARTIST_PROFILE.phone}</span>
              </button>
              <button
                type="button"
                onClick={() => setCreditsExpanded(false)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-slate-600 hover:text-slate-950 hover:bg-white/60 cursor-pointer"
                aria-label="Close credits drawer"
              >
                <span>Close</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-4 text-[11px] sm:text-xs font-medium text-slate-700 sm:ml-auto pr-9 sm:pr-12 border-t border-white/60 pt-1.5 sm:border-t-0 sm:pt-0">
              <a
                href={`mailto:${ARTIST_PROFILE.email}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey) return;
                  void handleCopy(ARTIST_PROFILE.email, 'email');
                }}
                className="inline-flex items-center gap-1 hover:text-slate-950 transition-colors whitespace-nowrap"
                title="Email & copy address"
                aria-label={`Email ${ARTIST_PROFILE.email}`}
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Mail className="w-3.5 h-3.5 text-slate-600" />
                )}
                <span className="hidden sm:inline">{ARTIST_PROFILE.email}</span>
              </a>

              <a
                id="btnNavbarInstagram"
                href="#instagramFeedGrid"
                className="inline-flex items-center gap-1 text-rose-700 hover:text-rose-900 font-semibold transition-colors whitespace-nowrap"
                title="Jump to live Instagram Reels & Stills grid"
              >
                <Instagram className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate max-w-[125px] sm:max-w-none">{ARTIST_PROFILE.instagramHandle}</span>
              </a>

              <a
                href={ARTIST_PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-slate-950 transition-colors whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5 text-slate-500 hidden sm:inline" />
                <span>Resume</span>
              </a>

              <button
                id="btnNavbarCredits"
                type="button"
                onClick={() => setCreditsExpanded(true)}
                className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-full bg-white/80 hover:bg-white border border-white text-slate-900 font-semibold transition-all cursor-pointer shadow-xs whitespace-nowrap"
              >
                <Sparkles className="w-3 h-3 text-emerald-600" />
                <span>Credits ▾</span>
              </button>
            </div>
          )}
        </nav>

        {/* Interactive Dangling Ribbon & Cinema Star Medal — opens Dark CRT Screening Room */}
        <button
          id="btnHangingMedal"
          type="button"
          onClick={onOpenWallOfWork}
          title="Pull me, or click to enter my Wall of Work (CRT Screening Room)"
          aria-label="Open My Wall of Work CRT screening room"
          className="lanyard-sway group absolute right-2.5 sm:right-6 top-[calc(100%-6px)] flex flex-col items-center focus:outline-none cursor-pointer"
        >
          <span className="block w-3 h-4 sm:w-4 sm:h-7 rounded-b-sm shadow-sm bg-gradient-to-r from-emerald-500 via-amber-400 to-rose-500 border-x border-slate-900/25" />
          <span className="block w-4 sm:w-5 h-1.5 rounded-full bg-gradient-to-r from-slate-200 via-white to-slate-300 border border-slate-500 -mt-0.5 shadow-sm" />
          <span className="relative w-8 h-8 sm:w-10 sm:h-10 -mt-0.5 rounded-full bg-gradient-to-br from-[#A3FF12] via-emerald-400 to-emerald-800 border-2 border-slate-950 shadow-xl flex items-center justify-center">
            <span className="absolute inset-0.5 rounded-full border border-white/40 pointer-events-none" />
            <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5 fill-slate-950">
              <path d="M12 2l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 16.2 6.4 19.3l1.2-6.3L3 8.6l6.3-.8L12 2z" />
            </svg>
          </span>
          <span className="mt-1 px-2 py-0.5 rounded bg-slate-950/90 text-[#A3FF12] font-mono-hud text-[9px] font-semibold tracking-wider opacity-0 group-hover:opacity-100 pointer-events-none absolute top-full transition-opacity whitespace-nowrap shadow-md">
            PULL ME · WALL OF WORK
          </span>
        </button>
      </div>
    </div>
  );
}
