import { CarouselItem, ProjectSection } from '../data/portfolioData';

export function ProjectCarousel({
  section,
  onOpenCase,
  onOpenImage,
}: {
  section: ProjectSection;
  onOpenCase: (slug: string) => void;
  onOpenImage: (item: CarouselItem) => void;
}) {
  return (
    <section id={section.id} className="project-section">
      <div className="col-600">
        {section.icon && (
          <img className="section-icon" src={section.icon} alt={`${section.title} icon`} />
        )}
        <h2 className="section-h2">{section.title}</h2>
        <p className="section-subtitle">{section.subtitle}</p>
        <div className="section-meta">
          {section.meta}
          {section.metaLink && (
            <>
              {' · '}
              <a
                href={section.metaLink.href}
                target="_blank"
                rel="noreferrer"
                className="dotted-link"
              >
                {section.metaLink.label}
              </a>
            </>
          )}
        </div>
      </div>

      <div className="carousel-track">
        {section.items.map((item, idx) =>
          item.kind === 'case' ? (
            <a
              key={`${section.id}-case-${idx}`}
              href={`/work/${item.slug}`}
              className="carousel-card"
              onClick={(e) => {
                e.preventDefault();
                onOpenCase(item.slug);
              }}
            >
              <span className="case-badge">Case study</span>
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="card-scrim">
                <h3>{item.title}</h3>
                <span>Read case study ›</span>
              </div>
            </a>
          ) : (
            <button
              key={`${section.id}-img-${idx}`}
              type="button"
              className="carousel-card"
              aria-label={`Open ${item.label}`}
              onClick={() => onOpenImage(item)}
            >
              <img src={item.image} alt={item.label} loading="lazy" />
              <span className="image-label-pill">{item.label}</span>
            </button>
          )
        )}
      </div>
    </section>
  );
}
