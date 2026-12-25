import { EXPERIENCE_GROUPS, RECOGNITION_ROWS } from '../data/portfolioData';
import { SignatureSvg } from './SignatureSvg';

export function ResumePage({ onNavigate }: { onNavigate: (path: string) => void }) {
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
            &lt; Back
          </a>
          <SignatureSvg />
        </div>

        <h1 className="case-h1">Artjom Becker</h1>
        <p className="case-meta">
          Software Engineer &amp; CS Student at TU Darmstadt · Last updated Dec 2026
        </p>

        <div className="hero-cta-row" style={{ marginBottom: 32 }}>
          <a
            href="/assets/docs/Artjom_Becker_CV_DE.pdf"
            download="Artjom_Becker_CV_DE.pdf"
            className="pill-btn-primary"
          >
            PDF (DE) ↓
          </a>
          <a
            href="/assets/docs/Artjom_Becker_CV_EN.pdf"
            download="Artjom_Becker_CV_EN.pdf"
            className="pill-btn-secondary"
          >
            PDF (EN) ↓
          </a>
        </div>

        <div className="case-body">
          <p>
            Darmstadt, Germany ·{' '}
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
            <h2 className="exp-heading">Experience</h2>
            {EXPERIENCE_GROUPS.map((group) => (
              <div key={group.category} className="exp-group">
                <h3 className="exp-subheading">{group.category}</h3>
                {group.rows.map((r) => (
                  <div key={r.company} className="exp-row">
                    <span className="exp-company">{r.company}</span>
                    <span className="exp-meta">{r.meta}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16 }}>
            <h2 className="exp-heading">Education &amp; Recognition</h2>
            {RECOGNITION_ROWS.map((r) => (
              <div key={r.title} className="exp-row">
                <span className="exp-company">{r.title}</span>
                <span className="exp-meta">{r.year}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16 }}>
            <h2 className="exp-heading">Skills &amp; Languages</h2>
            <div className="exp-row">
              <span className="exp-company">Languages</span>
              <span className="exp-meta">Java, TypeScript, Python, C#, SQL, C/C++</span>
            </div>
            <div className="exp-row">
              <span className="exp-company">Stack</span>
              <span className="exp-meta">React, Vite, Cloudflare Workers, Unity 3D, Docker</span>
            </div>
            <div className="exp-row">
              <span className="exp-company">Spoken</span>
              <span className="exp-meta">German (Native), Russian (Native), English (C1), French (B1)</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
