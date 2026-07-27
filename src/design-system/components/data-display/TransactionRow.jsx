import React, { useState } from 'react';
import { Icon } from '../core/Icon.jsx';
import { StatusBadge } from '../feedback/StatusBadge.jsx';

/* ============================================================
   TransactionRow v2 — soft-minimal banking list row
   - Press state (subtle scale + soft tint)
   - Smooth color/icon transitions
   ============================================================ */
export function TransactionRow({ icon = 'arrow-up-right', name, date, amount, status = 'done', negative = false, dark = false }) {
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';
  const [pressed, setPressed] = useState(false);
  return (
    <div
      data-name="transaction-row"
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
        borderBottom: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
        background: pressed
          ? (dark ? 'rgba(183,221,0,0.04)' : 'rgba(6,71,137,0.04)')
          : 'transparent',
        transition: 'background var(--motion-fast) var(--ease-out)',
      }}
    >
      <div data-name="icon-circle" style={{
        width: 40, height: 40, borderRadius: 999, background: 'var(--lino-blue)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.10)',
      }}>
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
