// components/sections/Contact.jsx — Master 12-column grid + inline loading/success/error button states
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, AlertCircle } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { resumeData } from '../../data/resume';

const contactLinks = [
  { label: 'Email', value: resumeData.contact.email, href: `mailto:${resumeData.contact.email}` },
  { label: 'Phone', value: resumeData.contact.phone, href: `tel:${resumeData.contact.phone}` },
  { label: 'Current Location', value: resumeData.contact.location, href: null },
  { label: 'Permanent Location', value: resumeData.contact.permanentLocation, href: null },
  { label: 'GitHub', value: 'GeekyVishwas', href: resumeData.contact.github },
  { label: 'LinkedIn', value: 'vishwasgupta07', href: resumeData.contact.linkedin },
];

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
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

    const messageToTelegram = `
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
        body: new URLSearchParams({
          chat_id: chatId,
          text: messageToTelegram,
          parse_mode: 'HTML',
        }),
      });

      if (!response.ok && response.type !== 'opaque') {
        throw new Error('Failed to send message');
      }

      setStatus('success');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="section-block section-rule">
      <div className="site-grid gap-y-8">
        <SectionHeader
          tag="Connect"
          title="Get In Touch"
          subtitle="Have a project in mind or want to discuss opportunities? Send a direct message."
        />

        {/* Contact details: cols 1..5 */}
        <div className="col-span-full md:col-span-5 space-y-4">
          {contactLinks.map(({ label, value, href }) => (
            <div
              key={label}
              className="pb-4"
              style={{ borderBottom: '1px solid var(--color-line)' }}
            >
              <div className="type-label mb-1">{label}</div>
              {href ? (
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="link-plain"
                  style={{ color: 'var(--color-text)' }}
                >
                  <span>{value}</span>
                  <ArrowUpRight size={14} className="ui-arrow" />
                </a>
              ) : (
                <p className="type-small" style={{ color: 'var(--color-text)', margin: 0 }}>
                  {value}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Form: cols 6..12 */}
        <form
          onSubmit={handleSubmit}
          className="col-span-full md:col-span-7 surface-card p-6 md:p-8 space-y-4"
          aria-label="Contact form"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="type-label block mb-2">
                Your Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="field-input"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="type-label block mb-2">
                Email Address *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="field-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-subject" className="type-label block mb-2">
                Subject *
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="Project Inquiry / Opportunity"
                className="field-input"
              />
            </div>
            <div>
              <label htmlFor="contact-phone" className="type-label block mb-2">
                Contact Number
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="field-input"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="type-label block mb-2">
              Message *
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project or opportunity..."
              className="field-input resize-none"
            />
          </div>

          {/* Async states live directly inside the button */}
          <button
            type="submit"
            disabled={status === 'loading'}
            className="btn-primary w-full mt-2"
            aria-label="Send message"
            aria-live="polite"
          >
            {status === 'loading' && (
              <>
                <span className="ui-spinner" />
                <span>Sending...</span>
              </>
            )}
            {status === 'success' && (
              <>
                <Check size={16} />
                <span>Message Sent</span>
              </>
            )}
            {status === 'error' && (
              <>
                <AlertCircle size={16} />
                <span>Failed — Check Config / Retry</span>
              </>
            )}
            {status === 'idle' && (
              <>
                <span>Send Message</span>
                <ArrowRight size={16} className="ui-arrow" />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
