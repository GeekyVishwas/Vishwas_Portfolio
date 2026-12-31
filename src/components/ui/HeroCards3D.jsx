// components/ui/HeroCards3D.jsx
// Lazy-loaded Three.js hero featuring a sculptural fan of 5 thin glass cards
// showcasing Vishwas's real work (zero stock images).
// Fixed: removed transmission (caused dark artifacts on alpha canvas), fixed z-fighting on front face,
// adjusted camera distance to frame all 5 cards cleanly with zero clipping on desktop & mobile.
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { heroCards } from '../../data/projects';
import { HeroCardsFallback } from './HeroCardsFallback';

function canUseWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

function createRoundedRectShape(width, height, radius) {
  const s = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  s.moveTo(x + radius, y);
  s.lineTo(x + width - radius, y);
  s.quadraticCurveTo(x + width, y, x + width, y + radius);
  s.lineTo(x + width, y + height - radius);
  s.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  s.lineTo(x + radius, y + height);
  s.quadraticCurveTo(x, y + height, x, y + height - radius);
  s.lineTo(x, y + radius);
  s.quadraticCurveTo(x, y, x + radius, y);
  return s;
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currY = y;
  for (let i = 0; i < words.length; i += 1) {
    const testLine = line + words[i] + ' ';
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currY);
      line = words[i] + ' ';
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) ctx.fillText(line.trim(), x, currY);
}

