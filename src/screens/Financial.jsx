import React, { useState } from 'react';
import { IconButton, Icon, ServiceGridItem, PromoBanner } from '../design-system/index.js';
import { financialCategories } from '../data.js';

const OPERATOR_PHONE = { 'ایرانسل': '09300000000', 'همراه اول': '09100000000', 'رایتل': '09000000000' };

const CATEGORY_ICONS = {
  'کارت به کارت': 'send',
  'اینترنت': 'wifi',
  'شارژ': 'smartphone',
  'قبض': 'zap',
  'بیمه': 'shield-check',
  'وام': 'landmark',
  'خدمات خودرو': 'car',
};

const FILTER_TABS = [
  { key: 'all', label: 'همه خدمات' },
  { key: 'transfer', label: 'کارت و انتقال' },
  { key: 'telecom', label: 'شارژ و اینترنت' },
  { key: 'bills', label: 'قبوض' },
  { key: 'finance', label: 'وام و بیمه' },
];

/** Maps a Financial Services category + item label to a navigation action */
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

function CategoryCard({ cat, dark, onAction, searchQuery }) {
  const bg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';
  const fg = dark ? '#FFFFFF' : '#000000';
  const fgSec = dark ? '#FFFFFF' : '#000000';
  const iconName = CATEGORY_ICONS[cat.title] || 'grid';

  const items = searchQuery
    ? cat.items.filter(it => it.label.toLowerCase().includes(searchQuery.toLowerCase()))
    : cat.items;

  if (items.length === 0) return null;

  return (
    <div
      data-name="category-card"
      style={{
        background: bg, border: `1px solid ${border}`, borderRadius: 22, padding: 16,
        display: 'flex', flexDirection: 'column', gap: 14, boxShadow: '0 2px 10px rgba(0,0,0,0.02)'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={iconName} size={18} color="var(--lino-blue)" />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 14, color: fg }}>{cat.title}</div>
            <div style={{ fontFamily: 'var(--font-fa)', fontSize: 10.5, color: fgSec }}>{items.length} خدمت در دسترس</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {items.map(it => (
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
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const bg = dark ? 'var(--dark-surface-page)' : '#F8FAFC';
  const fg = dark ? '#FFFFFF' : '#000000';
  const fgSec = dark ? '#FFFFFF' : '#000000';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  function handleAction(action) {
    if (!action) return;
    if (action.type === 'transfer') onOpenTransfer();
    else if (action.type === 'flow') onOpenFlow(action.key, action.preset);
  }

  // Filter categories based on selected tab
  const visibleCategories = financialCategories.filter(cat => {
    if (activeTab === 'transfer') return cat.title === 'کارت به کارت';
    if (activeTab === 'telecom') return cat.title === 'اینترنت' || cat.title === 'شارژ';
    if (activeTab === 'bills') return cat.title === 'قبض';
    if (activeTab === 'finance') return cat.title === 'بیمه' || cat.title === 'وام' || cat.title === 'خدمات خودرو';
    return true;
  });

  return (
    <div data-name="financial-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 18 }}>
      
      {/* Header */}
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} />
        <div>
          <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>خدمات مالی</span>
        </div>
      </div>

      {/* Search Input Box */}
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="جستجو در خدمات (کارت به کارت، شارژ، اینترنت، قبض، وام...)"
          style={{
            width: '100%', boxSizing: 'border-box', padding: '12px 14px', paddingLeft: 40, borderRadius: 14,
            border: `1px solid ${border}`, background: cardBg, color: fg, fontSize: 12, fontFamily: 'var(--font-fa)', outline: 'none'
          }}
        />
        <div style={{ position: 'absolute', left: 12, top: 12, pointerEvents: 'none' }}>
          <Icon name="search" size={16} color={fgSec} />
        </div>
      </div>

      {/* Filter Tabs Pills */}
      <div data-name="filter-tabs-scroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none', paddingBottom: 2 }}>
        {FILTER_TABS.map(t => {
          const active = activeTab === t.key;
          return (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              style={{
                padding: '8px 14px', borderRadius: 12, border: `1px solid ${active ? 'var(--lino-blue)' : border}`,
                background: active ? 'var(--lino-blue)' : cardBg,
                color: active ? '#FFFFFF' : fgSec,
                fontWeight: active ? 700 : 500, fontSize: 12, fontFamily: 'var(--font-fa)',
                cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 150ms ease', flexShrink: 0
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Most Used Quick Shortcuts Card */}
      {!searchQuery && activeTab === 'all' && (
        <div style={{
          background: 'linear-gradient(135deg, var(--lino-blue) 0%, var(--lino-blue-2) 100%)',
          borderRadius: 22, padding: 16, color: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 12,
          boxShadow: '0 8px 20px rgba(6,71,137,0.18)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-fa)' }}>⚡ پرکاربردترین خدمات مالی</span>
            <span style={{ fontSize: 10, background: 'rgba(255,255,255,0.18)', padding: '2px 8px', borderRadius: 8, fontFamily: 'var(--font-fa)' }}>دسترسی سریع</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {[
              { icon: 'send', label: 'کارت به کارت', action: () => onOpenTransfer() },
              { icon: 'wifi', label: 'خرید اینترنت', action: () => onOpenFlow('internet', { phone: '09300000000' }) },
              { icon: 'smartphone', label: 'شارژ مستقیم', action: () => onOpenFlow('recharge', { phone: '09300000000' }) },
              { icon: 'droplet', label: 'پرداخت قبوض', action: () => onOpenFlow('bills') },
            ].map(item => (
              <div
                key={item.label}
                onClick={item.action}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer',
                  background: 'rgba(255,255,255,0.12)', borderRadius: 16, padding: '10px 4px'
                }}
              >
                <div style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name={item.icon} size={20} color="var(--lino-green)" />
                </div>
                <span style={{ fontSize: 10.5, fontWeight: 600, fontFamily: 'var(--font-fa)', color: '#FFFFFF', textAlign: 'center' }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Organized Category Blocks */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {visibleCategories.map((cat, index) => (
          <React.Fragment key={cat.title}>
            <CategoryCard
              cat={cat}
              dark={dark}
              onAction={handleAction}
              searchQuery={searchQuery}
            />
            {index === 1 && !searchQuery && (
              <PromoBanner eyebrow="LINO" title="کمپین شارژ رایگان" subtitle="برای مشتریان سطح ۲ به بالا" />
            )}
          </React.Fragment>
        ))}
      </div>

    </div>
  );
}
