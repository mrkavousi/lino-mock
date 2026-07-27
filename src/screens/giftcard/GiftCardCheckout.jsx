import React, { useState } from 'react';
import { IconButton, Icon, Button } from '../../design-system/index.js';
import { categoryLabel } from './merchants.js';

const VALUES = [5, 10, 20, 50, 100];
const USD_RATE_TOMAN = 95000;

/** Universal Full Screen Checkout (Feature 04) — Merchant Summary → Order
 *  Summary → Payment Wallet → Available Balance → Confirm Purchase. Built for
 *  the Gift Card module; shaped so the same layout can serve other
 *  international purchase types later. No Bottom Sheet anywhere in this flow. */
export function GiftCardCheckout({ dark, merchant, giftWalletBalance, onBack, onConfirm, onTopUp }) {
  const [value, setValue] = useState(20);
  const [customValue, setCustomValue] = useState('');
  const [isCustom, setIsCustom] = useState(false);

  const bg = dark ? 'var(--dark-surface-page)' : '#F8FAFC';
  // Feature 07 — Color System: pure black/white for text & icons; no gray.
  const fg = dark ? '#FFFFFF' : '#000000';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  if (!merchant) return null;

  const effectiveValue = isCustom ? Math.max(1, parseInt(customValue || '0', 10)) : value;
  const totalToman = effectiveValue * USD_RATE_TOMAN;
  const sufficient = giftWalletBalance >= effectiveValue;

  return (
    <div data-name="giftcard-checkout-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>

      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>تسویه حساب خرید</span>
      </div>

      {/* 1. Merchant Summary */}
      <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 20, padding: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 52, height: 52, borderRadius: 16, background: 'var(--lino-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon name={merchant.icon} size={26} color="#fff" />
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 16, color: fg }}>{merchant.name}</div>
          <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11.5, color: fg, marginTop: 2 }}>{merchant.desc}</div>
          <span style={{ fontSize: 9.5, background: 'var(--lino-blue-soft)', color: 'var(--lino-blue)', padding: '2px 7px', borderRadius: 6, fontWeight: 700, fontFamily: 'var(--font-fa)', marginTop: 6, display: 'inline-block' }}>
            {categoryLabel(merchant.category)}
          </span>
        </div>
      </div>

      {/* 2. Order Summary */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>انتخاب مبلغ اعتباری (USD)</span>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {VALUES.map(v => (
            <button
              key={v}
              onClick={() => { setValue(v); setIsCustom(false); }}
              style={{
                flex: '1 0 30%', padding: '12px 0', borderRadius: 12, cursor: 'pointer',
                border: `1.5px solid ${!isCustom && value === v ? 'var(--lino-blue)' : border}`,
                background: !isCustom && value === v ? 'var(--lino-blue-soft)' : cardBg,
                color: !isCustom && value === v ? 'var(--lino-blue)' : fg,
                fontWeight: 700, fontSize: 14, fontFamily: 'var(--font-en)',
              }}
            >
              ${v}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={customValue}
          onChange={(e) => { const v = e.target.value.replace(/[^0-9]/g, ''); setCustomValue(v); if (v) setIsCustom(true); }}
          placeholder="مبلغ دلخواه (دلار)"
          dir="ltr"
          style={{
            width: '100%', boxSizing: 'border-box', padding: '12px 14px', borderRadius: 12,
            border: `1.5px solid ${isCustom ? 'var(--lino-blue)' : border}`, background: cardBg, color: fg,
            fontSize: 13, fontFamily: 'var(--font-en)', fontWeight: 700, outline: 'none',
          }}
        />

        <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
            <span style={{ color: fg, fontFamily: 'var(--font-fa)' }}>ارزش اعتباری:</span>
            <span style={{ fontWeight: 700, color: fg, fontFamily: 'var(--font-en)' }}>${effectiveValue}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, borderTop: `1px solid ${border}`, paddingTop: 8 }}>
            <span style={{ color: fg, fontFamily: 'var(--font-fa)' }}>معادل تومانی (نرخ نمایشی):</span>
            <span style={{ fontWeight: 800, color: 'var(--lino-blue)', fontFamily: 'var(--font-fa)' }}>{totalToman.toLocaleString('fa-IR')} تومان</span>
          </div>
        </div>
      </div>

      {/* 3 & 4. Payment Wallet + Available Balance */}
      <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--lino-green)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="gift" size={17} color="var(--lino-blue)" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 12.5, color: fg, fontFamily: 'var(--font-fa)' }}>کیف پول لینو (کیف پرداخت)</div>
            <div style={{ fontSize: 11, color: fg, fontFamily: 'var(--font-fa)' }}>موجودی قابل استفاده</div>
          </div>
        </div>
        <span style={{ fontSize: 15, fontWeight: 800, color: fg, fontFamily: 'var(--font-en)' }}>
          ${giftWalletBalance}
        </span>
      </div>

      {/* 5. Confirm Purchase */}
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {!sufficient && (
          <div style={{ fontSize: 11.5, color: fg, fontWeight: 700, fontFamily: 'var(--font-fa)', textAlign: 'center' }}>
            موجودی کیف پول کافی نیست — ابتدا کیف پول را شارژ کنید.
          </div>
        )}
        {sufficient ? (
          <Button variant="primary" icon="shopping-bag" fullWidth onClick={() => onConfirm({ merchant, value: effectiveValue, amountToman: totalToman })}>
            تایید نهایی خرید (${effectiveValue})
          </Button>
        ) : (
          <Button variant="primary" icon="plus" fullWidth onClick={onTopUp}>
            شارژ کیف پول
          </Button>
        )}
      </div>

    </div>
  );
}
