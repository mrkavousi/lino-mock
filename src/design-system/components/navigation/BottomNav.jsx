import React from 'react';
import { Icon } from '../core/Icon.jsx';

const TABS = [
  { key: 'profile', label: 'پروفایل', icon: 'user' },
  { key: 'international', label: 'خدمات بین المللی', icon: 'send' },
  { key: 'investment', label: 'سرمایه گذاری', icon: 'refresh-cw' },
  { key: 'financial', label: 'خدمات مالی', icon: 'list' },
  { key: 'home', label: 'خانه', icon: 'house' },
];

/** Bottom navigation — order matches the RTL source (home sits rightmost). */
export function BottomNav({ active = 'home', dark = false, onChange }) {
  return (
    <div data-name="bottom-nav" style={{
      display: 'flex', flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center',
      padding: '16px 24px', background: dark ? 'var(--dark-surface-card)' : '#FFFFFF',
      borderTop: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
      borderRadius: '32px 32px 0 0',
    }}>
      {TABS.map(t => {
        const isActive = t.key === active;
        const color = isActive ? 'var(--lino-blue)' : dark ? '#94A3B8' : '#5B6573';
        return (
          <button key={t.key} onClick={() => onChange && onChange(t.key)} style={{
            background: 'none', border: 'none', display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: 4, cursor: 'pointer', color,
          }}>
            <Icon name={t.icon} size={20} color={isActive ? 'var(--lino-green)' : color} />
            <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 500, fontSize: 10 }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
