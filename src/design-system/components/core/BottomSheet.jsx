import React from 'react';

/** Generic modal bottom sheet — used by Transfer Center and Transaction Details. */
export function BottomSheet({ open, onClose, dark = false, title, children }) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'absolute', inset: 0, zIndex: 20, background: 'rgba(9,14,24,0.45)',
        display: 'flex', alignItems: 'flex-end',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
        style={{
          width: '100%', maxHeight: '82%', overflowY: 'auto', boxSizing: 'border-box',
          background: dark ? 'var(--dark-surface-card)' : '#fff',
          borderRadius: '28px 28px 0 0', padding: '10px 20px 28px',
          display: 'flex', flexDirection: 'column', gap: 16,
        }}
      >
        <div style={{ width: 40, height: 4, borderRadius: 999, background: dark ? 'var(--dark-border)' : 'var(--border-default)', alignSelf: 'center', marginTop: 6 }} />
        {title && (
          <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 16, color: dark ? '#F8FAFC' : 'var(--text-primary)' }}>
            {title}
          </span>
        )}
        {children}
      </div>
    </div>
  );
}
