// components/ui/AmbientBackground.jsx
// Ultra-smooth 60-90-120 FPS interactive neural data mesh + aurora radial glows + click shockwaves
// Optimized with squared-distance checks (zero Math.hypot in inner loop) & zero GPU blur repaints.
import { useEffect, useRef } from 'react';

export function AmbientBackground() {
  const canvasRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let docScrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      docScrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };
    resize();

    const isMobile = width < 768;
    const nodeCount = isMobile ? 28 : 58;
    const linkDist = isMobile ? 115 : 152;
    const linkDistSq = linkDist * linkDist;
    const mouseRadius = isMobile ? 120 : 195;
    const mouseRadiusSq = mouseRadius * mouseRadius;

    const COLORS = [
      'rgba(187, 204, 215, 0.72)',
      'rgba(182, 0, 168, 0.78)',
      'rgba(118, 33, 176, 0.78)',
      'rgba(190, 76, 0, 0.65)',
    ];

    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: 1.2 + Math.random() * 1.8,
      color: COLORS[i % 4 === 0 ? 1 : i % 5 === 0 ? 2 : i % 9 === 0 ? 3 : 0],
      phase: Math.random() * Math.PI * 2,
      boost: 0,
    }));

    const ripples = [];
    const mouse = { x: -9999, y: -9999, active: false };
    let scrollY = window.scrollY;
    const screenX = new Float32Array(nodeCount);
    const screenY = new Float32Array(nodeCount);

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onMouseLeave = () => {
      mouse.active = false;
    };
    const onClick = (e) => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 0, maxR: isMobile ? 220 : 340, alpha: 0.7 });
      if (ripples.length > 4) ripples.shift();
    };
    const onScroll = () => {
      scrollY = window.scrollY;
      if (progressRef.current) {
        const pct = Math.max(0, Math.min(1, scrollY / docScrollable));
        progressRef.current.style.transform = `scaleX(${pct})`;
      }
    };

    const refreshDocHeight = () => {
      docScrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      onScroll();
    };

    let rafId = null;
    let running = true;
    let lastTime = performance.now();

    const tick = (now) => {
      if (!running) return;
      // Frame-rate independent delta so speed stays identical on 60Hz, 90Hz, 120Hz & 144Hz monitors!
      const dt = Math.min(2.5, (now - lastTime) / 16.6667);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      const t = now * 0.001;
      const scrollDrift = (scrollY * 0.04) % height;

      // Update & draw expanding click sonar shockwaves
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.r += 5.5 * dt;
        rp.alpha = Math.max(0, 0.65 * (1 - rp.r / rp.maxR));
        if (rp.r >= rp.maxR) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(182, 0, 168, ${rp.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // Move nodes & cache screen coordinates
      for (let i = 0; i < nodeCount; i += 1) {
        const n = nodes[i];
        n.x += n.vx * dt;
        n.y += n.vy * dt;

        if (n.x < -20) n.x = width + 20;
        else if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        else if (n.y > height + 20) n.y = -20;

        if (n.boost > 0) n.boost = Math.max(0, n.boost - 0.025 * dt);

        const sx = n.x;
        const sy = ((n.y - scrollDrift) % height + height) % height;
        screenX[i] = sx;
        screenY[i] = sy;

        // Check ripple wave energy
        for (let r = 0; r < ripples.length; r += 1) {
          const rp = ripples[r];
          const dx = sx - rp.x;
          const dy = sy - rp.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (Math.abs(d - rp.r) < 28) n.boost = 1;
        }

        // Cursor magnetic boost (fast squared distance)
        if (mouse.active) {
          const dx = mouse.x - sx;
          const dy = mouse.y - sy;
          const dSq = dx * dx + dy * dy;
          if (dSq < mouseRadiusSq && dSq > 1) {
            const d = Math.sqrt(dSq);
            const pull = (1 - d / mouseRadius) * 0.65 * dt;
            n.x += (dx / d) * pull * 0.4;
            n.y += (dy / d) * pull * 0.4;
            n.boost = Math.max(n.boost, (1 - d / mouseRadius) * 0.85);
          }
        }
      }

      // Draw neural synapses (fast squared distance -> ~4x faster than hypot)
      ctx.lineWidth = 0.75;
      for (let i = 0; i < nodeCount; i += 1) {
        const x1 = screenX[i];
        const y1 = screenY[i];
        const b1 = nodes[i].boost;

        for (let j = i + 1; j < nodeCount; j += 1) {
          const dx = x1 - screenX[j];
          const dy = y1 - screenY[j];
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const dist = Math.sqrt(dSq);
            const energy = b1 > nodes[j].boost ? b1 : nodes[j].boost;
            const alpha = (1 - dist / linkDist) * (0.14 + energy * 0.34);
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(screenX[j], screenY[j]);
            ctx.strokeStyle =
              energy > 0.25
                ? `rgba(182, 0, 168, ${alpha})`
                : `rgba(187, 204, 215, ${alpha})`;
            ctx.stroke();
          }
        }

        if (mouse.active) {
          const mdx = mouse.x - x1;
          const mdy = mouse.y - y1;
          const mdSq = mdx * mdx + mdy * mdy;
          if (mdSq < mouseRadiusSq) {
            const alpha = (1 - Math.sqrt(mdSq) / mouseRadius) * 0.44;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(187, 204, 215, ${alpha})`;
            ctx.stroke();
          }
        }
      }

      // Draw glowing nodes
      for (let i = 0; i < nodeCount; i += 1) {
        const n = nodes[i];
        const pulse = 0.78 + Math.sin(t * 2 + n.phase) * 0.22;
        const radius = n.r * (pulse + n.boost * 1.1);

        ctx.beginPath();
        ctx.arc(screenX[i], screenY[i], radius, 0, Math.PI * 2);
        ctx.fillStyle = n.boost > 0.25 ? '#FFFFFF' : n.color;
        ctx.fill();

        if (n.boost > 0.22) {
          ctx.beginPath();
          ctx.arc(screenX[i], screenY[i], radius * 2.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(182, 0, 168, ${n.boost * 0.16})`;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        if (rafId !== null) window.cancelAnimationFrame(rafId);
      } else {
        running = true;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const ro = new ResizeObserver(refreshDocHeight);
    ro.observe(document.body);

    onScroll();
    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('click', onClick, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      ro.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <>
      <div className="ambient-scroll-bar" aria-hidden="true">
        <div ref={progressRef} className="ambient-scroll-fill" />
      </div>

      <div className="ambient-bg-root" aria-hidden="true">
        <div className="ambient-orb orb-1" />
        <div className="ambient-orb orb-2" />
        <div className="ambient-orb orb-3" />
        <div className="ambient-grid-drift" />
        <canvas ref={canvasRef} className="ambient-canvas" />
        <div className="ambient-grain" />
      </div>
    </>
  );
}
