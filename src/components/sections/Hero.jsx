// components/sections/Hero.jsx
// Clean visual hierarchy, balanced 12-col grid, clipped parallax background, depth stage behind 3D cards.
import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { StaggeredHeadline } from '../ui/StaggeredHeadline';
import { HeroCardsFallback } from '../ui/HeroCardsFallback';

const HeroCards3D = lazy(() => import('../ui/HeroCards3D'));

export function Hero({ onOpenResume, isDark }) {
  const [revealReady, setRevealReady] = useState(false);
  const [mount3D, setMount3D] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      setRevealReady(true);
    }

    let cancelled = false;
    const schedule = () => {
      if (!cancelled) setMount3D(true);
    };
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(schedule, { timeout: 900 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }
    const timer = window.setTimeout(schedule, 300);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: '96px', paddingBottom: '48px' }}
      aria-label="Introduction"
    >
      {/* Layer 1 (slow parallax): Subtle neutral architectural grid lines */}
      <div
        data-parallax="bg"
        className="parallax-layer hero-grid-lines absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="hero-stage-depth absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />

      <div className={`site-grid items-center gap-y-12 relative z-10 ${revealReady ? 'reveal-ready' : ''}`}>
        {/* Layer 2 (normal speed): Headline -> Short sentence -> One main button -> Plain text links */}
        <div
          data-parallax="mid"
          className="parallax-layer col-span-full lg:col-span-6 flex flex-col items-start gap-6"
        >
          <span
            className="type-label reveal-item"
            style={{ color: 'var(--color-accent)', animationDelay: '60ms' }}
          >
            Data Engineer &amp; Applied AI Developer
          </span>

          <StaggeredHeadline text="Vishwas Gupta" accentDot charDelayMs={30} />

          <p
            className="type-body reveal-item"
            style={{ maxWidth: '46ch', margin: 0, animationDelay: '520ms' }}
          >
            Building intelligent data pipelines and AI-powered solutions at BDO India. 2.5+ years with Microsoft Fabric, Azure Databricks, Python &amp; PySpark.
          </p>

          <div
            className="flex flex-wrap items-center gap-6 pt-2 reveal-item"
            style={{ animationDelay: '680ms' }}
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="btn-primary"
              aria-label="View my work"
            >
              <span>View Work</span>
              <ArrowRight size={16} className="ui-arrow" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="link-plain"
              aria-label="Contact me"
            >
              <span>Contact Me</span>
              <ArrowRight size={14} className="ui-arrow" />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="link-plain"
              aria-label="View my resume"
            >
              <span>Resume</span>
              <ArrowRight size={14} className="ui-arrow" />
            </button>
          </div>
        </div>

        {/* Layer 3 (faster parallax): 3D Hero fan of thin glass cards */}
        <div
          data-parallax="fg"
          className="parallax-layer col-span-full lg:col-span-6"
        >
          {mount3D ? (
            <Suspense fallback={<HeroCardsFallback />}>
              <HeroCards3D isDark={isDark} />
            </Suspense>
          ) : (
            <HeroCardsFallback />
          )}
        </div>
      </div>
    </section>
  );
}
