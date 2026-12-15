import { useEffect, useState } from 'react';
import { Film, Pause, Play, Sparkles } from 'lucide-react';
import { ARTIST_PROFILE } from '../data/portfolioData';
import type { ProcessDrawerItem } from '../types/portfolio';
import { ProcessCabinet } from './ProcessCabinet';

interface HeroSectionProps {
  onOpenProjectById: (id: string) => void;
  onOpenWallOfWork: () => void;
}

const LEFT_FLOATING_PROPS = [
  {
    id: 'katana',
    label: 'Elevator Take',
    confidence: '94%',
    image: './media/photos/still-og-elevator.jpg',
    projectId: 'og-elevator-reel'
  },
  {
    id: 'destiny',
    label: 'The Destiny Poster',
    confidence: '92%',
    image: './media/photos/poster-the-destiny.jpg',
    projectId: 'the-destiny'
  }
];

const RIGHT_FLOATING_PROPS = [
  {
    id: 'mad808',
    label: 'MAD x 808',
    confidence: '97%',
    image: './media/photos/poster-mad-808.jpg',
    projectId: 'mad-x-808'
  },
  {
    id: 'parallel',
    label: 'Parallel One Title',
    confidence: '96%',
    image: './media/photos/poster-parallel-one.jpg',
    projectId: 'the-parallel-one'
  }
];

