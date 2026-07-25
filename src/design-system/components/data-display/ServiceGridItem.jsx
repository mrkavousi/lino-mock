import React from 'react';
import { Icon } from '../core/Icon.jsx';

/** Small icon+label tile — quick-access shortcuts, financial-services 4-up grid, daily services. */
export function ServiceGridItem({ icon, label, dark = false, disabled = false, badge, onClick }) {
  return (
    <div
      data-name="service-grid-item"
      onClick={disabled ? undefined : onClick}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 72,
        opacity: disabled ? 0.4 : 1, cursor: disabled ? 'not-allowed' : 'pointer', position: 'relative',
      }}>
      <div data-name="icon-circle" style={{
        width: 56, height: 56, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: dark ? '#1E293B' : '#FFFFFF', border: dark ? 'none' : '1px solid var(--border-subtle)',
      }}>
        <Icon name={icon} size={22} color={disabled ? '#94A3B8' : 'var(--lino-green)'} />
      </div>
      {badge && <span style={{ position: 'absolute', top: -2, right: 8, width: 8, height: 8, borderRadius: 999, background: 'var(--status-error)' }} />}
      <span style={{
        fontFamily: 'var(--font-fa)', fontWeight: 500, fontSize: 11, textAlign: 'center',
        color: dark ? '#F8FAFC' : 'var(--text-primary)',
      }}>{label}</span>
    </div>
  );
}
