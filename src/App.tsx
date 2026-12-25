import { useEffect, useMemo, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { CaseStudyPage } from './components/CaseStudyPage';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { LightboxEntry, LightboxModal } from './components/LightboxModal';
import { ProjectCarousel } from './components/ProjectCarousel';
import { ResumePage } from './components/ResumePage';
import { ThemeToggle } from './components/ThemeToggle';
import { CarouselItem, PROJECT_SECTIONS } from './data/portfolioData';

export function App() {
  const [dark, setDark] = useState(true);
  const [path, setPath] = useState(() => window.location.pathname || '/');
  const [activeSection, setActiveSection] = useState('kinopolis');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const allLightboxImages: LightboxEntry[] = useMemo(() => {
    const list: LightboxEntry[] = [];
    for (const sec of PROJECT_SECTIONS) {
      for (const item of sec.items) {
        if (item.kind === 'image') {
          list.push({ image: item.image, label: item.label });
        }
      }
    }
    return list;
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname || '/');
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    if (path !== '/') return;
    const els = PROJECT_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActiveSection(e.target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [path]);

  const navigate = (nextPath: string) => {
    window.history.pushState({}, '', nextPath);
    setPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenImage = (item: CarouselItem) => {
    if (item.kind !== 'image') return;
    const idx = allLightboxImages.findIndex((x) => x.image === item.image && x.label === item.label);
    setLightboxIdx(idx >= 0 ? idx : 0);
  };

  const isResume = path === '/resume' || path === '/cv';
  const caseMatch = path.match(/^\/work\/([^/]+)/);

  return (
    <>
      <ThemeToggle dark={dark} onToggle={() => setDark((v) => !v)} />

      {isResume ? (
        <ResumePage onNavigate={navigate} />
      ) : caseMatch ? (
        <CaseStudyPage slug={caseMatch[1]} onNavigate={navigate} />
      ) : (
        <>
          <Hero
            onViewWork={() => scrollToSection('kinopolis')}
            onNavigate={navigate}
          />
          <div className="work-curtain">
            {PROJECT_SECTIONS.map((section) => (
              <ProjectCarousel
                key={section.id}
                section={section}
                onOpenCase={(slug) => navigate(`/work/${slug}`)}
                onOpenImage={handleOpenImage}
              />
            ))}
            <ExperienceSection />
          </div>
          <BottomNav activeId={activeSection} onSelect={scrollToSection} />
          <LightboxModal
            entries={allLightboxImages}
            index={lightboxIdx}
            onClose={() => setLightboxIdx(null)}
            onChangeIndex={setLightboxIdx}
          />
        </>
      )}
    </>
  );
}

export default App;