export function HeroSection({ onOpenProjectById, onOpenWallOfWork }: HeroSectionProps) {
  const [statusIndex, setStatusIndex] = useState(0);
  const [charCount, setCharCount] = useState<number>(ARTIST_PROFILE.typewriterStatuses[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  const [activeDrawerId, setActiveDrawerId] = useState<string | null>('premise');
  const [isScanning, setIsScanning] = useState(false);
  const [playVideoInCrt, setPlayVideoInCrt] = useState(false);
  const [propStep, setPropStep] = useState(0);
  const [curiosityPercent, setCuriosityPercent] = useState(96);
  const [monitorTilt, setMonitorTilt] = useState({ rx: 0, ry: 0 });

  // Typewriter status pill rotation
  useEffect(() => {
    const fullText = ARTIST_PROFILE.typewriterStatuses[statusIndex];
    const timer = setTimeout(
      () => {
        if (!isDeleting && charCount < fullText.length) {
          setCharCount((c) => c + 1);
        } else if (!isDeleting && charCount === fullText.length) {
          setIsDeleting(true);
        } else if (isDeleting && charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setIsDeleting(false);
          setStatusIndex((i) => (i + 1) % ARTIST_PROFILE.typewriterStatuses.length);
        }
      },
      !isDeleting && charCount === fullText.length ? 1900 : isDeleting ? 28 : 48
    );
    return () => clearTimeout(timer);
  }, [statusIndex, charCount, isDeleting]);

  // Prop card cycling + HUD curiosity bar telemetry
  useEffect(() => {
    const id = setInterval(() => {
      setPropStep((p) => (p + 1) % 2);
      setCuriosityPercent((n) => (n >= 99 ? 94 : n + 1));
    }, 3600);
    return () => clearInterval(id);
  }, []);

  const handleSelectDrawer = (drawer: ProcessDrawerItem) => {
    setActiveDrawerId(drawer.id);
    setPlayVideoInCrt(false);
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 1200);
  };

  const currentStatusText = ARTIST_PROFILE.typewriterStatuses[statusIndex].slice(0, charCount);
  const leftProp = LEFT_FLOATING_PROPS[propStep];
  const rightProp = RIGHT_FLOATING_PROPS[propStep];

  return (
    <section
      id="top"
      className="relative pt-32 sm:pt-36 pb-10 sm:pb-12 px-3.5 sm:px-6 overflow-hidden"
    >
      {/* Subtle Animated Foreground Clouds Mist Layer */}
      <div className="clouds-drift pointer-events-none absolute top-4 inset-x-0 opacity-40 select-none">
        <svg viewBox="0 0 1440 200" className="w-full h-auto" fill="none">
          <ellipse cx="220" cy="40" rx="260" ry="62" fill="white" fillOpacity="0.6" />
          <ellipse cx="760" cy="24" rx="280" ry="52" fill="white" fillOpacity="0.45" />
          <ellipse cx="1280" cy="60" rx="230" ry="58" fill="white" fillOpacity="0.55" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto space-y-6 sm:space-y-8">
        {/* Corner HUD Telemetry Crosshairs */}
        <div className="reveal-up flex items-center justify-between gap-2 pr-11 sm:pr-0 font-mono-hud text-[9.5px] sm:text-xs font-semibold text-slate-950/90 tracking-wider uppercase">
          <span className="glass-panel inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full whitespace-nowrap">
            + {ARTIST_PROFILE.badgeCode}
          </span>
          <span className="glass-panel inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full whitespace-nowrap">
            + {ARTIST_PROFILE.locationTag}
          </span>
        </div>

        {/* Center Identity & Editorial Kitbashed Headline */}
        <div className="reveal-up reveal-delay-1 text-center max-w-3xl mx-auto space-y-4 sm:space-y-5">
          {/* Typewriter Status Pill */}
          <div className="glass-panel inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full font-mono-hud text-[10px] sm:text-xs text-slate-950 max-w-full">
            <span className="w-2 h-2 rounded-full bg-[#A3FF12] shadow-[0_0_8px_#A3FF12] shrink-0" />
            <span className="truncate">{currentStatusText}</span>
            <span className="animate-pulse font-bold shrink-0">|</span>
          </div>

          {/* Editorial Serif + Kitbash Retro Clapperboard Hardware "Direct." */}
          <h1 className="font-editorial text-[40px] sm:text-7xl md:text-[78px] leading-[1.08] sm:leading-[1.03] tracking-tight text-slate-950 drop-shadow-xs">
            <span>Write. </span>
            <span className="clapper-group relative inline-flex items-center mx-1 sm:mx-1.5 px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-xl bg-gradient-to-b from-slate-900 via-slate-950 to-black text-[#A3FF12] border-2 border-slate-700 shadow-xl align-baseline transform -rotate-1 cursor-default">
              {/* Animated SVG Clapperboard Stick perched atop Direct. */}
              <span className="hidden sm:flex flex-col items-center absolute -top-7 left-1/2 -translate-x-1/2 drop-shadow-md">
                <svg viewBox="0 0 68 28" className="w-16 h-7 overflow-visible">
                  {/* Hinged Upper Clapper Arm */}
                  <g className="clapper-arm" style={{ transformOrigin: '6px 14px' }}>
                    <rect x="4" y="2" width="58" height="10" rx="2" fill="#0f172a" stroke="#facc15" strokeWidth="1.5" />
                    <polygon points="10,2 18,2 14,12 6,12" fill="#A3FF12" />
                    <polygon points="26,2 34,2 30,12 22,12" fill="#A3FF12" />
                    <polygon points="42,2 50,2 46,12 38,12" fill="#A3FF12" />
                  </g>
                  {/* Base Slate */}
                  <rect x="4" y="13" width="58" height="13" rx="2" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.2" />
                  <text x="33" y="22.5" textAnchor="middle" fill="#ffffff" fontSize="6.5" fontFamily="monospace" fontWeight="bold">
                    TAKE 01
                  </text>
                </svg>
              </span>

              <span className="font-mono-hud font-bold text-2xl sm:text-5xl md:text-[54px] tracking-tight">
                Direct.
              </span>

              {/* Signature Neon-Lime Hand-Drawn Double Underline */}
              <svg
                viewBox="0 0 180 18"
                className="w-full h-3.5 absolute -bottom-3 left-0 pointer-events-none"
                fill="none"
              >
                <path
                  d="M4 7C48 2 128 3 176 8"
                  stroke="#A3FF12"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M14 14C62 11 132 10 168 13"
                  stroke="#A3FF12"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="italic"> Tell Stories.</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-950/90 leading-relaxed max-w-2xl mx-auto">
            I’m <strong>Yashwanth Mukkara</strong>. Blending{' '}
            <span className="font-medium">engineering clarity</span> with{' '}
            <span className="lime-marker font-semibold">cinematic instinct</span> — turning every conflict into an{' '}
            <span className="lime-marker font-semibold">unforgettable performance</span>.
          </p>
        </div>

        {/* Centerpiece Hardware Stage: Process Cabinet + Patch Cable SVG + CRT Monitor + Floating CV Props */}
        <div className="reveal-up reveal-delay-2 relative pt-2 sm:pt-4 pb-3 sm:pb-4 grid grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6 items-end">
          {/* Animated Signal Patch Cable connecting Drawer Cabinet (left) to CRT Monitor (center) */}
          <svg
            viewBox="0 0 600 180"
            className="hidden lg:block pointer-events-none absolute left-[18%] bottom-6 w-[30%] h-36 z-0 overflow-visible"
            fill="none"
          >
            {/* Dark Rubber Insulation Jacket */}
            <path
              d="M 10 120 C 110 175, 190 45, 310 95"
              stroke="#0f172a"
              strokeWidth="7"
              strokeLinecap="round"
              opacity="0.88"
            />
            {/* Glowing Lime Data Flow Pulse along cable */}
            <path
              d="M 10 120 C 110 175, 190 45, 310 95"
              stroke="#A3FF12"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="cable-flow"
              opacity={isScanning ? 1 : 0.65}
            />
            <circle cx="10" cy="120" r="5" fill="#A3FF12" stroke="#0f172a" strokeWidth="2" />
            <circle cx="310" cy="95" r="5" fill="#A3FF12" stroke="#0f172a" strokeWidth="2" />
          </svg>

          {/* Left Column: Floating CV Prop + Bottom-Left 4-Drawer Process Cabinet */}
          <div className="contents lg:flex lg:flex-col lg:col-span-4 lg:items-start lg:justify-between lg:gap-6 lg:order-1 relative z-10">
            <button
              type="button"
              onClick={() => onOpenProjectById(leftProp.projectId)}
              className="order-2 col-span-1 float-prop glass-panel group relative w-full lg:w-52 p-1.5 rounded-2xl border-2 border-[#A3FF12]/90 text-left cursor-pointer mt-2 lg:mt-0"
              title="Inspect film frame"
            >
              {/* Masking Tape Corner Strip */}
              <span className="masking-tape absolute -top-2.5 right-3 w-9 sm:w-11 h-3 sm:h-3.5 -rotate-6 pointer-events-none rounded-xs" />
              <span className="absolute -top-2.5 left-1.5 sm:left-2 px-1.5 py-0.5 rounded bg-[#A3FF12] text-slate-950 font-mono-hud text-[8px] sm:text-[9px] font-bold tracking-wider shadow max-w-[90%] truncate">
                {leftProp.label} · {leftProp.confidence}
              </span>
              <img
                src={leftProp.image}
                alt={leftProp.label}
                className="w-full h-22 sm:h-28 object-cover rounded-lg"
              />
              <span className="block mt-1 font-mono-hud text-[9px] sm:text-[10px] text-slate-700 px-0.5 sm:px-1 truncate">
                scripts never stay on 1 page ↗
              </span>
            </button>

            <div className="order-4 col-span-2 flex justify-center lg:block lg:w-full mt-1 lg:mt-0">
              <ProcessCabinet
                activeDrawerId={activeDrawerId}
                onSelectDrawer={handleSelectDrawer}
              />
            </div>
          </div>

          {/* Center Column: Interactive 3D-Tilt Vintage Beige CRT Studio Monitor */}
          <div className="col-span-2 lg:col-span-4 flex flex-col items-center order-1 lg:order-2 relative z-10">
            <div
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const nx = (e.clientX - rect.left) / rect.width - 0.5;
                const ny = (e.clientY - rect.top) / rect.height - 0.5;
                setMonitorTilt({ rx: -ny * 7, ry: nx * 9 });
              }}
              onMouseLeave={() => setMonitorTilt({ rx: 0, ry: 0 })}
              style={{
                transform: `perspective(1000px) rotateX(${monitorTilt.rx}deg) rotateY(${monitorTilt.ry}deg)`,
                transition: 'transform 220ms ease-out'
              }}
              className="crt-bezel rounded-3xl p-3 sm:p-4 w-full max-w-[345px] sm:max-w-[365px] relative"
            >
              {/* Top Monitor Brand Telemetry + Tactile Speaker Vent */}
              <div className="flex items-center justify-between px-1 pb-2 font-mono-hud text-[10px] text-slate-700 font-bold">
                <span>CINEMA CRT // YASH-01</span>
                <div className="flex items-center gap-2">
                  <span className="hidden sm:flex gap-0.5" aria-hidden="true">
                    <span className="w-0.5 h-2.5 bg-slate-600/50 rounded" />
                    <span className="w-0.5 h-2.5 bg-slate-600/50 rounded" />
                    <span className="w-0.5 h-2.5 bg-slate-600/50 rounded" />
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        playVideoInCrt || isScanning
                          ? 'bg-[#A3FF12] shadow-[0_0_8px_#A3FF12]'
                          : 'bg-emerald-500'
                      }`}
                    />
                    {playVideoInCrt ? 'PLAYING REEL' : isScanning ? 'SCANNING...' : 'REC READY'}
                  </span>
                </div>
              </div>

              {/* CRT Glass Screen */}
              <div className="relative rounded-2xl overflow-hidden bg-slate-950 border-4 border-slate-900 aspect-[4/4.05] sm:aspect-[4/4.3] shadow-inner">
                {playVideoInCrt ? (
                  <video
                    src={ARTIST_PROFILE.heroVideo}
                    controls
                    autoPlay
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={ARTIST_PROFILE.heroPortrait}
                    alt="Yashwanth Mukkara — Filmmaker and Actor"
                    className="w-full h-full object-cover contrast-105"
                  />
                )}

                {/* Subtle CRT Scanlines + Vignette Glass Specular */}
                <div className="crt-scanlines pointer-events-none absolute inset-0" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/10" />

                {/* Active Drawer Laser Scan Overlay */}
                {isScanning && (
                  <div className="pointer-events-none absolute inset-0 bg-[#A3FF12]/12">
                    <div className="scan-laser h-7 w-full bg-gradient-to-b from-transparent via-[#A3FF12]/80 to-transparent" />
                  </div>
                )}

                {/* Computer-Vision Viewfinder Bounding Box Overlay */}
                {!playVideoInCrt && (
                  <div className="pointer-events-none absolute inset-4 border-2 border-[#A3FF12]/90 rounded-lg flex flex-col justify-between p-2">
                    <div className="flex items-center justify-between gap-1">
                      <span className="px-1.5 py-0.5 rounded bg-slate-950/90 text-[#A3FF12] font-mono-hud text-[9px] font-bold">
                        ID · YASHWANTH M
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-[#A3FF12] text-slate-950 font-mono-hud text-[9px] font-bold shadow">
                        {isScanning ? 'SCANNING 96%' : '✓ LEAD ACTOR 99.9%'}
                      </span>
                    </div>

                    {/* Center Viewfinder Focus Crosshair */}
                    <div className="w-5 h-5 border border-[#A3FF12]/60 rounded-full self-center flex items-center justify-center">
                      <span className="w-1 h-1 rounded-full bg-[#A3FF12]" />
                    </div>

                    <div className="flex items-center justify-between font-mono-hud text-[9px] text-white/95 bg-slate-950/80 px-2 py-1 rounded">
                      <span>24 FPS · 35MM</span>
                      <span>@yashh_is_hhere</span>
                    </div>
                  </div>
                )}
              </div>

              {/* CRT Bottom Bezel Controls + Rotary Knobs */}
              <div className="pt-3 flex items-center justify-between gap-2">
                <button
                  id="btnToggleCrtReel"
                  type="button"
                  onClick={() => setPlayVideoInCrt((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-[#A3FF12] font-mono-hud text-[10px] sm:text-[11px] font-bold shadow cursor-pointer transition-all hover:scale-[1.03]"
                >
                  {playVideoInCrt ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>SHOW PORTRAIT</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>PLAY OG REEL</span>
                    </>
                  )}
                </button>

                {/* Molded Rotary Knobs */}
                <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#9e9178] border border-slate-700 shadow-inner block" />
                  <span className="w-3.5 h-3.5 rounded-full bg-[#9e9178] border border-slate-700 shadow-inner block" />
                </div>

                <button
                  type="button"
                  onClick={onOpenWallOfWork}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/65 hover:bg-white/90 backdrop-blur-md border border-white/85 font-mono-hud text-[10px] font-bold text-slate-900 cursor-pointer transition-all hover:scale-[1.03] shadow-xs"
                >
                  <Film className="w-3 h-3" />
                  <span>WALL OF WORK</span>
                </button>
              </div>
            </div>

            {/* Stand Neck & Base */}
            <div className="w-24 h-4 bg-white/45 backdrop-blur-md border-x border-white/75" />
            <div className="w-44 h-3 rounded-full bg-white/55 backdrop-blur-md border border-white/85 shadow-lg" />
          </div>

          {/* Right Column: Floating CV Props + "loading curiosity..." Hardware Widget */}
          <div className="contents lg:flex lg:flex-col lg:col-span-4 lg:items-end lg:justify-between lg:gap-6 lg:order-3 relative z-10">
            <button
              type="button"
              onClick={() => onOpenProjectById(rightProp.projectId)}
              className="order-3 col-span-1 float-prop-alt glass-panel group relative w-full lg:w-52 p-1.5 rounded-2xl border-2 border-[#A3FF12]/90 text-left cursor-pointer mt-2 lg:mt-0"
              title="Open project dossier"
            >
              <span className="masking-tape absolute -top-2.5 left-3 w-9 sm:w-11 h-3 sm:h-3.5 rotate-6 pointer-events-none rounded-xs" />
              <span className="absolute -top-2.5 right-1.5 sm:right-2 px-1.5 py-0.5 rounded bg-slate-950 text-[#A3FF12] font-mono-hud text-[8px] sm:text-[9px] font-bold tracking-wider shadow max-w-[90%] truncate">
                {rightProp.label} · {rightProp.confidence}
              </span>
              <img
                src={rightProp.image}
                alt={rightProp.label}
                className="w-full h-22 sm:h-28 object-cover rounded-lg"
              />
              <span className="block mt-1 font-mono-hud text-[9px] sm:text-[10px] text-slate-700 px-0.5 sm:px-1 truncate">
                {ARTIST_PROFILE.community}
              </span>
            </button>

            <div className="order-5 col-span-2 mx-auto lg:mx-0 manila-card rounded-xl p-3.5 w-full max-w-[340px] lg:max-w-[260px] space-y-2 relative">
              <span className="w-2 h-2 rounded-full bg-slate-900/20 absolute top-2.5 right-2.5" aria-hidden="true" />
              <div className="flex items-center justify-between font-mono-hud text-[10px] font-bold text-slate-900 pr-4">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-emerald-700" />
                  <span>loading curiosity...</span>
                </span>
                <span>{curiosityPercent}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-900/15 overflow-hidden border border-slate-900/20">
                <div
                  className="h-full bg-[#A3FF12] border-r-2 border-slate-900 transition-all duration-700"
                  style={{ width: `${curiosityPercent}%` }}
                />
              </div>
              <div className="font-mono-hud text-[10px] text-slate-700">
                stuck at 99% — press play to roll tape.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
