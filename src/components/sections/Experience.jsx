// components/sections/Experience.jsx — Synced with public/resume_updated.pdf
import { SectionHeader } from '../ui/SectionHeader';
import { resumeData } from '../../data/resume';

const pillars = [
  {
    index: '01',
    title: 'Global Microsoft Fabric Optimization & FinOps',
    metric: '96–97% Storage · 75% Compute',
    desc: 'Optimized Fabric infrastructure across 9 global regions, 150+ firms, and ~20 capacities. Right-sized F32/F16 workloads to F8/F4 and resolved Delta VACUUM gaps, reclaiming ~58 TB of OneLake storage (40 TB to 1.2 TB; 20 TB to 0.8 TB).',
    tech: ['Microsoft Fabric', 'OneLake', 'FinOps', 'Delta VACUUM', 'Spark'],
  },
  {
    index: '02',
    title: 'Enterprise Data Archival & Governed Data Access',
    metric: '320M+ Records',
    desc: 'Engineered a Dataverse archival platform using Fabric, OneLake, Azure Databricks, PySpark, and Delta Lake. Enabled incremental ingestion, reconciliation, and governed access via Unity Catalog, Databricks SQL APIs, Power Automate, Power Apps, and service-principal auth.',
    tech: ['Dataverse', 'Azure Databricks', 'PySpark', 'Delta Lake', 'Unity Catalog'],
  },
  {
    index: '03',
    title: 'Enterprise Data Engineering & Medallion Architecture',
    metric: 'SBX → PRD (5 Envs)',
    desc: 'Built scalable ETL/ELT pipelines integrating Azure SQL and REST APIs with Bronze, Silver, and Gold Lakehouses via Fabric Pipelines and PySpark Notebooks. Implemented pagination, data validation, failure alerts, Terraform, Octopus Deploy, and CI/CD.',
    tech: ['Azure SQL', 'REST APIs', 'Medallion', 'Terraform', 'Octopus Deploy'],
  },
  {
    index: '04',
    title: 'Enterprise AI Solutions & Business Automation',
    metric: '6+ Business Workflows',
    desc: 'Designed and deployed a Microsoft Copilot Studio agent supporting appointments, orders, invoice retrieval, tasks, and case management — integrated into Canvas and Model-Driven Power Apps via Power Automate and Prompt Actions.',
    tech: ['Copilot Studio', 'Power Apps', 'Power Automate', 'Prompt Actions'],
  },
];

export function Experience() {
  const exp = resumeData.experience[0];

  return (
    <section id="experience" className="section-block section-rule">
      <div className="site-grid gap-y-8">
        <SectionHeader
          tag="Work History"
          title="Experience"
          subtitle="Real-world enterprise impact across data platforms, FinOps, cloud governance, and applied AI."
        />

        {/* Role header row */}
        <div className="col-span-full surface-card p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="type-h3">{exp.company}</h3>
            <p className="font-medium text-sm mt-1" style={{ color: 'var(--color-accent)', margin: '4px 0 0' }}>
              {exp.role}
            </p>
          </div>
          <div className="flex flex-col md:items-end gap-1">
            <span className="type-small" style={{ color: 'var(--color-text)' }}>
              {exp.period}
            </span>
            <span className="type-small">{exp.location}</span>
          </div>
        </div>

        {/* 4 core engineering pillars (6 + 6 on desktop, full width on tablet/mobile) */}
        {pillars.map((item) => (
          <div key={item.index} className="col-span-full lg:col-span-6 surface-card p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="type-label" style={{ color: 'var(--color-accent)' }}>
                {item.index}
              </span>
              <span className="type-label">{item.metric}</span>
            </div>
            <h3 className="type-h3">{item.title}</h3>
            <p className="type-small" style={{ margin: 0 }}>
              {item.desc}
            </p>
            <div className="flex flex-wrap gap-2 mt-auto pt-2">
              {item.tech.map((t) => (
                <span
                  key={t}
                  className="px-2 py-1 rounded text-xs font-medium"
                  style={{ border: '1px solid var(--color-line)', color: 'var(--color-text-muted)' }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
