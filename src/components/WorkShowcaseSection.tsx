import { ArrowUpRight, Award, Film, Instagram, Play, Scissors, Users } from 'lucide-react';
import { ARTIST_PROFILE, CRAFT_SKILLS, FILM_PROJECTS, INSTAGRAM_HIGHLIGHTS } from '../data/portfolioData';
import type { FilmProject, WorkTab } from '../types/portfolio';
import { BrandWorksSection } from './BrandWorksSection';
import { InstagramGridSection } from './InstagramGridSection';

interface WorkShowcaseSectionProps {
  activeTab: WorkTab;
  onTabChange: (tab: WorkTab) => void;
  onSelectProject: (project: FilmProject) => void;
}

const THEME_BG: Record<FilmProject['posterTheme'], string> = {
  crimson: 'from-rose-950 via-red-900 to-amber-950',
  steel: 'from-slate-800 via-zinc-700 to-slate-900',
  midnight: 'from-black via-slate-950 to-indigo-950',
  amber: 'from-orange-950 via-amber-900 to-stone-900',
  coastal: 'from-sky-900 via-teal-800 to-emerald-950',
  noir: 'from-zinc-900 via-neutral-800 to-black'
};

export function WorkShowcaseSection({
  activeTab,
  onTabChange,
  onSelectProject
}: WorkShowcaseSectionProps) {
  const filmsCount = FILM_PROJECTS.filter((p) => p.tab === 'films').length;
  const experimentsCount = FILM_PROJECTS.filter((p) => p.tab === 'experiments').length;
  const reactionsCount = FILM_PROJECTS.filter((p) => p.tab === 'reactions').length;
  const visibleProjects = FILM_PROJECTS.filter((p) => p.tab === activeTab);

  return (
    <section
      id="workShowcase"
      className="scroll-mt-24 sm:scroll-mt-28 py-12 px-4 sm:px-6 relative z-10"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Centered Metallic Pill Tab Switcher ("Type of work") */}
        <div className="flex flex-col items-center gap-2.5 text-center">
          <span className="font-mono-hud text-[11px] font-bold uppercase tracking-widest text-slate-950/80">
            Type of work
          </span>

          <div
            role="tablist"
            aria-label="Portfolio work category"
            className="metallic-pill p-1 sm:p-1.5 rounded-full grid grid-cols-3 sm:inline-flex items-center gap-1 w-full sm:w-auto max-w-full"
          >
            <button
              id="tabFilmsActing"
              type="button"
              role="tab"
              aria-selected={activeTab === 'films'}
              onClick={() => onTabChange('films')}
              className={`px-2 sm:px-5 py-2 rounded-full font-mono-hud text-[10px] sm:text-xs font-bold tracking-wider transition-all duration-300 cursor-pointer flex items-center justify-center gap-1 sm:gap-2 whitespace-nowrap ${
                activeTab === 'films'
                  ? 'bg-slate-950 text-[#A3FF12] shadow-md sm:scale-[1.02]'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              <span className="sm:hidden">FILMS</span>
              <span className="hidden sm:inline">FILMS &amp; ACTING</span>
              <span
                className={`px-1 sm:px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] ${
                  activeTab === 'films'
                    ? 'bg-[#A3FF12] text-slate-950'
                    : 'bg-slate-900/10 text-slate-700'
                }`}
              >
                0{filmsCount}
              </span>
            </button>

            <button
              id="tabReelsScripts"
              type="button"
              role="tab"
              aria-selected={activeTab === 'experiments'}
              onClick={() => onTabChange('experiments')}
              className={`px-2 sm:px-5 py-2 rounded-full font-mono-hud text-[10px] sm:text-xs font-bold tracking-wider transition-all duration-300 cursor-pointer flex items-center justify-center gap-1 sm:gap-2 whitespace-nowrap ${
                activeTab === 'experiments'
                  ? 'bg-slate-950 text-[#A3FF12] shadow-md sm:scale-[1.02]'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              <span className="sm:hidden">TESTS</span>
              <span className="hidden sm:inline">SCREEN TESTS &amp; EDITING</span>
              <span
                className={`px-1 sm:px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] ${
                  activeTab === 'experiments'
                    ? 'bg-[#A3FF12] text-slate-950'
                    : 'bg-slate-900/10 text-slate-700'
                }`}
              >
                0{experimentsCount}
              </span>
            </button>

            <button
              id="tabAudienceResponse"
              type="button"
              role="tab"
              aria-selected={activeTab === 'reactions'}
              onClick={() => onTabChange('reactions')}
              className={`px-2 sm:px-5 py-2 rounded-full font-mono-hud text-[10px] sm:text-xs font-bold tracking-wider transition-all duration-300 cursor-pointer flex items-center justify-center gap-1 sm:gap-2 whitespace-nowrap ${
                activeTab === 'reactions'
                  ? 'bg-slate-950 text-[#A3FF12] shadow-md sm:scale-[1.02]'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              <Users className="w-3 h-3 sm:w-3.5 sm:h-3.5 hidden sm:inline" />
              <span className="sm:hidden">CROWD</span>
              <span className="hidden sm:inline">AUDIENCE RESPONSE</span>
              <span
                className={`px-1 sm:px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] ${
                  activeTab === 'reactions'
                    ? 'bg-[#A3FF12] text-slate-950'
                    : 'bg-slate-900/10 text-slate-700'
                }`}
              >
                0{reactionsCount}
              </span>
            </button>
          </div>
        </div>

        {/* 2-Column Poster Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {visibleProjects.map((project, idx) => {
            const hasPlayableVideo = Boolean(project.videos && project.videos.length > 0);
            return (
              <article
                key={project.id}
                className="glass-panel group relative rounded-2xl transition-all duration-300 overflow-hidden flex flex-col hover:-translate-y-2 hover:shadow-2xl"
              >
                {/* Retro Collage Poster Frame with Film Sprocket Edge */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className={`relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br ${
                    THEME_BG[project.posterTheme]
                  } p-3 sm:p-4 text-left cursor-pointer focus:outline-none`}
                >
                  <div className="halftone-dots pointer-events-none absolute inset-0 opacity-35" />
                  {/* Subtle 35mm film perforation rails on left/right */}
                  <div className="film-perforations pointer-events-none absolute left-1 inset-y-2 w-2 opacity-35" />
                  <div className="film-perforations pointer-events-none absolute right-1 inset-y-2 w-2 opacity-35" />

                  <div className="relative h-full w-full rounded-xl overflow-hidden border-2 border-white/30 shadow-2xl bg-slate-950 flex items-center justify-center">
                    {project.previewVideoSrc && project.tab === 'reactions' ? (
                      <video
                        src={`${project.previewVideoSrc}#t=0.8`}
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    ) : (
                      <img
                        src={project.posterImage}
                        alt={project.posterCaption}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

                    {/* Top Left Index & Year Pill */}
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-slate-950/90 text-[#A3FF12] font-mono-hud text-[10px] font-bold tracking-wider border border-[#A3FF12]/45">
                      0{idx + 1} · {project.year}
                    </span>

                    {/* Top Right Video or Award Badge */}
                    {hasPlayableVideo ? (
                      <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#A3FF12] text-slate-950 font-mono-hud text-[10px] font-bold shadow group-hover:scale-105 transition-transform">
                        <Play className="w-3 h-3 fill-slate-950" />
                        <span>WATCH REEL</span>
                      </span>
                    ) : (
                      project.accolade && (
                        <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-300/95 text-slate-950 font-mono-hud text-[10px] font-bold shadow">
                          <Award className="w-3 h-3" />
                          <span>AWARD</span>
                        </span>
                      )
                    )}

                    {/* Bottom Overlay Caption */}
                    <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between gap-2 text-white">
                      <span className="font-mono-hud text-[10px] tracking-wider uppercase text-white/95 truncate">
                        {project.roleSummary}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono-hud text-[10px] font-bold text-[#A3FF12] shrink-0 group-hover:translate-x-1 transition-transform">
                        <span>OPEN DOSSIER</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>

                <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="font-editorial text-xl sm:text-3xl font-bold text-slate-950 hover:text-blue-900 text-left cursor-pointer transition-colors"
                      >
                        {project.title}
                      </button>
                      <span className="font-mono-hud text-xs text-slate-500 shrink-0">
                        ({project.year})
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 mt-1.5 leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-900/10">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-white/60 backdrop-blur-md text-slate-800 font-mono-hud text-[10px] font-medium border border-white/85 shadow-2xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Editing & Filmmaking Craft Skills Strip */}
        <div id="editingSkillsSection" className="space-y-4 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="font-mono-hud text-[10px] font-bold uppercase tracking-widest text-slate-950/80 flex items-center gap-1.5">
                <Scissors className="w-3.5 h-3.5 text-slate-950" />
                <span>FILMMAKING CRAFT &amp; DIGITAL MARKETING STACK</span>
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-950 leading-tight">
                Editing, Direction &amp; Brand Content Skills
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950 text-[#A3FF12] font-mono-hud text-[10px] font-bold self-start sm:self-auto">
              <span>EDITOR OF ALL REELS &amp; BRAND CAMPAIGNS</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CRAFT_SKILLS.map((skill) => (
              <div
                key={skill.id}
                className="glass-panel rounded-2xl p-4 flex flex-col justify-between gap-3 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-hud text-[9.5px] font-bold tracking-wider text-slate-600">
                      {skill.category}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-950 text-[#A3FF12] font-mono-hud text-[9px] font-bold">
                      {skill.badge}
                    </span>
                  </div>
                  <h4 className="font-editorial text-xl font-bold text-slate-950 leading-snug">
                    {skill.title}
                  </h4>
                  <p className="text-xs text-slate-800 leading-relaxed">{skill.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Digital Marketing & Brand Campaigns Experience Showcase */}
        <BrandWorksSection />

        {/* Instagram Social Feed & Story Highlights Bridge (@yashh_is_hhere / @yash_visions / @_skibidi_squad__) */}
        <div
          id="instagramHubCard"
          className="manila-card rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative overflow-hidden"
        >
          <span className="masking-tape absolute -top-2 left-8 w-16 h-4 rotate-2 pointer-events-none" />
          <div className="space-y-2 max-w-md">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-rose-600 via-fuchsia-600 to-amber-500 text-white font-mono-hud text-[10px] font-bold tracking-wider shadow-xs">
              <Instagram className="w-3 h-3" />
              <span>INSTAGRAM REELS &amp; STILLS · 26 POSTS</span>
            </div>
            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-950 leading-tight">
              Catch more reels &amp; frames on{' '}
              <a
                href={ARTIST_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#A3FF12] decoration-4 hover:text-rose-700 transition-colors"
              >
                {ARTIST_PROFILE.instagramHandle}
              </a>
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Daily reels, film teasers, and collective shoots shared across{' '}
              <a
                href={ARTIST_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-950 underline"
              >
                {ARTIST_PROFILE.instagramHandle}
              </a>
              ,{' '}
              <a
                href={ARTIST_PROFILE.instagramVisionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-950 underline"
              >
                {ARTIST_PROFILE.instagramVisionsHandle}
              </a>{' '}
              &amp;{' '}
              <a
                href={ARTIST_PROFILE.instagramSquadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-950 underline"
              >
                {ARTIST_PROFILE.instagramSquadHandle}
              </a>
              .
            </p>
          </div>

          {/* Story Highlights Rings Row */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 shrink-0 max-w-full min-w-0">
            <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-3 sm:gap-2.5 py-1">
              {INSTAGRAM_HIGHLIGHTS.map((hl) => (
                <a
                  key={hl.label}
                  href={hl.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-1 shrink-0 group"
                >
                  <span className="w-12 h-12 rounded-full p-[2px] bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-600 group-hover:scale-110 transition-transform duration-300 shadow">
                    <img
                      src={hl.image}
                      alt={hl.label}
                      className="w-full h-full rounded-full object-cover border-2 border-[#fcf6e3]"
                    />
                  </span>
                  <span className="font-mono-hud text-[9.5px] font-semibold text-slate-800 max-w-[66px] truncate">
                    {hl.label}
                  </span>
                </a>
              ))}
            </div>

            <a
              href="#instagramFeedGrid"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-[#A3FF12] font-mono-hud text-xs font-bold shrink-0 shadow-lg transition-all hover:scale-[1.03]"
            >
              <Film className="w-3.5 h-3.5" />
              <span>VIEW 9 REELS BELOW ↓</span>
            </a>
          </div>
        </div>

        {/* Live Interactive 9-Card Instagram Reels & Stills Grid */}
        <InstagramGridSection />
      </div>
    </section>
  );
}
