import React from 'react';
import { Icon } from './Icon.jsx';

/* ============================================================
   PageHeader v1 — Unified app header
   --------------------------------------------------------
   The single source of truth for the top bar on every screen.
   Replaces the 13 different inline header blocks scattered
   across Home, Cards, Profile, Verification, etc.

   Three variants:
     1. <PageHeader variant="back-title" title="..." onBack={fn} />
        — back arrow on the right (RTL), title centered, optional
          trailing action slot on the left.
     2. <PageHeader variant="title" title="..." action={...} />
        — title on the right (RTL), optional leading icon + trailing
          action slot. Used for top-level tab screens (Cards, Financial,
          Investment, International, Transfer, TransactionCenter).
     3. <PageHeader variant="identity" name="..." level="سطح ۲"
                      onProfile={fn} action={...} />
        — avatar + name + level badge on the right, optional trailing
          action on the left. Used only on Home.

   All variants:
     - 48px tall (compact)
     - Sticky at top with a soft blur backdrop so the page content
       can scroll underneath cleanly
     - 1px hairline border at the bottom
     - Match the soft-minimal look: pure black/white text, no gradient
     - All interactive elements are spring-press buttons
   ============================================================ */

function BackButton({ onClick, dark, ariaLabel = 'بازگشت' }) {
  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel}
      style={{
        width: 36, height: 36, borderRadius: 999, border: 'none',
        background: 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', flexShrink: 0,
        transition: 'background var(--motion-fast) var(--ease-out), transform var(--motion-fast) var(--ease-spring-2)',
      }}
      onMouseDown={(e) => { e.currentTarget.style.background = dark ? 'rgba(255,255,255,0.06)' : 'rgba(6,71,137,0.06)'; e.currentTarget.style.transform = 'scale(0.92)'; }}
      onMouseUp={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'scale(1)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'scale(1)'; }}
      onTouchStart={(e) => { e.currentTarget.style.background = dark ? 'rgba(255,255,255,0.06)' : 'rgba(6,71,137,0.06)'; e.currentTarget.style.transform = 'scale(0.92)'; }}
      onTouchEnd={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'scale(1)'; }}
    >
      {/* In RTL, "back" is a right-pointing chevron */}
      <Icon name="chevron-right" size={20} color={dark ? '#FFFFFF' : '#000000'} />
    </button>
  );
}

function ActionButton({ onClick, dark, label, icon, children }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      style={{
        width: 36, height: 36, borderRadius: 999, border: 'none',
        background: 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', flexShrink: 0,
        transition: 'background var(--motion-fast) var(--ease-out), transform var(--motion-fast) var(--ease-spring-2)',
      }}
      onMouseDown={(e) => { e.currentTarget.style.background = dark ? 'rgba(255,255,255,0.06)' : 'rgba(6,71,137,0.06)'; e.currentTarget.style.transform = 'scale(0.92)'; }}
      onMouseUp={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'scale(1)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'scale(1)'; }}
      onTouchStart={(e) => { e.currentTarget.style.background = dark ? 'rgba(255,255,255,0.06)' : 'rgba(6,71,137,0.06)'; e.currentTarget.style.transform = 'scale(0.92)'; }}
      onTouchEnd={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'scale(1)'; }}
    >
      {icon ? <Icon name={icon} size={18} color={dark ? '#FFFFFF' : '#000000'} /> : children}
    </button>
  );
}

/* ----- Back + Title variant (for secondary pages) -----
   Layout (RTL): [trailing action?] [title (centered, flex 1)] [back button (right edge)]
   In RTL, "back" lives on the right; "leading" lives on the left. */
