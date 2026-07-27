import React, { useState } from 'react';
import { Icon } from '../core/Icon.jsx';

/**
 * Full-width lime promo/CTA banner — Lino Premium, installment credit, portfolio prompts.
 * Pass `slides` (array of {eyebrow,title,subtitle,actionLabel,onAction}) for a swipeable
 * carousel with dot indicators below; omit it to render a single static banner.
 */
export function PromoBanner({ slides, eyebrow, title, subtitle, actionLabel, onAction }) {
  const items = slides && slides.length ? slides : [{ eyebrow, title, subtitle, actionLabel, onAction }];
  const [index, setIndex] = useState(0);
  const s = items[index] || items[0];

  return (
    <div data-name="promo-banner">
      <div data-name="banner-slide" style={{
        background: 'var(--lino-green)', borderRadius: 24, padding: 20, minHeight: 160,
        display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8,
        position: 'relative', overflow: 'hidden', boxSizing: 'border-box',
      }}>
        <div data-name="decor-circle-top" style={{ position: 'absolute', left: -40, top: -50, width: 160, height: 160, borderRadius: 999, background: 'rgba(255,255,255,0.18)' }} />
        <div data-name="decor-circle-bottom" style={{ position: 'absolute', right: -30, bottom: -40, width: 110, height: 110, borderRadius: 999, background: 'rgba(255,255,255,0.16)' }} />
        {s.eyebrow && <span style={{ position: 'relative', fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: 'var(--lino-blue)' }}>{s.eyebrow}</span>}
        <span style={{ position: 'relative', fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 20, color: '#000000', maxWidth: '80%' }}>{s.title}</span>
        {s.subtitle && <span style={{ position: 'relative', fontFamily: 'var(--font-fa)', fontWeight: 400, fontSize: 14, color: 'rgba(0,0,0,0.65)', maxWidth: '75%' }}>{s.subtitle}</span>}
        {s.actionLabel && (
          <button onClick={s.onAction} style={{
            position: 'relative', alignSelf: 'flex-start', marginTop: 4, background: 'var(--lino-blue)', color: '#fff', border: 'none',
            borderRadius: 999, padding: '10px 20px', fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 14, cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 6, flexDirection: 'row-reverse',
          }}><Icon name="chevron-left" size={14} color="#fff" />{s.actionLabel}</button>
        )}
      </div>
      {items.length > 1 && (
        <div data-name="pagination-dots" style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 12 }}>
          {items.map((_, i) => (
            <button key={i} onClick={() => setIndex(i)} aria-label={`slide ${i + 1}`} style={{
              width: i === index ? 20 : 6, height: 6, borderRadius: 999, border: 'none', cursor: 'pointer',
              background: i === index ? 'var(--lino-blue)' : 'var(--border-default)', transition: 'width 0.2s ease, background 0.2s ease',
            }} />
          ))}
        </div>
      )}
    </div>
  );
}
