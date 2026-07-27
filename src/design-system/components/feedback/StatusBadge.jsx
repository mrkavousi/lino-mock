import React from 'react';
import { Icon } from '../core/Icon.jsx';

const MAP = {
  done: { bg: 'var(--lino-green)', fg: 'var(--lino-blue)', icon: 'check', label: 'Done' },
  pending: { bg: 'var(--lino-blue)', fg: 'var(--lino-green)', icon: 'clock', label: 'Pending' },
  failed: { bg: 'var(--status-error-bg)', fg: 'var(--status-error-dark)', icon: 'x', label: 'Failed' },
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
