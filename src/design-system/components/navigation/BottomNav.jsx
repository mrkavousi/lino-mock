import React from 'react';
import { Icon } from '../core/Icon.jsx';

const TABS = [
  { key: 'cards', label: 'کارت‌ها', icon: 'credit-card' },
  { key: 'giftCard', label: 'گیفت کارت', icon: 'gift' },
  { key: 'wallet', label: 'کیف پول', icon: 'wallet', isCenter: true },
  { key: 'transfer', label: 'انتقال', icon: 'send' },
  { key: 'profile', label: 'پروفایل', icon: 'user' },
];

/** Bottom navigation — 5 items: Cards, Gift Card, Wallet (Center/Important), Transfer, Profile */
export function BottomNav({ active = 'wallet', dark = false, onChange }) {
  return (
    <div data-name="bottom-nav" style={{
      display: 'flex', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center',
      padding: '8px 12px 12px', background: dark ? 'var(--dark-surface-card)' : '#FFFFFF',
      borderTop: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
      borderRadius: '28px 28px 0 0',
      position: 'relative',
      boxShadow: dark ? '0 -10px 25px rgba(0,0,0,0.4)' : '0 -10px 25px rgba(9,14,24,0.06)',
    }}>
      {TABS.map(t => {
        const isActive = t.key === active;

        if (t.isCenter) {
          return (
            <button
              key={t.key}
              onClick={() => onChange && onChange(t.key)}
              style={{
                background: 'none', border: 'none', display: 'flex', flexDirection: 'column',
                alignItems: 'center', cursor: 'pointer', position: 'relative', top: -16,
                padding: 0, outline: 'none', flexShrink: 0,
              }}
            >
              <div style={{
                width: 54, height: 54, borderRadius: 999,
                background: isActive
                  ? 'linear-gradient(135deg, var(--lino-green) 0%, var(--lino-green-2) 100%)'
                  : 'linear-gradient(135deg, var(--lino-blue) 0%, var(--lino-blue-2) 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: isActive
                  ? '0 8px 22px rgba(183,221,0,0.55)'
                  : '0 8px 22px rgba(6,71,137,0.35)',
                border: `3px solid ${dark ? 'var(--dark-surface-page)' : '#FFFFFF'}`,
                transition: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
                transform: isActive ? 'scale(1.08)' : 'scale(1)',
              }}>
                <Icon
                  name={t.icon}
                  size={24}
                  color={isActive ? 'var(--lino-blue)' : '#FFFFFF'}
                />
              </div>
              <span style={{
                fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 11,
                color: isActive ? (dark ? 'var(--lino-green)' : 'var(--lino-blue)') : (dark ? '#FFFFFF' : '#000000'),
                marginTop: 2,
              }}>
                {t.label}
              </span>
            </button>
          );
        }

        const color = isActive ? (dark ? 'var(--lino-green)' : 'var(--lino-blue)') : (dark ? '#FFFFFF' : '#000000');

        return (
          <button
            key={t.key}
            onClick={() => onChange && onChange(t.key)}
            style={{
              background: 'none', border: 'none', display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: 4, cursor: 'pointer', color, padding: '4px 8px',
              transition: 'color 150ms ease, transform 150ms ease',
              transform: isActive ? 'translateY(-2px)' : 'none',
              minWidth: 56,
            }}
          >
            <Icon name={t.icon} size={20} color={isActive ? (dark ? 'var(--lino-green)' : 'var(--lino-blue)') : color} />
            <span style={{
              fontFamily: 'var(--font-fa)',
              fontWeight: isActive ? 700 : 500,
              fontSize: 10.5,
            }}>
              {t.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

