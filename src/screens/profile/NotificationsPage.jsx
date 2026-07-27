import React, { useState } from 'react';
import { IconButton, Icon, Switch } from '../../design-system/index.js';

/** Notifications — independent Push / SMS / Email toggles. */
export function NotificationsPage({ dark, onBack }) {
  const [settings, setSettings] = useState({ push: true, sms: true, email: false });

  const fg = dark ? '#FFFFFF' : '#000000';
  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-page)';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  const rows = [
    { key: 'push', icon: 'bell', label: 'اعلان‌های Push', sub: 'اعلان درون‌برنامه‌ای روی گوشی' },
    { key: 'sms', icon: 'message-square', label: 'پیامک', sub: 'اطلاع‌رسانی تراکنش‌ها از طریق SMS' },
    { key: 'email', icon: 'mail', label: 'ایمیل', sub: 'اطلاعیه‌ها و رسیدها از طریق ایمیل' },
  ];

  return (
    <div data-name="notifications-page" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>اعلان‌ها</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {rows.map(r => (
          <div key={r.key} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={r.icon} size={16} color="var(--lino-blue)" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: fg, fontFamily: 'var(--font-fa)' }}>{r.label}</div>
                <div style={{ fontSize: 11, color: fg, fontFamily: 'var(--font-fa)', marginTop: 2 }}>{r.sub}</div>
              </div>
            </div>
            <Switch checked={settings[r.key]} onChange={(v) => setSettings(prev => ({ ...prev, [r.key]: v }))} ariaLabel={r.label} />
          </div>
        ))}
      </div>
    </div>
  );
}
