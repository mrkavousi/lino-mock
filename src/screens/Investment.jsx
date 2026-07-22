import React from 'react';
import { IconButton, BentoTile, PromoBanner, Button } from '../design-system/index.js';
import { investmentServices, investmentOpportunities } from '../data.js';

export function Investment({ dark }) {
  const bg = dark ? 'var(--dark-surface-page)' : '#fff';
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  const sub = dark ? '#94A3B8' : 'var(--text-secondary)';
  return (
    <div style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>سرمایه گذاری</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 8 }}>
        {investmentServices.map((s, i) => <BentoTile key={i} label={s.label} tone={s.tone} height={80} />)}
      </div>

      <PromoBanner eyebrow="اعتبار اقساطی" title="اعتبار اقساطی دریافت کنید" subtitle="خرید هوشمند با پشتوانه بانکی" actionLabel="درخواست" />

      <div style={{ background: 'var(--lino-green)', borderRadius: 20, padding: 16, textAlign: 'center', fontFamily: 'var(--font-fa)', fontWeight: 600, color: 'var(--lino-blue)' }}>
        بنر تبلیغاتی — کمپین‌های فعال
      </div>

      <div style={{ background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', borderRadius: 20, padding: 18, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 15, color: fg }}>پورتفولیوی خود را ایده‌آل کنید</div>
          <div style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub, marginTop: 4 }}>تنوع دارایی، مدیریت ریسک و سبد متعادل</div>
          <Button variant="secondary" size="sm" style={{ marginTop: 10 }}>مشاهده پیشنهادها</Button>
        </div>
        <div style={{ width: 56, height: 56, borderRadius: 999, background: 'linear-gradient(135deg,#FFD764,#FFBE32)', flexShrink: 0 }} />
      </div>

      <div>
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 15, color: fg }}>سایر فرصت های سرمایه گذاری</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
          {investmentOpportunities.map((o, i) => (
            <div key={i} style={{ border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`, borderRadius: 16, padding: 14, display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg }}>{o.name}</div>
                <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: sub, marginTop: 2 }}>{o.desc}</div>
                <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: sub, marginTop: 2 }}>ریسک: {o.risk}</div>
              </div>
              <div style={{ fontFamily: 'var(--font-en)', fontWeight: 700, color: 'var(--status-success)' }}>{o.annual}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
