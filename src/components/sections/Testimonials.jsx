// components/sections/Testimonials.jsx — Clean neutral layout on master 12-column grid
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';

const testimonials = [
  {
    name: 'Partner — BDO India',
    role: 'Partner',
    text: 'Vishwas is a part of Copilot project. Copilot project included Chat AI-Driven Management which aimed at 1) appointment scheduling features including reminders 2) Order processing & fulfilment having AI-assisted order creation, tracking and updates and also having automated approvals and stock allocation processing. 3) Complaint handling & service request using AI for case classification, prioritization and resolution. Vishwas played an integral part in this project in developing AI agent. It involved R&D and he ensured development was completed well before the timeline of the webinar to showcase BDO capabilities.',
  },
  {
    name: 'Project Manager & Partner — BDO India',
    role: 'Project Leadership',
    text: 'I would like to commend Vishwas for his outstanding performance in handling agent development and managing multiple microsoft interactions for issues we are facing in copilot development. Vishwas has consistently demonstrated commitment and hard work.',
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const item = testimonials[current];

  return (
    <section id="testimonials" className="section-block section-rule">
      <div className="site-grid gap-y-8">
        <SectionHeader
          tag="Feedback"
          title="Testimonials"
          subtitle="Feedback from leadership and partners at BDO India."
        />

        <div className="col-span-full md:col-span-9 surface-card p-6 md:p-12">
          <blockquote
            className="type-body mb-6"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-h3)', lineHeight: 1.5 }}
          >
            &ldquo;{item.text}&rdquo;
          </blockquote>
          <div>
            <p className="font-semibold text-sm" style={{ color: 'var(--color-text)', margin: 0 }}>
              {item.name}
            </p>
            <p className="type-small" style={{ margin: '2px 0 0' }}>
              {item.role}
            </p>
          </div>
        </div>

        <div className="col-span-full md:col-span-3 flex md:flex-col items-center md:items-start justify-between md:justify-end gap-4">
          <span className="type-label">
            0{current + 1} / 0{testimonials.length}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              className="btn-neutral p-3"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={next}
              className="btn-neutral p-3"
              aria-label="Next testimonial"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
