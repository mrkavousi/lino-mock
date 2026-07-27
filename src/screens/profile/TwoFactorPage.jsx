import React, { useState } from 'react';
import { IconButton, Icon, Switch, Button } from '../../design-system/index.js';

function generateCodes() {
  return Array.from({ length: 10 }, () => Math.random().toString(36).slice(2, 8).toUpperCase());
}

/** Two-Factor Authentication — SMS / Email / Authenticator toggles + backup codes. */
export function TwoFactorPage({ dark, onBack }) {
  const [methods, setMethods] = useState({ sms: true, email: false, authenticator: false });
  const [codesVisible, setCodesVisible] = useState(false);
  const [backupCodes, setBackupCodes] = useState(generateCodes);

  const fg = dark ? '#FFFFFF' : '#000000';
  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-page)';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  const methodRows = [
    { key: 'sms', icon: 'message-square', label: 'پیامک (SMS)', sub: 'ارسال کد یک‌بارمصرف به شماره همراه' },
    { key: 'email', icon: 'mail', label: 'ایمیل', sub: 'ارسال کد یک‌بارمصرف به ایمیل ثبت‌شده' },
    { key: 'authenticator', icon: 'shield-check', label: 'اپلیکیشن Authenticator', sub: 'تولید کد با Google Authenticator یا مشابه' },
  ];

  return (
    <div data-name="two-factor-page" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>ورود دو مرحله‌ای</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {methodRows.map(m => (
          <div key={m.key} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={m.icon} size={16} color="var(--lino-blue)" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: fg, fontFamily: 'var(--font-fa)' }}>{m.label}</div>
                <div style={{ fontSize: 11, color: fg, fontFamily: 'var(--font-fa)', marginTop: 2 }}>{m.sub}</div>
              </div>
            </div>
            <Switch checked={methods[m.key]} onChange={(v) => setMethods(prev => ({ ...prev, [m.key]: v }))} ariaLabel={m.label} />
          </div>
        ))}
      </div>

      <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="key-round" size={16} color="var(--lino-blue)" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 13, color: fg, fontFamily: 'var(--font-fa)' }}>کدهای پشتیبان</div>
            <div style={{ fontSize: 11, color: fg, fontFamily: 'var(--font-fa)', marginTop: 2 }}>در صورت عدم دسترسی به روش‌های بالا استفاده کنید</div>
          </div>
        </div>

        {codesVisible && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
            {backupCodes.map((c, i) => (
              <div key={i} style={{
                background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)', borderRadius: 10, padding: '8px 10px',
                textAlign: 'center', fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 12, letterSpacing: 1, color: fg,
              }}>
                {c}
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" size="sm" fullWidth onClick={() => setCodesVisible(v => !v)}>
            {codesVisible ? 'پنهان کردن کدها' : 'نمایش کدهای پشتیبان'}
          </Button>
          {codesVisible && (
            <Button variant="primary" size="sm" fullWidth icon="rotate-cw" onClick={() => setBackupCodes(generateCodes())}>
              تولید کدهای جدید
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
