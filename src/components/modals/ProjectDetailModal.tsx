import { useEffect } from 'react';
import { Award, ExternalLink, Film, Instagram, Play, X } from 'lucide-react';
import type { FilmProject, MakingOfChapter } from '../../types/portfolio';

interface ProjectDetailModalProps {
  project: FilmProject | null;
  chapter: MakingOfChapter | null;
  onClose: () => void;
  onJumpToProject: (projectId: string) => void;
}

export function ProjectDetailModal({
  project,
  chapter,
  onClose,
  onJumpToProject
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project && !chapter) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [project, chapter, onClose]);

  if (!project && !chapter) return null;

  return (
    <div
      id="dossierModal"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[80] bg-slate-950/65 backdrop-blur-xl flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto"
    >
      <div className="glass-panel rounded-3xl w-full max-w-3xl max-h-[94dvh] sm:max-h-[92vh] flex flex-col overflow-hidden bg-white/78">
        {/* Header Bar */}
        <div className="px-4 sm:px-5 py-3 sm:py-4 border-b border-white/70 bg-white/45 backdrop-blur-md flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="font-mono-hud text-[10px] font-bold uppercase tracking-widest text-slate-700">
              {project ? `FILM DOSSIER // ${project.year}` : `BEHIND THE LENS // ${chapter?.index}`}
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-950 truncate">
              {project ? project.title : chapter?.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 cursor-pointer shrink-0"
            aria-label="Close dossier"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto space-y-5 text-sm">
          {project ? (
            <>
              {project.accolade && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A3FF12] text-slate-950 font-mono-hud text-xs font-bold shadow-sm">
                  <Award className="w-4 h-4" />
                  <span>{project.accolade}</span>
                </div>
              )}

              {/* Link to Original Instagram Post/Reel if available */}
              {project.instagramEmbedUrl && (
                <div className="rounded-xl bg-white/75 border border-amber-900/15 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono-hud text-xs font-bold text-slate-900">
                    <Instagram className="w-4 h-4 text-rose-600" />
                    <span>Featured on Instagram</span>
                  </span>
                  <a
                    href={project.instagramEmbedUrl.replace(/\/embed\/?$/, '/')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-950 text-[#A3FF12] font-mono-hud text-[11px] font-bold hover:bg-slate-800"
                  >
                    <span>WATCH ON INSTAGRAM</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}

              {/* Playable Video Reels if available */}
              {project.videos && project.videos.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-mono-hud text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                    <Play className="w-3.5 h-3.5 text-emerald-700" />
                    <span>
                      {project.tab === 'reactions' || project.id === 'mad-x-808'
                        ? 'Live Audience Screening Reactions'
                        : 'Playable Cut'}
                    </span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.videos.map((vid) => (
                      <div
                        key={vid.src}
                        className="rounded-xl overflow-hidden bg-slate-950 border-2 border-slate-900 shadow-lg"
                      >
                        <video
                          src={vid.src}
                          controls
                          playsInline
                          preload="metadata"
                          className="w-full aspect-video object-cover bg-black"
                        />
                        <div className="px-3 py-2 flex items-center justify-between text-xs font-mono-hud text-white">
                          <span className="truncate">{vid.title}</span>
                          <span className="px-1.5 py-0.5 rounded bg-[#A3FF12] text-slate-950 text-[10px] font-bold">
                            {vid.badge}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Synopsis & Poster Split */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                <div className="md:col-span-5 rounded-xl overflow-hidden border-2 border-slate-900/20 bg-slate-950 shadow-lg">
                  <img
                    src={project.posterImage}
                    alt={project.posterCaption}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="md:col-span-7 space-y-4">
                  <div>
                    <h3 className="font-mono-hud text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Story &amp; Direction Note
                    </h3>
                    <p className="text-sm text-slate-900 leading-relaxed">{project.synopsis}</p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-amber-900/15">
                    <h3 className="font-mono-hud text-xs font-bold uppercase tracking-wider text-slate-700">
                      Key Credits
                    </h3>
                    <div className="space-y-1.5">
                      {project.credits.map((c) => (
                        <div
                          key={c.label}
                          className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 bg-white/65 backdrop-blur-md rounded-xl px-3 py-2 border border-white/85"
                        >
                          <span className="font-mono-hud text-[11px] font-bold text-slate-600">
                            {c.label}
                          </span>
                          <span className="text-xs sm:text-sm font-semibold text-slate-950 sm:text-right">
                            {c.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Stills Gallery */}
              {project.galleryImages && project.galleryImages.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-amber-900/15">
                  <h3 className="font-mono-hud text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <Film className="w-3.5 h-3.5" />
                    <span>Frames &amp; Behind-the-Scenes Stills</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {project.galleryImages.map((img) => (
                      <figure
                        key={img.src}
                        className="rounded-xl overflow-hidden bg-white p-1.5 border border-amber-900/15 shadow-sm"
                      >
                        <img
                          src={img.src}
                          alt={img.caption}
                          className="w-full h-36 object-cover rounded-lg"
                        />
                        <figcaption className="mt-1.5 font-mono-hud text-[10px] text-slate-700 px-1 truncate">
                          {img.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            chapter && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                  <div className="md:col-span-6 rounded-xl overflow-hidden border-2 border-slate-900/20 shadow-lg bg-slate-950">
                    {chapter.videoSrc ? (
                      <video
                        src={chapter.videoSrc}
                        poster={chapter.coverImage}
                        controls
                        playsInline
                        className="w-full max-h-[340px] object-cover"
                      />
                    ) : (
                      <img
                        src={chapter.coverImage}
                        alt={chapter.title}
                        className="w-full max-h-[340px] object-cover"
                      />
                    )}
                  </div>
                  <div className="md:col-span-6 space-y-3">
                    <span className="inline-block px-2.5 py-0.5 rounded bg-[#A3FF12] text-slate-950 font-mono-hud text-xs font-bold">
                      {chapter.tapeLabel} · {chapter.year}
                    </span>
                    <div className="font-editorial italic text-xl text-slate-900">
                      “{chapter.captionHandwritten}”
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">{chapter.storyNote}</p>
                    <div className="font-mono-hud text-xs text-slate-600">
                      Location: {chapter.location}
                    </div>
                    {chapter.relatedProjectId && (
                      <button
                        type="button"
                        onClick={() => onJumpToProject(chapter.relatedProjectId!)}
                        className="mt-2 px-4 py-2 rounded-xl bg-slate-950 text-[#A3FF12] font-mono-hud text-xs font-bold cursor-pointer hover:bg-slate-800"
                      >
                        OPEN RELATED FILM DOSSIER →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
