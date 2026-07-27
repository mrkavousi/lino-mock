import React from 'react';

export function Card({ dark = false, padding = 20, radius = 24, children, style }) {
  return (
    <div
      data-name="card"
      style={{
        background: dark ? 'var(--dark-surface-card)' : 'var(--surface-card)',
        border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
        borderRadius: radius,
        padding,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
