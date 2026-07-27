import React from 'react';

export function Switch({ checked, onChange, disabled = false, ariaLabel }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={(e) => {
        e.stopPropagation();
        if (!disabled && onChange) onChange(!checked);
      }}
      style={{
        width: 44,
        height: 24,
        borderRadius: 999,
        background: checked ? 'var(--lino-blue)' : 'rgba(0, 0, 0, 0.2)',
        position: 'relative',
        border: 'none',
        padding: 0,
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'background-color 200ms ease',
        display: 'inline-block',
        opacity: disabled ? 0.5 : 1,
        flexShrink: 0,
        outline: 'none',
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: 2,
          right: checked ? 2 : 22,
          width: 20,
          height: 20,
          borderRadius: 999,
          background: checked ? 'var(--lino-green)' : '#FFFFFF',
          boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
          transition: 'right 200ms ease, background-color 200ms ease',
          display: 'block',
        }}
      />
    </button>
  );
}
