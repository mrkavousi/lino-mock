import React, { useState } from 'react';
import { IconButton, ServiceGridItem, PromoBanner } from '../design-system/index.js';
import { financialCategories } from '../data.js';

const OPERATOR_PHONE = { 'ایرانسل': '09300000000', 'همراه اول': '09100000000', 'رایتل': '09000000000' };

/** Maps a Financial Services category + item label to a navigation action, per the roadmap's per-service flows. */
function resolveAction(categoryTitle, itemLabel) {
  switch (categoryTitle) {
    case 'کارت به کارت':
      return { type: 'transfer' };
    case 'اینترنت':
      return { type: 'flow', key: 'internet', preset: OPERATOR_PHONE[itemLabel] ? { phone: OPERATOR_PHONE[itemLabel] } : undefined };
    case 'شارژ':
      return { type: 'flow', key: 'recharge', preset: OPERATOR_PHONE[itemLabel] ? { phone: OPERATOR_PHONE[itemLabel] } : undefined };
    case 'قبض':
      return { type: 'flow', key: 'bills', preset: { billType: itemLabel } };
    case 'بیمه':
      return { type: 'flow', key: 'insurance', preset: { type: itemLabel } };
    case 'وام':
      return itemLabel === 'درخواست وام'
        ? { type: 'flow', key: 'loans' }
        : { type: 'flow', key: 'loans', preset: { step: 5 } };
    case 'خدمات خودرو':
      return { type: 'flow', key: 'car', preset: { service: itemLabel } };
    default:
      return null;
  }
}

function CategoryBlock({ cat, fg, dark, onAction }) {
  return (
    <div data-name="category-block">
      <div data-name="category-title" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 14, color: fg, marginBottom: 12 }}>{cat.title}</div>
      <div data-name="category-items-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', rowGap: 16 }}>
        {cat.items.map(it => (
          <ServiceGridItem
            key={it.label}
            {...it}
            dark={dark}
            onClick={() => onAction(resolveAction(cat.title, it.label))}
          />
        ))}
      </div>
    </div>
  );
}

export function Financial({ dark, onOpenTransfer, onOpenFlow }) {
  const [expanded, setExpanded] = useState(false);
  const bg = dark ? 'var(--dark-surface-page)' : '#fff';
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  const initial = financialCategories.slice(0, 3);
  const rest = financialCategories.slice(3);

  function handleAction(action) {
    if (!action) return;
    if (action.type === 'transfer') onOpenTransfer();
    else if (action.type === 'flow') onOpenFlow(action.key, action.preset);
  }

  return (
    <div data-name="financial-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 32px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>خدمات مالی</span>
      </div>

      {initial.map(cat => <CategoryBlock key={cat.title} cat={cat} fg={fg} dark={dark} onAction={handleAction} />)}

      <PromoBanner eyebrow="LINO" title="کمپین شارژ رایگان" subtitle="برای مشتریان سطح ۲ به بالا" />

      <div data-name="expandable-categories-wrapper" style={{
        display: 'grid',
        gridTemplateRows: expanded ? '1fr' : '0fr',
        opacity: expanded ? 1 : 0,
        overflow: 'hidden',
        transition: 'grid-template-rows 0.4s ease, opacity 0.3s ease',
      }}>
        <div data-name="expandable-categories-inner" style={{ display: 'flex', flexDirection: 'column', gap: 22, minHeight: 0 }}>
          {rest.map(cat => <CategoryBlock key={cat.title} cat={cat} fg={fg} dark={dark} onAction={handleAction} />)}
          <PromoBanner eyebrow="LINO" title="بیمه و وام آنلاین" subtitle="بدون نیاز به حضور در شعبه" />
        </div>
      </div>

      <button
        onClick={() => setExpanded(e => !e)}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          background: 'none', border: 'none', color: dark ? 'var(--lino-green)' : 'var(--lino-blue)',
          fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, cursor: 'pointer', padding: 8,
        }}
      >
        {expanded ? 'نمایش کمتر' : 'مشاهده بیشتر'}
        <span style={{ display: 'inline-block', transition: 'transform 0.3s ease', transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>▾</span>
      </button>
    </div>
  );
}
