import { TESTIMONIALS } from '../data/nouvaData';

export function Testimonials() {
  return (
    <section className="section-pad">
      <div className="container">
        <div className="section-header-center reveal">
          <span className="eyebrow">Real results</span>
          <h2 className="section-heading">
            Teams who
            <br />
            never looked back.
          </h2>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item) => (
            <article key={item.name} className="testimonial-card reveal">
              <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
              <div className="testimonial-author">
                <img src={item.avatar} alt={item.name} loading="lazy" />
                <div>
                  <div className="author-name">{item.name}</div>
                  <div className="author-role">{item.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
