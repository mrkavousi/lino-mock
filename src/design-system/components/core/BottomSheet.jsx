import React, { useEffect, useRef, useState } from 'react';

const ANIM_MS = 300;

/** Generic modal bottom sheet — used by Transfer Center, Transaction Details, and
 *  Receipt's "more options" menu. Slides up from the bottom on open (never appears
 *  instantly) and can be dismissed by dragging the top handle down past a threshold,
 *  in addition to tapping the backdrop. */
export function BottomSheet({ open, onClose, dark = false, title, children }) {
  const [mounted, setMounted] = useState(open);
  const [entered, setEntered] = useState(false);
  const [dragY, setDragY] = useState(0);
  const draggingRef = useRef(false);
  const startYRef = useRef(0);
  const panelHeightRef = useRef(400);
  const panelRef = useRef(null);

  useEffect(() => {
    let raf;
    let t;
    if (open) {
      setDragY(0);
      setMounted(true);
      raf = requestAnimationFrame(() => setEntered(true));
    } else {
      setEntered(false);
      t = setTimeout(() => { setMounted(false); setDragY(0); }, ANIM_MS);
    }
    return () => { if (raf) cancelAnimationFrame(raf); if (t) clearTimeout(t); };
  }, [open]);

  if (!mounted) return null;

  function handlePointerDown(e) {
    draggingRef.current = true;
    startYRef.current = e.clientY;
    panelHeightRef.current = panelRef.current?.offsetHeight || 400;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }
  function handlePointerMove(e) {
    if (!draggingRef.current) return;
    setDragY(Math.max(0, e.clientY - startYRef.current));
  }
  function handlePointerUp(e) {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    if (dragY > panelHeightRef.current * 0.25) {
      onClose();
    } else {
      setDragY(0);
    }
  }

  return (
    <div
      data-name="sheet-backdrop"
      onClick={onClose}
      style={{
        position: 'absolute', inset: 0, zIndex: 20, background: 'rgba(9,14,24,0.45)',
        opacity: entered ? 1 : 0, transition: `opacity ${ANIM_MS}ms ease`,
        display: 'flex', alignItems: 'flex-end',
      }}
    >
      <div
        ref={panelRef}
        data-name="sheet-panel"
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
        style={{
          width: '100%', maxHeight: '82%', overflowY: 'auto', boxSizing: 'border-box',
          background: dark ? 'var(--dark-surface-card)' : '#fff',
          borderRadius: '28px 28px 0 0', padding: '10px 20px 28px',
          display: 'flex', flexDirection: 'column', gap: 16,
          transform: `translateY(${entered ? `${dragY}px` : '100%'})`,
          transition: draggingRef.current ? 'none' : `transform ${ANIM_MS}ms cubic-bezier(0.32, 0.72, 0, 1)`,
        }}
      >
        <div
          data-name="drag-handle-hitbox"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ display: 'flex', justifyContent: 'center', padding: '10px 0', marginTop: -4, marginBottom: -6, cursor: 'grab', touchAction: 'none' }}
        >
          <div data-name="drag-handle" style={{ width: 40, height: 4, borderRadius: 999, background: dark ? 'var(--dark-border)' : 'var(--border-default)' }} />
        </div>
        {title && (
          <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 16, color: dark ? '#FFFFFF' : '#000000' }}>
            {title}
          </span>
        )}
        {children}
      </div>
    </div>
  );
}
