// components/sections/ContactSection.jsx
// Testimonials + Resume CTA + working Telegram Contact Form + Footer in the exact #0C0C0C Kanit style
import { useState } from 'react';
import { ArrowUpRight, Check, AlertCircle } from 'lucide-react';
import { FadeIn } from '../ui/FadeIn';
import { ContactButton, LiveProjectButton } from '../ui/ActionButtons';
import { resumeData } from '../../data/resume';

const testimonials = [
  {
    name: 'Partner — BDO India',
    role: 'Leadership',
    quote:
      'Vishwas played an integral part in developing our Copilot AI agent covering appointment scheduling, order processing, and complaint resolution — completing R&D well before the webinar timeline to showcase BDO capabilities.',
  },
  {
    name: 'Project Manager & Partner — BDO India',
    role: 'Project Leadership',
    quote:
      'I commend Vishwas for his outstanding performance in handling agent development and managing multiple Microsoft interactions for issues during Copilot development. He has consistently demonstrated commitment and hard work.',
  },
];

export function ContactSection({ onOpenResume }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', phone: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
    const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;

    if (!botToken || !chatId || botToken.includes('your_bot_token_here')) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3500);
      return;
    }

    const text = `
<b>New Contact Form Submission</b>

<b>Name:</b> ${form.name}
<b>Email:</b> ${form.email}
<b>Phone:</b> ${form.phone || 'N/A'}
<b>Subject:</b> ${form.subject || 'N/A'}

<b>Message:</b>
${form.message}
    `;

    try {
      const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ chat_id: chatId, text, parse_mode: 'HTML' }),
      });

      if (!response.ok && response.type !== 'opaque') throw new Error('Failed');
      setStatus('success');
      setForm({ name: '', email: '', subject: '', phone: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 pt-16 sm:pt-24 pb-12 border-t border-[#D7E2EA]/15"
    >
      {/* Testimonials Band */}
      <div className="max-w-6xl mx-auto mb-24">
        <FadeIn delay={0} y={30}>
          <p className="text-xs uppercase tracking-widest text-[#BBCCD7]/65 text-center mb-8">
            Recognition &amp; Leadership Feedback
          </p>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <FadeIn
              key={t.name}
              delay={i * 0.1}
              y={24}
              className="rounded-[32px] border border-[#D7E2EA]/20 bg-[#121316] p-7 sm:p-9 flex flex-col justify-between gap-6"
            >
              <p className="text-[#D7E2EA] font-light text-base sm:text-lg leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <p className="text-[#D7E2EA] font-semibold uppercase tracking-wide text-sm">
                  {t.name}
                </p>
                <p className="text-[#646973] uppercase tracking-widest text-xs mt-0.5">
                  {t.role}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Main Contact Heading */}
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={40} className="text-center mb-14 sm:mb-20">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 11vw, 148px)' }}
          >
            Contact
          </h2>
          <p className="text-[#D7E2EA]/75 font-light text-base sm:text-lg max-w-xl mx-auto mt-4">
            Open to data engineering, FinOps, and applied AI opportunities. Let&rsquo;s build something remarkable.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Contact Details + Resume */}
          <FadeIn delay={0.1} y={24} className="lg:col-span-5 space-y-6">
            {[
              { label: 'Email', value: resumeData.contact.email, href: `mailto:${resumeData.contact.email}` },
              { label: 'Phone', value: resumeData.contact.phone, href: `tel:${resumeData.contact.phone}` },
              { label: 'Location', value: `${resumeData.contact.location} · ${resumeData.contact.permanentLocation}`, href: null },
              { label: 'GitHub', value: 'github.com/GeekyVishwas', href: resumeData.contact.github },
              { label: 'LinkedIn', value: 'linkedin.com/in/vishwasgupta07', href: resumeData.contact.linkedin },
            ].map((item) => (
              <div key={item.label} className="pb-4 border-b border-[#D7E2EA]/15">
                <span className="block text-[11px] uppercase tracking-widest text-[#646973] mb-1">
                  {item.label}
                </span>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="text-[#D7E2EA] font-medium text-base sm:text-lg hover:opacity-70 transition-opacity inline-flex items-center gap-1.5"
                  >
                    <span>{item.value}</span>
                    <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <p className="text-[#D7E2EA]/90 font-light text-sm sm:text-base">{item.value}</p>
                )}
              </div>
            ))}

            <div className="pt-2 flex flex-wrap gap-3">
              <LiveProjectButton onClick={onOpenResume}>View Resume PDF</LiveProjectButton>
            </div>
          </FadeIn>

          {/* Contact Form */}
          <FadeIn delay={0.18} y={24} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-[32px] sm:rounded-[40px] border-2 border-[#D7E2EA]/25 bg-[#121316] p-6 sm:p-9 space-y-5"
              aria-label="Contact form"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-[11px] uppercase tracking-widest text-[#BBCCD7]/70 mb-2">
                    Your Name *
                  </label>
                  <input
                    id="c-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-2xl bg-[#0C0C0C] border border-[#D7E2EA]/20 text-[#D7E2EA] placeholder-[#646973] focus:outline-none focus:border-[#D7E2EA] text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-[11px] uppercase tracking-widest text-[#BBCCD7]/70 mb-2">
                    Email *
                  </label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-2xl bg-[#0C0C0C] border border-[#D7E2EA]/20 text-[#D7E2EA] placeholder-[#646973] focus:outline-none focus:border-[#D7E2EA] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-subject" className="block text-[11px] uppercase tracking-widest text-[#BBCCD7]/70 mb-2">
                    Subject *
                  </label>
                  <input
                    id="c-subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Role / Project Inquiry"
                    className="w-full px-4 py-3 rounded-2xl bg-[#0C0C0C] border border-[#D7E2EA]/20 text-[#D7E2EA] placeholder-[#646973] focus:outline-none focus:border-[#D7E2EA] text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="c-phone" className="block text-[11px] uppercase tracking-widest text-[#BBCCD7]/70 mb-2">
                    Phone
                  </label>
                  <input
                    id="c-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-2xl bg-[#0C0C0C] border border-[#D7E2EA]/20 text-[#D7E2EA] placeholder-[#646973] focus:outline-none focus:border-[#D7E2EA] text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-message" className="block text-[11px] uppercase tracking-widest text-[#BBCCD7]/70 mb-2">
                  Message *
                </label>
                <textarea
                  id="c-message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full px-4 py-3 rounded-2xl bg-[#0C0C0C] border border-[#D7E2EA]/20 text-[#D7E2EA] placeholder-[#646973] focus:outline-none focus:border-[#D7E2EA] text-sm resize-none"
                />
              </div>

              <div className="pt-2">
                <ContactButton
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full"
                  ariaLabel="Send message"
                >
                  {status === 'loading' && (
                    <>
                      <span className="pill-spinner" /> Sending...
                    </>
                  )}
                  {status === 'success' && (
                    <>
                      <Check size={16} /> Message Sent
                    </>
                  )}
                  {status === 'error' && (
                    <>
                      <AlertCircle size={16} /> Check Config / Retry
                    </>
                  )}
                  {status === 'idle' && 'Send Message'}
                </ContactButton>
              </div>
            </form>
          </FadeIn>
        </div>

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-[#D7E2EA]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs uppercase tracking-widest text-[#646973]">
          <span>&copy; {new Date().getFullYear()} Vishwas Gupta</span>
          <span>Data Engineer &amp; Applied AI Developer</span>
          <span>Vadodara &middot; Gorakhpur</span>
        </footer>
      </div>
    </section>
  );
}
