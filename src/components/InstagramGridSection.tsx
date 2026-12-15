import { useState } from 'react';
import { ExternalLink, Film, Image as ImageIcon, Instagram, Pause, Play } from 'lucide-react';
import { ARTIST_PROFILE, INSTAGRAM_GRID_ITEMS } from '../data/portfolioData';
import type { InstagramGridItem } from '../types/portfolio';

type FeedFilter = 'all' | 'reel' | 'post';

export function InstagramGridSection() {
  const [filter, setFilter] = useState<FeedFilter>('all');
  const [playingId, setPlayingId] = useState<string | null>(null);

  const visibleItems = INSTAGRAM_GRID_ITEMS.filter((item) =>
    filter === 'all' ? true : item.mediaType === filter
  );
  const reelCount = INSTAGRAM_GRID_ITEMS.filter((i) => i.mediaType === 'reel').length;
  const postCount = INSTAGRAM_GRID_ITEMS.filter((i) => i.mediaType === 'post').length;

  const renderCardFrame = (item: InstagramGridItem) => {
    const isPlayingVideo = Boolean(item.localVideoFallback && playingId === item.id);

    if (isPlayingVideo && item.localVideoFallback) {
      return (
        <div className="relative w-full h-[265px] sm:h-[310px] bg-black">
          <video
            src={item.localVideoFallback}
            poster={item.localPosterFallback}
            controls
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={() => setPlayingId(null)}
            className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/90 text-[#A3FF12] font-mono-hud text-[10px] font-bold shadow cursor-pointer"
          >
            <Pause className="w-3 h-3" />
            <span>COVER</span>
          </button>
        </div>
      );
    }

    return (
      <div className="relative w-full h-[265px] sm:h-[310px] bg-slate-950 overflow-hidden group/card">
        {item.localPosterFallback && (
          <img
            src={item.localPosterFallback}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105"
          />
        )}
        <div className="crt-scanlines pointer-events-none absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/20 to-black/35 p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 font-mono-hud text-[10px]">
            <span className="px-2 py-0.5 rounded bg-slate-950/85 text-[#A3FF12] font-bold border border-[#A3FF12]/40">
              {item.mediaType === 'reel' ? '▶ REEL' : '▤ CAROUSEL'}
            </span>
            <span className="px-2 py-0.5 rounded bg-black/75 text-white/90 font-semibold truncate max-w-[165px]">
              /{item.shortcode}
            </span>
          </div>

          <div className="space-y-2.5 text-white">
            <p className="text-xs text-white/90 leading-relaxed line-clamp-2 drop-shadow">
              {item.caption}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {item.localVideoFallback && (
                <button
                  type="button"
                  onClick={() => setPlayingId(item.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#A3FF12] hover:bg-[#b8ff47] text-slate-950 font-mono-hud text-[10px] font-bold shadow cursor-pointer transition-transform hover:scale-105"
                >
                  <Play className="w-3 h-3 fill-slate-950" />
                  <span>PLAY REEL</span>
                </button>
              )}
              <a
                href={item.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/18 hover:bg-white/30 backdrop-blur-lg border border-white/35 text-white font-mono-hud text-[10px] font-bold transition-all shadow-sm"
              >
                <Instagram className="w-3 h-3 text-rose-300" />
                <span>{item.mediaType === 'reel' ? 'OPEN REEL ↗' : 'VIEW SLIDES ↗'}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div id="instagramFeedGrid" className="scroll-mt-24 sm:scroll-mt-28 space-y-6 pt-2 relative z-10">
      {/* Grid Header Bar & Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <div className="font-mono-hud text-[10px] font-bold uppercase tracking-widest text-slate-950/80 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#A3FF12] shadow-[0_0_8px_#A3FF12]" />
            <span>INSTAGRAM REELS &amp; STILLS GRID · NO. 001–00{INSTAGRAM_GRID_ITEMS.length}</span>
          </div>
          <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-slate-950 leading-tight">
            Reels &amp; Frames from {ARTIST_PROFILE.instagramHandle}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          <div
            role="group"
            aria-label="Filter Instagram posts and reels"
            className="metallic-pill p-1 rounded-full grid grid-cols-3 sm:inline-flex items-center gap-1 w-full sm:w-auto"
          >
            <button
              id="btnIgFilterAll"
              type="button"
              onClick={() => setFilter('all')}
              className={`px-2 sm:px-3 py-1.5 rounded-full font-mono-hud text-[10px] sm:text-[11px] font-bold cursor-pointer transition-all whitespace-nowrap text-center ${
                filter === 'all' ? 'bg-slate-950 text-[#A3FF12]' : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              ALL 0{INSTAGRAM_GRID_ITEMS.length}
            </button>
            <button
              id="btnIgFilterReels"
              type="button"
              onClick={() => setFilter('reel')}
              className={`inline-flex items-center justify-center gap-1 px-2 sm:px-3 py-1.5 rounded-full font-mono-hud text-[10px] sm:text-[11px] font-bold cursor-pointer transition-all whitespace-nowrap ${
                filter === 'reel' ? 'bg-slate-950 text-[#A3FF12]' : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              <Film className="w-3 h-3 shrink-0" />
              <span>REELS 0{reelCount}</span>
            </button>
            <button
              id="btnIgFilterPosts"
              type="button"
              onClick={() => setFilter('post')}
              className={`inline-flex items-center justify-center gap-1 px-2 sm:px-3 py-1.5 rounded-full font-mono-hud text-[10px] sm:text-[11px] font-bold cursor-pointer transition-all whitespace-nowrap ${
                filter === 'post' ? 'bg-slate-950 text-[#A3FF12]' : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              <ImageIcon className="w-3 h-3 shrink-0" />
              <span>STILLS 0{postCount}</span>
            </button>
          </div>

          <a
            href={ARTIST_PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-950 hover:bg-slate-800 text-[#A3FF12] font-mono-hud text-[11px] font-bold shadow"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>{ARTIST_PROFILE.instagramHandle} ↗</span>
          </a>
        </div>
      </div>

      {/* 3-Column Responsive Retro CRT Monitor Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
        {visibleItems.map((item, idx) => (
          <article
            key={item.id}
            data-shortcode={item.shortcode}
            className="crt-bezel rounded-2xl p-2.5 sm:p-3 flex flex-col gap-2.5 shadow-2xl transition-transform duration-300 hover:-translate-y-1.5"
          >
            {/* Top Monitor Bar */}
            <div className="flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="w-2 h-2 rounded-full bg-[#A3FF12] shadow-[0_0_6px_#A3FF12] shrink-0" />
                <span className="font-mono-hud text-[10px] font-bold text-slate-900 truncate">
                  CH 0{idx + 1} · {item.badge}
                </span>
              </div>
              {item.likesLabel && (
                <span className="px-1.5 py-0.5 rounded bg-slate-950 text-[#A3FF12] font-mono-hud text-[9px] font-bold shrink-0">
                  {item.likesLabel}
                </span>
              )}
            </div>

            {/* Frame Viewport */}
            <div className="relative rounded-xl overflow-hidden bg-slate-950 border-2 border-slate-900 shadow-inner">
              {renderCardFrame(item)}
            </div>

            {/* Frosted Glass Label Strip Under Monitor (flex-1 keeps Row bottoms flush) */}
            <div className="glass-panel rounded-xl p-3 flex-1 flex flex-col justify-between gap-2">
              <div className="space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-mono-hud text-xs font-bold text-slate-950 leading-snug">
                    {item.title}
                  </h4>
                  <a
                    href={item.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-700 hover:text-slate-950 shrink-0"
                    title="Open original on Instagram"
                    aria-label={`Open ${item.title} on Instagram`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="text-[11px] font-medium text-slate-800">{item.collabLine}</div>

                {item.creditsNote && (
                  <div className="font-mono-hud text-[10px] text-slate-600 truncate">
                    {item.creditsNote}
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
