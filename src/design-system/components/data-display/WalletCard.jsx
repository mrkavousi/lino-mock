import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '../core/Icon.jsx';
import { copyToClipboard } from '../../../utils/clipboard.js';

/* ============================================================
   WalletCard v4 — Flat, minimal, mono-tone
   - Single brand color (lino-blue) for every currency — no
     per-currency rainbow. The currency is communicated via text.
   - No 3D tilt, no parallax, no holographic shimmer.
   - Clean 180° flip with simple cross-fade between faces.
   - Active vs. inactive is decided by the parent (via the
     `inactive` prop) — the card itself stays exactly the same.
   ============================================================ */

const CCY = {
  IRR:   { label: 'ریال',   symbol: 'IRR' },
  USD:   { label: 'دلار',   symbol: 'USD' },
  TRY:   { label: 'لیر',    symbol: 'TRY' },
  GOLD:  { label: 'طلا',    symbol: 'GOLD' },
  SILVER:{ label: 'نقره',   symbol: 'SILVER' },
};

const WALLET_TITLES = {
  IRR: 'کیف پول ریالی',
  USD: 'کیف پول دلاری',
  TRY: 'کیف پول لیر ترکیه',
  GOLD: 'کیف پول طلا',
  SILVER: 'کیف پول نقره',
};

const CVV_BY_CURRENCY = { IRR: '742', USD: '391', TRY: '884', GOLD: '556', SILVER: '203' };

/* All cards use the same flat lino-blue surface. Single accent is
   the mint green (`--lino-green`) used sparingly for the status dot,
   active dot indicator, and the CVV / action accent. */
const FLAT_BG = '#0A5A9E';      /* a single flat brand blue */
const FLAT_BG_DARK = '#0F4A7E'; /* same hue, one notch lighter for the back-face "tactile" cue */
const ACCENT = '#B7DD00';

