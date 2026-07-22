import React from 'react';
import { Button } from '../../../design-system/index.js';

/** Shared review screen — every flow lands here before Authentication. */
export function ReviewStep({ dark, rows, amountLabel, amount, onConfirm }) {
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  const sub = dark ? '#94A3B8' : 'var(--text-secondary)';
  return (
    <>
      <div style={{ background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', borderRadius: 20, padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {amountLabel && (
          <div style={{ textAlign: 'center', paddingBottom: 10, borderBottom: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}` }}>
            <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: sub }}>{amountLabel}</div>
            <div style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 24, color: fg, marginTop: 4 }}>{amount}</div>
          </div>
        )}
        {rows.map(([label, value]) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>{label}</span>
            <span style={{ fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 13, color: fg }}>{value}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 'auto' }}>
        <Button variant="primary" fullWidth onClick={onConfirm}>تأیید و ادامه</Button>
      </div>
    </>
  );
}
