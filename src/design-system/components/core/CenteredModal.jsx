import React, { useEffect, useState } from 'react';

const ANIM_MS = 220;

/** Centered, responsive modal — replaces the BottomSheet for surfaces that
 *  aren't a mobile action/drawer (e.g. Share Account). Scales/fades in over
 *  a backdrop instead of sliding up from the bottom edge. */
export function CenteredModal({ open, onClose, dark = false, children, maxWidth = 380 }) {
  const [mounted, setMounted] = useState(open);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    let raf;
    let t;
    if (open) {
      setMounted(true);
      raf = requestAnimationFrame(() => setEntered(true));
    } else {
      setEntered(false);
      t = setTimeout(() => setMounted(false), ANIM_MS);
    }
    return () => { if (raf) cancelAnimationFrame(raf); if (t) clearTimeout(t); };
  }, [open]);

  if (!mounted) return null;

  return (
    <div
      data-name="centered-modal-backdrop"
      onClick={onClose}
      style={{
        position: 'absolute', inset: 0, zIndex: 20, background: 'rgba(9,14,24,0.5)',
        opacity: entered ? 1 : 0, transition: `opacity ${ANIM_MS}ms ease`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 20, boxSizing: 'border-box',
      }}
    >
      <div
        data-name="centered-modal-panel"
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
        style={{
          width: '100%', maxWidth, maxHeight: '85vh', overflowY: 'auto', boxSizing: 'border-box',
          background: dark ? 'var(--dark-surface-card)' : '#fff',
          borderRadius: 24, padding: 22,
          display: 'flex', flexDirection: 'column', gap: 16,
          transform: `scale(${entered ? 1 : 0.94})`, opacity: entered ? 1 : 0,
          transition: `transform ${ANIM_MS}ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity ${ANIM_MS}ms ease`,
          boxShadow: '0 24px 64px rgba(9,14,24,0.28)',
        }}
      >
        {children}
      </div>
    </div>
  );
}
