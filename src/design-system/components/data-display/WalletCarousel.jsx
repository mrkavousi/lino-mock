import React, { useEffect, useRef, useState } from 'react';

/* ============================================================
   WalletCarousel — stacked-depth spring-snap wallet/card carousel
   - Active card: scale 1, opacity 1, fully visible
   - Adjacent cards: scaled down + faded + peeked
   - Dot indicator: animated spring on index change
   - Swipe (scroll-snap-mandatory) drives the same `active` prop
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
  const dragStartRef = useRef(0);
  const scrollStartRef = useRef(0);

  /* Sync scroll position when active changes externally (e.g. via dot click). */
  useEffect(() => {
    const el = scrollerRef.current;
    const target = itemRefs.current[active];
    if (!el || !target) return;
    const cardWidth = target.offsetWidth;
    const gap = 16; /* keep in sync with the gap below */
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

  function handlePointerDown(e) {
    setDragging(true);
    dragStartRef.current = e.clientX;
    scrollStartRef.current = scrollerRef.current?.scrollLeft || 0;
  }
  function handlePointerUp() {
    /* Defer just long enough for the scroll-end snap to settle. */
    setTimeout(() => setDragging(false), 120);
  }

  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  return (
    <div data-name="wallet-carousel">
      {/* Stacked-depth background peek — a "shadow stack" behind the active
          card that hints at the depth. Sits between the scroller and the page
          background, never intercepts pointer events. */}
      <div
        aria-hidden
        style={{
          position: 'relative', margin: '0 -20px 0',
        }}
      >
        {/* Decorative behind-stack: ghosted cards offset to show depth */}
        {items.map((_, i) => {
          if (i === active) return null;
          const offset = i - active;
          return (
            <div
              key={`ghost-${i}`}
              style={{
                position: 'absolute',
                top: 16 + Math.min(Math.abs(offset), 2) * 8,
                left: '50%',
                width: '78%',
                height: '88%',
                transform: `translateX(-50%) translateY(${offset === 0 ? 0 : Math.sign(offset) * -4}px) scale(${0.94 - Math.min(Math.abs(offset), 2) * 0.04})`,
                borderRadius: 22,
                background: cardBg,
                border: `1px solid ${border}`,
                boxShadow: 'var(--shadow-card-rest)',
                opacity: Math.max(0, 0.6 - Math.abs(offset) * 0.25),
                pointerEvents: 'none',
                zIndex: 0,
                transition: 'all var(--motion-slow) var(--ease-spring-2)',
              }}
            />
          );
        })}

        {/* Scroller */}
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label={ariaLabel}
          style={{
            position: 'relative',
            display: 'flex', gap: 16,
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            padding: '12px 28px 18px',
            scrollBehavior: 'smooth',
            zIndex: 1,
          }}
        >
          {items.map((item, i) => {
            const isActive = i === active;
            const offset = i - active;
            /* Stacked depth transform — adjacent cards are slightly scaled down
               and translated. The closer to active, the more "lifted". */
            const scale = isActive ? 1 : Math.max(0.92, 1 - Math.abs(offset) * 0.04);
            const yShift = isActive ? 0 : Math.sign(offset) * -6;

            return (
              <div
                key={i}
                ref={(el) => { itemRefs.current[i] = el; }}
                data-name={`wallet-carousel-item-${i}`}
                style={{
                  flexShrink: 0,
                  width: '84%',
                  maxWidth: '84%',
                  scrollSnapAlign: 'center',
                  scrollSnapStop: 'always',
                  transform: `scale(${scale}) translateY(${yShift}px)`,
                  opacity: isActive ? 1 : Math.max(0.55, 1 - Math.abs(offset) * 0.20),
                  transition: dragging
                    ? 'none'
                    : 'transform var(--motion-spring) var(--ease-spring-2), opacity var(--motion-slow) var(--ease-out)',
                  cursor: 'pointer',
                  willChange: 'transform, opacity',
                }}
                onClick={() => onActiveChange && onActiveChange(i)}
              >
                {renderItem(item, i, isActive)}
              </div>
            );
          })}
        </div>
      </div>

      {/* Dot indicator — animated width, spring easing */}
      <div
        data-name="wallet-carousel-dots"
        style={{
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          gap: 6, marginTop: 4,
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
                width: isActive ? 22 : 7,
                height: 7,
                borderRadius: 999,
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                background: isActive
                  ? (dark ? 'var(--lino-green)' : 'var(--lino-blue)')
                  : (dark ? 'var(--dark-border)' : 'var(--border-default)'),
                transition: 'all var(--motion-spring) var(--ease-spring-2)',
                transform: isActive ? 'scale(1.06)' : 'scale(1)',
                boxShadow: isActive
                  ? (dark
                    ? '0 2px 8px rgba(183,221,0,0.35)'
                    : '0 2px 8px rgba(6,71,137,0.30)')
                  : 'none',
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
