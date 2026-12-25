import { useState } from 'react';
import { PRICING_PLANS } from '../data/nouvaData';

export function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="section-pad">
      <div className="container">
        <div className="section-header-center reveal">
          <span className="eyebrow">Pricing</span>
          <h2 className="section-heading">
            Start free,
            <br />
            scale when ready.
          </h2>
        </div>

        <div className="section-header-center" style={{ marginBottom: 32 }}>
          <div className="billing-toggle">
            <span
              className={`toggle-label ${!yearly ? 'active' : ''}`}
              onClick={() => setYearly(false)}
            >
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={yearly}
              aria-label="Toggle yearly billing"
              className={`switch-track ${yearly ? 'yearly' : ''}`}
              onClick={() => setYearly((v) => !v)}
            >
              <span className="switch-thumb" />
            </button>
            <span
              className={`toggle-label ${yearly ? 'active' : ''}`}
              onClick={() => setYearly(true)}
            >
              Yearly
            </span>
            <span className="discount-pill">20% off</span>
          </div>
        </div>

        <div className="pricing-grid">
          {PRICING_PLANS.map((plan) => {
            const price = yearly ? plan.yearlyPrice : plan.monthlyPrice;
            return (
              <article
                key={plan.name}
                className={`pricing-card reveal ${plan.popular ? 'popular' : ''}`}
              >
                <div className="plan-head">
                  <h3 className="plan-name">{plan.name}</h3>
                  {plan.popular && <span className="popular-badge">POPULAR</span>}
                </div>
                <div className="plan-price-row">
                  <span className="plan-price">${price}</span>
                  <span className="plan-unit">user/mo</span>
                </div>
                <p className="plan-desc">{plan.description}</p>
                <ul className="plan-features">
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <span className="badge-check" aria-hidden="true">
                        ✓
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#top"
                  className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'}`}
                >
                  {plan.ctaLabel}
                </a>
              </article>
            );
          })}
        </div>

        <div className="logos-strip reveal">
          <div>Used by 1,200+ teams worldwide</div>
          <div className="logos-row">
            <span>BrightLayer</span>
            <span>Volta</span>
            <span>Stackly</span>
            <span>Loopkit</span>
            <span>Briefcase</span>
          </div>
        </div>
      </div>
    </section>
  );
}
