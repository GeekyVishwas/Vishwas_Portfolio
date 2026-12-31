// components/ui/AnimatedText.jsx — Character-by-character scroll-reveal text animation
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function Char({ char, range, progress }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline-block">
      <span className="opacity-0 select-none" aria-hidden="true">
        {char === ' ' ? '\u00A0' : char}
      </span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0"
        aria-hidden="true"
      >
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    </span>
  );
}

export function AnimatedText({ text, className = '', style }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const totalChars = text.length;
  let runningIndex = 0;

  return (
    <p ref={ref} className={className} style={style} aria-label={text}>
      {words.map((word, wIdx) => {
        const chars = Array.from(word);
        const rendered = (
          <span key={`word-${wIdx}`} className="inline-block whitespace-nowrap">
            {chars.map((char, cIdx) => {
              const start = runningIndex / totalChars;
              const end = (runningIndex + 1) / totalChars;
              runningIndex += 1;
              return (
                <Char
                  key={`c-${wIdx}-${cIdx}`}
                  char={char}
                  range={[start, end]}
                  progress={scrollYProgress}
                />
              );
            })}
            {wIdx < words.length - 1 && (() => {
              runningIndex += 1;
              return <span aria-hidden="true">{'\u00A0'}</span>;
            })()}
          </span>
        );
        return rendered;
      })}
    </p>
  );
}
