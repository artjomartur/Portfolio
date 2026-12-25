import { useEffect, useState } from 'react';
import { EXPERIENCE_GROUPS, RECOGNITION_ROWS } from '../data/portfolioData';

export function ExperienceSection() {
  const [recOpen, setRecOpen] = useState(false);
  const [clock, setClock] = useState('');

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
          <h2 className="exp-heading">Experience</h2>
          {EXPERIENCE_GROUPS.map((group) => (
            <div key={group.category} className="exp-group">
              <h3 className="exp-subheading">{group.category}</h3>
              {group.rows.map((row) => (
                <div key={row.company} className="exp-row">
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
            <span>Education &amp; Recognition</span>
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
              {RECOGNITION_ROWS.map((row) => (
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
        artjom. 2026 · Darmstadt {clock}
      </footer>
    </>
  );
}
