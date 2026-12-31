// components/sections/SkillsShowcase.jsx
// Eye-catching interactive dark-studio Technical Skills showcase:
// 1. Live rotating concentric Skill Constellation Orbit (pauses on hover, clickable nodes)
// 2. Framer Motion layoutId sliding category filter bar + real-time search
// 3. Cursor-following radial spotlight bento cards with animated proficiency sheen
import { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { resumeData } from '../../data/resume';

const ORBIT_RINGS = [
  {
    radius: 96,
    duration: 28,
    reverse: false,
    nodes: [
      { label: 'Python', cat: 'Programming & Query Languages' },
      { label: 'PySpark', cat: 'Programming & Query Languages' },
      { label: 'SQL', cat: 'Programming & Query Languages' },
    ],
  },
  {
    radius: 158,
    duration: 42,
    reverse: true,
    nodes: [
      { label: 'MS Fabric', cat: 'Cloud & Data Platforms' },
      { label: 'Databricks', cat: 'Cloud & Data Platforms' },
      { label: 'OneLake', cat: 'Cloud & Data Platforms' },
      { label: 'Delta Lake', cat: 'Cloud & Data Platforms' },
      { label: 'Unity Catalog', cat: 'Cloud & Data Platforms' },
    ],
  },
  {
    radius: 222,
    duration: 58,
    reverse: false,
    nodes: [
      { label: 'RAG & MCP', cat: 'Generative AI & Machine Learning' },
      { label: 'Copilot Studio', cat: 'Generative AI & Machine Learning' },
      { label: 'FinOps', cat: 'Cloud Optimization & Platform Engineering' },
      { label: 'Terraform', cat: 'DevOps, Infrastructure & Security' },
      { label: 'FastAPI', cat: 'Enterprise Integration & Power Platform' },
      { label: 'YOLO / CV', cat: 'Generative AI & Machine Learning' },
      { label: 'Medallion ETL', cat: 'Data Engineering & Architecture' },
    ],
  },
];

const SHORT_LABELS = {
  'Programming & Query Languages': 'Languages',
  'Cloud & Data Platforms': 'Cloud & Data',
  'Data Engineering & Architecture': 'Architecture',
  'Cloud Optimization & Platform Engineering': 'FinOps',
  'Generative AI & Machine Learning': 'GenAI & ML',
  'Enterprise Integration & Power Platform': 'Power & APIs',
  'DevOps, Infrastructure & Security': 'DevOps',
  'Frameworks & Developer Tools': 'Tools',
};

const LEVEL_MAP = {
  'Programming & Query Languages': 92,
  'Cloud & Data Platforms': 94,
  'Data Engineering & Architecture': 91,
  'Cloud Optimization & Platform Engineering': 93,
  'Generative AI & Machine Learning': 88,
  'Enterprise Integration & Power Platform': 86,
  'DevOps, Infrastructure & Security': 84,
  'Frameworks & Developer Tools': 87,
};

function SpotlightCard({ children, className = '' }) {
  const ref = useRef(null);
  const [spot, setSpot] = useState({ x: -200, y: -200, active: false });

  const handleMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={`skill-spot-card ${className}`}
      style={{
        '--spot-x': `${spot.x}px`,
        '--spot-y': `${spot.y}px`,
        '--spot-opacity': spot.active ? 1 : 0,
      }}
    >
      <div className="skill-spot-glow" aria-hidden="true" />
      <div className="skill-spot-inner">{children}</div>
    </div>
  );
}

