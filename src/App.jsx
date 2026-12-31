// App.jsx — Faithful implementation of the reference HTML/CSS design
// using all reference 3D objects, marquee visuals, and sticky project cards
// powered by Vishwas Gupta's real content (synced with public/resume_updated.pdf)
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowUp, ArrowDown, Check, AlertCircle } from 'lucide-react';
import { useVisitorAnalytics, trackAnalyticsEvent } from './hooks/useVisitorAnalytics';
import { ResumeModal } from './components/ui/ResumeModal';
import { SkillsShowcase } from './components/sections/SkillsShowcase';
import { AmbientBackground } from './components/ui/AmbientBackground';
import { HeroTitle } from './components/ui/HeroTitle';
import {
  HERO_PORTRAIT_URL,
  ABOUT_DECORS,
  REFERENCE_PROJECTS,
} from './data/referenceAssets';
import { experiencePillars } from './data/showcase';
import { resumeData } from './data/resume';
import { allProjects } from './data/projects';

const ABOUT_TEXT =
  "With more than 2.5 years of consulting experience at BDO India, I specialize in enterprise data platforms, cloud cost optimization, and applied AI. Across 150+ firms and 9 global regions, I\u2019ve reclaimed ~58 TB of storage and reduced compute capacity by 75%. Let\u2019s build something incredible together.";

