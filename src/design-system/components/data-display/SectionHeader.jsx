import React from 'react';

/** Section title + optional "view all" link — recurring list-header pattern. */
export function SectionHeader({ title, actionLabel = 'مشاهده همه', onAction, dark = false }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
      <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 15, color: dark ? '#F8FAFC' : 'var(--text-primary)' }}>{title}</span>
      {onAction && <button onClick={onAction} style={{ background: 'none', border: 'none', color: 'var(--lino-blue)', fontFamily: 'var(--font-fa)', fontSize: 12, fontWeight: 500, cursor: 'pointer' }}>{actionLabel}</button>}
    </div>
  );
}
