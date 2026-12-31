// components/ui/HeroCardsFallback.jsx
// Static layered card fan shown before 3D loads, without WebGL, or under prefers-reduced-motion.
import { heroCards } from '../../data/projects';

export function HeroCardsFallback() {
  return (
    <div
      className="relative w-full h-[360px] sm:h-[420px] flex items-center justify-center select-none"
      aria-label="Selected engineering work preview"
    >
      {heroCards.slice(0, 3).map((card, i) => {
        const offset = (i - 1) * 34;
        const rotate = (i - 1) * 8;
        const z = i === 1 ? 20 : 10 - Math.abs(i - 1);
        const y = Math.abs(i - 1) * 14;
        return (
          <div
            key={card.id}
            className="surface-card absolute w-[220px] sm:w-[248px] h-[290px] sm:h-[320px] p-6 flex flex-col justify-between"
            style={{
              transform: `translate3d(${offset}px, ${y}px, 0) rotate(${rotate}deg)`,
              zIndex: z,
              boxShadow: '0 20px 48px rgba(0, 0, 0, 0.22)',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="type-label" style={{ color: 'var(--color-accent)' }}>
                {card.eyebrow}
              </span>
              <span className="type-label">{card.tag}</span>
            </div>

            <div>
              <div
                className="font-bold tracking-tight mb-2"
                style={{ fontSize: 'var(--text-h2)', color: 'var(--color-text)', lineHeight: 1.05 }}
              >
                {card.metric}
              </div>
              <div className="type-h3 mb-2">{card.title}</div>
              <p className="type-small" style={{ margin: 0 }}>
                {card.sub}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