// Compact crisp 512x640 texture generated directly from real project data
function buildCardTexture(card, index, isDark) {
  const W = 512;
  const H = 640;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Rounded frosted dark silver-obsidian glass backing
  drawRoundedRectPath(ctx, 0, 0, W, H, 32);
  ctx.fillStyle = '#121318';
  ctx.fill();

  // Subtle magenta-violet specular streak matching ContactButton palette
  ctx.save();
  drawRoundedRectPath(ctx, 0, 0, W, H, 32);
  ctx.clip();
  const sheen = ctx.createLinearGradient(0, 0, W, H);
  sheen.addColorStop(0, 'rgba(187, 204, 215, 0.14)');
  sheen.addColorStop(0.55, 'rgba(118, 33, 176, 0.16)');
  sheen.addColorStop(1, 'rgba(190, 76, 0, 0.10)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  // Inner hairline frame
  drawRoundedRectPath(ctx, 22, 22, W - 44, H - 44, 20);
  ctx.strokeStyle = 'rgba(215, 226, 234, 0.18)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Minimal geometric data motif (bars)
  const bars = 6;
  for (let b = 0; b < bars; b += 1) {
    const bh = 36 + ((b * 27 + index * 21) % 72);
    ctx.fillStyle =
      b === bars - 1
        ? '#B600A8'
        : 'rgba(215, 226, 234, 0.18)';
    ctx.fillRect(54 + b * 32, 232 - bh, 18, bh);
  }

  // Eyebrow label
  ctx.font = '700 20px Kanit, Inter, sans-serif';
  ctx.fillStyle = '#BBCCD7';
  ctx.fillText(card.eyebrow.toUpperCase(), 54, 82);

  // Index tag
  ctx.font = '600 18px Kanit, Inter, sans-serif';
  ctx.fillStyle = '#646973';
  const tagWidth = ctx.measureText(card.tag).width;
  ctx.fillText(card.tag, W - 54 - tagWidth, 82);

  // Divider line
  ctx.fillStyle = 'rgba(215, 226, 234, 0.14)';
  ctx.fillRect(54, 282, W - 108, 2);

  // Metric headline
  ctx.font = '900 68px Kanit, Inter, sans-serif';
  ctx.fillStyle = '#D7E2EA';
  ctx.fillText(card.metric, 54, 378);

  // Title
  ctx.font = '700 32px Kanit, Inter, sans-serif';
  ctx.fillStyle = '#D7E2EA';
  ctx.fillText(card.title, 54, 438);

  // Description
  ctx.font = '300 23px Kanit, Inter, sans-serif';
  ctx.fillStyle = '#BBCCD7';
  drawWrappedText(ctx, card.sub, 54, 488, W - 108, 32);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function createStudioEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const panelGeo = new THREE.PlaneGeometry(10, 10);

  const makePanel = (color, pos, lookAt) => {
    const mat = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(panelGeo, mat);
    mesh.position.set(...pos);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
  };

  makePanel(0xffffff, [0, 6, 5], [0, 0, 0]);
  makePanel(0xd4d1ff, [-6, 2, 4], [0, 0, 0]);
  makePanel(0xb5b1ea, [6, -1, 4], [0, 0, 0]);
  makePanel(0x282a3e, [0, -6, 0], [0, 0, 0]);

  const envRT = pmrem.fromScene(envScene, 0.04);
  panelGeo.dispose();
  envScene.children.forEach((child) => child.material?.dispose());
  pmrem.dispose();
  return envRT;
}

export default function HeroCards3D({ isDark = true }) {
  const containerRef = useRef(null);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !canUseWebGL()) {
      setSupported(false);
      return undefined;
    }

    const container = containerRef.current;
    if (!container) return undefined;

    const getCameraZ = (aspect) => (aspect < 0.9 ? 10.6 : aspect < 1.15 ? 9.6 : 8.8);

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 460;
    const aspect = width / Math.max(1, height);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, aspect, 0.1, 40);
    camera.position.set(0, 0.05, getCameraZ(aspect));

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const envRT = createStudioEnv(renderer);
    scene.environment = envRT.texture;

    scene.add(new THREE.AmbientLight(0xffffff, 0.72));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x8e87ff, 1.25);
    rimLight.position.set(-5, 2, -1);
    scene.add(rimLight);

    const fanGroup = new THREE.Group();
    fanGroup.rotation.set(0.05, -0.16, 0);
    scene.add(fanGroup);

    const cardW = 1.72;
    const cardH = 2.16;
    const cardRadius = 0.11;
    const cardDepth = 0.04;
    const bevelThickness = 0.012;

    const shape = createRoundedRectShape(cardW, cardH, cardRadius);
    const slabGeo = new THREE.ExtrudeGeometry(shape, {
      depth: cardDepth,
      bevelEnabled: true,
      bevelThickness,
      bevelSize: 0.012,
      bevelSegments: 3,
      curveSegments: 10,
    });
    slabGeo.center();

    // Exact front Z face of the centered extruded slab + clear offset to prevent any z-fighting
    const frontZ = cardDepth / 2 + bevelThickness + 0.012;

    const edgeGeo = new THREE.EdgesGeometry(slabGeo, 24);
    const faceShape = createRoundedRectShape(cardW - 0.04, cardH - 0.04, cardRadius - 0.02);
    const faceGeo = new THREE.ShapeGeometry(faceShape, 10);
    const posAttr = faceGeo.attributes.position;
    const uvAttr = faceGeo.attributes.uv;
    for (let i = 0; i < posAttr.count; i += 1) {
      const u = (posAttr.getX(i) + (cardW - 0.04) / 2) / (cardW - 0.04);
      const v = (posAttr.getY(i) + (cardH - 0.04) / 2) / (cardH - 0.04);
      uvAttr.setXY(i, u, v);
    }
    uvAttr.needsUpdate = true;

    // Clean crisp glass slab (no transmission pass -> zero black artifacts on transparent canvas)
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0x252840 : 0xe9e8f6,
      metalness: 0.1,
      roughness: 0.16,
      transparent: true,
      opacity: isDark ? 0.82 : 0.88,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.95,
      envMapIntensity: 1.3,
    });

    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xbbccd7,
      transparent: true,
      opacity: 0.42,
    });

    const textures = [];
    const faceMats = [];
    const cardMeshes = [];

    const total = heroCards.length;
    const center = (total - 1) / 2;

    heroCards.forEach((card, i) => {
      const offset = i - center;
      const cardGroup = new THREE.Group();

      cardGroup.add(new THREE.Mesh(slabGeo, glassMat));
      cardGroup.add(new THREE.LineSegments(edgeGeo, edgeMat));

      const tex = buildCardTexture(card, i, isDark);
      textures.push(tex);
      const faceMat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: false,
      });
      faceMats.push(faceMat);

      const frontFace = new THREE.Mesh(faceGeo, faceMat);
      frontFace.position.z = frontZ;
      cardGroup.add(frontFace);

      // Well-balanced sculptural fan spacing
      const x = offset * 0.52;
      const y = -Math.abs(offset) * 0.12;
      const z = -Math.abs(offset) * 0.34 + (i === Math.floor(center) ? 0.22 : 0);
      const rotZ = -offset * 0.13;
      const rotY = offset * 0.07;

      cardGroup.position.set(x, y, z);
      cardGroup.rotation.set(0, rotY, rotZ);
      cardGroup.userData = { baseY: y, baseRotZ: rotZ };

      fanGroup.add(cardGroup);
      cardMeshes.push(cardGroup);
    });

    const targetRot = { x: 0.05, y: -0.16 };
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      targetRot.y = -0.14 + nx * 0.22;
      targetRot.x = 0.04 + ny * 0.12;
    };
    const onPointerLeave = () => {
      targetRot.x = 0.05;
      targetRot.y = -0.16;
    };
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 460;
      const a = w / Math.max(1, h);
      camera.aspect = a;
      camera.position.z = getCameraZ(a);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let isVisible = true;
    let rafId = null;
    const clock = new THREE.Clock();

    const renderLoop = () => {
      if (!isVisible) {
        rafId = null;
        return;
      }
      const t = clock.getElapsedTime();

      fanGroup.rotation.x += (targetRot.x - fanGroup.rotation.x) * 0.06;
      fanGroup.rotation.y += (targetRot.y - fanGroup.rotation.y) * 0.06;

      cardMeshes.forEach((group, idx) => {
        const { baseY, baseRotZ } = group.userData;
        group.position.y = baseY + Math.sin(t * 0.85 + idx * 0.7) * 0.035;
        group.rotation.z = baseRotZ + Math.sin(t * 0.6 + idx * 0.5) * 0.009;
      });

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderLoop);
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && rafId === null) {
          clock.getDelta();
          rafId = window.requestAnimationFrame(renderLoop);
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    renderLoop();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);

      slabGeo.dispose();
      edgeGeo.dispose();
      faceGeo.dispose();
      glassMat.dispose();
      edgeMat.dispose();
      faceMats.forEach((m) => m.dispose());
      textures.forEach((tex) => tex.dispose());
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isDark]);

  if (!supported) {
    return <HeroCardsFallback />;
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-[360px] sm:h-[420px] lg:h-[480px] cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D showcase of Vishwas Gupta's engineering projects"
    />
  );
}
