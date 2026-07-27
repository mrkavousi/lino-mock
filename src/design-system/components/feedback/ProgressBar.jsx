import React from 'react';

/** KYC-style step progress: filled lime segments up to `step` of `steps`. */
export function ProgressBar({ step = 1, steps = 4, dark = false }) {
  return (
    <div data-name="progress-bar" style={{ display: 'flex', gap: 6, width: '100%' }}>
      {Array.from({ length: steps }).map((_, i) => (
        <div key={i} data-name="progress-segment" style={{
          flex: 1, height: 6, borderRadius: 999,
          background: i < step ? 'var(--lino-green)' : dark ? 'var(--dark-border)' : 'var(--border-default)',
        }} />
      ))}
    </div>
  );
}
