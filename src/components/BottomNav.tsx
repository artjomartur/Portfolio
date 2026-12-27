import { Lang } from '../data/i18n';
import { PROJECT_SECTIONS_BY_LANG } from '../data/portfolioData';

export function BottomNav({
  activeId,
  lang,
  onSelect,
}: {
  activeId: string;
  lang: Lang;
  onSelect: (id: string) => void;
}) {
  return (
    <nav className="bottom-nav" aria-label="Project sections">
      {PROJECT_SECTIONS_BY_LANG[lang].map((sec) => (
        <button
          key={sec.id}
          type="button"
          className={`bottom-nav-btn ${activeId === sec.id ? 'active' : ''}`}
          onClick={() => onSelect(sec.id)}
        >
          {sec.navLabel}
        </button>
      ))}
    </nav>
  );
}
