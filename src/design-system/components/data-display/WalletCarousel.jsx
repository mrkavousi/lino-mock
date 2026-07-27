import React, { useEffect, useRef, useState } from 'react';

/* ============================================================
   WalletCarousel — flat, minimal, mono-tone
   - Active card: full opacity, full size
   - Adjacent cards: gentle edge peek (8% width visible) with a
     soft fade so the user knows more cards exist
   - No 3D, no scale, no translation — the active card stays
     exactly where the layout puts it
   - Dot indicator: clean pill animation, no shadow halo
   - Smooth scroll-snap drives `active` via the same scroller
   ============================================================ */

export function WalletCarousel({
  items = [],
  active = 0,
  onActiveChange,
  renderItem,
  dark = false,
  ariaLabel = 'wallet carousel',
}) {
  const scrollerRef = useRef(null);
  const itemRefs = useRef([]);
  const [dragging, setDragging] = useState(false);

  /* Sync scroll position when `active` changes externally (e.g. via dot click). */
  useEffect(() => {
    const el = scrollerRef.current;
    const target = itemRefs.current[active];
    if (!el || !target) return;
    const cardWidth = target.offsetWidth;
    const gap = 12;
    const left = target.offsetLeft - (el.clientWidth - cardWidth) / 2;
    el.scrollTo({ left, behavior: 'smooth' });
  }, [active]);

  function handleScroll() {
    if (dragging) return;
    const el = scrollerRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;
    itemRefs.current.forEach((node, i) => {
      if (!node) return;
      const nodeCenter = node.offsetLeft + node.offsetWidth / 2;
      const d = Math.abs(nodeCenter - center);
      if (d < bestDist) { bestDist = d; bestIdx = i; }
    });
    if (bestIdx !== active && onActiveChange) onActiveChange(bestIdx);
  }

  function handlePointerDown() { setDragging(true); }
  function handlePointerUp() {
    /* Defer just long enough for the scroll-end snap to settle. */
    setTimeout(() => setDragging(false), 120);
  }

  return (
    <div data-name="wallet-carousel">
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-label={ariaLabel}
        style={{
          display: 'flex', gap: 12,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
          padding: '4px 36px 12px',
          scrollBehavior: 'smooth',
        }}
      >
        {items.map((item, i) => {
          const isActive = i === active;
          return (
            <div
              key={i}
              ref={(el) => { itemRefs.current[i] = el; }}
              data-name={`wallet-carousel-item-${i}`}
              onClick={() => onActiveChange && onActiveChange(i)}
              style={{
                flexShrink: 0,
                width: '88%',
                scrollSnapAlign: 'center',
                scrollSnapStop: 'always',
                opacity: isActive ? 1 : 0.55,
                transition: dragging
                  ? 'none'
                  : 'opacity var(--motion-base) var(--ease-out)',
                cursor: 'pointer',
              }}
            >
              {renderItem(item, i, isActive)}
            </div>
          );
        })}
      </div>

      {/* Dot indicator — clean pill, no halo */}
      <div
        data-name="wallet-carousel-dots"
        style={{
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          gap: 6, marginTop: 8,
        }}
      >
        {items.map((_, i) => {
          const isActive = i === active;
          return (
            <button
              key={i}
              onClick={() => onActiveChange && onActiveChange(i)}
              aria-label={`slide ${i + 1}`}
              style={{
                width: isActive ? 20 : 6,
                height: 6,
                borderRadius: 999,
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                background: isActive
                  ? 'var(--lino-blue)'
                  : (dark ? 'var(--dark-border)' : 'var(--border-default)'),
                transition: 'all var(--motion-base) var(--ease-out)',
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
