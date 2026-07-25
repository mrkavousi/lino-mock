import React, { useState } from 'react';
import { IconButton, ProgressBar, Button, Icon } from '../design-system/index.js';
import { Verification } from './Verification.jsx';
import { copyToClipboard } from '../utils/clipboard.js';

const rows = [
  { icon: 'user', label: 'اطلاعات کاربر', sub: 'Name, email, phone' },
  { icon: 'credit-card', label: 'احراز هویت', sub: 'Cards & bank accounts', nav: 'verification' },
  { icon: 'landmark', label: 'دستگاه های متصل', sub: 'External banks' },
];
const security = [
  { icon: 'lock', label: 'رمز عبور', sub: 'Change credentials' },
  { icon: 'shield-check', label: 'رمز عبور دو مرحله‌ای', sub: 'Enabled' },
  { icon: 'fingerprint', label: 'اثر انگشت و تشخیص چهره', sub: 'Face ID active' },
];
const prefs = [
  { icon: 'globe', label: 'تغییر زبان', sub: 'English · USD' },
  { icon: 'bell', label: 'اعلان ها', sub: 'Push & email' },
  { icon: 'settings', label: 'تم برنامه', sub: 'Theme, display' },
];
const support = [
  { icon: 'circle-help', label: 'سوالات متداول', sub: 'FAQs & guides' },
  { icon: 'headphones', label: 'پشتیبانی آنلاین', sub: 'Available 24/7' },
];

function Row({ icon, label, sub, dark, onClick }) {
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  const sc = dark ? '#94A3B8' : 'var(--text-secondary)';
  return (
    <div
      data-name="profile-row"
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '14px 4px',
        borderBottom: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      <Icon name="chevron-left" size={16} color={sc} />
      <div data-name="profile-row-text" style={{ flex: 1, textAlign: 'right' }}>
        <div data-name="profile-row-label" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg }}>{label}</div>
        <div data-name="profile-row-sub" style={{ fontFamily: 'var(--font-en)', fontSize: 11, color: sc }}>{sub}</div>
      </div>
      <Icon name={icon} size={18} color="var(--lino-blue)" />
    </div>
  );
}

export function Profile({ dark, initialSection = 'main', purchaseHistory = [] }) {
  const [section, setSection] = useState(initialSection);
  const [copiedId, setCopiedId] = useState(null);
  const bg = dark ? 'var(--dark-surface-page)' : '#fff';
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  const sub = dark ? '#94A3B8' : 'var(--text-secondary)';

  function copyCode(id, code) {
    copyToClipboard(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(c => (c === id ? null : c)), 1500);
  }

  if (section === 'verification') {
    return <Verification dark={dark} onBack={() => setSection('main')} />;
  }

  return (
    <div data-name="profile-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>پروفایل</span>
      </div>

      <div data-name="identity-card" style={{ background: 'linear-gradient(135deg,var(--lino-blue),var(--lino-blue-2))', borderRadius: 20, padding: 18, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div data-name="identity-avatar" style={{ width: 48, height: 48, borderRadius: 999, background: 'var(--lino-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--lino-blue)', fontFamily: 'var(--font-en)' }}>MB</div>
        <div data-name="identity-text" style={{ flex: 1 }}>
          <div data-name="identity-full-name" style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 14, color: '#fff' }}>محمد هادی برکت</div>
          <div data-name="identity-email" style={{ fontFamily: 'var(--font-en)', fontSize: 11, color: 'rgba(255,255,255,0.8)' }}>hadi.barbari@gmail.com</div>
        </div>
        <span style={{ background: 'var(--lino-green)', color: 'var(--lino-blue)', fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 11, padding: '4px 10px', borderRadius: 999 }}>سطح ۲</span>
      </div>

      <div data-name="kyc-progress-card" onClick={() => setSection('verification')} style={{ cursor: 'pointer' }}>
        <div data-name="kyc-progress-label-row" style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-fa)', fontSize: 12, color: fg, marginBottom: 8 }}>
          <span>پیشرفت احراز هویت (KYC)</span><span>سطح ۲ از ۴</span>
        </div>
        <ProgressBar step={2} steps={4} dark={dark} />
      </div>

      <div data-name="account-stats-row" style={{ display: 'flex', gap: 8 }}>
        {['2,000,000', '5,000,000', '15,000,000'].map((v, i) => (
          <div key={i} data-name="account-stat-card" style={{ flex: 1, textAlign: 'center', background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', borderRadius: 14, padding: '10px 4px' }}>
            <div data-name="account-stat-value" style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 13, color: fg }}>{v} تومان</div>
            <div data-name="account-stat-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 10, color: dark ? '#94A3B8' : 'var(--text-secondary)' }}>{['ذخیره شده','دریافت شده','خرج شده'][i]}</div>
          </div>
        ))}
      </div>

      {purchaseHistory.length > 0 && (
        <div data-name="purchase-history-section">
          <div data-name="section-label" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg, marginBottom: 4 }}>سوابق خرید</div>
          <div data-name="purchase-history-list" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {purchaseHistory.map(p => (
              <div key={p.id} data-name="purchase-history-row" style={{
                background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', borderRadius: 16, padding: 12,
                display: 'flex', flexDirection: 'column', gap: 8,
              }}>
                <div data-name="purchase-history-top-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div data-name="purchase-history-info" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Icon name="gift" size={16} color={dark ? 'var(--lino-green)' : 'var(--lino-blue)'} />
                    <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 13, color: fg }}>{p.service}</span>
                    <span style={{ fontFamily: 'var(--font-en)', fontSize: 11, color: sub }}>${p.value}</span>
                  </div>
                  <span style={{ fontFamily: 'var(--font-fa)', fontSize: 10, color: sub }}>{p.date}</span>
                </div>
                <div data-name="purchase-history-code-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 12, letterSpacing: 0.5, color: fg }}>{p.code}</span>
                  <button
                    onClick={() => copyCode(p.id, p.code)}
                    aria-label="کپی کد"
                    style={{
                      background: dark ? 'var(--dark-surface-page)' : '#fff', border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
                      width: 26, height: 26, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                    }}
                  >
                    <Icon name={copiedId === p.id ? 'check' : 'copy'} size={12} color={copiedId === p.id ? 'var(--status-success)' : sub} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div data-name="account-section"><div data-name="section-label" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg, marginBottom: 4 }}>حساب کاربری</div>{rows.map(r => <Row key={r.label} {...r} dark={dark} onClick={r.nav === 'verification' ? () => setSection('verification') : undefined} />)}</div>
      <div data-name="security-section"><div data-name="section-label" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg, marginBottom: 4 }}>امنیت و تنظیمات</div>{security.concat(prefs).map(r => <Row key={r.label} {...r} dark={dark} />)}</div>
      <div data-name="support-section"><div data-name="section-label" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg, marginBottom: 4 }}>پشتیبانی</div>{support.map(r => <Row key={r.label} {...r} dark={dark} />)}</div>

      <Button variant="secondary" style={{ borderColor: 'var(--status-error)', color: 'var(--status-error)' }} icon="log-out">خروج از حساب</Button>
    </div>
  );
}
