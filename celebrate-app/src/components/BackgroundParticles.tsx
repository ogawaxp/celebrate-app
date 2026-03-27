'use client';

import { useEffect, useRef } from 'react';

const DUST_COLORS = [
  'rgba(212, 82, 26, 0.7)',
  'rgba(201, 168, 76, 0.8)',
  'rgba(232, 208, 138, 0.6)',
  'rgba(196, 180, 167, 0.5)',
  'rgba(212, 82, 26, 0.4)',
];

export default function LuxuryBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create floating dust particles
    for (let i = 0; i < 22; i++) {
      const el = document.createElement('div');
      const size = Math.random() * 4 + 1.5;
      const color = DUST_COLORS[Math.floor(Math.random() * DUST_COLORS.length)];
      el.className = 'dust';
      el.style.cssText = `
        left: ${Math.random() * 100}%;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        animation-duration: ${Math.random() * 18 + 12}s;
        animation-delay: ${Math.random() * -20}s;
        filter: blur(${size > 4 ? 0.5 : 0}px);
      `;
      container.appendChild(el);
    }

    return () => {
      while (container.firstChild) container.removeChild(container.firstChild);
    };
  }, []);

  return (
    <div className="bg-luxury" ref={containerRef}>
      {/* Deep warm gradient orbs */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 70% 50% at 15% 20%, rgba(212,82,26,0.12) 0%, transparent 70%),
            radial-gradient(ellipse 55% 60% at 85% 75%, rgba(201,168,76,0.08) 0%, transparent 65%),
            radial-gradient(ellipse 80% 40% at 50% 100%, rgba(60,28,16,0.5) 0%, transparent 60%)
          `,
        }}
      />
      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 90% 90% at 50% 50%, transparent 40%, rgba(10,6,3,0.72) 100%)',
        }}
      />
    </div>
  );
}
