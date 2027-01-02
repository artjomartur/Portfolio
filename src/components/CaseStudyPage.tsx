import { Lang, UI_COPY } from '../data/i18n';
import { CASE_STUDIES_BY_LANG } from '../data/portfolioData';
import { SignatureSvg } from './SignatureSvg';

export function CaseStudyPage({
  slug,
  lang,
  onNavigate,
}: {
  slug: string;
  lang: Lang;
  onNavigate: (path: string) => void;
}) {
  const studies = CASE_STUDIES_BY_LANG[lang];
  const study = studies[slug] ?? studies.kinopolis;
  const copy = UI_COPY[lang].caseStudy;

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
            {copy.backAll}
          </a>
          <SignatureSvg />
        </div>

        <h1 className="case-h1">{study.title}</h1>
        <p className="case-meta">
          {study.company} · {study.year} · {study.role}
        </p>

        {(study.liveUrl || study.repoUrl) && (
          <div className="hero-cta-row" style={{ marginBottom: 28 }}>
            {study.liveUrl && (
              <a
                href={study.liveUrl.href}
                target="_blank"
                rel="noreferrer"
                className="pill-btn-primary"
              >
                {study.liveUrl.label}
              </a>
            )}
            {study.repoUrl && (
              <a
                href={study.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="pill-btn-secondary"
              >
                GitHub ↗
              </a>
            )}
          </div>
        )}

        <div className="case-body">
          <p>{study.intro}</p>
        </div>

        <div className="metrics-grid">
          {study.outcomes.map((o) => (
            <div key={o.label} className="metric-box">
              <div className="metric-val">{o.value}</div>
              <div className="metric-lbl">{o.label}</div>
            </div>
          ))}
        </div>

        {study.sections.map((sec, idx) => (
          <div key={sec.heading}>
            {idx > 0 && <div className="case-dots">···</div>}
            <h2 className="section-h2" style={{ fontSize: 18, marginBottom: 10 }}>
              {sec.heading}
            </h2>
            <div className="case-body">
              <p>{sec.body}</p>
            </div>
            {sec.video && (
              <div className="case-media">
                <video src={sec.video} controls playsInline preload="metadata" />
              </div>
            )}
            {sec.image && (
              <div className="case-media">
                <img src={sec.image} alt={sec.heading} loading="lazy" />
              </div>
            )}
          </div>
        ))}

        <a
          href={`/work/${study.nextSlug}`}
          className="next-case-link"
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`/work/${study.nextSlug}`);
          }}
        >
          <span>{copy.next}</span>
          <span>{study.nextTitle} ›</span>
        </a>
      </div>
    </main>
  );
}
