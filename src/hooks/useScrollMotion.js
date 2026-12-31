// hooks/useScrollMotion.js
// Single requestAnimationFrame loop driving:
// 1. Cohesive scroll-linked luminance shift as visitor leaves Hero (preserves active Dark or Light theme!)
//    Dark mode smoothly shifts from deep obsidian (#07070E) -> lifted slate (#11131E)
//    Light mode smoothly shifts from cool soft (#EFEFF9) -> crisp light (#F8F8FD)
//    Text stays well above WCAG AAA / AA contrast at every scroll position.
// 2. Three parallax layers inside the Hero (bg slow, content normal, foreground 3D subtle lift)
// 3. Pinned About showcase chapter index (0, 1, 2) over 1 screen of scrolling
import { useEffect } from 'react';

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

function lerpRgb(c1, c2, t) {
  return `rgb(${Math.round(lerp(c1[0], c2[0], t))}, ${Math.round(lerp(c1[1], c2[1], t))}, ${Math.round(lerp(c1[2], c2[2], t))})`;
}

const DARK_SCRUB = {
  bgStart: [7, 7, 14],       // #07070E
  bgEnd: [17, 19, 30],       // #11131E
  surfStart: [20, 22, 34],   // #141622
  surfEnd: [24, 26, 40],     // #181A28
  lineStart: [34, 36, 54],   // #222436
  lineEnd: [40, 43, 64],     // #282B40
};

const LIGHT_SCRUB = {
  bgStart: [239, 239, 249],  // #EFEFF9
  bgEnd: [248, 248, 253],    // #F8F8FD
  surfStart: [255, 255, 255],
  surfEnd: [255, 255, 255],
  lineStart: [215, 217, 234],
  lineEnd: [221, 222, 236],
};

export function useScrollMotion({ isDark, onPinnedProgress }) {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const clearInline = () => {
      ['--color-bg', '--color-surface', '--color-line'].forEach((prop) =>
        root.style.removeProperty(prop)
      );
    };

    if (reduced) {
      clearInline();
      onPinnedProgress?.(0);
      return undefined;
    }

    let rafId = null;

    const update = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const vh = window.innerHeight || 1;
      const hero = document.getElementById('hero');
      const heroHeight = hero ? hero.offsetHeight : vh;

      // 1. Cohesive scroll-linked background & surface luminance shift (runs forward & backward)
      const t = smoothstep(0.1, 0.95, clamp(scrollY / Math.max(1, heroHeight)));
      const palette = isDark ? DARK_SCRUB : LIGHT_SCRUB;

      root.style.setProperty('--color-bg', lerpRgb(palette.bgStart, palette.bgEnd, t));
      root.style.setProperty('--color-surface', lerpRgb(palette.surfStart, palette.surfEnd, t));
      root.style.setProperty('--color-line', lerpRgb(palette.lineStart, palette.lineEnd, t));

      // 2. Three parallax layers (clamped cleanly to hero range, subtle so 3D never clips)
      const heroScroll = clamp(scrollY / Math.max(1, heroHeight), 0, 1);
      const bgLayer = document.querySelector('[data-parallax="bg"]');
      const midLayer = document.querySelector('[data-parallax="mid"]');
      const fgLayer = document.querySelector('[data-parallax="fg"]');

      if (bgLayer) bgLayer.style.transform = `translate3d(0, ${Math.round(heroScroll * 48)}px, 0)`;
      if (midLayer) midLayer.style.transform = `translate3d(0, ${Math.round(heroScroll * -12)}px, 0)`;
      if (fgLayer) fgLayer.style.transform = `translate3d(0, ${Math.round(heroScroll * -36)}px, 0)`;

      // 3. Pinned About showcase chapter progress
      const pinSection = document.getElementById('about-pin');
      if (pinSection && onPinnedProgress) {
        const rect = pinSection.getBoundingClientRect();
        const scrollable = Math.max(1, pinSection.offsetHeight - vh);
        onPinnedProgress(clamp(-rect.top / scrollable, 0, 1));
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      clearInline();
    };
  }, [isDark, onPinnedProgress]);
}
