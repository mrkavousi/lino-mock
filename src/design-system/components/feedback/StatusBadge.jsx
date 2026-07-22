import React from 'react';
import { Icon } from '../core/Icon.jsx';

const MAP = {
  done: { bg: 'var(--status-success-bg)', fg: 'var(--lino-green)', icon: 'check', label: 'Done' },
  pending: { bg: 'var(--status-pending-bg)', fg: '#DF7F00', icon: 'clock', label: 'Pending' },
  failed: { bg: 'rgba(240,68,56,0.12)', fg: 'var(--status-error)', icon: 'x', label: 'Failed' },
};

export function StatusBadge({ status = 'done', label }) {
  const s = MAP[status] || MAP.done;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 8px',
      borderRadius: 999, background: s.bg, fontFamily: 'var(--font-en)', fontWeight: 500,
      fontSize: 10, color: s.fg, whiteSpace: 'nowrap',
    }}>
      <Icon name={s.icon} size={10} color={s.fg} />
      {label || s.label}
    </span>
  );
}
