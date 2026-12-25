import { SignatureSvg } from './SignatureSvg';

const HEADLINE = 'Engineering Systems that feel effortless.';

export function Hero({
  onViewWork,
  onNavigate,
}: {
  onViewWork: () => void;
  onNavigate: (path: string) => void;
}) {
  return (
    <section className="hero-sticky">
      <div className="col-600 hero-inner">
        <SignatureSvg />

        <h1 className="hero-h1" aria-label={HEADLINE}>
          {HEADLINE.split('').map((ch, idx) => (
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
            Currently CS Student &amp; Lead TA at{' '}
            <a
              href="https://www.informatik.tu-darmstadt.de/"
              target="_blank"
              rel="noreferrer"
              className="dotted-link"
            >
              TU Darmstadt
            </a>
            .
          </p>
          <p>
            Previously at{' '}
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
            , Exinpa, and Goethe University.
          </p>
        </div>

        <div className="hero-bio">
          <p>
            I like making complex products feel simple. Mostly working across distributed backends,
            edge architectures, and interactive 3D right now, where reliability matters most.
          </p>
          <p>
            Full-stack engineer &amp; researcher. I build production tools when spreadsheets won&apos;t
            cut it — from offline-first cinema operations to serious games and Mixed Reality HCI.
          </p>
          <p>
            Fluent in German &amp; Russian (native), English (C1), and French (B1). Based in
            Darmstadt, Germany.
          </p>
          <p>
            Reach me at{' '}
            <a href="mailto:hi@artjombecker.com" className="dotted-link">
              hi@artjombecker.com
            </a>{' '}
            or code on{' '}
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
            View work
          </button>
          <a
            href="/resume"
            className="pill-btn-secondary"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/resume');
            }}
          >
            Resume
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
