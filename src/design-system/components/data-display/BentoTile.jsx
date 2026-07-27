import React from 'react';

/** Bento-grid tile for Investment / International Services — strictly Lino blue or lime, per spec. */
export function BentoTile({ label, tone = 'blue', span = 1, height = 100, onClick }) {
  const bg = tone === 'lime' ? 'var(--lino-green)' : 'var(--lino-blue)';
  const fg = tone === 'lime' ? 'var(--lino-blue)' : '#FFFFFF';
  return (
    <div data-name="bento-tile" onClick={onClick} style={{
      gridColumn: `span ${span}`, height, borderRadius: 20, background: bg, color: fg,
      display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 12,
      fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 14, cursor: 'pointer', boxSizing: 'border-box',
    }}>{label}</div>
  );
}
