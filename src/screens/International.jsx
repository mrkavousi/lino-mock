import React, { useState } from 'react';
import { IconButton, BentoTile, SectionHeader } from '../design-system/index.js';
import { internationalGroups } from '../data.js';

const TABS = [
  { key: 'giftCards', label: 'خرید گیفت کارت' },
  { key: 'currencyTransfer', label: 'انتقال ارز' },
  { key: 'other', label: 'سایر خدمات' },
];

export const CURRENCY_TRANSFER_RATES = {
  USD: { label: 'دلار آمریکا', rate: 950000 },
  EUR: { label: 'یورو', rate: 1030000 },
  GBP: { label: 'پوند انگلیس', rate: 1190000 },
  AED: { label: 'درهم امارات', rate: 258000 },
  TRY: { label: 'لیر ترکیه', rate: 29500 },
};

/** Maps an International Services group + tile label to a flow, per the roadmap's per-service navigation. */
function resolveFlow(groupTitle, label) {
  switch (groupTitle) {
    case 'اشتراک هوش مصنوعی':
      return { key: 'aiSubscriptions', preset: { service: label } };
    case 'گیفت کارت':
      return { key: 'giftCards', preset: { service: label } };
    case 'اشتراک فیلم و سریال':
      return { key: 'streaming', preset: { service: label } };
    case 'سیم کارت مجازی (E-sim)':
      return { key: 'esim', preset: { country: label } };
    default:
      return null;
  }
}

export function International({ dark, onOpenFlow }) {
  const [tab, setTab] = useState('giftCards');
  const bg = dark ? 'var(--dark-surface-page)' : '#fff';
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  const sub = dark ? '#94A3B8' : 'var(--text-secondary)';

  function handleTile(groupTitle, label) {
    const flow = resolveFlow(groupTitle, label);
    if (flow) onOpenFlow(flow.key, flow.preset);
  }

  const giftGroup = internationalGroups.find(g => g.title === 'گیفت کارت');
  const otherGroups = internationalGroups.filter(g => g.title !== 'گیفت کارت');

  return (
    <div data-name="international-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>خدمات بین المللی</span>
      </div>

      <div data-name="international-tab-bar" style={{ display: 'flex', gap: 4, background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', borderRadius: 14, padding: 4 }}>
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            style={{
              flex: 1, padding: '10px 4px', borderRadius: 10, border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 12,
              background: tab === t.key ? 'var(--lino-blue)' : 'transparent',
              color: tab === t.key ? '#fff' : sub,
              transition: 'background 0.2s ease, color 0.2s ease',
            }}
          >{t.label}</button>
        ))}
      </div>

      {tab === 'giftCards' && giftGroup && (
        <div data-name="gift-cards-tab-panel" style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 8 }}>
          {giftGroup.tiles.map((t, i) => <BentoTile key={i} {...t} onClick={() => handleTile(giftGroup.title, t.label)} />)}
        </div>
      )}

      {tab === 'currencyTransfer' && (
        <div data-name="currency-transfer-tab-panel" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>ارز مقصد را انتخاب کنید</div>
          {Object.entries(CURRENCY_TRANSFER_RATES).map(([code, c]) => (
            <button
              key={code}
              data-name="currency-transfer-option"
              onClick={() => onOpenFlow('currencyTransfer', { currency: code })}
              style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 16, cursor: 'pointer', textAlign: 'right',
                border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`, background: 'transparent',
              }}
            >
              <div data-name="currency-transfer-option-info">
                <div style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 14, color: fg }}>{code}</div>
                <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: sub }}>{c.label}</div>
              </div>
              <span style={{ fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 12, color: fg }}>{c.rate.toLocaleString('en-US')} تومان</span>
            </button>
          ))}
        </div>
      )}

      {tab === 'other' && (
        <div data-name="other-services-tab-panel" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {otherGroups.map(g => (
            <div key={g.title} data-name="service-group">
              <SectionHeader title={g.title} dark={dark} />
              <div data-name="service-group-tiles-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 8 }}>
                {g.tiles.map((t, i) => <BentoTile key={i} {...t} onClick={() => handleTile(g.title, t.label)} />)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
