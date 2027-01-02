import { useEffect, useMemo, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { CaseStudyPage } from './components/CaseStudyPage';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { LightboxEntry, LightboxModal } from './components/LightboxModal';
import { ProjectCarousel } from './components/ProjectCarousel';
import { ResumePage } from './components/ResumePage';
import { ThemeToggle } from './components/ThemeToggle';
import { Lang } from './data/i18n';
import { CarouselItem, CASE_STUDIES_BY_LANG, PROJECT_SECTIONS_BY_LANG } from './data/portfolioData';

function getInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem('portfolio_lang');
    if (saved === 'de' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('de')
    ? 'de'
    : 'en';
}

export function App() {
  const [dark, setDark] = useState(true);
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [path, setPath] = useState(() => window.location.pathname || '/');
  const [activeSection, setActiveSection] = useState('kinopolis');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const projectSections = PROJECT_SECTIONS_BY_LANG[lang];

  const allLightboxImages: LightboxEntry[] = useMemo(() => {
    const list: LightboxEntry[] = [];
    for (const sec of projectSections) {
      for (const item of sec.items) {
        if (item.kind === 'image') {
          list.push({ image: item.image, label: item.label });
        }
      }
    }
    return list;
  }, [projectSections]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('portfolio_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname || '/');
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    if (path !== '/') return;
    const els = projectSections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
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
  }, [path, projectSections]);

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

  useEffect(() => {
    if (isResume) {
      document.title = lang === 'de' ? 'Lebenslauf — Artjom Becker' : 'Resume — Artjom Becker';
    } else if (caseMatch) {
      const studies = CASE_STUDIES_BY_LANG[lang];
      const study = studies[caseMatch[1]] ?? studies.kinopolis;
      document.title = `${study.title} — Artjom Becker`;
    } else {
      document.title =
        lang === 'de'
          ? 'Artjom Becker — Software Engineer & Informatikstudent'
          : 'Artjom Becker — Software Engineer & CS Student';
    }
  }, [isResume, caseMatch, lang]);

  return (
    <>
      <ThemeToggle
        dark={dark}
        onToggle={() => setDark((v) => !v)}
        lang={lang}
        onToggleLang={() => setLang((v) => (v === 'de' ? 'en' : 'de'))}
      />

      {isResume ? (
        <ResumePage lang={lang} onNavigate={navigate} />
      ) : caseMatch ? (
        <CaseStudyPage slug={caseMatch[1]} lang={lang} onNavigate={navigate} />
      ) : (
        <>
          <Hero
            lang={lang}
            onViewWork={() => scrollToSection('kinopolis')}
            onNavigate={navigate}
          />
          <div className="work-curtain">
            {projectSections.map((section) => (
              <ProjectCarousel
                key={section.id}
                section={section}
                lang={lang}
                onOpenCase={(slug) => navigate(`/work/${slug}`)}
                onOpenImage={handleOpenImage}
              />
            ))}
            <ExperienceSection lang={lang} />
          </div>
          <BottomNav activeId={activeSection} lang={lang} onSelect={scrollToSection} />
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
