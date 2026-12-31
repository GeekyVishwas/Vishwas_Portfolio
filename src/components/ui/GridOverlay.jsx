// components/ui/GridOverlay.jsx — Development-only 12/4-column grid overlay toggled with "G"
import { useEffect, useState } from 'react';

export function GridOverlay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!import.meta.env.DEV) return undefined;

    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'g' || e.key === 'G') {
        setVisible((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (!import.meta.env.DEV || !visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] pointer-events-none"
      aria-hidden="true"
    >
      <div className="site-grid h-full">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`${i >= 4 ? 'hidden md:block' : 'block'} h-full`}
            style={{
              backgroundColor: 'rgba(123, 115, 255, 0.09)',
              borderInline: '1px solid rgba(123, 115, 255, 0.25)',
            }}
          />
        ))}
      </div>
      <div
        className="fixed bottom-4 left-4 px-2 py-1 rounded text-xs font-medium"
        style={{
          backgroundColor: 'var(--color-accent-btn)',
          color: '#FFFFFF',
        }}
      >
        Grid Overlay ON (press G to toggle)
      </div>
    </div>
  );
}
