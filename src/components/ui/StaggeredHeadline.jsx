// components/ui/StaggeredHeadline.jsx
// Splits headline into accessible letters with ~30ms stagger, move up + fade + subtle blur.
// Default CSS state is visible (opacity: 1), so text remains readable if JS fails.
import { useEffect, useState } from 'react';

export function StaggeredHeadline({ text, accentDot = false, className = '', charDelayMs = 30 }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    setAnimate(true);
  }, []);

  const chars = Array.from(text);

  return (
    <h1
      className={`type-display ${animate ? 'reveal-ready' : ''} ${className}`}
      aria-label={text}
    >
      {chars.map((char, index) => {
        if (char === ' ') {
          return (
            <span key={`space-${index}`} aria-hidden="true">
              {'\u00A0'}
            </span>
          );
        }
        return (
          <span
            key={`${char}-${index}`}
            aria-hidden="true"
            className="reveal-char"
            style={{ animationDelay: `${index * charDelayMs}ms` }}
          >
            {char}
          </span>
        );
      })}
      {accentDot && (
        <span
          aria-hidden="true"
          className="reveal-char"
          style={{
            color: 'var(--color-accent)',
            animationDelay: `${chars.length * charDelayMs}ms`,
          }}
        >
          .
        </span>
      )}
    </h1>
  );
}
