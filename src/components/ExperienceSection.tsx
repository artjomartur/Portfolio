import { useEffect, useState } from 'react';
import { Lang, UI_COPY } from '../data/i18n';
import { EXPERIENCE_GROUPS_BY_LANG, RECOGNITION_ROWS_BY_LANG } from '../data/portfolioData';

export function ExperienceSection({ lang }: { lang: Lang }) {
  const [recOpen, setRecOpen] = useState(false);
  const [clock, setClock] = useState('');
  const copy = UI_COPY[lang].experience;
  const groups = EXPERIENCE_GROUPS_BY_LANG[lang];
  const recognitionRows = RECOGNITION_ROWS_BY_LANG[lang];

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString('de-DE', {
          timeZone: 'Europe/Berlin',
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <section className="exp-section col-600">
        <div className="exp-divider">
          <h2 className="exp-heading">{copy.heading}</h2>
          {groups.map((group) => (
            <div key={group.category} className="exp-group">
              <h3 className="exp-subheading">{group.category}</h3>
              {group.rows.map((row) => (
                <div key={row.company} className={`exp-row ${row.spaced ? 'exp-row-spaced' : ''}`}>
                  <span className="exp-company">{row.company}</span>
                  <span className="exp-meta">{row.meta}</span>
                </div>
              ))}
            </div>
          ))}

          <button
            type="button"
            className="accordion-btn"
            aria-expanded={recOpen}
            onClick={() => setRecOpen((v) => !v)}
          >
            <span>{copy.recognition}</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              style={{
                transform: recOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.25s ease',
              }}
            >
              <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className={`accordion-grid ${recOpen ? 'open' : ''}`}>
            <div className="accordion-inner">
              {recognitionRows.map((row) => (
                <div key={row.title} className="exp-row">
                  <span className="exp-company">{row.title}</span>
                  <span className="exp-meta">{row.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer col-600">
        artjom. 2026 · Frankfurt {clock}
      </footer>
    </>
  );
}
