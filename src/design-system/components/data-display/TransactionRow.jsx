import React from 'react';
import { Icon } from '../core/Icon.jsx';
import { StatusBadge } from '../feedback/StatusBadge.jsx';

/** One row in a transaction list: icon, counterparty, timestamp, amount, status. */
export function TransactionRow({ icon = 'arrow-up-right', name, date, amount, status = 'done', negative = false }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
      borderBottom: '1px solid var(--border-subtle)',
    }}>
      <div style={{ width: 40, height: 40, borderRadius: 999, background: 'var(--lino-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon name={icon} size={18} color="#fff" />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-fa)', fontWeight: 500, fontSize: 13, color: 'var(--text-secondary)' }}>{name}</div>
        <div style={{ fontFamily: 'var(--font-en)', fontWeight: 400, fontSize: 11, color: 'var(--text-secondary)' }}>{date}</div>
      </div>
      <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
        <span style={{ fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 14, color: 'var(--text-primary)' }}>
          {negative ? '-' : ''}{amount}
        </span>
        <StatusBadge status={status} />
      </div>
    </div>
  );
}
