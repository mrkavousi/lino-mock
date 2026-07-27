import React from 'react';
import { IconButton, Icon } from '../../design-system/index.js';

/** Theme — segmented control (Light | Dark), wired to the app's real dark mode. */
export function ThemePage({ dark, setDark, onBack }) {
  const fg = dark ? '#FFFFFF' : '#000000';
  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-page)';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  const options = [
    { key: 'light', label: 'روشن', icon: 'sun', isDark: false },
    { key: 'dark', label: 'تیره', icon: 'moon', isDark: true },
  ];

  return (
    <div data-name="theme-page" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>تم برنامه</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: 14 }}>
        <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={dark ? 'moon' : 'sun'} size={16} color="var(--lino-blue)" />
        </div>
        <span style={{ fontWeight: 700, fontSize: 13, color: fg, fontFamily: 'var(--font-fa)' }}>ظاهر و حالت شب</span>
      </div>

      <div style={{ display: 'flex', background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', borderRadius: 14, padding: 4, gap: 4 }}>
        {options.map(o => (
          <button
            key={o.key}
            onClick={() => setDark && setDark(o.isDark)}
            style={{
              flex: 1, padding: '12px 0', borderRadius: 11, border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              background: dark === o.isDark ? 'var(--lino-blue)' : 'transparent',
              color: dark === o.isDark ? '#FFFFFF' : fg,
              fontWeight: dark === o.isDark ? 700 : 500, fontSize: 13, fontFamily: 'var(--font-fa)',
              transition: 'all 150ms ease',
            }}
          >
            <Icon name={o.icon} size={15} color={dark === o.isDark ? '#FFFFFF' : fg} />
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
