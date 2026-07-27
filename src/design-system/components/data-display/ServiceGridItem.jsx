import React from 'react';
import { Icon } from '../core/Icon.jsx';

/** Small icon+label tile — quick-access shortcuts, financial-services 4-up grid, daily services. */
export function ServiceGridItem({ icon, label, dark = false, disabled = false, badge, onClick }) {
  const circleBg = dark ? 'var(--dark-surface-muted)' : 'var(--lino-blue-soft)';
  const iconColor = dark ? 'var(--lino-green)' : 'var(--lino-blue)';
  const textColor = dark ? '#FFFFFF' : '#000000';

  return (
    <div
      data-name="service-grid-item"
      onClick={disabled ? undefined : onClick}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: '100%',
        opacity: disabled ? 0.4 : 1, cursor: disabled ? 'not-allowed' : 'pointer', position: 'relative',
        boxSizing: 'border-box', padding: '4px 0',
      }}>
      <div data-name="icon-circle" style={{
        width: 52, height: 52, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: circleBg, border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
        boxShadow: dark ? 'none' : '0 2px 6px rgba(6,71,137,0.04)',
      }}>
        <Icon name={icon} size={22} color={iconColor} />
      </div>
      {badge && <span style={{ position: 'absolute', top: 2, right: '25%', width: 8, height: 8, borderRadius: 999, background: 'var(--status-error)' }} />}
      <span style={{
        fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 11, textAlign: 'center',
        color: textColor, lineHeight: 1.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%'
      }}>{label}</span>
    </div>
  );
}