/* ----- Small inline pressable action button used on the card faces. */
function Pressable({ onClick, label, title, children, style }) {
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
        width: 30, height: 30, borderRadius: 999,
        background: 'rgba(255,255,255,0.10)',
        border: 'none',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', flexShrink: 0,
        transition: 'transform var(--motion-fast) var(--ease-spring-2), background var(--motion-fast) var(--ease-out)',
        transform: pressed ? 'scale(0.88)' : 'scale(1)',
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
  showBalance = true,
  onToggleBalance,
  onOpenSettings,
  isFrozen = false,
  alias = '',
  title = '',
  type = 'wallet',
  /* `isActive` is informational only — used to decide whether a click
     flips the card. The parent (carousel) is responsible for activating
     the card; the card itself never activates siblings. */
  isActive = true,
}) {
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(null);
  const c = CCY[currency] || CCY.IRR;
  const cardTitle = alias || title || WALLET_TITLES[currency] || `کیف پول ${currency}`;

  const toggleFlip = (e) => {
    e?.stopPropagation();
    /* Only allow flip if this card is the active one — clicking an
       inactive card must first activate it (handled by the carousel
       parent's onClick). This is the fix for the desktop bug. */
    if (!isActive) return;
    setFlipped(f => !f);
  };

  function handleCopy(e, key, value) {
    e.stopPropagation();
    copyToClipboard(value);
    setCopied(key);
    setTimeout(() => setCopied((k) => (k === key ? null : k)), 1500);
  }

  return (
    <div
      data-name="wallet-card"
      onClick={toggleFlip}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '1.586', /* ISO/IEC 7810 ID-1 ratio */
        borderRadius: 18,
        perspective: 1000,
        cursor: 'pointer',
        boxShadow: '0 4px 12px rgba(6,71,137,0.18), 0 1px 2px rgba(6,71,137,0.10)',
      }}
    >
      <div
        data-name="wallet-card-flip-inner"
        style={{
          position: 'relative', width: '100%', height: '100%',
          transformStyle: 'preserve-3d',
          transition: 'transform var(--motion-base) var(--ease-out)',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >

        {/* ============ FRONT FACE ============ */}
        <div
          data-name="wallet-card-front"
          style={{
            position: 'absolute', inset: 0, borderRadius: 18,
            background: FLAT_BG,
            color: '#FFFFFF',
            padding: '20px 22px',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            boxSizing: 'border-box',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            overflow: 'hidden',
          }}
        >
          {/* Top row: brand + actions */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {/* Brand mark — flat, single-color Lino chip */}
              <div
                style={{
                  width: 28, height: 20, borderRadius: 4,
                  background: '#FFFFFF',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-en)', fontWeight: 800, fontSize: 11,
                  color: FLAT_BG, letterSpacing: 0.5,
                }}
              >
                L
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, fontWeight: 600, color: '#FFFFFF', opacity: 0.95 }}>
                  {cardTitle}
                </span>
                <span style={{ fontSize: 9, fontWeight: 600, color: '#FFFFFF', opacity: 0.6, fontFamily: 'var(--font-en)', letterSpacing: 0.8 }}>
                  LINO · {c.symbol}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              {onOpenSettings && (
                <Pressable onClick={onOpenSettings} label="تنظیمات کیف پول" title="تنظیمات">
                  <Icon name="settings" size={13} color="#FFFFFF" />
                </Pressable>
              )}
              {onToggleBalance && (
                <Pressable
                  onClick={onToggleBalance}
                  label={showBalance ? 'پنهان کردن موجودی' : 'نمایش موجودی'}
                  title="موجودی"
                >
                  <Icon name={showBalance ? 'eye' : 'eye-off'} size={13} color="#FFFFFF" />
                </Pressable>
              )}
            </div>
          </div>

          {/* Middle: balance block */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              fontFamily: 'var(--font-fa)', fontSize: 10, color: '#FFFFFF', opacity: 0.65,
            }}>
              <span style={{
                display: 'inline-block', width: 5, height: 5, borderRadius: 999,
                background: isFrozen ? 'var(--status-error)' : ACCENT,
              }} />
              موجودی قابل استفاده
              {isFrozen && (
                <span style={{
                  fontFamily: 'var(--font-fa)', fontSize: 9, fontWeight: 700,
                  background: 'var(--status-error)', color: '#fff',
                  padding: '1px 6px', borderRadius: 4, marginRight: 4,
                }}>مسدود</span>
              )}
            </div>
            <span
              key={showBalance ? 'on' : 'off'}
              style={{
                display: 'inline-flex',
                fontSize: 26, fontWeight: 800, color: '#FFFFFF',
                fontFamily: 'var(--font-en)', letterSpacing: 0.3, lineHeight: 1.1,
                direction: 'ltr',
                animation: 'lino-fade-in var(--motion-base) var(--ease-out) both',
              }}
            >
              {showBalance ? balance : '•••••••'}
            </span>
          </div>

          {/* Bottom row: card number (card) OR wallet id + currency (wallet) */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            {type === 'card' ? (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span style={{ fontSize: 8.5, color: '#FFFFFF', opacity: 0.55, fontFamily: 'var(--font-en)', letterSpacing: 1 }}>
                    CARD NUMBER
                  </span>
                  <span style={{ fontSize: 13, color: '#FFFFFF', opacity: 0.95, fontFamily: 'var(--font-en)', fontWeight: 600, letterSpacing: 1.4 }}>
                    •••• •••• •••• {last4}
                  </span>
                </div>
                <span style={{ fontSize: 9, color: '#FFFFFF', opacity: 0.55, fontFamily: 'var(--font-en)', fontWeight: 700, letterSpacing: 1 }}>
                  LINO CARD
                </span>
              </>
            ) : (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span style={{ fontSize: 8.5, color: '#FFFFFF', opacity: 0.55, fontFamily: 'var(--font-en)', letterSpacing: 1 }}>
                    WALLET ID
                  </span>
                  <span style={{ fontSize: 11, color: '#FFFFFF', opacity: 0.85, fontFamily: 'var(--font-en)', fontWeight: 600, letterSpacing: 0.6 }}>
                    {currency}-{last4}
                  </span>
                </div>
                <span style={{ fontSize: 10, color: '#FFFFFF', opacity: 0.85, fontFamily: 'var(--font-en)', fontWeight: 700, letterSpacing: 0.6 }}>
                  {c.symbol}
                </span>
              </>
            )}
          </div>
        </div>

        {/* ============ BACK FACE ============ */}
        <div
          data-name="wallet-card-back"
          style={{
            position: 'absolute', inset: 0, borderRadius: 18,
            background: FLAT_BG_DARK,
            color: '#FFFFFF',
            padding: '20px 22px',
            display: 'flex', flexDirection: 'column', gap: 14, justifyContent: 'space-between',
            boxSizing: 'border-box',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            overflow: 'hidden',
          }}
        >
          {/* Compact magnetic strip — flat, no gradient */}
          <div
            aria-hidden
            style={{
              position: 'absolute',
              top: 22, left: 0, right: 0, height: 32,
              background: '#000000',
              opacity: 0.22,
            }}
          />

          {/* Top row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1, marginTop: 18 }}>
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 10, fontWeight: 600, color: '#FFFFFF', opacity: 0.7 }}>
              {type === 'card' ? 'جزئیات کارت' : 'جزئیات کیف پول'}
            </span>
            <Pressable onClick={toggleFlip} label="بازگشت" title="بازگشت">
              <Icon name="rotate-ccw" size={13} color="#FFFFFF" />
            </Pressable>
          </div>

          {type === 'card' ? (
            <>
              {/* Holder / Expiry / CVV row — single horizontal line */}
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
                position: 'relative', zIndex: 1,
              }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-fa)', fontSize: 9, color: '#FFFFFF', opacity: 0.55 }}>صاحب</div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#FFFFFF', marginTop: 2, fontFamily: 'var(--font-en)' }}>
                    {holder || 'MOHAMMAD H. BARAKAT'}
                  </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-fa)', fontSize: 9, color: '#FFFFFF', opacity: 0.55 }}>انقضا</div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#FFFFFF', marginTop: 2, fontFamily: 'var(--font-en)' }}>
                    {expiry || '11/28'}
                  </div>
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontFamily: 'var(--font-fa)', fontSize: 9, color: '#FFFFFF', opacity: 0.55 }}>CVV2</div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: ACCENT, marginTop: 2, fontFamily: 'var(--font-en)' }}>
                    {CVV_BY_CURRENCY[currency] || '000'}
                  </div>
                </div>
              </div>

              {/* Card number + copy */}
              <div style={{
                background: 'rgba(0,0,0,0.18)', borderRadius: 10, padding: '10px 12px',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                position: 'relative', zIndex: 1,
              }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-fa)', fontSize: 8.5, color: '#FFFFFF', opacity: 0.55, letterSpacing: 0.6 }}>شماره ۱۶ رقمی</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#FFFFFF', letterSpacing: 1.2, fontFamily: 'var(--font-en)', marginTop: 2 }}>
                    {cardNumber || `•••• •••• •••• ${last4}`}
                  </div>
                </div>
                <Pressable
                  onClick={(e) => handleCopy(e, 'cardNumber', (cardNumber || '').replace(/\s/g, ''))}
                  label="کپی شماره کارت"
                  title="کپی"
                  style={{ background: 'rgba(255,255,255,0.18)', width: 28, height: 28 }}
                >
                  <Icon name={copied === 'cardNumber' ? 'check' : 'copy'} size={12} color={copied === 'cardNumber' ? ACCENT : '#FFFFFF'} />
                </Pressable>
              </div>
            </>
          ) : (
            <>
              {/* Holder */}
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ fontFamily: 'var(--font-fa)', fontSize: 9, color: '#FFFFFF', opacity: 0.55 }}>صاحب حساب</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF', marginTop: 2, fontFamily: 'var(--font-fa)' }}>
                  {holder || 'محمد هادی برکت'}
                </div>
              </div>

              {/* Wallet ID + copy */}
              <div style={{
                background: 'rgba(0,0,0,0.18)', borderRadius: 10, padding: '10px 12px',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                position: 'relative', zIndex: 1,
              }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-fa)', fontSize: 8.5, color: '#FFFFFF', opacity: 0.55, letterSpacing: 0.6 }}>شناسه کیف پول</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#FFFFFF', letterSpacing: 1, fontFamily: 'var(--font-en)', marginTop: 2 }}>
                    LINO-WALLET-{currency}-{last4}
                  </div>
                </div>
                <Pressable
                  onClick={(e) => handleCopy(e, 'walletId', `LINO-WALLET-${currency}-${last4}`)}
                  label="کپی شناسه کیف پول"
                  title="کپی"
                  style={{ background: 'rgba(255,255,255,0.18)', width: 28, height: 28 }}
                >
                  <Icon name={copied === 'walletId' ? 'check' : 'copy'} size={12} color={copied === 'walletId' ? ACCENT : '#FFFFFF'} />
                </Pressable>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
