import { useEffect } from 'react';
import { Award, Instagram, Play, Tv, X } from 'lucide-react';
import { ARTIST_PROFILE, FILM_PROJECTS } from '../../data/portfolioData';

interface WallOfWorkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenProject: (projectId: string) => void;
}

export function WallOfWorkModal({ isOpen, onClose, onOpenProject }: WallOfWorkModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="wallOfWorkModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wallOfWorkTitle"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(5, 8, 17, 0.72) 0%, rgba(5, 8, 17, 0.48) 55%, rgba(5, 8, 17, 0.85) 100%), url(${ARTIST_PROFILE.screeningRoomBackdrop})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
      className="fixed inset-0 z-[80] bg-[#050811] text-white overflow-y-auto flex flex-col"
    >
      {/* CRT Entrance Beam Power-On Container */}
      <div className="crt-power-on flex-1 flex flex-col">
        <div className="relative z-10 max-w-6xl w-full mx-auto px-3.5 sm:px-6 pt-4 sm:pt-5 pb-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="font-mono-hud text-[10px] sm:text-[11px] text-[#A3FF12] tracking-widest uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#A3FF12] animate-ping shrink-0" />
              <span>tuning the feeds...</span>
            </div>
            <h2
              id="wallOfWorkTitle"
              className="font-editorial text-2xl sm:text-4xl font-bold tracking-tight"
            >
              MY WALL OF WORK
            </h2>
          </div>

          <button
            id="btnCloseWallOfWork"
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 font-mono-hud text-[11px] sm:text-xs font-bold cursor-pointer shrink-0"
          >
            <span className="hidden sm:inline">EXIT SCREENING ROOM</span>
            <span className="sm:hidden">EXIT</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Curved Multi-CRT TV Monitor Wall */}
        <div className="relative z-10 max-w-6xl w-full mx-auto px-3.5 sm:px-6 py-3 sm:py-4 flex-1 space-y-5 flex flex-col justify-between">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {FILM_PROJECTS.slice(0, 3).map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => onOpenProject(proj.id)}
                className="group relative rounded-2xl glass-dark border-2 border-white/20 p-2.5 text-left shadow-2xl hover:border-[#A3FF12] hover:-translate-y-1 transition-all cursor-pointer"
              >
                <div className="relative aspect-video rounded-xl overflow-hidden bg-black">
                  <img
                    src={proj.posterImage}
                    alt={proj.title}
                    className="w-full h-full object-cover opacity-88 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="crt-scanlines absolute inset-0 pointer-events-none" />
                  <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/85 text-[#A3FF12] font-mono-hud text-[9px] font-bold">
                    CH · {proj.year}
                  </span>
                </div>
                <div className="pt-2 flex items-center justify-between gap-2">
                  <span className="font-mono-hud text-xs font-bold text-white truncate">
                    {proj.title}
                  </span>
                  <Tv className="w-3.5 h-3.5 text-[#A3FF12] shrink-0" />
                </div>
              </button>
            ))}

            {/* Honor Monitor */}
            <div className="rounded-2xl glass-dark border-2 border-white/20 p-2.5 shadow-2xl flex flex-col justify-between">
              <div className="aspect-video rounded-xl bg-gradient-to-br from-emerald-950 to-slate-950 border border-[#A3FF12]/40 p-3 flex flex-col justify-between relative overflow-hidden">
                <div className="crt-scanlines absolute inset-0 pointer-events-none" />
                <div className="flex items-center justify-between font-mono-hud text-[9px] text-[#A3FF12]">
                  <span>AWARD MONITOR</span>
                  <span>● LIVE</span>
                </div>
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1 text-[#A3FF12] font-mono-hud text-[11px] font-bold">
                    <Award className="w-3.5 h-3.5" />
                    <span>HONORED WORK</span>
                  </div>
                  <div className="font-mono-hud text-xs font-bold text-white leading-snug">
                    MAD x 808 · The Destiny · The Parallel One
                  </div>
                  <div className="text-[10px] text-slate-300">
                    IIITDM Kancheepuram Cinematics Club
                  </div>
                </div>
              </div>
              <div className="pt-2 flex items-center justify-between font-mono-hud text-[10px] text-slate-400">
                <span>CH 04 · AWARDS</span>
                <span className="text-[#A3FF12]">VERIFIED</span>
              </div>
            </div>

            {/* Live Playing MP4 Monitors */}
            <button
              type="button"
              onClick={() => onOpenProject('og-elevator-reel')}
              className="group rounded-2xl glass-dark border-2 border-white/20 hover:border-[#A3FF12] hover:-translate-y-1 p-2.5 text-left shadow-2xl transition-all cursor-pointer"
            >
              <div className="relative aspect-video rounded-xl overflow-hidden bg-black">
                <video
                  src="./media/videos/yashwanth_og_vid.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="crt-scanlines absolute inset-0 pointer-events-none" />
                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#A3FF12] text-slate-950 font-mono-hud text-[9px] font-bold">
                  <Play className="w-2.5 h-2.5 fill-slate-950" />
                  <span>OG REEL</span>
                </span>
              </div>
              <div className="pt-2 font-mono-hud text-xs font-bold text-white">
                YASH_01 // OG ELEVATOR TEST
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenProject('mad-808-audience-vol1')}
              className="group rounded-2xl glass-dark border-2 border-white/20 hover:border-[#A3FF12] hover:-translate-y-1 p-2.5 text-left shadow-2xl transition-all cursor-pointer"
            >
              <div className="relative aspect-video rounded-xl overflow-hidden bg-black">
                <video
                  src="./media/videos/808_response_video.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="crt-scanlines absolute inset-0 pointer-events-none" />
                <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/85 text-[#A3FF12] font-mono-hud text-[9px] font-bold">
                  CH 06 · 808 AUDIENCE
                </span>
              </div>
              <div className="pt-2 font-mono-hud text-xs font-bold text-white">
                MAD x 808 · SCREENING REACTION
              </div>
            </button>

            {/* Instagram Channel Monitor (@yashh_is_hhere) */}
            <a
              href={ARTIST_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl glass-dark border-2 border-white/20 hover:border-rose-400 hover:-translate-y-1 p-2.5 text-left shadow-2xl transition-all"
            >
              <div className="relative aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-rose-950 via-fuchsia-950 to-slate-950 p-3 flex flex-col justify-between">
                <div className="crt-scanlines absolute inset-0 pointer-events-none" />
                <div className="flex items-center justify-between font-mono-hud text-[9px] text-rose-300">
                  <span className="inline-flex items-center gap-1">
                    <Instagram className="w-3 h-3" />
                    <span>IG FEED</span>
                  </span>
                  <span>26 POSTS</span>
                </div>
                <div>
                  <div className="font-mono-hud text-xs font-bold text-white">
                    {ARTIST_PROFILE.instagramHandle} ↗
                  </div>
                  <div className="text-[10px] text-rose-200/85">
                    {ARTIST_PROFILE.instagramVisionsHandle} &bull; {ARTIST_PROFILE.instagramSquadHandle}
                  </div>
                </div>
              </div>
              <div className="pt-2 font-mono-hud text-xs font-bold text-white">
                INSTAGRAM REELS CHANNEL
              </div>
            </a>

            <button
              type="button"
              onClick={() => onOpenProject('the-destiny')}
              className="group rounded-2xl glass-dark border-2 border-white/20 hover:border-[#A3FF12] hover:-translate-y-1 p-2.5 text-left shadow-2xl transition-all cursor-pointer"
            >
              <div className="relative aspect-video rounded-xl overflow-hidden bg-black">
                <img
                  src="./media/photos/bts-night-quarry.jpg"
                  alt="The Destiny Fight Scene BTS Wrap"
                  className="w-full h-full object-cover"
                />
                <div className="crt-scanlines absolute inset-0 pointer-events-none" />
              </div>
              <div className="pt-2 font-mono-hud text-xs font-bold text-white">
                THE DESTINY · FIGHT SCENE BTS WRAP
              </div>
            </button>
          </div>

          {/* Glossy Wet Concrete Room Reflection Identity Strip */}
          <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-hud text-slate-300">
            <div className="flex items-center gap-3">
              <img
                src={ARTIST_PROFILE.heroPortrait}
                alt={ARTIST_PROFILE.fullName}
                className="w-11 h-11 rounded-full object-cover border-2 border-[#A3FF12]"
              />
              <div>
                <div className="text-white font-bold">{ARTIST_PROFILE.fullName}</div>
                <div className="text-[11px] text-[#A3FF12]">{ARTIST_PROFILE.education}</div>
              </div>
            </div>
            <div className="text-center sm:text-right">
              ERROR 404: SLEEP NOT FOUND • CLICK ANY MONITOR TO SCREEN FILM OR REEL
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
