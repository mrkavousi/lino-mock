import React, { useState } from 'react';
import { IconButton, ServiceGridItem, PromoBanner } from '../design-system/index.js';
import { financialCategories } from '../data.js';

function CategoryBlock({ cat, fg, dark }) {
  return (
    <div>
      <div style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 14, color: fg, marginBottom: 12 }}>{cat.title}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', rowGap: 16 }}>
        {cat.items.map(it => <ServiceGridItem key={it.label} {...it} dark={dark} />)}
      </div>
    </div>
  );
}

export function Financial({ dark }) {
  const [expanded, setExpanded] = useState(false);
  const bg = dark ? 'var(--dark-surface-page)' : '#fff';
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  const initial = financialCategories.slice(0, 3);
  const rest = financialCategories.slice(3);

  return (
    <div style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>خدمات مالی</span>
      </div>

      {initial.map(cat => <CategoryBlock key={cat.title} cat={cat} fg={fg} dark={dark} />)}

      <PromoBanner eyebrow="LINO" title="کمپین شارژ رایگان" subtitle="برای مشتریان سطح ۲ به بالا" />

      <div style={{
        display: 'grid',
        gridTemplateRows: expanded ? '1fr' : '0fr',
        opacity: expanded ? 1 : 0,
        overflow: 'hidden',
        transition: 'grid-template-rows 0.4s ease, opacity 0.3s ease',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, minHeight: 0 }}>
          {rest.map(cat => <CategoryBlock key={cat.title} cat={cat} fg={fg} dark={dark} />)}
          <PromoBanner eyebrow="LINO" title="بیمه و وام آنلاین" subtitle="بدون نیاز به حضور در شعبه" />
        </div>
      </div>

      <button
        onClick={() => setExpanded(e => !e)}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          background: 'none', border: 'none', color: 'var(--lino-blue)',
          fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, cursor: 'pointer', padding: 8,
        }}
      >
        {expanded ? 'نمایش کمتر' : 'مشاهده بیشتر'}
        <span style={{ display: 'inline-block', transition: 'transform 0.3s ease', transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>▾</span>
      </button>
    </div>
  );
}
