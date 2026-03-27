'use client';

import { useState, useRef, useCallback } from 'react';
import CertificateModal from '@/components/CertificateModal';
import LuxuryBackground from '@/components/BackgroundParticles';
import { analyzeMessage, type MessageAnalysis } from '@/lib/analyzeMessage';

export default function HomePage() {
  const [recipientName, setRecipientName] = useState('');
  const [message, setMessage]             = useState('');
  const [showCertificate, setShowCertificate] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    message: string;
    analysis: MessageAnalysis;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const msgRef  = useRef<HTMLTextAreaElement>(null);

  const triggerShake = (el: HTMLElement | null) => {
    if (!el) return;
    el.classList.add('shake');
    setTimeout(() => el.classList.remove('shake'), 450);
  };

  const handleAward = useCallback(async () => {
    if (!recipientName.trim()) { triggerShake(nameRef.current); nameRef.current?.focus(); return; }
    if (!message.trim())       { triggerShake(msgRef.current);  msgRef.current?.focus();  return; }

    setIsLoading(true);
    await new Promise(r => setTimeout(r, 450));

    const analysis = analyzeMessage(message.trim());
    setSubmittedData({ name: recipientName.trim(), message: message.trim(), analysis });
    setShowCertificate(true);
    setIsLoading(false);
  }, [recipientName, message]);

  const handleClose = () => {
    setShowCertificate(false);
    setRecipientName('');
    setMessage('');
    setSubmittedData(null);
  };

  /* Live tone preview on the button */
  const liveAnalysis = message.trim().length > 8 ? analyzeMessage(message.trim()) : null;

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-4 py-16 overflow-hidden">
      <LuxuryBackground />

      {/* ── Header ──────────────────────────────── */}
      <div className="relative z-10 text-center mb-14 animate-reveal-up">
        <div className="flex items-center justify-center gap-4 mb-7">
          <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, rgba(212,82,26,0.6))' }} />
          <span
            className="text-xs tracking-[0.35em] uppercase"
            style={{ color: 'rgba(212,82,26,0.85)', fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', letterSpacing: '0.3em' }}
          >
            Maison de Célébration
          </span>
          <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, rgba(212,82,26,0.6))' }} />
        </div>

        <h1
          className="hermes-title mb-4 leading-none"
          style={{
            fontFamily: "'Playfair Display', 'Cormorant Garamond', serif",
            fontSize: 'clamp(3.8rem, 9vw, 7rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
          }}
        >
          Celebrate
        </h1>

        <div className="flex items-center justify-center gap-3 mt-3">
          <div className="h-px w-8" style={{ background: 'rgba(201,168,76,0.45)' }} />
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: '1.1rem',
              color: 'rgba(196, 176, 148, 0.85)',
              letterSpacing: '0.04em',
            }}
          >
            仲間への感謝を、この上なく優雅に
          </p>
          <div className="h-px w-8" style={{ background: 'rgba(201,168,76,0.45)' }} />
        </div>
      </div>

      {/* ── Form card ───────────────────────────── */}
      <div className="relative z-10 w-full max-w-lg animate-reveal-up" style={{ animationDelay: '0.15s', opacity: 0 }}>
        <div className="form-card rounded-2xl p-8 md:p-11">

          {/* Card header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-3">
              <DiamondSeparator />
            </div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.7rem', letterSpacing: '0.28em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.7)' }}>
              表彰状のご作成
            </p>
          </div>

          <div className="space-y-6">
            {/* Name field */}
            <div className="space-y-2.5">
              <label htmlFor="recipient-name" className="block" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(196,176,148,0.75)' }}>
                Destinataire — 贈る相手
              </label>
              <input
                id="recipient-name"
                ref={nameRef}
                type="text"
                value={recipientName}
                onChange={e => setRecipientName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && msgRef.current?.focus()}
                placeholder="例：田中 太郎"
                className="input-luxury w-full px-5 py-4 rounded-lg text-base"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.15rem', letterSpacing: '0.02em' }}
              />
            </div>

            {/* Message field */}
            <div className="space-y-2.5">
              <label htmlFor="award-message" className="block" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(196,176,148,0.75)' }}>
                Message — 感謝のことば
              </label>
              <textarea
                id="award-message"
                ref={msgRef}
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="例：プロジェクトの困難な局面でも諦めずに取り組み、チーム全員を導いてくださったことに、心からの敬意と感謝を申し上げます。"
                rows={4}
                className="input-luxury w-full px-5 py-4 rounded-lg resize-none text-base leading-relaxed"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.1rem', letterSpacing: '0.01em' }}
              />

              {/* Live tone indicator */}
              <div className="flex items-center justify-between">
                {liveAnalysis ? (
                  <ToneBadge tone={liveAnalysis.toneLabel} accentRgb={liveAnalysis.accentRgb} />
                ) : (
                  <span style={{ fontSize: '0.72rem', color: 'rgba(196,176,148,0.3)', fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic' }}>
                    メッセージを入力するとトーンを検出します…
                  </span>
                )}
                <span style={{ fontSize: '0.72rem', letterSpacing: '0.1em', color: 'rgba(196,176,148,0.4)', fontFamily: "'Cormorant Garamond', serif" }}>
                  {message.length} characters
                </span>
              </div>
            </div>

            {/* CTA button */}
            <button
              id="award-button"
              onClick={handleAward}
              disabled={isLoading}
              className="btn-hermes w-full py-4 rounded-lg font-semibold text-white tracking-widest uppercase disabled:opacity-60"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.85rem', letterSpacing: '0.28em' }}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Analyse en cours…
                </span>
              ) : '◆ 表彰する ◆'}
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-[rgba(201,168,76,0.15)] text-center">
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '0.78rem', color: 'rgba(196,176,148,0.4)', letterSpacing: '0.06em' }}>
              AIがメッセージを分析し、二つ名と演出を自動生成します
            </p>
          </div>
        </div>
      </div>

      {showCertificate && submittedData && (
        <CertificateModal
          recipientName={submittedData.name}
          message={submittedData.message}
          analysis={submittedData.analysis}
          onClose={handleClose}
        />
      )}
    </main>
  );
}

/* ── Diamond separator ──────────────────────── */
function DiamondSeparator() {
  return (
    <svg viewBox="0 0 120 12" width="120" height="12" aria-hidden="true">
      <line x1="0" y1="6" x2="45" y2="6" stroke="rgba(201,168,76,0.4)" strokeWidth="0.5" />
      <rect x="52" y="2" width="8" height="8" fill="rgba(212,82,26,0.6)" transform="rotate(45 56 6)" />
      <circle cx="56" cy="6" r="1.5" fill="rgba(201,168,76,0.8)" />
      <line x1="67" y1="6" x2="120" y2="6" stroke="rgba(201,168,76,0.4)" strokeWidth="0.5" />
    </svg>
  );
}

/* ── Live tone badge ────────────────────────── */
function ToneBadge({ tone, accentRgb }: { tone: string; accentRgb: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-medium animate-reveal-up"
      style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: '0.72rem',
        letterSpacing: '0.18em',
        background: `rgba(${accentRgb}, 0.15)`,
        border: `1px solid rgba(${accentRgb}, 0.35)`,
        color: `rgba(${accentRgb}, 1)`,
        transition: 'all 0.4s ease',
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: `rgb(${accentRgb})`, boxShadow: `0 0 6px rgba(${accentRgb}, 0.7)` }}
      />
      {tone} トーン検出
    </span>
  );
}