export function PageHeader({
  variant = 'title',
  dark = false,
  title,
  subtitle,
  onBack,
  action,                 // optional trailing action (left in RTL)
  leading,                // optional leading action (right in RTL) — same slot as back, override carefully
  /* identity-variant props */
  name,
  level,
  onProfile,
  avatarInitial = 'HB',
}) {
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)';
  const hairline = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  /* Common sticky bar shell — same dimensions + backdrop for all variants */
  const shellStyle = {
    position: 'sticky', top: 0, zIndex: 10,
    height: 48,
    display: 'flex', alignItems: 'center', gap: 8,
    padding: '0 12px',
    background: dark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(248, 252, 254, 0.85)',
    backdropFilter: 'blur(20px) saturate(180%)',
    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
    borderBottom: `1px solid ${hairline}`,
    flexShrink: 0,
  };

  /* ---- Variant 1: back + title ---- */
  if (variant === 'back-title') {
    return (
      <header data-name="page-header" data-variant="back-title" style={shellStyle}>
        {/* Trailing action lives on the LEFT (the "next" slot in RTL) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, minWidth: 36, justifyContent: 'flex-start' }}>
          {action}
        </div>
        {/* Title block, centered, grows to fill */}
        <div style={{
          flex: 1, minWidth: 0, textAlign: 'center',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
        }}>
          <h1 style={{
            margin: 0, fontFamily: 'var(--font-fa)', fontWeight: 700,
            fontSize: 15, color: fg, lineHeight: 1.2,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>{title}</h1>
          {subtitle && (
            <span style={{
              fontFamily: 'var(--font-fa)', fontSize: 10, color: sub, lineHeight: 1.2,
              marginTop: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>{subtitle}</span>
          )}
        </div>
        {/* Back button on the RIGHT (the "previous" slot in RTL) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, minWidth: 36, justifyContent: 'flex-end' }}>
          {leading}
          {onBack && <BackButton onClick={onBack} dark={dark} />}
        </div>
      </header>
    );
  }

  /* ---- Variant 2: title only (for top-level tab screens) ---- */
  if (variant === 'title') {
    return (
      <header data-name="page-header" data-variant="title" style={shellStyle}>
        {/* Title block on the RIGHT (RTL) */}
        <div style={{
          flex: 1, minWidth: 0, textAlign: 'right',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          paddingRight: 4,
        }}>
          <h1 style={{
            margin: 0, fontFamily: 'var(--font-fa)', fontWeight: 700,
            fontSize: 16, color: fg, lineHeight: 1.2,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>{title}</h1>
          {subtitle && (
            <span style={{
              fontFamily: 'var(--font-fa)', fontSize: 11, color: sub, lineHeight: 1.2,
              marginTop: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>{subtitle}</span>
          )}
        </div>
        {/* Trailing action on the LEFT */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
          {action}
        </div>
      </header>
    );
  }

  /* ---- Variant 3: identity (avatar + name + level) + actions ---- */
  if (variant === 'identity') {
    return (
      <header data-name="page-header" data-variant="identity" style={shellStyle}>
        {/* Identity block on the RIGHT (RTL): avatar + name + level badge */}
        <div
          data-name="page-header-identity"
          onClick={onProfile}
          style={{
            flex: 1, minWidth: 0,
            display: 'flex', alignItems: 'center', gap: 10,
            cursor: onProfile ? 'pointer' : 'default',
            paddingRight: 4,
          }}
        >
          <div style={{
            width: 32, height: 32, borderRadius: 999,
            background: 'var(--lino-green)', color: 'var(--lino-blue)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-en)', fontWeight: 800, fontSize: 13,
            flexShrink: 0,
          }}>{avatarInitial}</div>
          <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
            {subtitle && (
              <span style={{ fontFamily: 'var(--font-fa)', fontSize: 10, color: sub, lineHeight: 1 }}>
                {subtitle}
              </span>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
              <span style={{
                fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 13, color: fg,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>{name}</span>
              {level && (
                <span style={{
                  background: 'var(--lino-green)', color: 'var(--lino-blue)',
                  fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 9,
                  padding: '2px 7px', borderRadius: 999, flexShrink: 0,
                }}>{level}</span>
              )}
            </div>
          </div>
        </div>
        {/* Trailing action(s) on the LEFT */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
          {action}
        </div>
      </header>
    );
  }

  return null;
}
