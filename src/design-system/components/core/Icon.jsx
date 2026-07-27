import React from 'react';

const ICON_ALIASES = {
  grid: 'layout-grid',
};

// Icon set: Lucide (CDN, unpkg.com/lucide-static) — substituted because
// the Figma source defines no icon component/font of its own. Rendered via a
// CSS mask so `color` fully tints the glyph like a native icon font would.
export function Icon({ name, size = 20, color = 'currentColor', style, ...props }) {
  const iconName = ICON_ALIASES[name] || name;
  const url = `https://unpkg.com/lucide-static@0.462.0/icons/${iconName}.svg`;
  return (
    <span
      role="img"
      aria-label={name}
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        backgroundColor: color,
        WebkitMaskImage: `url(${url})`,
        maskImage: `url(${url})`,
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        flexShrink: 0,
        ...style,
      }}
      {...props}
    />
  );
}
