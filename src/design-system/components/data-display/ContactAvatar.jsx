import React from 'react';

/** Circular initials avatar — recent-contacts row. */
export function ContactAvatar({ initials, name, color = 'var(--lino-blue)', dark = false }) {
  return (
    <div data-name="contact-avatar" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 56 }}>
      <div data-name="avatar-circle" style={{
        width: 44, height: 44, borderRadius: 999, background: color, color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 14,
      }}>{initials}</div>
      {name && <span style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: dark ? '#FFFFFF' : '#000000', textAlign: 'center' }}>{name}</span>}
    </div>
  );
}
