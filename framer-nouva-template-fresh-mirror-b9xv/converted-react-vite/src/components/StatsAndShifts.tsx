import { useEffect, useRef, useState } from 'react';
import { SHIFTS, STATS_CARDS } from '../data/nouvaData';

function AnimatedStat({ value, suffix, decimals = 0 }: { value: number; suffix: string; decimals?: number }) {
  const [display, setDisplay] = useState('0');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          const start = performance.now();
          const dur = 900;
          const step = (now: number) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay((value * eased).toFixed(decimals));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, decimals]);

  return (
    <div ref={ref} className="stat-number">
      {display}
      {suffix}
    </div>
  );
}

export function StatsAndShifts() {
  return (
    <section id="benefits" className="section-pad">
      <div className="container">
        <div className="section-header-center reveal">
          <h2 className="section-heading">
            The way teams work is changing.
            <br />
            Most are still catching up.
          </h2>
        </div>

        <div className="stats-grid">
          {STATS_CARDS.map((card, i) => (
            <article key={i} className="stat-card reveal">
              <AnimatedStat value={card.value} suffix={card.suffix} decimals={card.decimals} />
              <p className="stat-desc">
                {card.description}{' '}
                {card.highlight && <strong>{card.highlight}</strong>}
                {card.tail}
              </p>
            </article>
          ))}
        </div>

        <div className="section-header-center reveal">
          <span className="eyebrow">What Nouva does</span>
          <h2 className="section-heading">
            Three shifts that change
            <br />
            how your team works.
          </h2>
        </div>

        <div className="shifts-grid">
          {SHIFTS.map((shift) => (
            <article key={shift.title} className="shift-card reveal">
              <div className="shift-img-wrap">
                <img src={shift.image} alt={shift.title} loading="lazy" />
              </div>
              <div className="shift-body">
                <h3>{shift.title}</h3>
                <p>{shift.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
