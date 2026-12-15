import { useCallback, useState } from 'react';
import { FloatingNavbar } from './components/FloatingNavbar';
import { HeroSection } from './components/HeroSection';
import { MakingOfSection } from './components/MakingOfSection';
import { WorkShowcaseSection } from './components/WorkShowcaseSection';
import { ProjectDetailModal } from './components/modals/ProjectDetailModal';
import { WallOfWorkModal } from './components/modals/WallOfWorkModal';
import { ARTIST_PROFILE, FILM_PROJECTS } from './data/portfolioData';
import type { FilmProject, MakingOfChapter, WorkTab } from './types/portfolio';

export function App() {
  const [activeTab, setActiveTab] = useState<WorkTab>('films');
  const [selectedProject, setSelectedProject] = useState<FilmProject | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<MakingOfChapter | null>(null);
  const [wallOfWorkOpen, setWallOfWorkOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  const handleOpenProjectById = useCallback((projectId: string) => {
    const found = FILM_PROJECTS.find((p) => p.id === projectId);
    if (!found) return;
    setActiveTab(found.tab);
    setSelectedChapter(null);
    setWallOfWorkOpen(false);
    setSelectedProject(found);
  }, []);

  return (
    <div className="min-h-screen relative flex flex-col">
      {/* Photorealistic Sky & Cloud Horizon Backdrop */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(75, 150, 204, 0.32) 0%, rgba(108, 180, 224, 0.18) 48%, rgba(158, 210, 242, 0.34) 100%), url(${ARTIST_PROFILE.skyCloudsBackdrop})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      <FloatingNavbar
        onOpenWallOfWork={() => setWallOfWorkOpen(true)}
        onSelectHighlightFilm={handleOpenProjectById}
        onToast={showToast}
      />

      <main className="flex-1">
        <HeroSection
          onOpenProjectById={handleOpenProjectById}
          onOpenWallOfWork={() => setWallOfWorkOpen(true)}
        />

        <WorkShowcaseSection
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onSelectProject={(project) => {
            setSelectedChapter(null);
            setSelectedProject(project);
          }}
        />

        <MakingOfSection
          onSelectChapter={(chapter) => {
            setSelectedProject(null);
            setSelectedChapter(chapter);
          }}
        />
      </main>

      <ProjectDetailModal
        project={selectedProject}
        chapter={selectedChapter}
        onClose={() => {
          setSelectedProject(null);
          setSelectedChapter(null);
        }}
        onJumpToProject={handleOpenProjectById}
      />

      <WallOfWorkModal
        isOpen={wallOfWorkOpen}
        onClose={() => setWallOfWorkOpen(false)}
        onOpenProject={handleOpenProjectById}
      />

      {toastMsg && (
        <div
          id="portfolioToast"
          className="fixed bottom-4 sm:bottom-5 inset-x-4 sm:inset-x-auto sm:right-5 z-50 px-4 py-2.5 rounded-full bg-slate-950 text-[#A3FF12] font-mono-hud text-xs font-bold shadow-2xl border border-[#A3FF12]/50 text-center sm:text-left"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}

export default App;
