import { FEATURE_BLOCKS } from '../data/nouvaData';

export function FeatureBlocks() {
  return (
    <section id="features" className="section-pad">
      <div className="container">
        <div className="section-header-center reveal">
          <span className="eyebrow">Built for every workflow</span>
          <h2 className="section-heading">
            One platform that handles
            <br />
            everything your team produces.
          </h2>
        </div>

        <div className="feature-blocks">
          {FEATURE_BLOCKS.map((block, index) => (
            <article
              key={block.title}
              className={`feature-row reveal ${index % 2 === 1 ? 'reverse' : ''}`}
            >
              <div className="feature-copy">
                <span className="eyebrow">{block.eyebrow}</span>
                <h3>{block.title}</h3>
                <p>{block.description}</p>
                {block.ctaLabel && (
                  <a href="#pricing" className="btn btn-outline">
                    {block.ctaLabel}
                  </a>
                )}
              </div>
              <div className="feature-media">
                <img src={block.image} alt={block.title} loading="lazy" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
