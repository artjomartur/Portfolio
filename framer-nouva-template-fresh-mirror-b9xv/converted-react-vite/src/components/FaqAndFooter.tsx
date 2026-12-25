import { useState } from 'react';
import { FAQS } from '../data/nouvaData';

export function FaqAndFooter() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <section id="faq" className="section-pad">
        <div className="container">
          <div className="section-header-center reveal">
            <span className="eyebrow">FAQ</span>
            <h2 className="section-heading">
              You have questions.
              <br />
              We have answers.
            </h2>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className={`faq-item reveal ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-plus" aria-hidden="true">
                      +
                    </span>
                  </button>
                  {isOpen && <div className="faq-answer">{item.answer}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="cta-banner reveal">
            <div className="cta-banner-bg" aria-hidden="true">
              <img src="/assets/images/SEp6FrEl6Vgib3aBzRCdawZTbw-8aa886.png" alt="" />
            </div>
            <div className="cta-banner-inner">
              <h2>
                The work doesn&apos;t stop.
                <br />
                Neither does Nouva.
              </h2>
              <p>From your first task to your entire team&apos;s workflow — Nouva grows with you.</p>
              <a href="#pricing" className="btn btn-primary">
                Get started free
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <a href="#top" className="brand-logo" style={{ marginBottom: 12 }}>
                <span className="brand-mark">N</span>
                <span>Nouva</span>
              </a>
              <p style={{ fontSize: 14, color: 'var(--text-muted)', maxWidth: 260 }}>
                The AI platform that helps teams work faster, smarter, and at scale.
              </p>
            </div>
            <div className="footer-col">
              <h4>Navigation</h4>
              <ul>
                <li>
                  <a href="#benefits">Why It Matters</a>
                </li>
                <li>
                  <a href="#benefits">Benefits</a>
                </li>
                <li>
                  <a href="#features">Features</a>
                </li>
                <li>
                  <a href="#pricing">Pricing</a>
                </li>
                <li>
                  <a href="#faq">FAQ</a>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Information</h4>
              <ul>
                <li>
                  <a href="#top">Contact</a>
                </li>
                <li>
                  <a href="#top">Privacy Policy</a>
                </li>
                <li>
                  <a href="#top">Terms of Service</a>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Socials</h4>
              <ul>
                <li>
                  <a href="https://x.com" target="_blank" rel="noreferrer">
                    X (Twitter)
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Nouva by Kadir Calik</span>
            <span>React + Vite + TypeScript</span>
          </div>
        </div>
      </footer>
    </>
  );
}
