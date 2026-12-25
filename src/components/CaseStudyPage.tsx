import { CASE_STUDIES } from '../data/portfolioData';
import { SignatureSvg } from './SignatureSvg';

export function CaseStudyPage({
  slug,
  onNavigate,
}: {
  slug: string;
  onNavigate: (path: string) => void;
}) {
  const study = CASE_STUDIES[slug] ?? CASE_STUDIES.kinopolis;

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
            &lt; All work
          </a>
          <SignatureSvg />
        </div>

        <h1 className="case-h1">{study.title}</h1>
        <p className="case-meta">
          {study.company} · {study.year} · {study.role}
        </p>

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
          <span>Next</span>
          <span>{study.nextTitle} ›</span>
        </a>
      </div>
    </main>
  );
}
