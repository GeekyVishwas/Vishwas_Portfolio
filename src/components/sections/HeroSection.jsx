// components/sections/HeroSection.jsx
// Balanced full-viewport hero with clear breathing room between nav, headline, 3D fan, and bottom bar
import { lazy, Suspense } from 'react';
import { FadeIn } from '../ui/FadeIn';
import { Magnet } from '../ui/Magnet';
import { ContactButton } from '../ui/ActionButtons';

const HeroCards3D = lazy(() => import('../ui/HeroCards3D'));

function CenterpieceFallback() {
  return (
    <div className="w-full h-[280px] sm:h-[340px] md:h-[380px] lg:h-[420px] flex items-center justify-center">
      <div className="w-[210px] sm:w-[240px] md:w-[270px] h-[260px] sm:h-[300px] md:h-[330px] rounded-[32px] border-2 border-[#D7E2EA]/40 bg-gradient-to-br from-[#18011F] via-[#7621B0]/40 to-[#0C0C0C] p-6 flex flex-col justify-between shadow-2xl">
        <span className="text-xs uppercase tracking-widest text-[#BBCCD7]">BDO India · FinOps</span>
        <div>
          <div className="text-5xl sm:text-6xl font-black hero-heading leading-none">58 TB</div>
          <p className="text-xs uppercase tracking-wider text-[#D7E2EA]/80 mt-2">
            OneLake Storage Reclaimed
          </p>
        </div>
      </div>
    </div>
  );
}

export function HeroSection({ onOpenResume }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[680px] max-h-[1100px] flex flex-col justify-between bg-[#0C0C0C] overflow-hidden"
      aria-label="Introduction"
    >
      {/* Top Navbar */}
      <FadeIn delay={0} y={-20} as="header" className="relative z-30 w-full flex-shrink-0">
        <nav
          className="flex items-center justify-between px-5 sm:px-8 md:px-10 pt-5 sm:pt-6 md:pt-8"
          aria-label="Main navigation"
        >
          {[
            { label: 'About', action: () => scrollTo('about') },
            { label: 'Services', action: () => scrollTo('services') },
            { label: 'Projects', action: () => scrollTo('projects') },
            { label: 'Resume', action: onOpenResume },
            { label: 'Contact', action: () => scrollTo('contact') },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-[11px] sm:text-sm md:text-lg lg:text-[1.25rem] hover:opacity-70 transition-opacity duration-200 bg-transparent border-0 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </FadeIn>

      {/* Massive Hero Heading */}
      <div className="relative z-0 px-3 sm:px-6 overflow-hidden flex-shrink-0 pointer-events-none select-none mt-2 sm:mt-1 md:mt-0">
        <FadeIn delay={0.15} y={40}>
          <h1
            className="hero-heading font-black uppercase tracking-tight leading-[0.88] whitespace-nowrap w-full text-center"
            style={{ fontSize: 'clamp(2.6rem, 11.4vw, 11.5rem)' }}
          >
            Hi, i&rsquo;m vishwas
          </h1>
        </FadeIn>
      </div>

      {/* Centered Magnetic 3D Card Fan — fits cleanly between heading and bottom bar */}
      <div className="relative z-10 flex-1 min-h-0 flex items-center justify-center px-4 my-2">
        <FadeIn delay={0.45} y={24} className="w-full max-w-[540px] flex items-center justify-center">
          <Magnet
            padding={140}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="w-full"
          >
            <Suspense fallback={<CenterpieceFallback />}>
              <div className="h-[260px] sm:h-[320px] md:h-[370px] lg:h-[400px] w-full flex items-center justify-center [&>div]:!h-full">
                <HeroCards3D isDark />
              </div>
            </Suspense>
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 flex-shrink-0 flex justify-between items-end gap-4 px-5 sm:px-8 md:px-10 pb-6 sm:pb-8 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[190px] sm:max-w-[260px] md:max-w-[330px]"
            style={{ fontSize: 'clamp(0.7rem, 1.25vw, 1.25rem)' }}
          >
            a data engineer &amp; applied ai developer crafting platforms that scale
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={() => scrollTo('contact')} />
        </FadeIn>
      </div>
    </section>
  );
}
