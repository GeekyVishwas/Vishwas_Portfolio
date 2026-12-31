// components/sections/ProjectsSection.jsx
// Dark #0C0C0C rounded-top sheet pulled up over Services, with sticky-stacking Framer Motion cards
import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import { FadeIn } from '../ui/FadeIn';
import { LiveProjectButton } from '../ui/ActionButtons';
import { featuredProjects } from '../../data/showcase';
import { allProjects } from '../../data/projects';

function StickyProjectCard({ project, index, total, progress, range, targetScale, onOpenResume }) {
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div className="h-[88vh] min-h-[540px] flex items-center justify-center sticky top-12 sm:top-16 md:top-20 px-2 sm:px-0">
      <motion.article
        style={{
          scale,
          top: `${index * 20}px`,
        }}
        className="relative w-full max-w-6xl mx-auto rounded-[28px] sm:rounded-[40px] md:rounded-[52px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 sm:p-7 md:p-8 shadow-2xl"
      >
        {/* Top Row: Number + Category + Title + Ghost Button */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 sm:pb-5 mb-4 sm:mb-5 border-b border-[#D7E2EA]/20">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <span
              className="font-black leading-none text-[#D7E2EA]"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 4.75rem)' }}
            >
              {project.num}
            </span>
            <div>
              <p className="text-[11px] sm:text-xs font-medium uppercase tracking-widest text-[#BBCCD7]/70">
                {project.category}
              </p>
              <h3
                className="font-bold uppercase tracking-tight text-[#D7E2EA] leading-tight"
                style={{ fontSize: 'clamp(1.2rem, 2.5vw, 2.2rem)' }}
              >
                {project.title}
              </h3>
            </div>
          </div>

          <div className="flex-shrink-0">
            {project.href ? (
              <LiveProjectButton href={project.href} ariaLabel={`Open ${project.title} on GitHub`}>
                <span>{project.buttonLabel}</span>
                <ArrowUpRight size={16} />
              </LiveProjectButton>
            ) : (
              <LiveProjectButton onClick={onOpenResume} ariaLabel={`View resume details for ${project.title}`}>
                <Lock size={14} />
                <span>{project.buttonLabel}</span>
              </LiveProjectButton>
            )}
          </div>
        </div>

        {/* Bottom Row: 40% / 60% bespoke visual panel grid matching reference layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4">
          {/* Left column (40% -> 5 cols): 2 stacked visual panels */}
          <div className="md:col-span-5 flex flex-col gap-3 sm:gap-4">
            {/* Top left panel: Key impact metric */}
            <div
              className={`rounded-[22px] sm:rounded-[30px] md:rounded-[36px] bg-gradient-to-br ${project.palette} border border-[#D7E2EA]/20 p-5 sm:p-6 flex flex-col justify-between min-h-[120px] sm:min-h-[150px]`}
            >
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/75">
                Primary Impact
              </span>
              <div>
                <div
                  className="hero-heading font-black uppercase leading-none"
                  style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
                >
                  {project.metrics[0].k}
                </div>
                <p className="text-xs sm:text-sm font-light uppercase tracking-wider text-[#D7E2EA]/85 mt-1">
                  {project.metrics[0].v}
                </p>
              </div>
            </div>

            {/* Bottom left panel: Architecture Summary & Stack */}
            <div
              className="rounded-[22px] sm:rounded-[30px] md:rounded-[36px] bg-[#14151A] border border-[#D7E2EA]/15 p-5 sm:p-6 flex flex-col justify-between gap-4 flex-1 min-h-[140px]"
            >
              <p className="text-sm sm:text-base font-light text-[#D7E2EA]/90 leading-relaxed">
                {project.summary}
              </p>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full text-[10px] sm:text-xs uppercase tracking-wider border border-[#D7E2EA]/25 text-[#D7E2EA]/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right column (60% -> 7 cols): Tall pipeline & metrics blueprint */}
          <div
            className={`md:col-span-7 rounded-[22px] sm:rounded-[30px] md:rounded-[36px] bg-gradient-to-br ${project.palette} border border-[#D7E2EA]/20 p-5 sm:p-7 flex flex-col justify-between relative overflow-hidden`}
          >
            <div
              className="absolute inset-0 opacity-[0.06] pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #D7E2EA 1px, transparent 1px), linear-gradient(to bottom, #D7E2EA 1px, transparent 1px)',
                backgroundSize: '42px 42px',
              }}
              aria-hidden="true"
            />
            <div className="relative z-10 flex items-center justify-between mb-3">
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/75">
                System Flow
              </span>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                {project.num} / 0{total}
              </span>
            </div>

            <div className="relative z-10 flex flex-col gap-2.5 sm:gap-3 my-auto">
              {project.flow.map((step, sIdx) => (
                <div
                  key={step}
                  className="flex items-center gap-4 px-4 py-2.5 sm:py-3 rounded-2xl bg-[#0C0C0C]/55 border border-[#D7E2EA]/15"
                >
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]">
                    0{sIdx + 1}
                  </span>
                  <span className="text-xs sm:text-sm md:text-base font-medium uppercase tracking-wide text-[#D7E2EA]">
                    {step}
                  </span>
                </div>
              ))}
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-4 pt-4 mt-4 border-t border-[#D7E2EA]/15">
              {project.metrics.slice(1).map((m) => (
                <div key={m.k}>
                  <div className="text-lg sm:text-2xl font-black text-[#D7E2EA] uppercase leading-none">
                    {m.k}
                  </div>
                  <div className="text-[11px] sm:text-xs font-light uppercase tracking-wider text-[#D7E2EA]/70 mt-1">
                    {m.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection({ onOpenResume }) {
  const containerRef = useRef(null);
  const [showArchive, setShowArchive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 pt-20 sm:pt-24 md:pt-32 pb-20 px-4 sm:px-8 md:px-10"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-6 sm:mb-10"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      {/* Sticky Stacking Cards */}
      <div ref={containerRef} className="relative">
        {featuredProjects.map((project, index) => {
          const targetScale = 1 - (featuredProjects.length - 1 - index) * 0.03;
          const range = [index * (1 / featuredProjects.length), 1];
          return (
            <StickyProjectCard
              key={project.num}
              project={project}
              index={index}
              total={featuredProjects.length}
              progress={scrollYProgress}
              range={range}
              targetScale={targetScale}
              onOpenResume={onOpenResume}
            />
          );
        })}
      </div>

      {/* Expandable full archive of ALL resume & GitHub projects */}
      <div className="max-w-6xl mx-auto mt-16 sm:mt-24 pt-12 border-t border-[#D7E2EA]/15">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#BBCCD7]/70">Full Archive</p>
            <h3 className="text-2xl sm:text-3xl font-bold uppercase text-[#D7E2EA] tracking-tight">
              All {allProjects.length} Projects
            </h3>
          </div>
          <LiveProjectButton onClick={() => setShowArchive((prev) => !prev)}>
            {showArchive ? 'Hide Archive' : 'Explore All Projects'}
          </LiveProjectButton>
        </div>

        {showArchive && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {allProjects.map((proj) => (
              <div
                key={proj.id}
                className="rounded-3xl border border-[#D7E2EA]/20 bg-[#121316] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-[#BBCCD7]/65 mb-2">
                    <span>{proj.type === 'professional' ? 'BDO India' : 'Open Source'}</span>
                    <span>{proj.category}</span>
                  </div>
                  <h4 className="font-semibold text-lg text-[#D7E2EA] leading-snug mb-2">
                    {proj.title}
                  </h4>
                  <p className="text-sm font-light text-[#D7E2EA]/70 leading-relaxed">
                    {proj.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#D7E2EA]/10 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-[#D7E2EA]/20 text-[#D7E2EA]/75"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {proj.github ? (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs uppercase tracking-wider text-[#D7E2EA] hover:opacity-70 inline-flex items-center gap-1 flex-shrink-0 ml-2"
                    >
                      GitHub <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    <span className="text-[10px] uppercase tracking-wider text-[#646973] flex-shrink-0 ml-2">
                      Internal
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
