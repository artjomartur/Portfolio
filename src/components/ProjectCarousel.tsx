rtjimport { useRef, useState } from 'react';
import { Lang, UI_COPY } from '../data/i18n';
import { CarouselItem, ProjectSection } from '../data/portfolioData';

export function ProjectCarousel({
  section,
  lang,
  onOpenCase,
  onOpenImage,
}: {
  section: ProjectSection;
  lang: Lang;
  onOpenCase: (slug: string) => void;
  onOpenImage: (item: CarouselItem) => void;
}) {
  const copy = UI_COPY[lang].carousel;
  const trackRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [dragging, setDragging] = useState(false);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: track.scrollLeft,
      moved: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragState.current;
    const track = trackRef.current;
    if (!st.active || !track) return;
    const dx = e.clientX - st.startX;
    if (!st.moved && Math.abs(dx) > 6) {
      st.moved = true;
      setDragging(true);
      track.setPointerCapture(e.pointerId);
    }
    if (st.moved) {
      track.scrollLeft = st.scrollLeft - dx;
    }
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragState.current;
    const track = trackRef.current;
    if (!st.active) return;
    st.active = false;
    setDragging(false);
    if (track && track.hasPointerCapture(e.pointerId)) {
      track.releasePointerCapture(e.pointerId);
    }
    if (st.moved) {
      setTimeout(() => {
        dragState.current.moved = false;
      }, 40);
    }
  };

  const scrollByCard = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('.carousel-card') as HTMLElement | null;
    const step = (card ? card.offsetWidth : 800) + 16;
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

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

      <div className="carousel-wrap">
        <button
          type="button"
          className="carousel-nav prev"
          aria-label="Previous slide"
          onClick={() => scrollByCard(-1)}
        >
          ‹
        </button>

        <div
          ref={trackRef}
          className={`carousel-track ${dragging ? 'dragging' : ''}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onDragStart={(e) => e.preventDefault()}
        >
          {section.items.map((item, idx) =>
            item.kind === 'case' ? (
              <a
                key={`${section.id}-case-${idx}`}
                href={`/work/${item.slug}`}
                draggable={false}
                className="carousel-card"
                onClick={(e) => {
                  e.preventDefault();
                  if (dragState.current.moved) return;
                  onOpenCase(item.slug);
                }}
              >
                <span className="case-badge">{copy.caseBadge}</span>
                <img src={item.image} alt={item.title} loading="lazy" draggable={false} />
                <div className="card-scrim">
                  <h3>{item.title}</h3>
                  <span>{copy.readCase}</span>
                </div>
              </a>
            ) : (
              <button
                key={`${section.id}-img-${idx}`}
                type="button"
                className="carousel-card"
                aria-label={`Open ${item.label}`}
                onClick={() => {
                  if (dragState.current.moved) return;
                  onOpenImage(item);
                }}
              >
                <img src={item.image} alt={item.label} loading="lazy" draggable={false} />
                <span className="image-label-pill">{item.label}</span>
              </button>
            )
          )}
        </div>

        <button
          type="button"
          className="carousel-nav next"
          aria-label="Next slide"
          onClick={() => scrollByCard(1)}
        >
          ›
        </button>
      </div>
    </section>
  );
}
