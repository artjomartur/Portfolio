import { NOUVA_POINTS, OTHER_TOOLS_POINTS, POSSIBILITIES } from '../data/nouvaData';

export function PossibilitiesAndComparison() {
  return (
    <>
      <section className="section-pad">
        <div className="container">
          <div className="section-header-center reveal">
            <span className="eyebrow">Built for teams</span>
            <h2 className="section-heading">
              One platform,
              <br />
              endless possibilities.
            </h2>
          </div>

          <div className="possibilities-grid">
            {POSSIBILITIES.map((item) => (
              <article key={item.title} className="possibility-card reveal">
                <div className="possibility-icon" aria-hidden="true">
                  {item.icon}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="cta-banner reveal">
            <div className="cta-banner-bg" aria-hidden="true">
              <img src="/assets/images/KTqCI1D1pVNnBRvzNyLSV7RDOpw-4676db.png" alt="" />
            </div>
            <div className="cta-banner-inner">
              <h2>Your whole team. One platform.</h2>
              <p>Start producing consistent, high-impact work in minutes instead of hours.</p>
              <a href="#pricing" className="btn btn-primary">
                Get started free
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="section-header-center reveal">
            <span className="eyebrow">Why Nouva</span>
            <h2 className="section-heading">
              Everything else falls short.
              <br />
              Here&apos;s why teams choose us.
            </h2>
          </div>

          <div className="comparison-wrap reveal">
            <div className="comparison-bg" aria-hidden="true">
              <img src="/assets/images/RSMKY4k1RydBun8aTXVJIanJqU-64cfca.png" alt="" />
            </div>
            <div className="comparison-grid">
              <div className="compare-col">
                <h3>Other Tools</h3>
                <ul className="compare-list">
                  {OTHER_TOOLS_POINTS.map((point) => (
                    <li key={point}>
                      <span className="badge-x" aria-hidden="true">
                        ✕
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="compare-col nouva">
                <h3>Nouva</h3>
                <ul className="compare-list">
                  {NOUVA_POINTS.map((point) => (
                    <li key={point}>
                      <span className="badge-check" aria-hidden="true">
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
