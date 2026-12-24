import { useState } from 'react';
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  Instagram,
  Layers,
  MapPin,
  Megaphone,
  Presentation,
  Sparkles
} from 'lucide-react';
import { BEACH_BLAST_DECK_SLIDES, BRAND_EXPERIENCES, SRI_HARI_HARA_POSTS } from '../data/portfolioData';
import type { BrandCampaignPost } from '../types/portfolio';

type ShhFilter = 'all' | BrandCampaignPost['projectSeries'];

export function BrandWorksSection() {
  const [shhFilter, setShhFilter] = useState<ShhFilter>('all');
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);

  const visiblePosts =
    shhFilter === 'all'
      ? SRI_HARI_HARA_POSTS
      : SRI_HARI_HARA_POSTS.filter((post) => post.projectSeries === shhFilter);

  const activeSlide = BEACH_BLAST_DECK_SLIDES[activeSlideIdx] ?? BEACH_BLAST_DECK_SLIDES[0];

  const handlePrevSlide = () => {
    setActiveSlideIdx((prev) => (prev === 0 ? BEACH_BLAST_DECK_SLIDES.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setActiveSlideIdx((prev) => (prev === BEACH_BLAST_DECK_SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <div id="brandWorksSection" className="space-y-8 pt-2">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <div className="font-mono-hud text-[10px] font-bold uppercase tracking-widest text-slate-950/80 flex items-center gap-1.5">
            <Megaphone className="w-3.5 h-3.5 text-slate-950" />
            <span>DIGITAL MARKETING · BRAND CAMPAIGNS &amp; STARTUP DECKS</span>
          </div>
          <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-950 leading-tight">
            Brand Strategy, Lead Gen &amp; Commercial Works
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950 text-[#A3FF12] font-mono-hud text-[10px] font-bold self-start sm:self-auto">
          <Sparkles className="w-3 h-3" />
          <span>02 BRANDS · 07 IG CREATIVES + 10-SLIDE DECK LIVE</span>
        </span>
      </div>

      {/* Role Summary Experience Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {BRAND_EXPERIENCES.map((exp) => (
          <article
            key={exp.id}
            data-brand-exp={exp.id}
            className="bg-[#10141D] text-slate-100 rounded-2xl border border-slate-800/80 p-5 sm:p-6 shadow-xl flex flex-col justify-between gap-4 hover:border-[#A3FF12]/40 transition-colors"
          >
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-hud text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  {exp.categoryBadge}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {exp.stageTag && (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30 font-mono-hud text-[10px] font-bold uppercase">
                      {exp.stageTag}
                    </span>
                  )}
                  <span className="px-2.5 py-0.5 rounded-full bg-[#A3FF12]/15 text-[#A3FF12] border border-[#A3FF12]/30 font-mono-hud text-[10px] font-bold">
                    {exp.period}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-editorial text-xl sm:text-2xl font-bold text-white leading-snug flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-[#A3FF12] shrink-0" />
                  <span>{exp.organization}</span>
                </h4>
                <p className="font-mono-hud text-[11px] font-bold uppercase tracking-wider text-amber-300 mt-1">
                  {exp.roleTitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {exp.deliverables.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700/80 text-slate-200 font-mono-hud text-[10px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <ul className="space-y-2 text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                {exp.highlights.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#A3FF12] shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-emerald-500/30 bg-slate-900/75 px-3.5 py-3 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <Film className="w-4 h-4 text-[#A3FF12] shrink-0" />
                <span>{exp.reelsSlotNote}</span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#A3FF12] font-mono-hud text-[10px] font-bold uppercase text-slate-950">
                LIVE SHOWCASE
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Showcase A: Sri Hari Hara Properties Live Instagram Campaign Creatives */}
      <div
        id="sriHariHaraGallery"
        className="rounded-3xl p-4 sm:p-6 space-y-5 shadow-xl bg-[#F4F8FD]/95 border border-white/85"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="font-mono-hud text-[10px] font-bold uppercase tracking-widest text-slate-700 flex items-center gap-1.5">
              <Instagram className="w-3.5 h-3.5 text-rose-600" />
              <span>SRI HARI HARA PROPERTIES PVT. LTD. · @sriharihara_properties</span>
            </div>
            <h4 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-950 leading-tight">
              Published Social Media Ad Creatives (0{SRI_HARI_HARA_POSTS.length})
            </h4>
          </div>

          <div
            role="group"
            aria-label="Filter Sri Hari Hara Properties campaign creatives"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(
              [
                { key: 'all', label: `ALL 0${SRI_HARI_HARA_POSTS.length}` },
                { key: 'Indraprastha Phase II', label: 'INDRAPRASTHA PHASE II' },
                { key: 'Maitreya @ Fourth City', label: 'MAITREYA 4TH CITY' },
                { key: 'Gachibowli Commercial', label: 'GACHIBOWLI COMMERCIAL' }
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setShhFilter(opt.key)}
                className={`px-3 py-1.5 rounded-full font-mono-hud text-[10px] font-bold cursor-pointer transition-all ${
                  shhFilter === opt.key
                    ? 'bg-slate-950 text-[#A3FF12] shadow'
                    : 'bg-white/80 hover:bg-white text-slate-800 border border-slate-300/70'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visiblePosts.map((post) => (
            <article
              key={post.id}
              data-shh-shortcode={post.shortcode}
              className="bg-[#10141D] text-slate-100 rounded-2xl border border-slate-800 p-3.5 flex flex-col justify-between gap-3 shadow-lg"
            >
              <div className="flex items-center justify-between gap-2 px-0.5 font-mono-hud text-[10px]">
                <span className="px-2 py-0.5 rounded bg-[#A3FF12]/15 text-[#A3FF12] border border-[#A3FF12]/30 font-bold truncate">
                  {post.formatLabel}
                </span>
                <span className="text-slate-400 shrink-0">{post.dateLabel}</span>
              </div>

              {/* Embedded Instagram Post Frame */}
              <div
                style={{ isolation: 'isolate', transform: 'translateZ(0)' }}
                className="relative w-full h-[380px] sm:h-[410px] rounded-xl overflow-hidden bg-white border border-slate-800"
              >
                <iframe
                  src={post.embedUrl}
                  title={`${post.title} — Instagram creative (${post.shortcode})`}
                  loading="lazy"
                  className="w-full h-full border-0"
                />
              </div>

              {/* Campaign Details & Direct Link */}
              <div className="space-y-2.5 px-0.5">
                <div>
                  <h5 className="font-editorial text-lg font-bold text-white leading-snug">
                    {post.title}
                  </h5>
                  <div className="font-mono-hud text-[10px] text-amber-300 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="truncate">{post.location}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {post.keySpecs.map((spec) => (
                    <span
                      key={spec}
                      className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-200 font-mono-hud text-[9px]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                  {post.captionExcerpt}
                </p>

                <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/80">
                  <span className="font-mono-hud text-[10px] text-slate-400 truncate">
                    {post.collaborators}
                  </span>
                  <a
                    href={post.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[#A3FF12] font-mono-hud text-[10px] font-bold shrink-0"
                  >
                    <span>OPEN POST</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Showcase B: Beach Blast Interactive Pitch Deck, Prototype & Video Showcase */}
      <div
        id="beachBlastDeckShowcase"
        className="bg-[#0E131C] text-slate-100 rounded-3xl border border-slate-800 p-5 sm:p-7 space-y-6 shadow-2xl"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="font-mono-hud text-[10px] font-bold uppercase tracking-widest text-[#A3FF12] flex items-center gap-1.5">
              <Presentation className="w-3.5 h-3.5" />
              <span>BEACH BLAST · THINKSTARTUP 10-SLIDE PITCH DECK &amp; PROTOTYPE SHOWCASE</span>
            </div>
            <h4 className="font-editorial text-2xl sm:text-3xl font-bold text-white leading-tight mt-0.5">
              Clean-Tech Product Identity, Survey Infographics &amp; Pitch Video
            </h4>
          </div>

          <div className="flex items-center gap-2 self-start lg:self-auto">
            <button
              id="btnBeachBlastPrevSlide"
              type="button"
              onClick={handlePrevSlide}
              aria-label="Previous pitch deck slide"
              className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span
              id="beachBlastSlideCounter"
              className="px-3 py-1 rounded-full bg-slate-900 border border-[#A3FF12]/35 font-mono-hud text-[11px] font-bold text-[#A3FF12]"
            >
              SLIDE {String(activeSlide.slideNumber).padStart(2, '0')} / {BEACH_BLAST_DECK_SLIDES.length}
            </span>
            <button
              id="btnBeachBlastNextSlide"
              type="button"
              onClick={handleNextSlide}
              aria-label="Next pitch deck slide"
              className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Active Slide Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center bg-slate-900/75 rounded-2xl border border-slate-800 p-4 sm:p-5">
          {/* Media Stage */}
          <div className="lg:col-span-7 rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
            {activeSlide.visualAsset?.kind === 'video' ? (
              <video
                key={activeSlide.visualAsset.src}
                src={activeSlide.visualAsset.src}
                poster="./media/beachblast/beachblast-concept-booth.png"
                controls
                playsInline
                className="w-full h-[260px] sm:h-[340px] object-contain bg-black"
              />
            ) : (
              <img
                src={activeSlide.visualAsset?.src ?? './media/beachblast/beachblast-concept-booth.png'}
                alt={activeSlide.visualAsset?.caption ?? activeSlide.title}
                className="w-full h-[260px] sm:h-[340px] object-contain bg-slate-950"
              />
            )}
            {activeSlide.visualAsset && (
              <div className="px-3.5 py-2 border-t border-slate-800 bg-slate-950/90 font-mono-hud text-[10px] text-slate-400 flex items-center justify-between gap-2">
                <span className="truncate">{activeSlide.visualAsset.caption}</span>
                {activeSlide.metricBadge && (
                  <span className="px-2 py-0.5 rounded bg-[#A3FF12]/15 text-[#A3FF12] font-bold shrink-0">
                    {activeSlide.metricBadge}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Slide Notes & Takeaways */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <div className="font-mono-hud text-[10px] font-bold uppercase tracking-widest text-amber-300">
                {activeSlide.kicker}
              </div>
              <h5 className="font-editorial text-xl sm:text-2xl font-bold text-white leading-snug mt-1">
                {activeSlide.title}
              </h5>
            </div>

            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {activeSlide.summaryBullets.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#A3FF12] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 border-t border-slate-800 flex items-center gap-2 text-[11px] font-mono-hud text-slate-400">
              <Layers className="w-3.5 h-3.5 text-[#A3FF12] shrink-0" />
              <span>Select any slide chip below to inspect visuals, survey charts &amp; demo video</span>
            </div>
          </div>
        </div>

        {/* Interactive 10-Slide Selector Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {BEACH_BLAST_DECK_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlideIdx;
            return (
              <button
                key={slide.slideNumber}
                type="button"
                data-deck-slide={slide.slideNumber}
                onClick={() => setActiveSlideIdx(idx)}
                className={`text-left px-3 py-2 rounded-xl border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#A3FF12] text-slate-950 border-[#A3FF12] shadow'
                    : 'bg-slate-900/90 hover:bg-slate-800 text-slate-300 border-slate-800'
                }`}
              >
                <div
                  className={`font-mono-hud text-[9px] font-bold uppercase ${
                    isActive ? 'text-slate-900' : 'text-[#A3FF12]'
                  }`}
                >
                  SLIDE {String(slide.slideNumber).padStart(2, '0')}
                </div>
                <div className="text-[11px] font-semibold truncate mt-0.5">{slide.title}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
