import React from 'react';

/** Rounded receipt/transaction-detail card — label/value rows separated by subtle
 *  dividers, shared by the post-transaction receipt and the transaction-history detail view. */
export function ReceiptCard({ dark, rows, style }) {
  const sub = dark ? '#94A3B8' : 'var(--text-secondary)';
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  const divider = dark ? 'var(--dark-border)' : 'var(--border-subtle)';
  return (
    <div data-name="receipt-card" style={{ background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', borderRadius: 16, padding: '4px 18px', boxSizing: 'border-box', ...style }}>
      {rows.map(([label, value], i) => (
        <div key={label} data-name="receipt-card-row" style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '13px 0',
          borderBottom: i < rows.length - 1 ? `1px solid ${divider}` : 'none',
        }}>
          <span style={{ fontFamily: 'var(--font-fa)', fontSize: 13, fontWeight: 500, color: sub }}>{label}</span>
          <span style={{ fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 13, color: fg, textAlign: 'left' }}>{value}</span>
        </div>
      ))}
    </div>
  );
}