const TESTIMONIALS = [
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

function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [showArchive, setShowArchive] = useState(false);
  const [showJumpBtns, setShowJumpBtns] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', phone: '', message: '' });
  const [status, setStatus] = useState('idle');

  const magnetWrapRef = useRef(null);
  const magnetInnerRef = useRef(null);
  const textContainerRef = useRef(null);
  const projectsSectionRef = useRef(null);
  const jumpVisibleRef = useRef(false);

  useVisitorAnalytics();

  const handleNavClick = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  useEffect(() => {
    // Always land cleanly at the top Hero on refresh (prevents stuck #contact URL jumps)
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });

    // 1. FadeIn IntersectionObserver (always reveal cleanly)
    const fadeNodes = document.querySelectorAll('.fade-in');
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = parseInt(entry.target.dataset.delay || '0', 10);
            window.setTimeout(() => {
              entry.target.classList.add('visible');
            }, delay);
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '50px', threshold: 0 }
    );
    fadeNodes.forEach((el) => fadeObserver.observe(el));

    // 2. Scroll handlers (AnimatedText, Sticky Card Scale) inside one rAF loop
    let rafId = null;

    const handleTextScroll = () => {
      const tc = textContainerRef.current;
      if (!tc) return;
      const rect = tc.getBoundingClientRect();
      const viewH = window.innerHeight;
      const start = viewH * 0.98;
      const end = viewH * 0.62;
      const totalHeight = rect.height + (start - end);
      const scrolled = start - rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / Math.max(1, totalHeight)));

      const chars = tc.querySelectorAll('.char-visible');
      const total = chars.length;
      chars.forEach((charEl, i) => {
        const charProgress = i / total;
        const charStart = Math.max(0, charProgress - 0.1);
        const charEnd = Math.min(1, charProgress + 0.05);
        let opacity;
        if (progress <= charStart) opacity = 0.2;
        else if (progress >= charEnd) opacity = 1;
        else opacity = 0.2 + (0.8 * (progress - charStart)) / (charEnd - charStart);
        charEl.style.opacity = String(opacity);
      });
    };

    const handleProjectScale = () => {
      const ps = projectsSectionRef.current;
      if (!ps) return;
      const rect = ps.getBoundingClientRect();
      const sectionHeight = ps.scrollHeight;
      const scrolled = -rect.top;
      const denom = Math.max(1, sectionHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, scrolled / denom));

      const totalCards = REFERENCE_PROJECTS.length;
      document.querySelectorAll('.project-card[data-project-index]').forEach((card) => {
        const index = parseInt(card.dataset.projectIndex, 10);
        const rangeStart = index / totalCards;
        const targetScale = 1 - (totalCards - 1 - index) * 0.03;
        let scale;
        if (progress <= rangeStart) scale = 1;
        else scale = 1 - (1 - targetScale) * ((progress - rangeStart) / (1 - rangeStart));
        scale = Math.max(targetScale, Math.min(1, scale));
        card.style.transform = `scale(${scale})`;
      });
    };

    const runScroll = () => {
      rafId = null;
      handleTextScroll();
      handleProjectScale();
      // Show floating Top/Bottom buttons only from second page onward (zero re-render spam!)
      const shouldShow = window.scrollY > window.innerHeight * 0.65;
      if (shouldShow !== jumpVisibleRef.current) {
        jumpVisibleRef.current = shouldShow;
        setShowJumpBtns(shouldShow);
      }
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(runScroll);
    };

    // 3. Magnet mouse effect on hero object
    const MAGNET_PADDING = 150;
    const MAGNET_STRENGTH = 3;
    const onMouseMove = (e) => {
      const wrap = magnetWrapRef.current;
      const inner = magnetInnerRef.current;
      if (!wrap || !inner) return;
      const rect = wrap.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distX = Math.abs(centerX - e.clientX);
      const distY = Math.abs(centerY - e.clientY);

      if (distX < rect.width / 2 + MAGNET_PADDING && distY < rect.height / 2 + MAGNET_PADDING) {
        inner.style.transition = 'transform 0.3s ease-out';
        inner.style.transform = `translate3d(${(e.clientX - centerX) / MAGNET_STRENGTH}px, ${(e.clientY - centerY) / MAGNET_STRENGTH}px, 0)`;
      } else {
        inner.style.transition = 'transform 0.6s ease-in-out';
        inner.style.transform = 'translate3d(0, 0, 0)';
      }
    };

    runScroll();
    // Re-measure after images/fonts settle so marquee width is exact
    window.addEventListener('load', runScroll);
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      fadeObserver.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('load', runScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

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

    const esc = (s) =>
      String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    const text = `
<b>New Contact Form Submission</b>

<b>Name:</b> ${esc(form.name)}
<b>Email:</b> ${esc(form.email)}
<b>Phone:</b> ${esc(form.phone) || 'N/A'}
<b>Subject:</b> ${esc(form.subject) || 'N/A'}

<b>Message:</b>
${esc(form.message)}
    `;

    try {
      const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' }),
      });
      if (!response.ok) throw new Error('Telegram API rejected request');
      setStatus('success');
      setForm({ name: '', email: '', subject: '', phone: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <>
      <AmbientBackground />
      <main className="page-main">
        {/* ===== HERO SECTION ===== */}
        <section className="hero" id="hero">
          <div className="hero-inner">
            <div className="fade-in" style={{ '--fade-y': '-20px', position: 'relative', zIndex: 40 }} data-delay="0">
              <nav className="navbar" aria-label="Main navigation">
                <a href="#about" onClick={(e) => handleNavClick(e, 'about')}>About</a>
                <a href="#experience" onClick={(e) => handleNavClick(e, 'experience')}>Experience</a>
                <a href="#projects" onClick={(e) => handleNavClick(e, 'projects')}>Projects</a>
                <button type="button" onClick={() => setResumeOpen(true)}>
                  Resume
                </button>
                <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Contact</a>
              </nav>
            </div>

            <div className="hero-title-wrap">
              <HeroTitle />
            </div>

            <div style={{ flex: 1 }} />

            <div className="hero-bottom">
              <div className="fade-in" style={{ '--fade-y': '20px' }} data-delay="350">
                <p className="hero-tagline">
                  Data Engineer &amp; Applied AI &middot; Enterprise Platforms, Cloud FinOps &middot; Microsoft Fabric, Databricks &amp; Azure
                </p>
              </div>
              <div className="fade-in" style={{ '--fade-y': '20px' }} data-delay="500">
                <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="contact-btn">
                  Contact Me
                </a>
              </div>
            </div>
          </div>

          <div className="hero-portrait-wrap" ref={magnetWrapRef}>
            <div
              className="hero-portrait-inner fade-in"
              ref={magnetInnerRef}
              style={{ '--fade-y': '30px' }}
              data-delay="600"
            >
              <img src={HERO_PORTRAIT_URL} alt="Vishwas Gupta smiling 3D portrait" width={830} height={926} />
            </div>
          </div>
        </section>

        {/* ===== ABOUT SECTION ===== */}
        <section className="about-section" id="about">
          <div
            className="about-decor top-left fade-in"
            style={{ '--fade-x': '-80px', '--fade-y': '0px' }}
            data-delay="100"
          >
            <img src={ABOUT_DECORS.topLeft.src} alt={ABOUT_DECORS.topLeft.alt} width={ABOUT_DECORS.topLeft.width} height={ABOUT_DECORS.topLeft.height} loading="lazy" />
          </div>
          <div
            className="about-decor bottom-left fade-in"
            style={{ '--fade-x': '-80px', '--fade-y': '0px' }}
            data-delay="250"
          >
            <img src={ABOUT_DECORS.bottomLeft.src} alt={ABOUT_DECORS.bottomLeft.alt} width={ABOUT_DECORS.bottomLeft.width} height={ABOUT_DECORS.bottomLeft.height} loading="lazy" />
          </div>
          <div
            className="about-decor top-right fade-in"
            style={{ '--fade-x': '80px', '--fade-y': '0px' }}
            data-delay="150"
          >
            <img src={ABOUT_DECORS.topRight.src} alt={ABOUT_DECORS.topRight.alt} width={ABOUT_DECORS.topRight.width} height={ABOUT_DECORS.topRight.height} loading="lazy" />
          </div>
          <div
            className="about-decor bottom-right fade-in"
            style={{ '--fade-x': '80px', '--fade-y': '0px' }}
            data-delay="300"
          >
            <img src={ABOUT_DECORS.bottomRight.src} alt={ABOUT_DECORS.bottomRight.alt} width={ABOUT_DECORS.bottomRight.width} height={ABOUT_DECORS.bottomRight.height} loading="lazy" />
          </div>

          <div className="about-content">
            <div className="about-inner">
              <div className="fade-in" style={{ '--fade-y': '40px' }} data-delay="0">
                <h2 className="about-heading hero-heading">About me</h2>
              </div>

              <p className="about-text" ref={textContainerRef} aria-label={ABOUT_TEXT}>
                {ABOUT_TEXT.split(' ').map((word, wIdx, arr) => (
                  <span key={`w-${wIdx}`} className="about-word">
                    {Array.from(word).map((char, cIdx) => (
                      <span key={`c-${wIdx}-${cIdx}`} className="char" aria-hidden="true">
                        <span className="char-placeholder">{char}</span>
                        <span className="char-visible">{char}</span>
                      </span>
                    ))}
                    {wIdx < arr.length - 1 && (
                      <span className="char" aria-hidden="true">
                        <span className="char-placeholder">{'\u00A0'}</span>
                        <span className="char-visible">{'\u00A0'}</span>
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>

            <div
              className="fade-in"
              style={{ '--fade-y': '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}
              data-delay="300"
            >
              <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="contact-btn">
                Contact Me
              </a>
              <p className="about-meta">
                Global IT Above &amp; Beyond (Jul 2026) &middot; 2&times; SPOT Awards &middot; Azure AI-102 &middot; IBM AI Dev &middot; MBA (8.65 / 10)
              </p>
            </div>
          </div>
        </section>

        {/* ===== EXPERIENCE SECTION (dark cohesive theme + animated rows) ===== */}
        <section className="services-section" id="experience">
          <div className="fade-in" style={{ '--fade-y': '40px' }} data-delay="0">
            <h2 className="services-heading hero-heading">Experience</h2>
          </div>

          <div
            className="exp-company-card fade-in"
            style={{ '--fade-y': '24px' }}
            data-delay="80"
          >
            <div>
              <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: '#BBCCD7', opacity: 0.75, marginBottom: '4px' }}>
                Current Role
              </div>
              <div style={{ fontSize: 'clamp(1.2rem, 2.2vw, 1.7rem)', fontWeight: 700, color: '#D7E2EA', textTransform: 'uppercase', lineHeight: 1.15 }}>
                {resumeData.experience[0].company}
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 400, color: 'rgba(215, 226, 234, 0.8)', marginTop: '4px' }}>
                {resumeData.experience[0].role}
              </div>
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 500, color: '#D7E2EA', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {resumeData.experience[0].period}
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 300, color: 'rgba(187, 204, 215, 0.72)', marginTop: '2px' }}>
                {resumeData.experience[0].location}
              </div>
            </div>
          </div>

          <div className="services-list">
            {experiencePillars.map((item, i) => (
              <div
                key={item.num}
                className="service-item-wrap fade-in"
                style={{ '--fade-x': '-24px', '--fade-y': '20px' }}
                data-delay={String(i * 90)}
              >
                <div className="service-divider" />
                <div className="service-item">
                  <span className="service-number">{item.num}</span>
                  <div className="service-info">
                    <span className="service-meta">{item.meta}</span>
                    <span className="service-name">{item.name}</span>
                    <span className="service-desc">{item.desc}</span>
                    <div className="service-tags">
                      {item.tags.map((tag) => (
                        <span className="service-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Two Full-Width VERTICAL Blocks: (1) Education & Certifications, (2) Interactive Technical Skills */}
          <div className="services-extra">
            {/* Block 1: Education & Certifications (full-width vertical stack with crisp inner 2x2 grid) */}
            <div className="services-extra-card fade-in" style={{ '--fade-y': '24px' }} data-delay="100">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '24px', flexWrap: 'wrap', gap: '8px' }}>
                <h3 className="skills-block-title hero-heading">Education &amp; Certs</h3>
                <span className="services-extra-label" style={{ marginBottom: 0 }}>
                  Academic &amp; Verified Credentials
                </span>
              </div>

              <div className="edu-cert-grid">
                {resumeData.education.map((edu) => (
                  <div className="edu-cert-item" key={edu.degree}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'baseline' }}>
                      <strong style={{ fontSize: '1.05rem', fontWeight: 600, color: '#D7E2EA' }}>{edu.degree}</strong>
                      <span style={{ fontSize: '0.74rem', color: '#BBCCD7', opacity: 0.72, flexShrink: 0, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        {edu.period}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.92rem', color: 'rgba(215, 226, 234, 0.85)', marginTop: '6px' }}>
                      {edu.specialization}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'rgba(187, 204, 215, 0.6)', marginTop: '4px' }}>
                      {edu.institution}
                    </div>
                  </div>
                ))}

                {resumeData.certifications.map((cert) => (
                  <a
                    key={cert.code}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="edu-cert-item edu-cert-link"
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'baseline' }}>
                      <strong style={{ fontSize: '1rem', fontWeight: 600, color: '#D7E2EA' }}>{cert.name}</strong>
                      <span style={{ fontSize: '0.72rem', fontWeight: 600, color: '#BBCCD7', flexShrink: 0, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        {cert.code} <ArrowUpRight size={13} />
                      </span>
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'rgba(187, 204, 215, 0.68)', marginTop: '6px' }}>
                      {cert.detail}
                    </div>
                    <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(182, 0, 168, 0.85)', marginTop: '10px' }}>
                      Verified · {cert.issuer}
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Block 2: Interactive Animated Technical Skills Showcase */}
            <SkillsShowcase />
          </div>
        </section>

        {/* ===== PROJECTS SECTION ===== */}
        <section className="projects-section" id="projects" ref={projectsSectionRef}>
          <div className="projects-heading-wrap">
            <div className="fade-in" style={{ '--fade-y': '40px' }} data-delay="0">
              <h2 className="projects-heading hero-heading">Project</h2>
            </div>
          </div>

          <div className="project-cards-stack">
            {REFERENCE_PROJECTS.map((project, index) => (
              <div className="project-card-container" key={project.number}>
                <article
                  className="project-card"
                  style={{ top: `${index * 16}px` }}
                  data-project-index={index}
                >
                  <div className="project-card-header">
                    <div className="project-card-meta">
                      <span className="project-card-number">{project.number}</span>
                      <div className="project-card-info">
                        <span className="project-card-category">{project.category}</span>
                        <span className="project-card-name">{project.name}</span>
                        <span className="project-card-summary">{project.summary}</span>
                      </div>
                    </div>

                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="live-project-btn"
                        onClick={() => trackAnalyticsEvent('Project Link Clicked', project.name)}
                      >
                        {project.buttonLabel}
                        <ArrowUpRight size={16} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setResumeOpen(true)}
                        className="live-project-btn"
                      >
                        {project.buttonLabel}
                      </button>
                    )}
                  </div>

                  <div className="project-card-images">
                    <div className="project-card-col1">
                      <img
                        src={project.topLeftImage}
                        alt={project.topLeftAlt}
                        width={project.topLeftWidth}
                        height={project.topLeftHeight}
                        loading="lazy"
                      />
                      <div
                        className="project-card-metric-box"
                        style={{ background: project.metricBg }}
                      >
                        <span className="marquee-kicker">Key Outcome</span>
                        <div>
                          <div
                            className="hero-heading"
                            style={{
                              fontWeight: 900,
                              textTransform: 'uppercase',
                              lineHeight: 0.9,
                              fontSize: 'clamp(2.4rem, 4.8vw, 4.4rem)',
                            }}
                          >
                            {project.metric}
                          </div>
                          <div
                            style={{
                              color: '#D7E2EA',
                              fontWeight: 500,
                              textTransform: 'uppercase',
                              letterSpacing: '0.06em',
                              fontSize: 'clamp(0.75rem, 1vw, 0.95rem)',
                              marginTop: '6px',
                            }}
                          >
                            {project.metricLabel}
                          </div>
                          <div
                            style={{
                              color: 'rgba(187, 204, 215, 0.68)',
                              fontWeight: 300,
                              fontSize: '0.78rem',
                              marginTop: '4px',
                            }}
                          >
                            {project.subMetric}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="project-card-col2">
                      <img
                        src={project.mainImage}
                        alt={project.mainAlt}
                        width={project.mainWidth}
                        height={project.mainHeight}
                        loading="lazy"
                      />
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>

          {/* Expandable Full Project Archive */}
          <div className="archive-wrap">
            <div className="archive-header">
              <div>
                <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: 'rgba(187,204,215,0.65)' }}>
                  Full Archive
                </div>
                <h3 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', fontWeight: 800, textTransform: 'uppercase', color: '#D7E2EA' }}>
                  All {allProjects.length} Projects
                </h3>
              </div>
              <button
                type="button"
                className="live-project-btn"
                onClick={() => setShowArchive((p) => !p)}
              >
                {showArchive ? 'Hide Archive' : 'Explore All'}
              </button>
            </div>

            {showArchive && (
              <div className="archive-grid">
                {allProjects.map((proj) => (
                  <div className="archive-card" key={proj.id}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(187,204,215,0.6)', marginBottom: '8px' }}>
                        <span>{proj.type === 'professional' ? 'BDO India' : 'Open Source'}</span>
                        <span>{proj.category}</span>
                      </div>
                      <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#D7E2EA', marginBottom: '8px' }}>
                        {proj.title}
                      </h4>
                      <p style={{ fontSize: '0.88rem', fontWeight: 300, color: 'rgba(215,226,234,0.72)', lineHeight: 1.55 }}>
                        {proj.description}
                      </p>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid rgba(215,226,234,0.12)' }}>
                      <span style={{ fontSize: '0.72rem', color: 'rgba(215,226,234,0.6)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        {proj.tech.slice(0, 3).join(' · ')}
                      </span>
                      {proj.github ? (
                        <a
                          href={proj.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#D7E2EA' }}
                        >
                          GitHub <ArrowUpRight size={13} />
                        </a>
                      ) : (
                        <span style={{ fontSize: '0.68rem', color: '#646973', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                          Internal
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ===== TESTIMONIALS, CONTACT & FOOTER ===== */}
        <section className="contact-section" id="contact">
          <div className="contact-inner">
            <div className="testimonials-grid">
              {TESTIMONIALS.map((t, i) => (
                <div
                  className="testimonial-card fade-in"
                  key={t.name}
                  style={{ '--fade-y': '24px' }}
                  data-delay={String(i * 100)}
                >
                  <p style={{ color: '#D7E2EA', fontWeight: 300, fontSize: '1.05rem', lineHeight: 1.65 }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div>
                    <div style={{ color: '#D7E2EA', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: '0.9rem' }}>
                      {t.name}
                    </div>
                    <div style={{ color: '#646973', textTransform: 'uppercase', letterSpacing: '0.12em', fontSize: '0.72rem' }}>
                      {t.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="fade-in" style={{ '--fade-y': '40px', textAlign: 'center' }} data-delay="0">
              <h2
                className="hero-heading"
                style={{ fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.85, letterSpacing: '-0.02em', fontSize: 'clamp(3rem, 11vw, 148px)' }}
              >
                Contact
              </h2>
              <p style={{ color: 'rgba(215,226,234,0.75)', fontWeight: 300, fontSize: '1.05rem', marginTop: '16px' }}>
                Open to data engineering, FinOps, and applied AI opportunities.
              </p>
            </div>

            <div className="contact-grid">
              <div>
                {[
                  { label: 'Email', value: resumeData.contact.email, href: `mailto:${resumeData.contact.email}` },
                  { label: 'Phone', value: resumeData.contact.phone, href: `tel:${resumeData.contact.phone}` },
                  { label: 'Location', value: `${resumeData.contact.location} · ${resumeData.contact.permanentLocation}`, href: null },
                  { label: 'GitHub', value: 'github.com/GeekyVishwas', href: resumeData.contact.github },
                  { label: 'LinkedIn', value: 'linkedin.com/in/vishwasgupta07', href: resumeData.contact.linkedin },
                ].map((item) => (
                  <div className="contact-row" key={item.label}>
                    <div className="contact-label">{item.label}</div>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        onClick={() => trackAnalyticsEvent(`Contact Link: ${item.label}`, item.value)}
                        style={{ color: '#D7E2EA', fontWeight: 500, fontSize: '1.05rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                      >
                        {item.value}
                        <ArrowUpRight size={15} />
                      </a>
                    ) : (
                      <div style={{ color: 'rgba(215,226,234,0.88)', fontWeight: 300, fontSize: '0.95rem' }}>
                        {item.value}
                      </div>
                    )}
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="live-project-btn"
                  style={{ marginTop: '12px' }}
                >
                  View Resume PDF
                </button>
              </div>

              <form className="contact-form" onSubmit={handleSubmit} aria-label="Contact form">
                <div className="contact-form-row">
                  <div>
                    <label htmlFor="c-name" className="contact-label">Your Name *</label>
                    <input
                      id="c-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      className="contact-input"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="contact-label">Email *</label>
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      className="contact-input"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="contact-form-row">
                  <div>
                    <label htmlFor="c-subject" className="contact-label">Subject *</label>
                    <input
                      id="c-subject"
                      name="subject"
                      type="text"
                      autoComplete="off"
                      required
                      className="contact-input"
                      placeholder="Role / Project Inquiry"
                      value={form.subject}
                      onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="contact-label">Phone</label>
                    <input
                      id="c-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      className="contact-input"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-message" className="contact-label">Message *</label>
                  <textarea
                    id="c-message"
                    name="message"
                    autoComplete="off"
                    required
                    rows={4}
                    className="contact-input"
                    style={{ resize: 'none' }}
                    placeholder="Tell me about your project or opportunity..."
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="contact-btn"
                  style={{ width: '100%' }}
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
                </button>
              </form>
            </div>

            <footer className="site-footer">
              <span>&copy; {new Date().getFullYear()} Vishwas Gupta</span>
              <span>Data Engineer &amp; Applied AI Developer</span>
              <span>Vadodara &middot; Gorakhpur</span>
            </footer>
          </div>
        </section>
      </main>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Unified quick-jump pill dock matching signature ContactButton (visible from 2nd page onward) */}
      <div
        className={`floating-nav-btns ${showJumpBtns ? 'is-visible' : ''}`}
        aria-label="Quick page navigation"
      >
        <button
          type="button"
          className="floating-jump-btn is-up"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Jump to top (first page)"
          title="Go to top"
        >
          <ArrowUp size={17} strokeWidth={2.4} />
        </button>
        <span className="floating-nav-divider" aria-hidden="true" />
        <button
          type="button"
          className="floating-jump-btn is-down"
          onClick={() =>
            window.scrollTo({
              top: document.documentElement.scrollHeight,
              behavior: 'smooth',
            })
          }
          aria-label="Jump to bottom (last page)"
          title="Go to bottom"
        >
          <ArrowDown size={17} strokeWidth={2.4} />
        </button>
      </div>
    </>
  );
}

export default App;
