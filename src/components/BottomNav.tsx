import { PROJECT_SECTIONS } from '../data/portfolioData';

export function BottomNav({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <nav className="bottom-nav" aria-label="Project sections">
      {PROJECT_SECTIONS.map((sec) => (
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
