import React from 'react';
import { IconButton, Icon, Button } from '../../design-system/index.js';

const SUPPORT_PHONE = '021-91300000';
const SUPPORT_WEBSITE = 'lino.app';
const SUPPORT_EMAIL = 'support@lino.app';

/** Support — phone / website display plus Call, Website, Email actions. */
export function SupportPage({ dark, onBack }) {
  const fg = dark ? '#FFFFFF' : '#000000';
  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-page)';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  const infoRows = [
    { icon: 'phone-call', label: 'شماره پشتیبانی', value: SUPPORT_PHONE, dir: 'ltr' },
    { icon: 'globe', label: 'وب‌سایت لینو', value: SUPPORT_WEBSITE, dir: 'ltr' },
  ];

  return (
    <div data-name="support-page" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>پشتیبانی آنلاین</span>
      </div>

      <div style={{
        background: 'linear-gradient(135deg, var(--lino-blue) 0%, var(--lino-blue-2) 100%)',
        borderRadius: 18, padding: 16, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ width: 44, height: 44, borderRadius: 14, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon name="headphones" size={22} color="var(--lino-green)" />
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-fa)' }}>پشتیبانی ۲۴ ساعته</div>
          <div style={{ fontSize: 11, opacity: 0.85, fontFamily: 'var(--font-fa)', marginTop: 2 }}>هر روز هفته، تمام ساعات شبانه‌روز پاسخگوی شما هستیم</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {infoRows.map(r => (
          <div key={r.label} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon name={r.icon} size={16} color="var(--lino-blue)" />
            </div>
            <div>
              <div style={{ fontSize: 11, color: fg, fontFamily: 'var(--font-fa)' }}>{r.label}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-en)', direction: r.dir }}>{r.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Button variant="primary" fullWidth icon="phone-call" onClick={() => { window.location.href = `tel:${SUPPORT_PHONE.replace(/-/g, '')}`; }}>
          تماس با پشتیبانی
        </Button>
        <Button variant="secondary" fullWidth icon="external-link" onClick={() => window.open(`https://${SUPPORT_WEBSITE}`, '_blank')}>
          وب‌سایت لینو
        </Button>
        <Button variant="secondary" fullWidth icon="mail" onClick={() => { window.location.href = `mailto:${SUPPORT_EMAIL}`; }}>
          ارسال ایمیل
        </Button>
      </div>
    </div>
  );
}
