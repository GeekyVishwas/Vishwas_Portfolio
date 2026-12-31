// components/ui/HeroTitle.jsx
// Kinetic silver-shimmer headline with:
// 1. Staggered split-letter entrance on load
// 2. Continuous subtle liquid-metallic gradient sweep across the letters
// 3. Interactive piano-wave lift on hover (hovered char + neighbors rise)
// 4. Click-to-scramble cyber decode animation ("01#%&" -> "HI, I'M VISHWAS")
import { useEffect, useRef, useState } from 'react';

const TARGET = "Hi, i\u2019m vishwas";
const GLYPHS = '01#@%&*$/<>';

export function HeroTitle() {
  const [displayText, setDisplayText] = useState(TARGET);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const scrambleRef = useRef(null);

  useEffect(() => {
    return () => {
      if (scrambleRef.current) window.clearInterval(scrambleRef.current);
    };
  }, []);

  const triggerScramble = () => {
    if (scrambleRef.current) window.clearInterval(scrambleRef.current);
    let iteration = 0;
    scrambleRef.current = window.setInterval(() => {
      setDisplayText(
        TARGET.split('')
          .map((char, idx) => {
            if (char === ' ' || char === ',' || char === '\u2019') return char;
            if (idx < iteration) return TARGET[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );
      iteration += 0.45;
      if (iteration >= TARGET.length) {
        window.clearInterval(scrambleRef.current);
        scrambleRef.current = null;
        setDisplayText(TARGET);
      }
    }, 28);
  };

  const chars = Array.from(displayText);

  return (
    <h1
      className="hero-title hero-kinetic-title"
      aria-label="Hi, I'm Vishwas"
      onClick={triggerScramble}
      onMouseLeave={() => setHoveredIdx(null)}
      title="Click to decode"
    >
      {chars.map((char, idx) => {
        if (char === ' ') {
          return (
            <span key={`sp-${idx}`} className="hero-space" aria-hidden="true">
              {'\u00A0'}
            </span>
          );
        }

        // Smooth neighbor wave lift on hover
        let lift = 0;
        let scale = 1;
        if (hoveredIdx !== null) {
          const dist = Math.abs(idx - hoveredIdx);
          if (dist === 0) {
            lift = -14;
            scale = 1.07;
          } else if (dist === 1) {
            lift = -7;
            scale = 1.03;
          } else if (dist === 2) {
            lift = -2;
            scale = 1.01;
          }
        }

        return (
          <span
            key={`ch-${idx}`}
            aria-hidden="true"
            className="hero-char-wrap"
            style={{
              animationDelay: `${120 + idx * 35}ms`,
            }}
            onMouseEnter={() => setHoveredIdx(idx)}
          >
            <span
              className={`hero-char ${hoveredIdx === idx ? 'is-hot' : ''}`}
              style={{
                transform: `translate3d(0, ${lift}px, 0) scale(${scale})`,
              }}
            >
              {char}
            </span>
          </span>
        );
      })}
    </h1>
  );
}
