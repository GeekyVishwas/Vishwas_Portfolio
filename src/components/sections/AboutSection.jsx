// components/sections/AboutSection.jsx
// Reference-inspired centered About with 4 dark-metallic 3D geometric corner accents
// and character-by-character scroll-driven opacity reveal
import { FadeIn } from '../ui/FadeIn';
import { AnimatedText } from '../ui/AnimatedText';
import { ContactButton } from '../ui/ActionButtons';

// Crisp self-contained metallic 3D SVG corner objects (never broken external links)
function CornerOrb() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl" aria-hidden="true">
      <defs>
        <radialGradient id="orbGrad" cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#D7E2EA" />
          <stop offset="45%" stopColor="#646973" />
          <stop offset="85%" stopColor="#1A1B22" />
          <stop offset="100%" stopColor="#0C0C0C" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="78" fill="url(#orbGrad)" />
      <ellipse cx="100" cy="100" rx="92" ry="22" fill="none" stroke="#B600A8" strokeOpacity="0.45" strokeWidth="3" transform="rotate(-18 100 100)" />
    </svg>
  );
}

function CornerCube() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl" aria-hidden="true">
      <defs>
        <linearGradient id="cTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#BBCCD7" />
          <stop offset="100%" stopColor="#646973" />
        </linearGradient>
        <linearGradient id="cLeft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7621B0" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#18011F" />
        </linearGradient>
        <linearGradient id="cRight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B3E47" />
          <stop offset="100%" stopColor="#111216" />
        </linearGradient>
      </defs>
      <polygon points="100,26 170,66 100,106 30,66" fill="url(#cTop)" />
      <polygon points="30,66 100,106 100,176 30,136" fill="url(#cLeft)" />
      <polygon points="170,66 100,106 100,176 170,136" fill="url(#cRight)" />
    </svg>
  );
}

function CornerRing() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl" aria-hidden="true">
      <defs>
        <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D7E2EA" />
          <stop offset="50%" stopColor="#7621B0" />
          <stop offset="100%" stopColor="#BE4C00" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="64" fill="none" stroke="url(#ringGrad)" strokeWidth="26" />
      <circle cx="100" cy="100" r="64" fill="none" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="2" />
    </svg>
  );
}

function CornerPrism() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl" aria-hidden="true">
      <defs>
        <linearGradient id="p1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D7E2EA" />
          <stop offset="100%" stopColor="#464A55" />
        </linearGradient>
        <linearGradient id="p2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B600A8" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#120919" />
        </linearGradient>
      </defs>
      <polygon points="100,22 172,158 100,142" fill="url(#p1)" />
      <polygon points="100,22 28,158 100,142" fill="url(#p2)" />
    </svg>
  );
}

export function AboutSection() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 overflow-hidden"
    >
      {/* 4 corner 3D geometric accents */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[90px] sm:w-[150px] md:w-[200px] opacity-35 sm:opacity-85 pointer-events-none"
      >
        <CornerOrb />
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[6%] left-[3%] sm:left-[6%] md:left-[10%] w-[80px] sm:w-[130px] md:w-[170px] opacity-35 sm:opacity-80 pointer-events-none"
      >
        <CornerPrism />
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[90px] sm:w-[150px] md:w-[200px] opacity-35 sm:opacity-85 pointer-events-none"
      >
        <CornerCube />
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[6%] right-[3%] sm:right-[6%] md:right-[10%] w-[90px] sm:w-[150px] md:w-[190px] opacity-35 sm:opacity-80 pointer-events-none"
      >
        <CornerRing />
      </FadeIn>

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24 max-w-4xl">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text="With more than 2.5 years of consulting experience at BDO India, i focus on enterprise data platforms, cloud cost optimization, and applied ai. Across 150+ firms and 9 global regions, i've reclaimed 58 TB of storage and lowered compute capacity by 75%. Let's build something impactful together!"
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[600px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <FadeIn delay={0.2} y={20} className="flex flex-col items-center gap-6">
          <ContactButton onClick={scrollToContact} />
          <p className="text-[#D7E2EA]/60 uppercase tracking-widest text-[11px] sm:text-xs text-center max-w-xl">
            Global IT Above &amp; Beyond (Jul 2026) &middot; 2&times; SPOT Awards &middot; Azure AI-102 &middot; IBM AI Dev &middot; MBA (8.65/10)
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
