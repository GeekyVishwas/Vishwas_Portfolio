// components/sections/Skills.jsx — Master 12-column grid, neutral palette + 1 accent
import { useState } from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { skillCategories, techStack } from '../../data/skills';

export function Skills() {
  const [activeTab, setActiveTab] = useState(skillCategories[0].id);
  const activeCategory = skillCategories.find((c) => c.id === activeTab);

  return (
    <section id="skills" className="section-block section-rule">
      <div className="site-grid gap-y-8">
        <SectionHeader
          tag="Expertise"
          title="Skills & Technologies"
          subtitle="A comprehensive toolkit for building enterprise-grade data platforms, FinOps optimizations, and AI solutions."
        />

        {/* Tab sidebar: cols 1..4 */}
        <div className="col-span-full md:col-span-4 flex flex-col gap-2">
          {skillCategories.map((cat) => {
            const active = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className="btn-neutral w-full justify-between py-3 px-4 text-left"
                aria-pressed={active}
              >
                <span>{cat.label}</span>
                {active && (
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: '#FFFFFF' }}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active category panel: cols 5..12 */}
        <div className="col-span-full md:col-span-8">
          <div className="surface-card p-6 md:p-8 h-full">
            <h3 className="type-h3 mb-6">{activeCategory?.label}</h3>
            <div className="space-y-6">
              {activeCategory?.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm" style={{ color: 'var(--color-text)' }}>
                      {skill.name}
                    </span>
                    <span className="type-label">{skill.level}%</span>
                  </div>
                  <div
                    className="w-full h-1.5 rounded-full overflow-hidden"
                    style={{ backgroundColor: 'var(--color-line)' }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${skill.level}%`,
                        backgroundColor: 'var(--color-accent)',
                        transition: 'width 400ms var(--ease-ui)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full technology list */}
        <div className="col-span-full pt-8" style={{ borderTop: '1px solid var(--color-line)' }}>
          <h3 className="type-label mb-4">Core Stack</h3>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-md text-xs font-medium"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-line)',
                  color: 'var(--color-text-muted)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
