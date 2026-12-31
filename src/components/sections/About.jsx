// components/sections/About.jsx
// Pinned on desktop for 1 screen of scrolling while chapters crossfade cleanly using
// CSS Grid stacking (all chapters share col-1/row-1 so height NEVER clips!).
// On mobile (< 1024px) and under prefers-reduced-motion, renders cleanly stacked with zero clipping.
import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { resumeData, timeline } from '../../data/resume';

function chapterStyle(activeIdx, index) {
  const active = activeIdx === index;
  return {
    opacity: active ? 1 : 0,
    transform: active
      ? 'translate3d(0, 0, 0)'
      : activeIdx < index
        ? 'translate3d(0, 20px, 0)'
        : 'translate3d(0, -20px, 0)',
    pointerEvents: active ? 'auto' : 'none',
    transition: 'opacity 320ms var(--ease-ui), transform 320ms var(--ease-ui)',
  };
}

export function About({ activeChapter = 0 }) {
  const [pinEnabled, setPinEnabled] = useState(false);

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const sync = () => setPinEnabled(!mqMotion.matches && mqDesktop.matches);
    sync();
    mqMotion.addEventListener('change', sync);
    mqDesktop.addEventListener('change', sync);
    return () => {
      mqMotion.removeEventListener('change', sync);
      mqDesktop.removeEventListener('change', sync);
    };
  }, []);

  const chapters = [
    {
      id: 'overview',
      label: '01 · Overview',
      title: 'Enterprise Data & Applied AI',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-7 space-y-4">
            <p className="type-body" style={{ color: 'var(--color-text)' }}>
              {resumeData.summary}
            </p>
            <div className="flex flex-wrap gap-6 pt-2">
              <span className="type-small">{resumeData.contact.location}</span>
              <span className="type-small">{resumeData.contact.permanentLocation}</span>
            </div>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href={resumeData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-plain"
                style={{ fontSize: 'var(--text-small)' }}
              >
                GitHub <ArrowUpRight size={14} className="ui-arrow" />
              </a>
              <a
                href={resumeData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-plain"
                style={{ fontSize: 'var(--text-small)' }}
              >
                LinkedIn <ArrowUpRight size={14} className="ui-arrow" />
              </a>
              <a
                href={`mailto:${resumeData.contact.email}`}
                className="link-plain"
                style={{ fontSize: 'var(--text-small)' }}
              >
                Email <ArrowUpRight size={14} className="ui-arrow" />
              </a>
            </div>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 gap-4">
            {resumeData.impactStats.map((stat) => (
              <div key={stat.label} className="surface-card p-6">
                <div
                  className="font-bold tracking-tight mb-1"
                  style={{ fontSize: 'var(--text-h2)', color: 'var(--color-text)', lineHeight: 1.05 }}
                >
                  {stat.value}
                </div>
                <div className="type-small">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'recognition',
      label: '02 · Recognition',
      title: 'Verified Credentials & Awards',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="type-label">Awards</h3>
            {resumeData.achievements.map((item) => (
              <div key={item.title} className="surface-card p-6">
                <div className="type-h3 mb-1">{item.title}</div>
                <div className="type-label mb-2" style={{ color: 'var(--color-accent)' }}>
                  {item.org}
                </div>
                <p className="type-small" style={{ margin: 0 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="type-label">Certifications</h3>
            {resumeData.certifications.map((cert) => (
              <a
                key={cert.code}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card p-6 block"
                aria-label={`View ${cert.name} certification`}
              >
                <div className="flex items-start justify-between gap-4 mb-1">
                  <div className="type-h3">{cert.name}</div>
                  <ArrowUpRight size={16} className="ui-arrow flex-shrink-0" style={{ color: 'var(--color-text-muted)' }} />
                </div>
                <div className="type-label mb-2" style={{ color: 'var(--color-accent)' }}>
                  {cert.issuer} · {cert.code} · {cert.status}
                </div>
                <p className="type-small" style={{ margin: 0 }}>
                  {cert.detail}
                </p>
              </a>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'journey',
      label: '03 · Journey',
      title: '2020 – 2026 Timeline',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
          {timeline.map((item, i) => (
            <div
              key={`${item.year}-${i}`}
              className="flex gap-4 pb-4"
              style={{ borderBottom: '1px solid var(--color-line)' }}
            >
              <span
                className="type-label flex-shrink-0 pt-1"
                style={{ color: 'var(--color-accent)', minWidth: '48px' }}
              >
                {item.year}
              </span>
              <div>
                <div className="font-semibold text-sm mb-1" style={{ color: 'var(--color-text)' }}>
                  {item.title}
                </div>
                <div className="type-small mb-1">{item.org}</div>
                <p className="type-small" style={{ margin: 0 }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      ),
    },
  ];

  // Mobile or reduced motion: cleanly stacked with zero clipping or sticky trap
  if (!pinEnabled) {
    return (
      <section id="about" className="section-block section-rule">
        <div className="site-grid gap-y-12">
          {chapters.map((chapter) => (
            <div key={chapter.id} className="col-span-full space-y-6">
              <div>
                <span className="type-label" style={{ color: 'var(--color-accent)' }}>
                  {chapter.label}
                </span>
                <h2 className="type-h2 mt-2">{chapter.title}</h2>
              </div>
              {chapter.content}
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="section-rule relative">
      <div id="about-pin" className="relative" style={{ minHeight: '200vh' }}>
        <div className="sticky top-0 min-h-screen flex items-center py-24">
          <div className="site-grid w-full gap-y-8">
            <div
              className="col-span-full flex items-center justify-between gap-4 pb-4"
              style={{ borderBottom: '1px solid var(--color-line)' }}
            >
              <div className="flex gap-8">
                {chapters.map((c, idx) => (
                  <span
                    key={c.id}
                    className="type-label transition-colors duration-150"
                    style={{
                      color: idx === activeChapter ? 'var(--color-accent)' : 'var(--color-text-muted)',
                    }}
                  >
                    {c.label}
                  </span>
                ))}
              </div>
              <span className="type-label">
                0{activeChapter + 1} / 0{chapters.length}
              </span>
            </div>

            {/* Grid-stacked chapters: automatically sizes to the tallest chapter so nothing clips */}
            <div className="col-span-full grid">
              {chapters.map((chapter, idx) => (
                <div
                  key={chapter.id}
                  className="col-start-1 row-start-1 space-y-6"
                  style={chapterStyle(activeChapter, idx)}
                  aria-hidden={idx !== activeChapter}
                >
                  <h2 className="type-h2">{chapter.title}</h2>
                  {chapter.content}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
