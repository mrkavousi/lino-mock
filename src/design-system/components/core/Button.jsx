import React, { useState } from 'react';
import { Icon } from './Icon.jsx';

/**
 * Lino button. Encodes the brand's exact state rules:
 * default (light: white bg / green icon / blue-or-black text — dark: charcoal bg / white text / green icon),
 * hover (a soft blue tint halo, never a solid blue fill), active (solid Lino colors),
 * disabled (flat gray, unclickable).
 */
export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'start',
  active = false,
  disabled = false,
  dark = false,
  fullWidth = false,
  children,
  onClick,
  style,
}) {
  const [hover, setHover] = useState(false);
  const pad = size === 'sm' ? '10px 16px' : size === 'lg' ? '18px 28px' : '14px 22px';
  const fontSize = size === 'sm' ? 13 : size === 'lg' ? 16 : 14;

  let bg, fg, border, iconColor;
  if (disabled) {
    bg = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)';
    fg = dark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.35)';
    border = 'none';
    iconColor = fg;
  } else if (variant === 'primary') {
    bg = active ? 'var(--lino-blue-2)' : 'var(--lino-blue)';
    fg = '#FFFFFF';
    iconColor = '#FFFFFF';
    border = 'none';
    if (hover) bg = 'linear-gradient(0deg, rgba(6,71,137,0.85), rgba(6,71,137,0.85)), var(--lino-blue)';
  } else if (variant === 'accent') {
    bg = active ? 'var(--lino-green-2)' : 'var(--lino-green)';
    fg = 'var(--lino-blue)';
    iconColor = 'var(--lino-blue)';
    border = 'none';
  } else if (variant === 'tile') {
    // Quick-access / service tile button per spec
    bg = dark ? '#1E293B' : active ? 'var(--lino-blue)' : '#FFFFFF';
    fg = dark ? '#FFFFFF' : active ? '#FFFFFF' : '#000000';
    iconColor = active ? '#FFFFFF' : 'var(--lino-green)';
    border = dark ? 'none' : active ? 'none' : '1px solid var(--border-subtle)';
    if (hover && !active) { bg = 'rgba(6,71,137,0.06)'; border = '1px solid rgba(6,71,137,0.18)'; }
  } else {
    // secondary / outline
    bg = active ? 'var(--lino-blue)' : 'transparent';
    fg = active ? '#FFFFFF' : 'var(--lino-blue)';
    iconColor = active ? '#FFFFFF' : 'var(--lino-blue)';
    border = '1.5px solid var(--lino-blue)';
    if (hover && !active) bg = 'rgba(6,71,137,0.08)';
  }

  return (
    <button
      onClick={disabled ? undefined : onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      disabled={disabled}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        width: fullWidth ? '100%' : undefined,
        padding: pad, borderRadius: 18, background: bg, color: fg, border,
        fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize,
        cursor: disabled ? 'not-allowed' : 'pointer', transition: 'background 0.15s ease, box-shadow 0.15s ease',
        flexDirection: iconPosition === 'end' ? 'row-reverse' : 'row',
        ...style,
      }}
    >
      {icon && <Icon name={icon} size={fontSize + 4} color={iconColor} />}
      {children}
    </button>
  );
}
