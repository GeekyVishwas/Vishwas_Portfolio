// components/sections/ServicesSection.jsx
// High-contrast white sheet (#FFFFFF) with rounded top corners matching reference spec
import { FadeIn } from '../ui/FadeIn';
import { capabilities } from '../../data/showcase';
import { resumeData } from '../../data/resume';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 pb-28 sm:pb-36 md:pb-44"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      {/* 5 Capability Rows */}
      <div className="max-w-5xl mx-auto">
        {capabilities.map((item, i) => (
          <FadeIn
            key={item.num}
            delay={i * 0.08}
            y={28}
            className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12"
            style={{
              borderTop: '1px solid rgba(12, 12, 12, 0.15)',
              borderBottom:
                i === capabilities.length - 1 ? '1px solid rgba(12, 12, 12, 0.15)' : undefined,
            }}
          >
            <div
              className="font-black leading-none text-[#0C0C0C] flex-shrink-0 sm:w-[160px] md:w-[200px]"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {item.num}
            </div>
            <div className="flex flex-col gap-2">
              <h3
                className="font-medium uppercase text-[#0C0C0C] tracking-wide"
                style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2.1rem)' }}
              >
                {item.name}
              </h3>
              <p
                className="font-light leading-relaxed max-w-2xl text-[#0C0C0C]"
                style={{ fontSize: 'clamp(0.9rem, 1.4vw, 1.2rem)', opacity: 0.65 }}
              >
                {item.desc}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Concise Technical Stack & Education strip */}
      <div className="max-w-5xl mx-auto mt-20 sm:mt-24 pt-12 border-t border-[#0C0C0C]/15 grid grid-cols-1 md:grid-cols-2 gap-12">
        <FadeIn delay={0.1} y={20}>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[#0C0C0C]/60 mb-6">
            Education &amp; Credentials
          </h3>
          <div className="space-y-5">
            {resumeData.education.map((edu) => (
              <div key={edu.degree} className="pb-4 border-b border-[#0C0C0C]/10">
                <div className="flex justify-between items-baseline gap-4">
                  <h4 className="font-semibold text-[#0C0C0C] text-base sm:text-lg">{edu.degree}</h4>
                  <span className="text-xs uppercase tracking-wider text-[#0C0C0C]/60 flex-shrink-0">
                    {edu.period}
                  </span>
                </div>
                <p className="text-sm text-[#0C0C0C]/75 mt-1">{edu.specialization}</p>
                <p className="text-xs text-[#0C0C0C]/55 mt-0.5">{edu.institution}</p>
              </div>
            ))}
            {resumeData.certifications.map((cert) => (
              <a
                key={cert.code}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block pb-4 border-b border-[#0C0C0C]/10 hover:opacity-70 transition-opacity"
              >
                <div className="flex justify-between items-baseline gap-4">
                  <h4 className="font-semibold text-[#0C0C0C] text-sm sm:text-base">{cert.name}</h4>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#7621B0] flex-shrink-0">
                    {cert.code}
                  </span>
                </div>
                <p className="text-xs text-[#0C0C0C]/60 mt-1">{cert.detail}</p>
              </a>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.18} y={20}>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[#0C0C0C]/60 mb-6">
            Technical Skills
          </h3>
          <div className="space-y-4">
            {Object.entries(resumeData.skills).map(([group, list]) => (
              <div key={group} className="pb-3 border-b border-[#0C0C0C]/10">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#0C0C0C] mb-1">
                  {group}
                </h4>
                <p className="text-sm font-light text-[#0C0C0C]/70 leading-relaxed">{list}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
