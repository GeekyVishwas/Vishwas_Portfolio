// components/sections/Projects.jsx — Synced with updated resume + master 12-column grid
import { useState } from 'react';
import { ArrowUpRight, Lock } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { SectionHeader } from '../ui/SectionHeader';
import { allProjects, categories } from '../../data/projects';

function ProjectCard({ project }) {
  const isPro = project.type === 'professional';
  const Wrapper = project.github ? 'a' : 'article';
  const wrapperProps = project.github
    ? { href: project.github, target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className="surface-card p-6 flex flex-col justify-between gap-6 h-full col-span-full md:col-span-6 lg:col-span-4"
      aria-label={project.title}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className="type-label"
            style={{ color: isPro ? 'var(--color-accent)' : 'var(--color-text-muted)' }}
          >
            {isPro ? 'Professional' : 'Open Source'}
          </span>
          <span className="type-label">{project.category}</span>
        </div>

        {project.metric && (
          <div className="mb-4 pb-4" style={{ borderBottom: '1px solid var(--color-line)' }}>
            <div
              className="font-bold tracking-tight"
              style={{ fontSize: 'var(--text-h2)', color: 'var(--color-text)', lineHeight: 1.05 }}
            >
              {project.metric}
            </div>
            <div className="type-small mt-1">{project.metricLabel}</div>
          </div>
        )}

        <h3 className="type-h3 mb-2">{project.title}</h3>
        <p className="type-small" style={{ margin: 0 }}>
          {project.description}
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="px-2 py-1 rounded text-xs font-medium"
              style={{
                border: '1px solid var(--color-line)',
                color: 'var(--color-text-muted)',
              }}
            >
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="px-2 py-1 text-xs" style={{ color: 'var(--color-text-muted)' }}>
              +{project.tech.length - 4}
            </span>
          )}
        </div>

        <div
          className="pt-4 flex items-center justify-between text-xs font-medium"
          style={{ borderTop: '1px solid var(--color-line)', color: 'var(--color-text-muted)' }}
        >
          {project.github ? (
            <span className="inline-flex items-center gap-2" style={{ color: 'var(--color-text)' }}>
              <FaGithub size={14} /> View Code
              <ArrowUpRight size={13} className="ui-arrow" />
            </span>
          ) : (
            <span className="inline-flex items-center gap-2">
              <Lock size={12} /> Internal Project (BDO India)
            </span>
          )}
        </div>
      </div>
    </Wrapper>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeFilter === 'All'
      ? allProjects
      : activeFilter === 'Professional' || activeFilter === 'Personal'
        ? allProjects.filter((p) => p.type === activeFilter.toLowerCase())
        : allProjects.filter((p) => p.category === activeFilter);

  const getCount = (cat) => {
    if (cat === 'All') return allProjects.length;
    if (cat === 'Professional' || cat === 'Personal') {
      return allProjects.filter((p) => p.type === cat.toLowerCase()).length;
    }
    return allProjects.filter((p) => p.category === cat).length;
  };

  const displayed = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section id="projects" className="section-block section-rule">
      <div className="site-grid gap-y-6">
        <SectionHeader
          tag="My Work"
          title="Projects"
          subtitle="From global Microsoft Fabric FinOps and 320M+ record archival platforms to privacy-preserving RAG agents and open-source computer vision."
        />

        {/* Filter bar */}
        <div className="col-span-full flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveFilter(cat);
                setShowAll(false);
              }}
              className="btn-neutral"
              aria-pressed={activeFilter === cat}
            >
              <span>{cat}</span>
              <span style={{ opacity: 0.72 }}>({getCount(cat)})</span>
            </button>
          ))}
        </div>

        {/* 3-column grid (4 + 4 + 4 on 12-col desktop, 4 on mobile) */}
        {displayed.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}

        {/* Toggle all */}
        {filtered.length > 6 && (
          <div className="col-span-full pt-6">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="btn-neutral px-6 py-3"
            >
              {showAll ? 'Show Less' : `Show All ${filtered.length} Projects`}
            </button>
          </div>
        )}

        <p className="col-span-full type-small pt-4">
          Professional projects are internal to BDO India and have no public links. Personal projects are open-source on GitHub.
        </p>
      </div>
    </section>
  );
}
