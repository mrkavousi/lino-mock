import React, { useState } from 'react';
import { Icon } from '../core/Icon.jsx';
import { copyToClipboard } from '../../../utils/clipboard.js';

const CCY = {
  IRR: { label: 'ریال', symbol: 'IRR' },
  USD: { label: 'دلار', symbol: 'USD' },
  TRY: { label: 'لیر', symbol: 'TRY' },
};

const faceStyle = {
  position: 'absolute', inset: 0, borderRadius: 24,
  background: 'linear-gradient(135deg, var(--lino-blue) 0%, var(--lino-blue-2) 100%)',
  color: '#fff', padding: '18px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
  fontFamily: 'var(--font-en)', boxSizing: 'border-box', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
};

const faceButtonStyle = {
  background: 'rgba(255,255,255,0.16)', border: 'none', width: 26, height: 26, borderRadius: 999,
  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0,
};

/** Hero wallet/bank card — one of 3 swipeable currency accounts. Pagination lives outside, in Home.
 *  Optional `actions` render as an icon row on the card itself, at the bottom, without
 *  growing the card past standard bank-card proportions (fixed aspectRatio).
 *  Tapping the info button flips the card (CSS 3D transform) to reveal holder/card number/IBAN/
 *  expiry — with copy-to-clipboard on the number fields — and back again; front/back share this
 *  same fixed-size box, so the card never resizes. */
export function WalletCard({ currency = 'IRR', balance = '10,000,000', last4 = '4291', cardNumber = '', holder = '', iban = '', expiry = '', actions = [], showBalance = true, onToggleBalance }) {
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(null);
  const c = CCY[currency] || CCY.IRR;
  const toggleFlip = (e) => { e.stopPropagation(); setFlipped(f => !f); };

  function handleCopy(e, key, value) {
    e.stopPropagation();
    copyToClipboard(value);
    setCopied(key);
    setTimeout(() => setCopied((k) => (k === key ? null : k)), 1500);
  }

  return (
    <div data-name="wallet-card" style={{ position: 'relative', width: '100%', aspectRatio: '1.9', borderRadius: 24, boxShadow: 'var(--shadow-card)', perspective: 1200 }}>
      <div data-name="wallet-card-flip-inner" style={{
        position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d',
        transition: 'transform 0.6s cubic-bezier(0.4, 0.15, 0.2, 1)',
        transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
      }}>
        <div data-name="wallet-card-front" style={faceStyle}>
          <div data-name="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span style={{ fontSize: 13, fontWeight: 600, opacity: 0.85 }}>{c.symbol}</span>
            <div data-name="card-header-actions" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {onToggleBalance && (
                <button data-name="card-balance-toggle" onClick={(e) => { e.stopPropagation(); onToggleBalance(); }} aria-label={showBalance ? 'پنهان کردن موجودی' : 'نمایش موجودی'} style={faceButtonStyle}>
                  <Icon name={showBalance ? 'eye' : 'eye-off'} size={13} color="#fff" />
                </button>
              )}
              <button data-name="card-flip-trigger" onClick={toggleFlip} aria-label="اطلاعات بیشتر" style={faceButtonStyle}>
                <Icon name="info" size={13} color="#fff" />
              </button>
            </div>
          </div>
          <div data-name="balance-section">
            <div data-name="balance-label" style={{ fontSize: 11, opacity: 0.7, letterSpacing: 0.5 }}>TOTAL BALANCE</div>
            <div data-name="balance-amount" style={{ fontSize: 22, fontWeight: 700, margin: '4px 0' }}>{balance}</div>
            <div data-name="card-number" style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>•••• •••• •••• {last4}</div>
          </div>
          {actions.length > 0 && (
            <div data-name="card-actions-row" style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
              {actions.map((a) => (
                <button
                  key={a.label}
                  data-name="card-action-button"
                  onClick={(e) => { e.stopPropagation(); a.onClick && a.onClick(); }}
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                >
                  <span data-name="card-action-icon-circle" style={{ width: 32, height: 32, borderRadius: 12, background: 'rgba(255,255,255,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name={a.icon} size={15} color="var(--lino-green)" />
                  </span>
                  <span style={{ fontFamily: 'var(--font-fa)', fontSize: 10, fontWeight: 500, color: '#fff' }}>{a.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div data-name="wallet-card-back" style={{ ...faceStyle, transform: 'rotateY(180deg)' }}>
          <div data-name="card-back-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, fontWeight: 600, opacity: 0.85 }}>جزئیات کارت</span>
            <button data-name="card-flip-back-trigger" onClick={toggleFlip} aria-label="بازگشت به کارت" style={faceButtonStyle}>
              <Icon name="x" size={13} color="#fff" />
            </button>
          </div>
          <div data-name="card-back-details" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div data-name="card-back-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div data-name="card-back-field">
                <div data-name="card-back-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 10, opacity: 0.7 }}>دارنده کارت</div>
                <div data-name="card-back-value" style={{ fontSize: 12, fontWeight: 600, marginTop: 2 }}>{holder}</div>
              </div>
              <div data-name="card-back-field" style={{ textAlign: 'left' }}>
                <div data-name="card-back-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 10, opacity: 0.7 }}>تاریخ انقضا</div>
                <div data-name="card-back-value" style={{ fontSize: 12, fontWeight: 600, marginTop: 2 }}>{expiry}</div>
              </div>
            </div>
            <div data-name="card-back-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div data-name="card-back-field">
                <div data-name="card-back-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 10, opacity: 0.7 }}>شماره کارت</div>
                <div data-name="card-back-value" style={{ fontSize: 12, fontWeight: 600, marginTop: 2, letterSpacing: 0.5 }}>{cardNumber}</div>
              </div>
              <button data-name="card-copy-button" onClick={(e) => handleCopy(e, 'cardNumber', cardNumber.replace(/\s/g, ''))} aria-label="کپی شماره کارت" style={{ ...faceButtonStyle, width: 24, height: 24 }}>
                <Icon name={copied === 'cardNumber' ? 'check' : 'copy'} size={11} color={copied === 'cardNumber' ? 'var(--lino-green)' : '#fff'} />
              </button>
            </div>
            <div data-name="card-back-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div data-name="card-back-field">
                <div data-name="card-back-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 10, opacity: 0.7 }}>شماره شبا</div>
                <div data-name="card-back-value" style={{ fontSize: 11, fontWeight: 600, marginTop: 2, letterSpacing: 0.3 }}>{iban}</div>
              </div>
              <button data-name="card-copy-button" onClick={(e) => handleCopy(e, 'iban', iban.replace(/\s/g, ''))} aria-label="کپی شماره شبا" style={{ ...faceButtonStyle, width: 24, height: 24 }}>
                <Icon name={copied === 'iban' ? 'check' : 'copy'} size={11} color={copied === 'iban' ? 'var(--lino-green)' : '#fff'} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
