import { Lang, UI_COPY } from '../data/i18n';
import { EXPERIENCE_GROUPS_BY_LANG, RECOGNITION_ROWS_BY_LANG } from '../data/portfolioData';
import { SignatureSvg } from './SignatureSvg';

export function ResumePage({
  lang,
  onNavigate,
}: {
  lang: Lang;
  onNavigate: (path: string) => void;
}) {
  const copy = UI_COPY[lang].resume;
  const groups = EXPERIENCE_GROUPS_BY_LANG[lang];
  const recognitionRows = RECOGNITION_ROWS_BY_LANG[lang];

  return (
    <main className="subpage-wrap">
      <div className="col-600">
        <div className="subpage-top">
          <a
            href="/"
            className="back-link"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
          >
            {copy.back}
          </a>
          <SignatureSvg />
        </div>

        <h1 className="case-h1">Artjom Becker</h1>
        <p className="case-meta">{copy.subtitle}</p>

        <div className="hero-cta-row" style={{ marginBottom: 32 }}>
          <a
            href="/assets/docs/Artjom_Becker_CV_DE.pdf"
            download="Artjom_Becker_CV_DE.pdf"
            className={lang === 'de' ? 'pill-btn-primary' : 'pill-btn-secondary'}
          >
            PDF (DE) ↓
          </a>
          <a
            href="/assets/docs/Artjom_Becker_CV_EN.pdf"
            download="Artjom_Becker_CV_EN.pdf"
            className={lang === 'en' ? 'pill-btn-primary' : 'pill-btn-secondary'}
          >
            PDF (EN) ↓
          </a>
        </div>

        <div className="case-body">
          <p>
            {copy.location} ·{' '}
            <a href="mailto:hi@artjombecker.com" className="dotted-link">
              hi@artjombecker.com
            </a>{' '}
            ·{' '}
            <a
              href="https://github.com/artjomartur"
              target="_blank"
              rel="noreferrer"
              className="dotted-link"
            >
              github.com/artjomartur
            </a>
          </p>

          <div style={{ marginTop: 12 }}>
            <h2 className="exp-heading">{copy.experience}</h2>
            {groups.map((group) => (
              <div key={group.category} className="exp-group">
                <h3 className="exp-subheading">{group.category}</h3>
                {group.rows.map((r) => (
                  <div key={r.company} className={`exp-row ${r.spaced ? 'exp-row-spaced' : ''}`}>
                    <span className="exp-company">{r.company}</span>
                    <span className="exp-meta">{r.meta}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16 }}>
            <h2 className="exp-heading">{copy.education}</h2>
            {recognitionRows.map((r) => (
              <div key={r.title} className="exp-row">
                <span className="exp-company">{r.title}</span>
                <span className="exp-meta">{r.year}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16 }}>
            <h2 className="exp-heading">{copy.skillsHeading}</h2>
            <div className="exp-row">
              <span className="exp-company">{copy.languagesLabel}</span>
              <span className="exp-meta">Java, TypeScript, Python, C#, SQL, C/C++</span>
            </div>
            <div className="exp-row">
              <span className="exp-company">{copy.stackLabel}</span>
              <span className="exp-meta">React, Vite, Cloudflare Workers, Unity 3D, Docker</span>
            </div>
            <div className="exp-row">
              <span className="exp-company">{copy.spokenLabel}</span>
              <span className="exp-meta">{copy.spokenValue}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