export function SkillsShowcase() {
  const [activeCat, setActiveCat] = useState('All');
  const [query, setQuery] = useState('');
  const [orbitPaused, setOrbitPaused] = useState(false);
  const [selectedNode, setSelectedNode] = useState(null);

  const skillGroups = useMemo(
    () =>
      Object.entries(resumeData.skills).map(([group, raw]) => ({
        group,
        short: SHORT_LABELS[group] || group,
        level: LEVEL_MAP[group] || 85,
        items: raw.split(',').map((s) => s.trim()).filter(Boolean),
      })),
    []
  );

  const totalSkillsCount = useMemo(
    () => skillGroups.reduce((acc, g) => acc + g.items.length, 0),
    [skillGroups]
  );

  const q = query.trim().toLowerCase();
  const visibleGroups = useMemo(() => {
    return skillGroups
      .filter((g) => activeCat === 'All' || g.group === activeCat)
      .map((g) => ({
        ...g,
        items: q ? g.items.filter((item) => item.toLowerCase().includes(q) || g.group.toLowerCase().includes(q)) : g.items,
      }))
      .filter((g) => g.items.length > 0);
  }, [skillGroups, activeCat, q]);

  const visibleCount = useMemo(
    () => visibleGroups.reduce((acc, g) => acc + g.items.length, 0),
    [visibleGroups]
  );

  const handleOrbitClick = (node) => {
    setSelectedNode(node);
    setActiveCat((prev) => (prev === node.cat ? 'All' : node.cat));
    setQuery('');
  };

  return (
    <div className="skills-showcase-block fade-in" style={{ '--fade-y': '28px' }} data-delay="120">
      {/* Header row */}
      <div className="skills-header-row">
        <div>
          <span className="services-extra-label" style={{ display: 'block', marginBottom: '6px' }}>
            Interactive Stack · {visibleCount} / {totalSkillsCount} Skills
          </span>
          <h3 className="skills-block-title hero-heading">Technical Skills</h3>
        </div>

        {/* Live Search Box */}
        <div className="skills-search-wrap">
          <Search size={15} className="skills-search-icon" aria-hidden="true" />
          <input
            id="skills-search"
            name="skillsSearch"
            type="text"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Fabric, RAG, Delta, Python..."
            className="skills-search-input"
            aria-label="Filter technical skills"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="skills-search-clear"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* CRAZY INTERACTIVE CENTERPIECE: Live Concentric Orbital Skill Radar */}
      <div
        className="skill-orbit-stage"
        onMouseEnter={() => setOrbitPaused(true)}
        onMouseLeave={() => setOrbitPaused(false)}
      >
        <div className="skill-orbit-bg-glow" aria-hidden="true" />

        {/* Pulsing Center Core */}
        <motion.button
          type="button"
          onClick={() => {
            setActiveCat('All');
            setSelectedNode(null);
            setQuery('');
          }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="skill-orbit-core"
          title="Reset filter to show all skills"
        >
          <span className="skill-orbit-core-pulse" aria-hidden="true" />
          <span className="skill-orbit-core-top">CORE</span>
          <span className="skill-orbit-core-main">DATA &amp; AI</span>
        </motion.button>

        {/* 3 Rotating Concentric Rings */}
        {ORBIT_RINGS.map((ring, rIdx) => (
          <div
            key={`ring-${rIdx}`}
            className={`skill-orbit-ring ${orbitPaused ? 'is-paused' : ''} ${ring.reverse ? 'is-reverse' : ''}`}
            style={{
              width: `${ring.radius * 2}px`,
              height: `${ring.radius * 2}px`,
              animationDuration: `${ring.duration}s`,
            }}
          >
            {ring.nodes.map((node, nIdx) => {
              const angle = (nIdx / ring.nodes.length) * 360;
              const isSelected = activeCat === node.cat || selectedNode?.label === node.label;
              return (
                <div
                  key={node.label}
                  className="skill-orbit-spoke"
                  style={{
                    transform: `rotate(${angle}deg) translate(${ring.radius}px) rotate(-${angle}deg)`,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleOrbitClick(node)}
                    className={`skill-orbit-node ${orbitPaused ? 'is-paused' : ''} ${ring.reverse ? 'is-reverse' : ''} ${isSelected ? 'is-active' : ''}`}
                    style={{ animationDuration: `${ring.duration}s` }}
                  >
                    {node.label}
                  </button>
                </div>
              );
            })}
          </div>
        ))}

        {/* Floating live HUD caption */}
        <div className="skill-orbit-hud">
          <span>
            {selectedNode
              ? `Filtered: ${selectedNode.label} → ${SHORT_LABELS[selectedNode.cat]}`
              : orbitPaused
                ? 'Orbit Paused · Click any node to filter'
                : 'Hover to pause · Click any orbiting skill'}
          </span>
        </div>
      </div>

      {/* Sliding layoutId Category Filter Pills */}
      <div className="skills-filter-bar" role="tablist" aria-label="Skill categories">
        {[{ group: 'All', short: 'All Skills' }, ...skillGroups].map((item) => {
          const isActive = activeCat === item.group;
          return (
            <button
              key={item.group}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveCat(item.group);
                setSelectedNode(null);
              }}
              className={`skills-filter-pill ${isActive ? 'is-active' : ''}`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeSkillTabPill"
                  className="skills-filter-active-bg"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{item.short}</span>
            </button>
          );
        })}
      </div>

      {/* Spotlight Bento Grid of Skill Groups */}
      <motion.div layout className="skills-bento-grid">
        <AnimatePresence mode="popLayout">
          {visibleGroups.map((g, gIdx) => (
            <motion.div
              key={g.group}
              layout
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -12 }}
              transition={{ duration: 0.3, delay: gIdx * 0.03, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard>
                <div className="skill-card-head">
                  <div>
                    <span className="skill-card-index">0{gIdx + 1}</span>
                    <h4 className="skill-card-title">{g.group}</h4>
                  </div>
                  <span className="skill-card-pct">{g.level}%</span>
                </div>

                {/* Animated proficiency bar with shimmer */}
                <div className="skill-bar-track">
                  <motion.div
                    className="skill-bar-fill"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: g.level / 100 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.9, delay: 0.1 + gIdx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>

                {/* Interactive Skill Chips */}
                <div className="skill-chips-wrap">
                  {g.items.map((item) => {
                    const hit = q && item.toLowerCase().includes(q);
                    return (
                      <motion.span
                        key={item}
                        whileHover={{ y: -2, scale: 1.05 }}
                        transition={{ duration: 0.15 }}
                        className={`skill-chip ${hit ? 'is-hit' : ''}`}
                      >
                        {item}
                      </motion.span>
                    );
                  })}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {visibleGroups.length === 0 && (
        <div className="skills-empty">
          No skills matched &ldquo;{query}&rdquo;.{' '}
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCat('All');
            }}
            className="underline text-[#D7E2EA]"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
