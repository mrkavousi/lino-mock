import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '../core/Icon.jsx';
import { copyToClipboard } from '../../../utils/clipboard.js';

/* ============================================================
   WalletCard v3 — Soft-minimal banking card
   - 3D perspective + parallax pointer tilt
   - Spring-eased flip with staggered back-face reveal
   - Holographic shimmer sweep on tap
   - Smooth balance digit roll on show/hide toggle
   - Per-currency soft gradient (no garish color blocks)
   - Tactile micro-spring on every action button
   ============================================================ */

const CCY = {
  IRR:   { label: 'ریال',   symbol: 'IRR',   issuer: 'LINO BANK' },
  USD:   { label: 'دلار',   symbol: 'USD',   issuer: 'LINO GLOBAL' },
  TRY:   { label: 'لیر',    symbol: 'TRY',   issuer: 'LINO TR' },
  GOLD:  { label: 'طلا',    symbol: 'GOLD',  issuer: 'LINO GOLD' },
  SILVER:{ label: 'نقره',   symbol: 'SILVER',issuer: 'LINO VAULT' },
};

const CARD_THEMES = {
  IRR: {
    bg: 'var(--lino-card-irr)',
    accent: 'var(--lino-green)',
    watermark: '06 47 89',
  },
  USD: {
    bg: 'var(--lino-card-usd)',
    accent: '#7EC8E3',
    watermark: 'USD',
  },
  TRY: {
    bg: 'var(--lino-card-try)',
    accent: '#9DD4F5',
    watermark: 'TRY',
  },
  GOLD: {
    bg: 'var(--lino-card-gold)',
    accent: '#F5E1A4',
    watermark: 'GOLD',
  },
  SILVER: {
    bg: 'var(--lino-card-silver)',
    accent: '#D6DCE5',
    watermark: 'AG',
  },
};

const WALLET_TITLES = {
  IRR: 'کیف پول ریالی',
  USD: 'کیف پول دلاری',
  TRY: 'کیف پول لیر ترکیه',
  GOLD: 'کیف پول طلا',
  SILVER: 'کیف پول نقره',
};

const CVV_BY_CURRENCY = { IRR: '742', USD: '391', TRY: '884', GOLD: '556', SILVER: '203' };

const faceButtonStyle = {
  background: 'rgba(255,255,255,0.14)',
  border: '1px solid rgba(255,255,255,0.10)',
  width: 32, height: 32, borderRadius: 999,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  cursor: 'pointer', flexShrink: 0, transition: 'all var(--motion-fast) var(--ease-out)',
  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',
};

/* ----- AnimatedBalance -----
   Splits a balance string into glyphs and animates each one sliding up
   into place. Used when `showBalance` toggles. Renders the same layout
   whether hidden or shown, so toggle doesn't shift card height. */
