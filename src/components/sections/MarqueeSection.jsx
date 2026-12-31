// components/sections/MarqueeSection.jsx
// Two scroll-driven horizontal rows of Vishwas's real work & metrics (tripled for seamless motion)
import { useEffect, useRef, useState } from 'react';
import { marqueeRow1, marqueeRow2 } from '../../data/showcase';

function MarqueeTile({ item }) {
  return (
    <div
      className={`flex-shrink-0 w-[300px] sm:w-[360px] md:w-[420px] h-[200px] sm:h-[240px] md:h-[270px] rounded-2xl border border-[#D7E2EA]/15 bg-gradient-to-br ${item.accent} p-7 flex flex-col justify-between relative overflow-hidden`}
    >
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #D7E2EA 1px, transparent 1px), linear-gradient(to bottom, #D7E2EA 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/80">
          {item.label}
        </span>
        <span className="w-2 h-2 rounded-full bg-[#D7E2EA]/40" aria-hidden="true" />
      </div>
      <div className="relative z-10">
        <div className="hero-heading font-black uppercase leading-none text-5xl sm:text-6xl md:text-7xl tracking-tight">
          {item.value}
        </div>
        <p className="text-[#D7E2EA] font-light uppercase tracking-wide text-xs sm:text-sm mt-2">
          {item.sub}
        </p>
      </div>
    </div>
  );
}

export function MarqueeSection() {
  const sectionRef = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    let rafId = null;
    const update = () => {
      rafId = null;
      const el = sectionRef.current;
      if (!el) return;
      const sectionTop = el.offsetTop;
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3);
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const row1 = [...marqueeRow1, ...marqueeRow1, ...marqueeRow1];
  const row2 = [...marqueeRow2, ...marqueeRow2, ...marqueeRow2];

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
      aria-label="Impact highlights marquee"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1 moves RIGHT on scroll (anchored negatively so left edge never shows a gap) */}
        <div
          className="flex gap-3 w-max -ml-[1800px]"
          style={{
            transform: `translate3d(${Math.min(1600, Math.max(-400, offset - 200))}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {row1.map((item, i) => (
            <MarqueeTile key={`r1-${i}`} item={item} />
          ))}
        </div>

        {/* Row 2 moves LEFT on scroll */}
        <div
          className="flex gap-3 w-max -ml-[600px]"
          style={{
            transform: `translate3d(${-Math.min(1600, Math.max(-400, offset - 200))}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {row2.map((item, i) => (
            <MarqueeTile key={`r2-${i}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
