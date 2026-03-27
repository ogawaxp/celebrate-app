'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import confetti from 'canvas-confetti';
import type { MessageAnalysis } from '@/lib/analyzeMessage';
import EmojiRain from '@/components/EmojiRain';

interface Props {
  recipientName: string;
  message:       string;
  analysis:      MessageAnalysis;
  onClose:       () => void;
}

function getJapaneseDate() {
  const d = new Date();
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

/* ─── Corner ornament ────────────────────────── */
function CornerOrnament({ rotate = 0, accentRgb }: { rotate?: number; accentRgb: string }) {
  const c  = `rgba(${accentRgb},`;
  const c2 = `rgba(201,168,76,`;
  return (
    <svg viewBox="0 0 56 56" width="52" height="52" style={{ transform: `rotate(${rotate}deg)` }} aria-hidden="true">
      <line x1="4" y1="4"  x2="28" y2="4"  stroke={`${c2}0.65)`} strokeWidth="1.2" />
      <line x1="4" y1="4"  x2="4"  y2="28" stroke={`${c2}0.65)`} strokeWidth="1.2" />
      <line x1="8" y1="8"  x2="22" y2="8"  stroke={`${c2}0.30)`} strokeWidth="0.6" />
      <line x1="8" y1="8"  x2="8"  y2="22" stroke={`${c2}0.30)`} strokeWidth="0.6" />
      <rect x="1" y="1" width="5" height="5" fill={`${c}0.80)`} transform="rotate(45 3.5 3.5)" />
      <circle cx="3.5" cy="3.5" r="1.2" fill={`${c2}1)`} />
      <circle cx="14" cy="4"  r="0.8" fill={`${c2}0.50)`} />
      <circle cx="22" cy="4"  r="0.8" fill={`${c2}0.30)`} />
      <circle cx="4"  cy="14" r="0.8" fill={`${c2}0.50)`} />
      <circle cx="4"  cy="22" r="0.8" fill={`${c2}0.30)`} />
    </svg>
  );
}

/* ─── Themed H-seal ──────────────────────────── */
function ThemedSeal({ from, to }: { from: string; to: string }) {
  return (
    <svg viewBox="0 0 110 110" className="w-full h-full" role="img" aria-label="Award seal">
      <defs>
        <radialGradient id="sg2" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor={from} stopOpacity="0.95" />
          <stop offset="70%"  stopColor={to}   stopOpacity="0.92" />
          <stop offset="100%" stopColor={to}   stopOpacity="0.88" />
        </radialGradient>
        <radialGradient id="ss2" cx="35%" cy="30%" r="50%">
          <stop offset="0%"   stopColor="rgba(255,255,255,0.30)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)"    />
        </radialGradient>
      </defs>
      <circle cx="55" cy="55" r="52" fill="url(#sg2)" />
      <circle cx="55" cy="55" r="52" fill="url(#ss2)" />
      <circle cx="55" cy="55" r="52" fill="none" stroke="rgba(201,168,76,0.8)" strokeWidth="1.5" />
      <circle cx="55" cy="55" r="45" fill="none" stroke="rgba(255,220,160,0.5)" strokeWidth="0.8" strokeDasharray="3.5 3" />
      {Array.from({ length: 18 }).map((_, i) => {
        const a = (i * 360) / 18, rad = (a * Math.PI) / 180;
        return <line key={i}
          x1={55+46*Math.cos(rad)} y1={55+46*Math.sin(rad)}
          x2={55+38*Math.cos(rad)} y2={55+38*Math.sin(rad)}
          stroke="rgba(255,220,160,0.5)" strokeWidth="0.7" />;
      })}
      <text x="55" y="50" textAnchor="middle" dominantBaseline="middle"
        fontSize="30" fontWeight="700" fill="rgba(255,245,225,0.96)"
        fontFamily="'Playfair Display', serif">H</text>
      <path id="ab2" d="M 18,65 A 37,37 0 0,0 92,65" fill="none" />
      <text fontSize="6" fontWeight="600" fill="rgba(255,240,200,0.88)"
        fontFamily="'Cormorant Garamond', serif" letterSpacing="2">
        <textPath href="#ab2" startOffset="50%" textAnchor="middle">EXCELLENCE · AWARD</textPath>
      </text>
    </svg>
  );
}

/* ─── Fleur divider ──────────────────────────── */
function FleurDivider({ accentRgb }: { accentRgb: string }) {
  return (
    <div className="flex items-center justify-center gap-4 my-1" aria-hidden="true">
      <div className="flex-1" style={{ height:'1px', background:`linear-gradient(to right,transparent,rgba(201,168,76,0.55))` }} />
      <svg viewBox="0 0 40 18" width="40" height="18">
        <rect x="16" y="5" width="8" height="8" fill={`rgba(${accentRgb},0.65)`} transform="rotate(45 20 9)" />
        <rect x="17.5" y="6.5" width="5" height="5" fill="rgba(201,168,76,0.5)" transform="rotate(45 20 9)" />
        <circle cx="6"  cy="9" r="1.5" fill="rgba(201,168,76,0.5)" />
        <circle cx="34" cy="9" r="1.5" fill="rgba(201,168,76,0.5)" />
        <circle cx="1"  cy="9" r="1"   fill="rgba(201,168,76,0.3)" />
        <circle cx="39" cy="9" r="1"   fill="rgba(201,168,76,0.3)" />
      </svg>
      <div className="flex-1" style={{ height:'1px', background:`linear-gradient(to left,transparent,rgba(201,168,76,0.55))` }} />
    </div>
  );
}

/* ─── Epithet badge ──────────────────────────── */
function EpithetBadge({ epithet, epithetEn, accentRgb }: { epithet:string; epithetEn:string; accentRgb:string }) {
  return (
    <div className="epithet-badge"
      style={{ '--accent':`rgba(${accentRgb},1)`, '--accent-bg':`rgba(${accentRgb},0.08)`, '--accent-border':`rgba(${accentRgb},0.30)` } as React.CSSProperties}>
      <div style={{ height:'0.5px', background:`linear-gradient(to right,transparent,rgba(${accentRgb},0.5),transparent)`, marginBottom:'6px' }} />
      <p className="epithet-en">{epithetEn}</p>
      <p className="epithet-ja">{epithet}</p>
      <div style={{ height:'0.5px', background:`linear-gradient(to right,transparent,rgba(${accentRgb},0.5),transparent)`, marginTop:'6px' }} />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   MAIN MODAL
   ══════════════════════════════════════════════════════════════ */
export default function CertificateModal({ recipientName, message, analysis, onClose }: Props) {
  const firedRef        = useRef(false);
  const cardRef         = useRef<HTMLDivElement>(null);
  const [showEmoji, setShowEmoji]       = useState(false);
  const [downloading, setDownloading]   = useState(false);
  const [toast, setToast]               = useState<{ msg: string; ok: boolean } | null>(null);

  const showToast = (msg: string, ok: boolean) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3500);
  };
  const date = getJapaneseDate();
  const { bandGradient, sealFrom, sealTo, accentRgb, confettiColors, epithet, epithetEn, toneLabel } = analysis;

  /* ── Mega confetti + emoji rain on mount ─── */
  useEffect(() => {
    if (firedRef.current) return;
    firedRef.current = true;

    // Burst 1 — centre explode
    const fire = (ratio: number, opts: confetti.Options) =>
      confetti({ origin: { x: 0.5, y: 0.48 }, particleCount: Math.floor(240 * ratio), ...opts });

    // Burst 2 — cannons from sides
    const cannon = (x: number, angle: number, colors: string[]) =>
      confetti({ particleCount: 80, angle, spread: 55, startVelocity: 62, origin: { x, y: 0.6 }, colors, decay: 0.88 });

    setTimeout(() => {
      // Phase 1: centre mega burst
      fire(0.30, { spread: 28, startVelocity: 72, colors: confettiColors });
      fire(0.24, { spread: 70, colors: confettiColors });
      fire(0.32, { spread: 110, decay: 0.90, scalar: 0.85, colors: confettiColors });
      fire(0.12, { spread: 140, startVelocity: 30, decay: 0.93, colors: confettiColors });
      fire(0.08, { spread: 130, startVelocity: 55, scalar: 1.2, colors: confettiColors });

      // Phase 2: side cannons (100ms later)
      setTimeout(() => {
        cannon(0.08, 60,  confettiColors);
        cannon(0.92, 120, confettiColors);
      }, 100);

      // Phase 3: second centre burst (300ms later)
      setTimeout(() => {
        fire(0.18, { spread: 55,  startVelocity: 58, colors: confettiColors });
        fire(0.12, { spread: 100, startVelocity: 42, decay: 0.92, colors: confettiColors });
      }, 300);

      // Phase 4: final top shower (600ms later)
      setTimeout(() => {
        confetti({ particleCount: 120, startVelocity: 30, spread: 360, origin: { x: 0.35, y: 0.1 }, colors: confettiColors, decay: 0.92 });
        confetti({ particleCount: 120, startVelocity: 30, spread: 360, origin: { x: 0.65, y: 0.1 }, colors: confettiColors, decay: 0.92 });
      }, 600);

      // Emoji rain starts simultaneously
      setShowEmoji(true);
    }, 200);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── Keyboard / backdrop close ──────────── */
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', fn);
    return () => document.removeEventListener('keydown', fn);
  }, [onClose]);

  const onBackdrop = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  }, [onClose]);

  /* ── Download as image ─────────────────── */
  const handleDownload = useCallback(async () => {
    const card = cardRef.current;
    if (!card || downloading) return;

    setDownloading(true);
    try {
      const { toPng } = await import('html-to-image');

      // Render twice: first call warms up font cache, second is the real capture
      await toPng(card, { cacheBust: true, pixelRatio: 2 });
      const dataUrl = await toPng(card, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#F5EDD8',
        style: { boxShadow: 'none', borderRadius: '12px' },
      });

      const safeRecipient = recipientName.replace(/[^\w\u3040-\u30FF\u4E00-\u9FFF]/g, '_');
      const safeDate      = date.replace(/年|月/g, '-').replace(/日/, '');
      const filename      = `celebrate_${safeRecipient}_${safeDate}.png`;

      const link    = document.createElement('a');
      link.href     = dataUrl;
      link.download = filename;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showToast('✅ 画像を保存しました！', true);
    } catch (err) {
      console.error('Download failed:', err);
      showToast('❌ 保存に失敗しました。もう一度お試しください。', false);
    } finally {
      setDownloading(false);
    }
  }, [recipientName, date, downloading]);

  return (
    <>
      {/* Emoji rain overlay */}
      {showEmoji && <EmojiRain onDone={() => setShowEmoji(false)} totalMs={4200} />}

      {/* Toast notification */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 9999,
            padding: '0.75rem 1.5rem',
            borderRadius: '9999px',
            background: toast.ok ? 'rgba(30,80,50,0.95)' : 'rgba(100,20,20,0.95)',
            color: '#fff',
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '0.95rem',
            letterSpacing: '0.06em',
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            backdropFilter: 'blur(8px)',
            animation: 'reveal 0.3s ease',
          }}
        >
          {toast.msg}
        </div>
      )}

      {/* Backdrop */}
      <div
        id="certificate-modal-backdrop"
        onClick={onBackdrop}
        role="dialog" aria-modal="true" aria-label="表彰状"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
        style={{ background:'rgba(10,6,3,0.88)', backdropFilter:'blur(14px) saturate(1.2)' }}
      >
        <div
          className="animate-modal-entrance w-full max-w-2xl"
          style={{
            animation:'modalEntrance 0.65s cubic-bezier(0.34,1.3,0.64,1) forwards',
            filter:`drop-shadow(0 0 60px rgba(${accentRgb},0.25))`,
          }}
        >
          {/* ── Certificate parchment card ── */}
          <div
            id="certificate-card"
            ref={cardRef}
            className="cert-card rounded-xl shadow-2xl"
            style={{ boxShadow:`0 30px 100px rgba(0,0,0,0.7), 0 0 0 1px rgba(${accentRgb},0.2), 0 0 80px rgba(${accentRgb},0.08)` }}
          >
            <div className="cert-texture" />

            {/* Corners */}
            <div className="corner-tl z-10"><CornerOrnament rotate={0}   accentRgb={accentRgb} /></div>
            <div className="corner-tr z-10"><CornerOrnament rotate={90}  accentRgb={accentRgb} /></div>
            <div className="corner-bl z-10"><CornerOrnament rotate={270} accentRgb={accentRgb} /></div>
            <div className="corner-br z-10"><CornerOrnament rotate={180} accentRgb={accentRgb} /></div>

            {/* Header band */}
            <div className="cert-band px-10 py-4 rounded-t-xl" style={{ background:bandGradient }}>
              <p className="text-center text-white tracking-[0.3em] uppercase"
                style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'0.72rem', fontStyle:'italic', opacity:0.92 }}>
                Maison Celebrate · Certificate of Excellence
              </p>
            </div>

            {/* Tone badge */}
            <div className="absolute top-[52px] right-4 z-20">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-white rounded-full"
                style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'0.6rem', letterSpacing:'0.18em', background:`rgba(${accentRgb},0.80)`, boxShadow:`0 2px 12px rgba(${accentRgb},0.4)` }}>
                <span className="w-1.5 h-1.5 rounded-full bg-white/70 inline-block" />
                {toneLabel}
              </span>
            </div>

            {/* Content */}
            <div className="relative z-10 px-10 md:px-16 py-8 text-center">

              <h2 className="mb-0 leading-tight"
                style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(2.2rem,6vw,3.4rem)', fontWeight:700, color:'#2C1A0A', letterSpacing:'0.18em' }}>
                表　彰　状
              </h2>

              <FleurDivider accentRgb={accentRgb} />

              <div className="mt-4 mb-1">
                <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'0.65rem', letterSpacing:'0.28em', textTransform:'uppercase', color:`rgba(${accentRgb},0.75)`, marginBottom:'0.75rem', fontStyle:'italic' }}>
                  Presented with Distinction to
                </p>

                {/* 二つ名 */}
                <EpithetBadge epithet={epithet} epithetEn={epithetEn} accentRgb={accentRgb} />

                {/* Name */}
                <p className="mt-2"
                  style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(1.9rem,5vw,2.8rem)', fontWeight:600, color:'#1C1008', letterSpacing:'0.03em', lineHeight:1.2 }}>
                  {recipientName}
                </p>
                <p style={{ fontFamily:"'Cormorant Garamond',serif", fontStyle:'italic', fontSize:'1rem', color:'rgba(138,123,110,0.8)', marginTop:'0.2rem', letterSpacing:'0.12em' }}>
                  — 殿 —
                </p>
              </div>

              <FleurDivider accentRgb={accentRgb} />

              {/* Message */}
              <div className="mt-5 mb-7 px-2 md:px-6">
                <p style={{ fontFamily:"'EB Garamond','Cormorant Garamond',serif", fontSize:'clamp(0.95rem,2.2vw,1.1rem)', fontWeight:400, color:'#3A2510', lineHeight:2, textAlign:'justify', letterSpacing:'0.04em' }}>
                  {message}
                </p>
              </div>

              {/* Footer */}
              <div className="flex items-end justify-between pt-5" style={{ borderTop:`1px solid rgba(${accentRgb},0.22)` }}>
                <div className="text-left">
                  <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'0.62rem', letterSpacing:'0.22em', textTransform:'uppercase', color:'rgba(138,123,110,0.6)', marginBottom:'0.3rem' }}>
                    Date d&apos;attribution
                  </p>
                  <p style={{ fontFamily:"'EB Garamond',serif", fontSize:'0.95rem', color:'#3A2510', letterSpacing:'0.06em' }}>
                    {date}
                  </p>
                </div>
                <div className="text-right">
                  <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'0.62rem', letterSpacing:'0.22em', textTransform:'uppercase', color:'rgba(138,123,110,0.6)', marginBottom:'0.5rem' }}>
                    Signature
                  </p>
                  <div style={{ width:'96px', height:'1px', background:'rgba(138,123,110,0.4)' }} />
                </div>
              </div>
            </div>

            {/* Seal */}
            <div className="animate-seal cert-seal absolute bottom-10 right-10 w-[82px] h-[82px] md:w-[96px] md:h-[96px]">
              <ThemedSeal from={sealFrom} to={sealTo} />
            </div>
          </div>

          {/* ── Action buttons ────────────── */}
          <div className="mt-5 flex flex-wrap gap-3 justify-center">

            {/* Download */}
            <button
              id="certificate-download-button"
              onClick={handleDownload}
              disabled={downloading}
              className={`btn-download ${downloading ? 'downloading' : ''}`}
            >
              {downloading ? (
                <>
                  <svg className="w-3.5 h-3.5 animate-spin flex-shrink-0" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-30" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                    <path className="opacity-80" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  生成中…
                </>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  画像として保存
                </>
              )}
            </button>

            {/* Close */}
            <button id="certificate-close-button" onClick={onClose}
              className="px-6 py-2.5 rounded-full text-sm border transition-all hover:bg-white/8"
              style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'0.82rem', letterSpacing:'0.16em', color:'rgba(196,176,148,0.7)', borderColor:'rgba(196,176,148,0.25)' }}>
              Fermer
            </button>

            {/* Another */}
            <button id="certificate-another-button" onClick={onClose}
              className="btn-hermes px-6 py-2.5 rounded-full text-sm text-white"
              style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'0.82rem', letterSpacing:'0.2em', background:bandGradient }}>
              ◆ 別の方を表彰する
            </button>

          </div>
        </div>
      </div>
    </>
  );
}
