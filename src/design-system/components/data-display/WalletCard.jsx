import React, { useState } from 'react';
import { Icon } from '../core/Icon.jsx';
import { copyToClipboard } from '../../../utils/clipboard.js';

const CCY = {
  IRR: { label: 'ریال', symbol: 'IRR' },
  USD: { label: 'دلار', symbol: 'USD' },
  TRY: { label: 'لیر', symbol: 'TRY' },
  GOLD: { label: 'طلا', symbol: 'GOLD' },
  SILVER: { label: 'نقره', symbol: 'SILVER' },
};

const CARD_THEMES = {
  IRR: {
    bg: 'var(--lino-blue)',
    accent: 'var(--lino-green)',
    border: '1px solid rgba(183, 221, 0, 0.3)',
  },
  USD: {
    bg: 'var(--lino-blue-2)',
    accent: 'var(--lino-green)',
    border: '1px solid rgba(255, 255, 255, 0.12)',
  },
  TRY: {
    bg: '#094F96',
    accent: 'var(--lino-green)',
    border: '1px solid rgba(183, 221, 0, 0.35)',
  },
  GOLD: {
    bg: '#8A6D1B',
    accent: 'var(--status-gold-2)',
    border: '1px solid rgba(255, 190, 50, 0.35)',
  },
  SILVER: {
    bg: '#5B6472',
    accent: 'var(--lino-green)',
    border: '1px solid rgba(255, 255, 255, 0.18)',
  },
};

const WALLET_TITLES = {
  IRR: 'کیف پول ریالی',
  USD: 'کیف پول دلاری',
  TRY: 'کیف پول لیر ترکیه',
  GOLD: 'کیف پول طلا',
  SILVER: 'کیف پول نقره',
};

const CVV_BY_CURRENCY = {
  IRR: '742',
  USD: '391',
  TRY: '884',
  GOLD: '556',
  SILVER: '203',
};

