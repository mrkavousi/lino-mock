import React from 'react';
import { IconButton, ProgressBar, Button, Icon } from '../design-system/index.js';

const rows = [
  { icon: 'user', label: 'اطلاعات کاربر', sub: 'Name, email, phone' },
  { icon: 'credit-card', label: 'احراز هویت', sub: 'Cards & bank accounts' },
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
  { icon: 'help-circle', label: 'سوالات متداول', sub: 'FAQs & guides' },
  { icon: 'headphones', label: 'پشتیبانی آنلاین', sub: 'Available 24/7' },
];

function Row({ icon, label, sub, dark }) {
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  const sc = dark ? '#94A3B8' : 'var(--text-secondary)';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 4px', borderBottom: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}` }}>
      <Icon name="chevron-left" size={16} color={sc} />
      <div style={{ flex: 1, textAlign: 'right' }}>
        <div style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg }}>{label}</div>
        <div style={{ fontFamily: 'var(--font-en)', fontSize: 11, color: sc }}>{sub}</div>
      </div>
      <Icon name={icon} size={18} color="var(--lino-blue)" />
    </div>
  );
}

export function Profile({ dark }) {
  const bg = dark ? 'var(--dark-surface-page)' : '#fff';
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  return (
    <div style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>پروفایل</span>
      </div>

      <div style={{ background: 'linear-gradient(135deg,var(--lino-blue),var(--lino-blue-2))', borderRadius: 20, padding: 18, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 48, height: 48, borderRadius: 999, background: 'var(--lino-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--lino-blue)', fontFamily: 'var(--font-en)' }}>MB</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 14, color: '#fff' }}>محمد هادی برکت</div>
          <div style={{ fontFamily: 'var(--font-en)', fontSize: 11, color: 'rgba(255,255,255,0.8)' }}>hadi.barbari@gmail.com</div>
        </div>
        <span style={{ background: 'var(--lino-green)', color: 'var(--lino-blue)', fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 11, padding: '4px 10px', borderRadius: 999 }}>سطح ۲</span>
      </div>

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-fa)', fontSize: 12, color: fg, marginBottom: 8 }}>
          <span>پیشرفت احراز هویت (KYC)</span><span>سطح ۲ از ۴</span>
        </div>
        <ProgressBar step={2} steps={4} dark={dark} />
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        {['2,000,000', '5,000,000', '15,000,000'].map((v, i) => (
          <div key={i} style={{ flex: 1, textAlign: 'center', background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', borderRadius: 14, padding: '10px 4px' }}>
            <div style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 13, color: fg }}>{v} تومان</div>
            <div style={{ fontFamily: 'var(--font-fa)', fontSize: 10, color: dark ? '#94A3B8' : 'var(--text-secondary)' }}>{['ذخیره شده','دریافت شده','خرج شده'][i]}</div>
          </div>
        ))}
      </div>

      <div><div style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg, marginBottom: 4 }}>حساب کاربری</div>{rows.map(r => <Row key={r.label} {...r} dark={dark} />)}</div>
      <div><div style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg, marginBottom: 4 }}>امنیت و تنظیمات</div>{security.concat(prefs).map(r => <Row key={r.label} {...r} dark={dark} />)}</div>
      <div><div style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg, marginBottom: 4 }}>پشتیبانی</div>{support.map(r => <Row key={r.label} {...r} dark={dark} />)}</div>

      <Button variant="secondary" style={{ borderColor: 'var(--status-error)', color: 'var(--status-error)' }} icon="log-out">خروج از حساب</Button>
    </div>
  );
}