function AnimatedBalance({ value, hidden, fontSize = 24 }) {
  const display = hidden ? '•••••••' : value;
  const prevRef = useRef(display);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    if (prevRef.current !== display) {
      prevRef.current = display;
      setAnimKey(k => k + 1);
    }
  }, [display]);

  return (
    <span
      key={animKey}
      style={{
        display: 'inline-flex',
        fontSize,
        fontWeight: 800,
        color: '#FFFFFF',
        fontFamily: 'var(--font-en)',
        letterSpacing: 0.5,
        lineHeight: 1.1,
        overflow: 'hidden',
        perspective: 600,
        direction: 'ltr',
      }}
    >
      {display.split('').map((ch, i) => (
        <span
          key={`${animKey}-${i}`}
          style={{
            display: 'inline-block',
            minWidth: ch === ' ' ? 6 : ch >= '0' && ch <= '9' ? '0.6em' : 'auto',
            animation: `lino-digit-roll 420ms var(--ease-spring-2) both`,
            animationDelay: `${i * 22}ms`,
          }}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

/* ----- Tilt wrapper -----
   Subtle 3D parallax tilt on pointer move. Bounded to ~6deg max so it
   stays premium, not gimmicky. The tilt reverts smoothly on leave. */
function TiltWrap({ children, onClick, style }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, scale: 1 });
  const [hover, setHover] = useState(false);

  function handleMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    // y maps to rotateX (top tilts toward viewer)
    setTilt({
      rx: (0.5 - y) * 6,
      ry: (x - 0.5) * 6,
      scale: 1.01,
    });
  }

  function handleLeave() {
    setTilt({ rx: 0, ry: 0, scale: 1 });
    setHover(false);
  }

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={handleLeave}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '1.586', /* ISO/IEC 7810 ID-1 credit card ratio */
        borderRadius: 22,
        perspective: 1200,
        transformStyle: 'preserve-3d',
        transition: 'transform var(--motion-base) var(--ease-spring-2)',
        transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.scale})`,
        cursor: 'pointer',
        ...style,
      }}
    >
      {children}
      {/* Holographic shimmer overlay — travels across on hover/tap */}
      <div
        aria-hidden
        style={{
          position: 'absolute', inset: 0, borderRadius: 22,
          overflow: 'hidden', pointerEvents: 'none',
          mixBlendMode: 'screen',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0, left: 0, width: '40%', height: '100%',
            background: 'linear-gradient(100deg, transparent 0%, rgba(255,255,255,0.18) 50%, transparent 100%)',
            animation: hover
              ? 'lino-shimmer-sweep 900ms var(--ease-out) forwards'
              : 'none',
            opacity: hover ? 1 : 0,
            transition: 'opacity var(--motion-fast) var(--ease-out)',
          }}
        />
      </div>
    </div>
  );
}

/* ----- PressableIconButton -----
   A face-of-card icon button with a tactile spring press state. */
function PressableIconButton({ children, onClick, label, title, style }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onClick && onClick(e); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      aria-label={label}
      title={title}
      style={{
        ...faceButtonStyle,
        transform: pressed ? 'scale(0.88)' : 'scale(1)',
        background: pressed ? 'rgba(255,255,255,0.28)' : faceButtonStyle.background,
        ...style,
      }}
    >
      {children}
    </button>
  );
}

export function WalletCard({
  currency = 'IRR',
  balance = '10,000,000',
  last4 = '4291',
  cardNumber = '',
  holder = '',
  expiry = '',
  actions = [],
  showBalance = true,
  onToggleBalance,
  onOpenSettings,
  isFrozen = false,
  alias = '',
  title = '',
  desc = '',
  type = 'wallet',
}) {
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(null);
  const c = CCY[currency] || CCY.IRR;
  const theme = CARD_THEMES[currency] || CARD_THEMES.IRR;
  const cardTitle = alias || title || WALLET_TITLES[currency] || `کیف پول ${currency}`;

  const toggleFlip = (e) => {
    e?.stopPropagation();
    setFlipped(f => !f);
  };

  function handleCopy(e, key, value) {
    e.stopPropagation();
    copyToClipboard(value);
    setCopied(key);
    setTimeout(() => setCopied((k) => (k === key ? null : k)), 1500);
  }

  return (
    <TiltWrap onClick={toggleFlip} style={{ opacity: isFrozen ? 0.85 : 1 }}>
      <div
        data-name="wallet-card-flip-inner"
        style={{
          position: 'relative', width: '100%', height: '100%',
          transformStyle: 'preserve-3d',
          transition: 'transform var(--motion-spring) var(--ease-spring)',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >

        {/* ====== FRONT FACE ====== */}
        <div
          data-name="wallet-card-front"
          style={{
            position: 'absolute', inset: 0, borderRadius: 22,
            background: theme.bg,
            color: '#FFFFFF',
            padding: '18px 20px',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            fontFamily: 'var(--font-en)',
            boxSizing: 'border-box',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: 'var(--shadow-inset-highlight), var(--shadow-card-wallet)',
            overflow: 'hidden',
          }}
        >
          {/* Diagonal hairline glow — adds premium depth */}
          <div
            aria-hidden
            style={{
              position: 'absolute', inset: 0, borderRadius: 22, pointerEvents: 'none',
              background:
                'radial-gradient(120% 80% at 100% 0%, rgba(255,255,255,0.10) 0%, transparent 60%)',
            }}
          />

          {/* Top row: brand + status + actions */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {/* Brand mark — small Lino chip */}
              <div
                style={{
                  width: 32, height: 22, borderRadius: 6,
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.18), rgba(255,255,255,0.06))',
                  border: '1px solid rgba(255,255,255,0.18)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-en)', fontWeight: 800, fontSize: 12,
                  color: theme.accent, letterSpacing: 0.5,
                }}
              >
                L
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12.5, fontWeight: 700, color: '#F8FAFC' }}>
                  {cardTitle}
                </span>
                <span style={{ fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,0.65)', fontFamily: 'var(--font-en)', letterSpacing: 1, marginTop: 1 }}>
                  {c.issuer}
                </span>
              </div>
            </div>

            {/* Action buttons stack — top right */}
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              {onOpenSettings && (
                <PressableIconButton onClick={onOpenSettings} label="تنظیمات کیف پول" title="تنظیمات">
                  <Icon name="settings" size={14} color="#FFFFFF" />
                </PressableIconButton>
              )}
              <PressableIconButton onClick={toggleFlip} label="فیلیپ کارت" title="مشاهده اطلاعات">
                <Icon name="rotate-cw" size={14} color={theme.accent} />
              </PressableIconButton>
              {onToggleBalance && (
                <PressableIconButton
                  onClick={onToggleBalance}
                  label={showBalance ? 'پنهان کردن موجودی' : 'نمایش موجودی'}
                  title="موجودی"
                >
                  <Icon name={showBalance ? 'eye' : 'eye-off'} size={14} color="#FFFFFF" />
                </PressableIconButton>
              )}
            </div>
          </div>

          {/* Middle: balance block */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, position: 'relative' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              fontFamily: 'var(--font-fa)', fontSize: 10, color: 'rgba(255,255,255,0.65)',
            }}>
              <span style={{
                display: 'inline-block', width: 6, height: 6, borderRadius: 999,
                background: isFrozen ? 'var(--status-error)' : theme.accent,
                boxShadow: isFrozen ? '0 0 6px var(--status-error)' : `0 0 6px ${theme.accent}`,
              }} />
              موجودی قابل استفاده
              {isFrozen && (
                <span style={{
                  fontFamily: 'var(--font-fa)', fontSize: 9, fontWeight: 800,
                  background: 'var(--status-error)', color: '#fff',
                  padding: '1px 6px', borderRadius: 6, marginRight: 6,
                }}>مسدود</span>
              )}
            </div>
            <AnimatedBalance value={balance} hidden={!showBalance} fontSize={26} />
          </div>

          {/* Bottom row: card number (card type only) OR currency symbol (wallet) */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
            position: 'relative',
          }}>
            {type === 'card' ? (
              <>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.55)', fontFamily: 'var(--font-en)', letterSpacing: 1.2, marginBottom: 4 }}>
                    شماره کارت
                  </span>
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.92)', fontFamily: 'var(--font-en)', fontWeight: 600, letterSpacing: 1.5 }}>
                    •••• •••• •••• {last4}
                  </span>
                </div>
                <span style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.55)', fontFamily: 'var(--font-en)', fontWeight: 700, letterSpacing: 1.2 }}>
                  LINO CARD
                </span>
              </>
            ) : (
              <>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.55)', fontFamily: 'var(--font-fa)', marginBottom: 4 }}>
                    شناسه کیف پول
                  </span>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.78)', fontFamily: 'var(--font-en)', fontWeight: 600, letterSpacing: 0.8 }}>
                    LINO-WALLET-{currency}-{last4}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.55)', fontFamily: 'var(--font-fa)' }}>ارز</span>
                  <span style={{
                    fontSize: 11, fontWeight: 800, color: theme.accent,
                    fontFamily: 'var(--font-en)', letterSpacing: 0.8,
                  }}>
                    {c.symbol}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* ====== BACK FACE ====== */}
        <div
          data-name="wallet-card-back"
          style={{
            position: 'absolute', inset: 0, borderRadius: 22,
            background: theme.bg,
            color: '#FFFFFF',
            padding: '18px 20px',
            display: 'flex', flexDirection: 'column', gap: 12, justifyContent: 'space-between',
            fontFamily: 'var(--font-en)',
            boxSizing: 'border-box',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: 'var(--shadow-inset-highlight), var(--shadow-card-wallet)',
            overflow: 'hidden',
          }}
        >
          {/* Holographic magnetic strip */}
          <div
            aria-hidden
            style={{
              position: 'absolute',
              top: 14, left: 0, right: 0, height: 38,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.30) 100%)',
              borderTop: '1px solid rgba(255,255,255,0.05)',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
            }}
          />

          {/* Header row */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            position: 'relative', zIndex: 1, marginTop: 12,
          }}>
            <span style={{
              fontFamily: 'var(--font-fa)', fontSize: 10.5, fontWeight: 700, color: theme.accent,
              animation: 'lino-back-fade 380ms var(--ease-out) both',
              animationDelay: '120ms',
            }}>
              {type === 'card' ? 'اطلاعات کارت' : 'اطلاعات کیف پول'}
            </span>
            <PressableIconButton onClick={toggleFlip} label="بازگشت" title="بازگشت به روی کارت">
              <Icon name="rotate-ccw" size={14} color="#FFFFFF" />
            </PressableIconButton>
          </div>

          {type === 'card' ? (
            <>
              {/* Holder / Expiry / CVV row */}
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
                position: 'relative', zIndex: 1,
                animation: 'lino-back-fade 380ms var(--ease-out) both',
                animationDelay: '180ms',
              }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-fa)', fontSize: 9, color: 'rgba(255,255,255,0.65)' }}>دارنده</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#F8FAFC', marginTop: 2, fontFamily: 'var(--font-en)' }}>
                    {holder || 'MOHAMMAD H. BARAKAT'}
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-fa)', fontSize: 9, color: 'rgba(255,255,255,0.65)' }}>انقضا</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#F8FAFC', marginTop: 2, fontFamily: 'var(--font-en)' }}>
                    {expiry || '11/28'}
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-fa)', fontSize: 9, color: 'rgba(255,255,255,0.65)' }}>CVV2</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: theme.accent, marginTop: 2, fontFamily: 'var(--font-en)' }}>
                    {CVV_BY_CURRENCY[currency] || '000'}
                  </div>
                </div>
              </div>

              {/* Card number + copy */}
              <div style={{
                background: 'rgba(0,0,0,0.22)', borderRadius: 10, padding: '10px 12px',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                position: 'relative', zIndex: 1,
                animation: 'lino-back-fade 380ms var(--ease-out) both',
                animationDelay: '240ms',
              }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-fa)', fontSize: 9, color: 'rgba(255,255,255,0.65)' }}>شماره ۱۶ رقمی کارت</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#FFFFFF', letterSpacing: 1, fontFamily: 'var(--font-en)', marginTop: 1 }}>
                    {cardNumber || `•••• •••• •••• ${last4}`}
                  </div>
                </div>
                <PressableIconButton
                  onClick={(e) => handleCopy(e, 'cardNumber', (cardNumber || '').replace(/\s/g, ''))}
                  label="کپی شماره کارت"
                  title="کپی"
                  style={{ background: 'rgba(255,255,255,0.2)', width: 28, height: 28 }}
                >
                  <Icon name={copied === 'cardNumber' ? 'check' : 'copy'} size={12} color={copied === 'cardNumber' ? theme.accent : '#FFFFFF'} />
                </PressableIconButton>
              </div>
            </>
          ) : (
            <>
              {/* Wallet details — holder + wallet ID */}
              <div style={{
                animation: 'lino-back-fade 380ms var(--ease-out) both',
                animationDelay: '180ms',
              }}>
                <div style={{ fontFamily: 'var(--font-fa)', fontSize: 9, color: 'rgba(255,255,255,0.65)' }}>صاحب حساب</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#F8FAFC', marginTop: 2, fontFamily: 'var(--font-fa)' }}>
                  {holder || 'محمد هادی برکت'}
                </div>
              </div>

              <div style={{
                background: 'rgba(0,0,0,0.22)', borderRadius: 10, padding: '10px 12px',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                position: 'relative', zIndex: 1,
                animation: 'lino-back-fade 380ms var(--ease-out) both',
                animationDelay: '240ms',
              }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-fa)', fontSize: 9, color: 'rgba(255,255,255,0.65)' }}>شناسه کیف پول</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#FFFFFF', letterSpacing: 1, fontFamily: 'var(--font-en)', marginTop: 1 }}>
                    LINO-WALLET-{currency}-{last4}
                  </div>
                </div>
                <PressableIconButton
                  onClick={(e) => handleCopy(e, 'walletId', `LINO-WALLET-${currency}-${last4}`)}
                  label="کپی شناسه کیف پول"
                  title="کپی"
                  style={{ background: 'rgba(255,255,255,0.2)', width: 28, height: 28 }}
                >
                  <Icon name={copied === 'walletId' ? 'check' : 'copy'} size={12} color={copied === 'walletId' ? theme.accent : '#FFFFFF'} />
                </PressableIconButton>
              </div>
            </>
          )}

          {/* Watermark — currency code faded in background */}
          <div
            aria-hidden
            style={{
              position: 'absolute', right: 14, bottom: 8,
              fontFamily: 'var(--font-en)', fontSize: 56, fontWeight: 900,
              color: 'rgba(255,255,255,0.05)', letterSpacing: 4,
              pointerEvents: 'none', userSelect: 'none',
            }}
          >
            {theme.watermark}
          </div>
        </div>

      </div>
    </TiltWrap>
  );
}