const faceButtonStyle = {
  background: 'rgba(255,255,255,0.16)', border: 'none', width: 28, height: 28, borderRadius: 999,
  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0,
  transition: 'background 150ms ease',
};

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

  const toggleFlip = (e) => { e.stopPropagation(); setFlipped(f => !f); };

  function handleCopy(e, key, value) {
    e.stopPropagation();
    copyToClipboard(value);
    setCopied(key);
    setTimeout(() => setCopied((k) => (k === key ? null : k)), 1500);
  }

  const cardTitle = alias || title || WALLET_TITLES[currency] || `کیف پول ${currency}`;

  return (
    <div data-name="wallet-card" style={{ position: 'relative', width: '100%', aspectRatio: '1.9', borderRadius: 22, perspective: 1200 }}>
      <div data-name="wallet-card-flip-inner" style={{
        position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d',
        transition: 'transform 0.6s cubic-bezier(0.4, 0.15, 0.2, 1)',
        transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
      }}>
        
        {/* FRONT FACE - Completely flat solid card surface */}
        <div data-name="wallet-card-front" style={{
          position: 'absolute', inset: 0, borderRadius: 22,
          background: theme.bg,
          color: '#FFFFFF', padding: '16px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          fontFamily: 'var(--font-en)', boxSizing: 'border-box', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
          border: theme.border,
          boxShadow: 'none',
          opacity: isFrozen ? 0.85 : 1,
        }}>
          {/* Main Upper Content Row: Title, Badge & Balance on Right; Vertical Stack on Left */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            {/* Right Column: Title & Balance higher up */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1, paddingLeft: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span style={{
                  fontFamily: 'var(--font-fa)', fontSize: 13, fontWeight: 700,
                  color: '#F8FAFC', display: 'flex', alignItems: 'center', gap: 6
                }}>
                  {cardTitle}
                </span>
                <span style={{ fontSize: 9.5, fontWeight: 800, background: 'rgba(255,255,255,0.18)', color: theme.accent, padding: '2px 7px', borderRadius: 6 }}>
                  {c.symbol}
                </span>
                {isFrozen && (
                  <span style={{ fontFamily: 'var(--font-fa)', fontSize: 9.5, background: 'var(--status-error)', color: '#fff', padding: '2px 6px', borderRadius: 6, fontWeight: 700 }}>
                    مسدود
                  </span>
                )}
              </div>

              {/* Balance Amount (Positioned Higher Up) */}
              <div style={{ marginTop: 2 }}>
                <div style={{ fontFamily: 'var(--font-fa)', fontSize: 10, color: 'rgba(255,255,255,0.8)' }}>
                  موجودی قابل استفاده
                </div>
                <div style={{ fontSize: 23, fontWeight: 800, color: '#FFFFFF', margin: '2px 0', fontFamily: 'var(--font-fa)', letterSpacing: 0.5 }}>
                  {balance}
                </div>
              </div>
            </div>

            {/* Left-side Vertical Stack of Control Icon Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center', flexShrink: 0 }}>
              {onOpenSettings && (
                <button onClick={(e) => { e.stopPropagation(); onOpenSettings(); }} aria-label="تنظیمات کیف پول" title="تنظیمات" style={faceButtonStyle}>
                  <Icon name="settings" size={14} color="#FFFFFF" />
                </button>
              )}
              <button onClick={toggleFlip} aria-label="فیلیپ کارت" title="مشاهده اطلاعات کارت" style={faceButtonStyle}>
                <Icon name="rotate-cw" size={14} color={theme.accent} />
              </button>
              {onToggleBalance && (
                <button onClick={(e) => { e.stopPropagation(); onToggleBalance(); }} aria-label={showBalance ? 'پنهان کردن موجودی' : 'نمایش موجودی'} title="موجودی" style={faceButtonStyle}>
                  <Icon name={showBalance ? 'eye' : 'eye-off'} size={14} color="#FFFFFF" />
                </button>
              )}
            </div>
          </div>

          {/* Bottom Info Row — card faces only; the wallet front face carries no
              title or ID text per the V2 redesign (kept only on the back face). */}
          {type === 'card' && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.85)', letterSpacing: 1.5, fontFamily: 'var(--font-en)' }}>
                •••• •••• •••• {last4}
              </span>
              <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.65)', fontFamily: 'var(--font-en)', fontWeight: 700 }}>
                LINO CARD
              </span>
            </div>
          )}
        </div>

        {/* BACK FACE - Details for Card or Wallet */}
        <div data-name="wallet-card-back" onClick={toggleFlip} style={{
          position: 'absolute', inset: 0, borderRadius: 22,
          background: theme.bg, color: '#FFFFFF', padding: '16px 20px',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          fontFamily: 'var(--font-en)', boxSizing: 'border-box', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)', border: theme.border, cursor: 'pointer'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 11, fontWeight: 700, color: theme.accent }}>
              {type === 'card' ? 'اطلاعات و مشخصات کارت' : 'اطلاعات کیف پول دیجیتال (Wallet Info)'}
            </span>
            <button onClick={toggleFlip} aria-label="بازگشت" style={faceButtonStyle}>
              <Icon name="rotate-ccw" size={14} color="#FFFFFF" />
            </button>
          </div>

          {type === 'card' ? (
            /* Card Security Details */
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-fa)', fontSize: 9.5, color: 'rgba(255,255,255,0.75)' }}>دارنده (Holder):</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#F8FAFC', marginTop: 1, fontFamily: 'var(--font-en)' }}>
                    {holder || 'MOHAMMAD H. BARAKAT'}
                  </div>
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontFamily: 'var(--font-fa)', fontSize: 9.5, color: 'rgba(255,255,255,0.75)' }}>انقضا (EXP):</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#F8FAFC', marginTop: 1, fontFamily: 'var(--font-en)' }}>
                    {expiry || '11/28'}
                  </div>
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontFamily: 'var(--font-fa)', fontSize: 9.5, color: 'rgba(255,255,255,0.75)' }}>CVV2:</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: theme.accent, marginTop: 1, fontFamily: 'var(--font-en)' }}>
                    {CVV_BY_CURRENCY[currency] || '000'}
                  </div>
                </div>
              </div>

              <div style={{ background: 'rgba(0,0,0,0.22)', borderRadius: 10, padding: '8px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-fa)', fontSize: 9, color: 'rgba(255,255,255,0.75)' }}>شماره ۱۶ رقمی کارت:</div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: '#FFFFFF', letterSpacing: 1, fontFamily: 'var(--font-en)', marginTop: 1 }}>
                    {cardNumber || `•••• •••• •••• ${last4}`}
                  </div>
                </div>
                <button
                  onClick={(e) => handleCopy(e, 'cardNumber', (cardNumber || '').replace(/\s/g, ''))}
                  aria-label="کپی شماره کارت"
                  style={{ ...faceButtonStyle, width: 26, height: 26, background: 'rgba(255,255,255,0.2)' }}
                >
                  <Icon name={copied === 'cardNumber' ? 'check' : 'copy'} size={12} color={copied === 'cardNumber' ? theme.accent : '#FFFFFF'} />
                </button>
              </div>
            </div>
          ) : (
            /* Digital Wallet Details — trimmed to Account Holder + Wallet ID only (V2) */
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div>
                <div style={{ fontFamily: 'var(--font-fa)', fontSize: 9.5, color: 'rgba(255,255,255,0.75)' }}>صاحب حساب:</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#F8FAFC', marginTop: 1, fontFamily: 'var(--font-fa)' }}>
                  {holder || 'محمد هادی برکت'}
                </div>
              </div>

              <div style={{ background: 'rgba(0,0,0,0.22)', borderRadius: 10, padding: '8px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-fa)', fontSize: 9, color: 'rgba(255,255,255,0.75)' }}>شناسه اختصاری کیف پول دیجیتال:</div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: '#FFFFFF', letterSpacing: 1, fontFamily: 'var(--font-en)', marginTop: 1 }}>
                    LINO-WALLET-{currency}-{last4}
                  </div>
                </div>
                <button
                  onClick={(e) => handleCopy(e, 'walletId', `LINO-WALLET-${currency}-${last4}`)}
                  aria-label="کپی شناسه کیف پول"
                  style={{ ...faceButtonStyle, width: 26, height: 26, background: 'rgba(255,255,255,0.2)' }}
                >
                  <Icon name={copied === 'walletId' ? 'check' : 'copy'} size={12} color={copied === 'walletId' ? theme.accent : '#FFFFFF'} />
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
