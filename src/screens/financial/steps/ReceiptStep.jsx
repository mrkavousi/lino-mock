import React from 'react';
import { Icon, Button } from '../../../design-system/index.js';

/** Shared success receipt — every flow returns Home from here. */
export function ReceiptStep({ dark, amount, rows, onHome }) {
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  const sub = dark ? '#94A3B8' : 'var(--text-secondary)';
  const tracking = `LN-${Math.floor(10000000 + Math.random() * 89999999)}`;

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, marginTop: 8 }}>
        <div style={{ width: 64, height: 64, borderRadius: 999, background: 'var(--status-success-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="check" size={30} color="var(--lino-blue)" />
        </div>
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 16, color: fg }}>پرداخت با موفقیت انجام شد</span>
        {amount && <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 22, color: fg }}>{amount}</span>}
      </div>

      <div style={{ background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', borderRadius: 20, padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {rows.map(([label, value]) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>{label}</span>
            <span style={{ fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 13, color: fg }}>{value}</span>
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>شماره پیگیری</span>
          <span style={{ fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 13, color: fg }}>{tracking}</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <Button variant="secondary" size="sm" icon="download" style={{ flex: 1 }}>دریافت رسید</Button>
        <Button variant="secondary" size="sm" icon="share-2" style={{ flex: 1 }}>اشتراک‌گذاری</Button>
      </div>

      <div style={{ marginTop: 'auto' }}>
        <Button variant="primary" fullWidth onClick={onHome}>بازگشت به خانه</Button>
      </div>
    </>
  );
}
