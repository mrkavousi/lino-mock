import React from 'react';
import { Button } from '../../../design-system/index.js';

/** Shared review screen — every flow lands here before Authentication. */
export function ReviewStep({ dark, rows, amountLabel, amount, onConfirm }) {
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';
  return (
    <>
      <div data-name="review-card" style={{ background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', borderRadius: 20, padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {amountLabel && (
          <div data-name="review-amount-block" style={{ textAlign: 'center', paddingBottom: 10, borderBottom: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}` }}>
            <div data-name="review-amount-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: sub }}>{amountLabel}</div>
            <div data-name="review-amount-value" style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 24, color: fg, marginTop: 4 }}>{amount}</div>
          </div>
        )}
        {rows.map(([label, value]) => (
          <div key={label} data-name="review-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>{label}</span>
            <span style={{ fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 13, color: fg }}>{value}</span>
          </div>
        ))}
      </div>
      <div data-name="review-footer" style={{ marginTop: 'auto' }}>
        <Button variant="primary" fullWidth onClick={onConfirm}>تأیید و ادامه</Button>
      </div>
    </>
  );
}
