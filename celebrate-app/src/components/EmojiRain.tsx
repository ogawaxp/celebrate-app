'use client';

import { useEffect } from 'react';

/* Emoji pool — mix of celebratory symbols */
const EMOJIS = [
  '🎉', '🎊', '🏆', '🥇', '🎖️', '🌟', '✨', '💫', '⭐',
  '🎀', '👑', '🌸', '💐', '🌺', '🎗️', '🥂', '🎇', '🎆',
];

interface EmojiParticle {
  emoji: string;
  x: number;         // vw %
  size: number;      // rem
  duration: number;  // s
  delay: number;     // s
  rotation: number;  // deg end
  swayRange: number; // px
}

function createParticles(count: number): EmojiParticle[] {
  return Array.from({ length: count }, () => ({
    emoji:     EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    x:         Math.random() * 98,
    size:      Math.random() * 1.8 + 1.2,
    duration:  Math.random() * 2.5 + 2.0,
    delay:     Math.random() * 1.5,
    rotation:  (Math.random() - 0.5) * 720,
    swayRange: (Math.random() - 0.5) * 80,
  }));
}

interface Props {
  /** Called when the rain animation finishes so parent can unmount */
  onDone?: () => void;
  /** Total duration of the whole rain phase in ms */
  totalMs?: number;
}

export default function EmojiRain({ onDone, totalMs = 3800 }: Props) {
  const particles = createParticles(52);

  useEffect(() => {
    const id = setTimeout(() => onDone?.(), totalMs);
    return () => clearTimeout(id);
  }, [onDone, totalMs]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 999,
        overflow: 'hidden',
      }}
    >
      {particles.map((p, i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            top: '-6rem',
            left: `${p.x}vw`,
            fontSize: `${p.size}rem`,
            lineHeight: 1,
            userSelect: 'none',
            animation: `emojiDrop ${p.duration}s cubic-bezier(0.25,0.46,0.45,0.94) ${p.delay}s both`,
            /* Pass sway and rotation as CSS vars */
            ['--sway' as string]: `${p.swayRange}px`,
            ['--rot'  as string]: `${p.rotation}deg`,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
