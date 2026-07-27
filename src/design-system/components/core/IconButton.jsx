import React, { useState } from 'react';
import { Icon } from './Icon.jsx';

/* ============================================================
   IconButton v2 — spring press state
   - Tactile scale-down on press (88%)
   - Hover/active color tints use motion tokens
   ============================================================ */
export function IconButton({ icon, size = 36, dark = false, active = false, onClick, style }) {
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);
  const bg = active
    ? 'var(--lino-blue)'
    : dark
      ? '#1E293B'
      : hover
        ? 'rgba(6,71,137,0.10)'
        : '#F6F8FA';
  const color = active
    ? '#FFFFFF'
    : dark
      ? 'var(--lino-green)'
      : '#000000';
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      style={{
        width: size, height: size, borderRadius: 999,
        background: bg, border: 'none',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer',
        transition: 'background var(--motion-fast) var(--ease-out), transform var(--motion-fast) var(--ease-spring-2)',
        transform: pressed ? 'scale(0.88)' : 'scale(1)',
        ...style,
      }}
    >
      <Icon name={icon} size={size * 0.5} color={color} />
    </button>
  );
}
