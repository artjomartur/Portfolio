import { Lang, UI_COPY } from '../data/i18n';
import { SignatureSvg } from './SignatureSvg';

export function Hero({
  lang,
  onViewWork,
  onNavigate,
}: {
  lang: Lang;
  onViewWork: () => void;
  onNavigate: (path: string) => void;
}) {
  const copy = UI_COPY[lang].hero;

  return (
    <section className="hero-sticky">
      <div className="col-600 hero-inner">
        <SignatureSvg />

        <h1 className="hero-h1" key={lang} aria-label={copy.headline}>
          {copy.headline.split('').map((ch, idx) => (
            <span
              key={idx}
              className="blur-char"
              style={{ animationDelay: `${idx * 18}ms` }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </h1>

        <div className="hero-role-lines">
          <p>
            {copy.role1Prefix}
            <a
              href="https://www.informatik.tu-darmstadt.de/"
              target="_blank"
              rel="noreferrer"
              className="dotted-link"
            >
              {copy.role1Link}
            </a>
            .
          </p>
          <p>
            {copy.role2Prefix}
            <a
              href="#kinopolis"
              className="dotted-link"
              onClick={(e) => {
                e.preventDefault();
                onViewWork();
              }}
            >
              Kinopolis
            </a>
            {copy.role2Suffix}
          </p>
        </div>

        <div className="hero-bio">
          <p>{copy.bio1}</p>
          <p>{copy.bio2}</p>
          <p>{copy.bio3}</p>
          <p>
            {copy.reachPrefix}
            <a href="mailto:hi@artjombecker.com" className="dotted-link">
              hi@artjombecker.com
            </a>
            {copy.reachMid}
            <a
              href="https://github.com/artjomartur"
              target="_blank"
              rel="noreferrer"
              className="dotted-link"
            >
              github.com
            </a>
          </p>
        </div>

        <div className="hero-cta-row">
          <button type="button" className="pill-btn-primary" onClick={onViewWork}>
            {copy.viewWork}
          </button>
          <a
            href="/resume"
            className="pill-btn-secondary"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/resume');
            }}
          >
            {copy.resume}
          </a>
        </div>
      </div>

      <div className="scroll-chevron" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}
