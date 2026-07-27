import React from 'react';
import { Button } from '../../../design-system/index.js';

function formatDigits(v) {
  const digits = v.replace(/[^0-9]/g, '');
  return digits ? Number(digits).toLocaleString('en-US') : '';
}

/** Shared amount entry — Toman input with a live Rial preview (1 Toman = 10 Rial). */
export function AmountStep({ dark, amount, setAmount, onConfirm, label = 'مبلغ انتقال' }) {
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';
  const rial = amount ? `${(Number(amount.replace(/,/g, '')) * 10).toLocaleString('en-US')} ریال` : null;

  return (
    <>
      <div data-name="amount-label" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 14, color: fg }}>{label}</div>
      <input
        value={amount}
        onChange={(e) => setAmount(formatDigits(e.target.value))}
        placeholder="0"
        dir="ltr"
        inputMode="numeric"
        style={{
          width: '100%', boxSizing: 'border-box', padding: '18px 16px', borderRadius: 14,
          border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`,
          background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', color: fg,
          fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 22, textAlign: 'center',
        }}
      />
      <div data-name="amount-preview" style={{ textAlign: 'center', fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>
        {amount ? `${amount} تومان` : 'تومان'}{rial ? ` · ${rial}` : ''}
      </div>
      <div data-name="amount-footer" style={{ marginTop: 'auto' }}>
        <Button variant="primary" fullWidth disabled={!amount} onClick={onConfirm}>ادامه</Button>
      </div>
    </>
  );
}
