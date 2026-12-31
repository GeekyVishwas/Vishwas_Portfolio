// components/sections/Resume.jsx — Synced with public/resume_updated.pdf
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { resumeData } from '../../data/resume';

export function Resume({ onOpenResume }) {
  const { name, title, contact, summary, experience, education, certifications, achievements, skills } = resumeData;

  return (
    <section id="resume" className="section-block section-rule">
      <div className="site-grid gap-y-8">
        <SectionHeader
          tag="Curriculum Vitae"
          title="Resume"
          subtitle="Updated snapshot of experience, education, skills, certifications, and recognitions."
        />

        <div className="col-span-full flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={onOpenResume}
            className="btn-primary"
            aria-label="View and download updated resume"
          >
            <span>View &amp; Download Resume</span>
            <ArrowRight size={16} className="ui-arrow" />
          </button>
          <a
            href={`${import.meta.env.BASE_URL}resume_updated.pdf`}
            download="Vishwas_Gupta_Resume.pdf"
            className="link-plain"
          >
            <span>Direct PDF</span>
            <ArrowUpRight size={14} className="ui-arrow" />
          </a>
        </div>

        {/* Clean full-width document card aligned to 12 cols */}
        <div className="col-span-full surface-card p-6 md:p-12 space-y-12">
          {/* Header */}
          <div className="pb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4" style={{ borderBottom: '1px solid var(--color-line)' }}>
            <div>
              <h3 className="type-h2">{name}</h3>
              <p className="type-body mt-2" style={{ color: 'var(--color-accent)', margin: '8px 0 0' }}>
                {title}
              </p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 type-small">
              <a href={`tel:${contact.phone}`} className="link-plain" style={{ fontSize: 'var(--text-small)' }}>
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="link-plain" style={{ fontSize: 'var(--text-small)' }}>
                {contact.email}
              </a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="link-plain" style={{ fontSize: 'var(--text-small)' }}>
                LinkedIn <ArrowUpRight size={13} className="ui-arrow" />
              </a>
              <a href={contact.github} target="_blank" rel="noopener noreferrer" className="link-plain" style={{ fontSize: 'var(--text-small)' }}>
                GitHub <ArrowUpRight size={13} className="ui-arrow" />
              </a>
            </div>
          </div>

          {/* Summary */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-3 type-label">Summary</div>
            <p className="md:col-span-9 type-body" style={{ color: 'var(--color-text)', margin: 0 }}>
              {summary}
            </p>
          </div>

          {/* Experience */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-6" style={{ borderTop: '1px solid var(--color-line)' }}>
            <div className="md:col-span-3 type-label">Experience</div>
            <div className="md:col-span-9 space-y-6">
              {experience.map((exp, i) => (
                <div key={i}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-4">
                    <div>
                      <h4 className="type-h3">{exp.company}</h4>
                      <p className="type-small" style={{ color: 'var(--color-accent)', margin: 0 }}>
                        {exp.role}
                      </p>
                    </div>
                    <span className="type-small flex-shrink-0">{exp.period}</span>
                  </div>
                  <ul className="space-y-3">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="type-small" style={{ color: 'var(--color-text)', maxWidth: '65ch' }}>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-6" style={{ borderTop: '1px solid var(--color-line)' }}>
            <div className="md:col-span-3 type-label">Education</div>
            <div className="md:col-span-9 space-y-4">
              {education.map((edu, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <div>
                    <h4 className="type-h3">{edu.degree}</h4>
                    <p className="type-small" style={{ color: 'var(--color-text)', margin: 0 }}>
                      {edu.specialization}
                    </p>
                    <p className="type-small" style={{ margin: 0 }}>
                      {edu.institution}
                    </p>
                  </div>
                  <span className="type-small flex-shrink-0">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-6" style={{ borderTop: '1px solid var(--color-line)' }}>
            <div className="md:col-span-3 type-label">Technical Skills</div>
            <div className="md:col-span-9 space-y-3">
              {Object.entries(skills).map(([cat, val]) => (
                <div key={cat} className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <span className="sm:col-span-4 type-small font-medium" style={{ color: 'var(--color-text)' }}>
                    {cat}
                  </span>
                  <span className="sm:col-span-8 type-small">{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Achievements */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-6" style={{ borderTop: '1px solid var(--color-line)' }}>
            <div className="md:col-span-3 type-label">Credentials</div>
            <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="type-label">Certifications</h4>
                {certifications.map((cert) => (
                  <a
                    key={cert.code}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block link-plain items-start flex-col gap-1"
                  >
                    <span className="font-semibold text-sm inline-flex items-center gap-1" style={{ color: 'var(--color-text)' }}>
                      {cert.name} <ArrowUpRight size={13} className="ui-arrow" />
                    </span>
                    <span className="type-small">
                      {cert.issuer} · {cert.code}
                    </span>
                  </a>
                ))}
              </div>
              <div className="space-y-4">
                <h4 className="type-label">Recognition</h4>
                {achievements.map((a) => (
                  <div key={a.title}>
                    <p className="font-semibold text-sm" style={{ color: 'var(--color-text)', margin: 0 }}>
                      {a.title}
                    </p>
                    <p className="type-small" style={{ margin: '2px 0 0' }}>
                      {a.org}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
