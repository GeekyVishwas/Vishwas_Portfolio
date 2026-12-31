// components/layout/Footer.jsx — Aligned to master 12-column grid
import { ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

const quickLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

const socials = [
  { icon: FaGithub, href: 'https://github.com/GeekyVishwas', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://linkedin.com/in/vishwasgupta07', label: 'LinkedIn' },
  { icon: MdEmail, href: 'mailto:vishwasgupta666@gmail.com', label: 'Email' },
];

export function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="section-rule py-12">
      <div className="site-grid gap-y-8">
        <div className="col-span-full md:col-span-5">
          <p
            className="font-bold tracking-tight mb-2"
            style={{ color: 'var(--color-text)', fontSize: 'var(--text-body)' }}
          >
            Vishwas Gupta
          </p>
          <p className="type-small" style={{ maxWidth: '42ch' }}>
            Data Engineer &amp; Applied AI Developer building enterprise data platforms, FinOps optimizations, and AI-powered automation.
          </p>
        </div>

        <div className="col-span-full md:col-span-4">
          <h3 className="type-label mb-4">Quick Links</h3>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {quickLinks.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className="link-plain"
                  style={{ fontSize: 'var(--text-small)' }}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-full md:col-span-3">
          <h3 className="type-label mb-4">Connect</h3>
          <div className="flex flex-col gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="link-plain w-fit"
                style={{ fontSize: 'var(--text-small)' }}
              >
                <Icon size={14} />
                <span>{label}</span>
                <ArrowUpRight size={13} className="ui-arrow" />
              </a>
            ))}
          </div>
        </div>

        <div
          className="col-span-full pt-6 mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
          style={{ borderTop: '1px solid var(--color-line)' }}
        >
          <p className="type-small" style={{ margin: 0 }}>
            &copy; {new Date().getFullYear()} Vishwas Gupta. All rights reserved.
          </p>
          <p className="type-small" style={{ margin: 0 }}>
            Vadodara, Gujarat &middot; Gorakhpur, UP
          </p>
        </div>
      </div>
    </footer>
  );
}
