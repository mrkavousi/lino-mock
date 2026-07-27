import React from 'react';
import { Icon } from '../core/Icon.jsx';
import { StatusBadge } from '../feedback/StatusBadge.jsx';

/** One row in a transaction list: icon, counterparty, timestamp, amount, status. */
export function TransactionRow({ icon = 'arrow-up-right', name, date, amount, status = 'done', negative = false, dark = false }) {
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';
  return (
    <div data-name="transaction-row" style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
      borderBottom: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
    }}>
      <div data-name="icon-circle" style={{ width: 40, height: 40, borderRadius: 999, background: 'var(--lino-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon name={icon} size={18} color="#fff" />
      </div>
      <div data-name="info-column" style={{ flex: 1, minWidth: 0 }}>
        <div data-name="counterparty-name" style={{ fontFamily: 'var(--font-fa)', fontWeight: 500, fontSize: 13, color: sub }}>{name}</div>
        <div data-name="transaction-date" style={{ fontFamily: 'var(--font-en)', fontWeight: 400, fontSize: 11, color: sub }}>{date}</div>
      </div>
      <div data-name="amount-column" style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
        <span style={{ fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 14, color: fg }}>
          {negative ? '-' : ''}{amount}
        </span>
        <StatusBadge status={status} />
      </div>
    </div>
  );
}
