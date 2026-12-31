// components/layout/Navbar.jsx — Aligned to master 12-column grid
import { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useScrollSpy } from '../../hooks/useScrollSpy';

const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ isDark, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useScrollSpy(navLinks.map((l) => l.id), 140);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-150 ${
          scrolled ? 'site-nav' : ''
        }`}
        style={!scrolled ? { borderBottom: '1px solid transparent' } : undefined}
      >
        <nav
          className="site-grid items-center h-16"
          role="navigation"
          aria-label="Main navigation"
        >
          {/* Logo shares exact left edge (col 1) with Hero headline, body, and button */}
          <button
            type="button"
            onClick={() => scrollTo('hero')}
            className="col-span-2 md:col-span-3 justify-self-start flex items-center gap-2 font-bold tracking-tight text-left"
            style={{
              color: 'var(--color-text)',
              fontSize: 'var(--text-body)',
            }}
            aria-label="Go to top"
          >
            <span>Vishwas</span>
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: 'var(--color-accent)' }}
              aria-hidden="true"
            />
          </button>

          {/* Desktop links */}
          <ul
            className="hidden md:flex md:col-span-7 items-center justify-center gap-6"
            role="list"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="link-plain relative pb-1"
                    style={{
                      fontSize: 'var(--text-label)',
                      color: isActive ? 'var(--color-accent)' : 'var(--color-text-muted)',
                      fontWeight: isActive ? 600 : 500,
                    }}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right controls */}
          <div className="col-span-2 md:col-span-2 justify-self-end flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="btn-neutral p-2"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden btn-neutral p-2"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 z-40 md:hidden"
            style={{ backgroundColor: 'rgba(12, 12, 20, 0.55)' }}
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            className="fixed inset-y-0 right-0 z-50 w-72 p-6 flex flex-col md:hidden"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderLeft: '1px solid var(--color-line)',
            }}
            role="dialog"
            aria-label="Mobile navigation menu"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="type-label">Navigation</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="btn-neutral p-2"
                aria-label="Close menu"
              >
                <X size={16} />
              </button>
            </div>
            <ul className="flex flex-col gap-2" role="list">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link.id)}
                      className="w-full text-left px-4 py-3 rounded-lg font-medium transition-colors duration-150"
                      style={{
                        fontSize: 'var(--text-small)',
                        backgroundColor: isActive ? 'var(--color-accent-btn)' : 'transparent',
                        color: isActive ? '#FFFFFF' : 'var(--color-text)',
                      }}
                    >
                      {link.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </>
      )}
    </>
  );
}
