import React, { useState } from 'react';
import { IconButton, Button, Icon } from '../../design-system/index.js';

/** Password change + security activity summary. */
export function PasswordPage({ dark, onBack }) {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [saved, setSaved] = useState(false);

  const fg = dark ? '#FFFFFF' : '#000000';
  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-page)';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  const fieldStyle = {
    width: '100%', boxSizing: 'border-box', padding: '11px 12px', borderRadius: 12,
    border: `1px solid ${border}`, background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
    color: fg, fontSize: 12.5, fontFamily: 'var(--font-en)', outline: 'none', direction: 'ltr',
  };
  const labelStyle = { fontFamily: 'var(--font-fa)', fontSize: 11.5, fontWeight: 700, color: fg, marginBottom: 6, display: 'block' };

  const activity = [
    { icon: 'key-round', label: 'آخرین تغییر رمز عبور', value: '۲۳ اردیبهشت ۱۴۰۳' },
    { icon: 'log-in', label: 'آخرین ورود موفق', value: 'امروز، ۰۹:۱۲ — تهران' },
    { icon: 'shield-alert', label: 'آخرین تلاش ناموفق ورود', value: '۱۸ اردیبهشت ۱۴۰۳ — نامشخص' },
  ];

  function handleSave() {
    if (!current || !next || next !== confirm) return;
    setSaved(true);
    setCurrent(''); setNext(''); setConfirm('');
    setTimeout(() => setSaved(false), 1800);
  }

  return (
    <div data-name="password-page" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>رمز عبور</span>
      </div>

      <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 18, padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div>
          <label style={labelStyle}>رمز عبور فعلی</label>
          <input type="password" value={current} onChange={(e) => setCurrent(e.target.value)} style={fieldStyle} />
        </div>
        <div>
          <label style={labelStyle}>رمز عبور جدید</label>
          <input type="password" value={next} onChange={(e) => setNext(e.target.value)} style={fieldStyle} />
        </div>
        <div>
          <label style={labelStyle}>تکرار رمز عبور جدید</label>
          <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} style={fieldStyle} />
        </div>
        <Button variant="primary" fullWidth icon="check" disabled={!current || !next || next !== confirm} onClick={handleSave}>
          {saved ? 'رمز عبور تغییر کرد' : 'ثبت رمز عبور جدید'}
        </Button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {activity.map(a => (
          <div key={a.label} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 14, padding: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon name={a.icon} size={16} color="var(--lino-blue)" />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11.5, fontWeight: 700, color: fg }}>{a.label}</div>
              <div style={{ fontFamily: 'var(--font-fa)', fontSize: 10.5, color: fg, marginTop: 2 }}>{a.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
