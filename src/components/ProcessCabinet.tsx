import { PROCESS_DRAWERS } from '../data/portfolioData';
import type { ProcessDrawerItem } from '../types/portfolio';

interface ProcessCabinetProps {
  activeDrawerId: string | null;
  onSelectDrawer: (drawer: ProcessDrawerItem) => void;
}

export function ProcessCabinet({ activeDrawerId, onSelectDrawer }: ProcessCabinetProps) {
  const activeDrawer = PROCESS_DRAWERS.find((d) => d.id === activeDrawerId) ?? null;

  return (
    <div id="processCabinet" className="relative w-full max-w-[340px] lg:max-w-[260px]">
      {/* Manila specification card popping out above cabinet when a drawer is active */}
      {activeDrawer && (
        <div
          id="processDrawerSpecCard"
          className="manila-card rounded-xl p-3.5 mb-2.5 text-left transition-all relative z-20"
        >
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="font-mono-hud text-[10px] font-bold tracking-wider text-slate-900">
              {activeDrawer.headline}
            </span>
            <span className="px-1.5 py-0.5 rounded bg-[#A3FF12] text-slate-950 font-mono-hud text-[9px] font-bold whitespace-nowrap shrink-0">
              {activeDrawer.metricTag}
            </span>
          </div>
          <p className="text-xs text-slate-800 leading-relaxed">{activeDrawer.description}</p>
        </div>
      )}

      {/* Hardware Tape Label */}
      <div className="inline-block px-2 py-0.5 mb-1.5 rounded bg-slate-950 text-[#A3FF12] font-mono-hud text-[9px] font-bold tracking-widest uppercase shadow">
        MY PROCESS · 4 DRAWERS
      </div>

      {/* Stacked Retro Hardware Unit */}
      <div className="crt-bezel rounded-xl p-2 space-y-1.5 relative">
        {PROCESS_DRAWERS.map((drawer) => {
          const isOpen = drawer.id === activeDrawerId;
          return (
            <button
              key={drawer.id}
              type="button"
              onClick={() => onSelectDrawer(drawer)}
              className={`w-full rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-left border transition-all cursor-pointer ${
                isOpen
                  ? 'glass-dark text-white border-[#A3FF12] translate-x-1'
                  : 'bg-white/55 hover:bg-white/80 backdrop-blur-md text-slate-900 border-white/80 shadow-xs'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                    isOpen
                      ? 'bg-[#A3FF12] shadow-[0_0_8px_#A3FF12]'
                      : 'bg-slate-400'
                  }`}
                />
                <span className="font-mono-hud text-[10px] font-bold tracking-wider truncate">
                  {drawer.stepNumber} · {drawer.label}
                </span>
              </div>
              {/* Metallic drawer pull handle */}
              <span
                className={`w-7 h-1.5 rounded-full shrink-0 ${
                  isOpen ? 'bg-[#A3FF12]' : 'bg-slate-500/70'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
