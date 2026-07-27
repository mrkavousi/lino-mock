import React, { useEffect, useRef, useState } from 'react';

/* ============================================================
   Switch v2 — soft-minimal banking toggle
   - Spring-eased thumb (uses transition with --ease-spring-2)
   - Background color smoothly transitions between on/off
   - Slight thumb scale on drag for tactile feel
   ============================================================ */
export function Switch({ checked, onChange, disabled = false, ariaLabel }) {
  const [dragging, setDragging] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  function handleClick(e) {
    e.stopPropagation();
    if (disabled) return;
    setDragging(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setDragging(false), 180);
    if (onChange) onChange(!checked);
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={handleClick}
      onMouseDown={() => !disabled && setDragging(true)}
      onMouseUp={() => setDragging(false)}
      onMouseLeave={() => setDragging(false)}
      onTouchStart={() => !disabled && setDragging(true)}
      onTouchEnd={() => setDragging(false)}
      style={{
        width: 46,
        height: 26,
        borderRadius: 999,
        background: checked
          ? 'var(--lino-blue)'
          : 'rgba(18, 24, 38, 0.18)',
        position: 'relative',
        border: 'none',
        padding: 0,
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'background-color var(--motion-base) var(--ease-out), opacity var(--motion-fast) var(--ease-out)',
        display: 'inline-block',
        opacity: disabled ? 0.5 : 1,
        flexShrink: 0,
        outline: 'none',
        boxShadow: checked
          ? 'inset 0 1px 2px rgba(6,71,137,0.20), 0 1px 2px rgba(6,71,137,0.18)'
          : 'inset 0 1px 2px rgba(0,0,0,0.10)',
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: 3,
          right: checked ? 3 : 23,
          width: 20,
          height: 20,
          borderRadius: 999,
          background: '#FFFFFF',
          boxShadow: dragging
            ? '0 2px 6px rgba(0,0,0,0.30)'
            : '0 1px 3px rgba(0,0,0,0.20)',
          transition: 'right var(--motion-spring) var(--ease-spring-2), transform var(--motion-fast) var(--ease-out), box-shadow var(--motion-fast) var(--ease-out)',
          display: 'block',
          transform: dragging ? 'scale(1.12)' : 'scale(1)',
        }}
      />
    </button>
  );
}
