import React, { useMemo, useState } from 'react';
import { IconButton, Icon, Button, BottomSheet } from '../design-system/index.js';
import { purchaseHistory } from '../data.js';
import { copyToClipboard } from '../utils/clipboard.js';

const TYPE_FILTERS = [
  { key: 'all', label: '🌐 همه سوابق' },
  { key: 'gift_card', label: '🎁 خریدهای گیفت کارت' },
  { key: 'card', label: '💳 تراکنش‌های کارت بانکی' },
  { key: 'wallet', label: '💼 سوابق کیف پول و تبدیل ارز' },
];

export function TransactionCenter({ dark, onBack }) {
  const [search, setSearch] = useState('');
  const [activeType, setActiveType] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-page)';
  const fg = dark ? '#FFFFFF' : '#000000';
  const fgSec = dark ? '#FFFFFF' : '#000000';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  const filteredHistory = useMemo(() => {
    return purchaseHistory.filter(item => {
      // Type Filter
      if (activeType === 'gift_card' && item.type !== 'gift_card') return false;
      if (activeType === 'card' && !item.type.includes('card')) return false;
      if (activeType === 'wallet' && (item.type.includes('wallet') || item.type === 'exchange')) return false;

      // Search Filter
      if (search) {
        const query = search.toLowerCase();
        const matchTitle = item.title.toLowerCase().includes(query);
        const matchCategory = item.category.toLowerCase().includes(query);
        const matchCode = item.code ? item.code.toLowerCase().includes(query) : false;
        return matchTitle || matchCategory || matchCode;
      }
      return true;
    });
  }, [activeType, search]);

  function handleCopyCode(e, id, code) {
    e.stopPropagation();
    copyToClipboard(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  }

  return (
    <div data-name="transaction-center-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 18, position: 'relative' }}>
      
      {/* Header */}
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <div>
          <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>سوابق خرید و تراکنش‌ها</span>
          <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: fgSec }}>مشاهده جزییات خریدهای گیفت کارت و تراکنش‌های بانکی</div>
        </div>
      </div>

      {/* Real-time Search Input */}
      <div data-name="search-bar" style={{
        display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 14,
        background: cardBg, border: `1px solid ${border}`,
      }}>
        <Icon name="search" size={16} color={fgSec} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="جستجوی سوابق خرید (گیفت کارت، استیم، پایا، شارژ...)"
          dir="rtl"
          style={{
            flex: 1, border: 'none', outline: 'none', background: 'none',
            fontFamily: 'var(--font-fa)', fontSize: 12, color: fg,
          }}
        />
      </div>

      {/* Type Filter Pills */}
      <div data-name="type-filter-row" style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
        {TYPE_FILTERS.map(t => (
          <button
            key={t.key}
            onClick={() => setActiveType(t.key)}
            style={{
              flexShrink: 0, padding: '8px 14px', borderRadius: 12, cursor: 'pointer',
              fontFamily: 'var(--font-fa)', fontWeight: activeType === t.key ? 700 : 500, fontSize: 11, whiteSpace: 'nowrap',
              border: `1px solid ${activeType === t.key ? 'var(--lino-blue)' : border}`,
              background: activeType === t.key ? 'var(--lino-blue)' : cardBg,
              color: activeType === t.key ? '#fff' : fgSec,
              transition: 'all 150ms ease'
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Purchase & Transaction List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {filteredHistory.length === 0 ? (
          <div style={{ padding: 30, textAlign: 'center', fontFamily: 'var(--font-fa)', fontSize: 12, color: fgSec, background: cardBg, borderRadius: 18, border: `1px solid ${border}` }}>
            هیچ سابقه خریدی مطابق با جستجوی شما یافت نشد
          </div>
        ) : (
          filteredHistory.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              style={{
                background: cardBg, border: `1px solid ${border}`, borderRadius: 18, padding: 14,
                display: 'flex', flexDirection: 'column', gap: 10, cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(0,0,0,0.02)', transition: 'transform 150ms ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 12,
                    background: item.type === 'gift_card' ? 'var(--lino-green)' : 'var(--lino-blue-soft)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>
                    <Icon name={item.icon || 'file-text'} size={18} color={item.type === 'gift_card' ? 'var(--lino-blue)' : 'var(--lino-blue)'} />
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>{item.title}</div>
                    <div style={{ fontSize: 10.5, color: fgSec, fontFamily: 'var(--font-fa)', marginTop: 2 }}>{item.date}</div>
                  </div>
                </div>

                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: fg, fontFamily: 'var(--font-fa)' }}>{item.amount}</div>
                  <span style={{
                    fontSize: 9.5, fontWeight: 700, padding: '2px 6px', borderRadius: 6, display: 'inline-block', marginTop: 2,
                    background: item.status === 'done' ? (dark ? 'var(--dark-surface-page)' : 'var(--lino-green-soft)') : 'var(--status-error-bg)',
                    color: item.status === 'done' ? (dark ? 'var(--lino-green)' : 'var(--lino-blue)') : 'var(--status-error)'
                  }}>
                    {item.status === 'done' ? 'تکمیل شده ✅' : 'در حال پردازش'}
                  </span>
                </div>
              </div>

              {/* Gift Card Redeem Code fast copy row */}
              {item.code && (
                <div style={{
                  background: dark ? 'rgba(183,221,0,0.1)' : 'rgba(183,221,0,0.22)',
                  border: '1px solid rgba(183,221,0,0.45)', borderRadius: 12, padding: '8px 12px',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 2
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 10, color: fgSec, fontFamily: 'var(--font-fa)' }}>کد لایسنس:</span>
                    <span style={{ fontFamily: 'var(--font-en)', fontWeight: 800, fontSize: 12.5, color: fg, letterSpacing: 0.8 }}>
                      {item.code}
                    </span>
                  </div>
                  <button
                    onClick={(e) => handleCopyCode(e, item.id, item.code)}
                    style={{
                      background: copiedId === item.id ? 'var(--status-success)' : 'var(--lino-blue)',
                      color: '#fff', border: 'none', borderRadius: 8, padding: '4px 10px', fontSize: 10, fontWeight: 700, cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: 4
                    }}
                  >
                    <Icon name={copiedId === item.id ? 'check' : 'copy'} size={11} color="#fff" />
                    {copiedId === item.id ? 'کپی شد' : 'کپی کد'}
                  </button>
                </div>
              )}

            </div>
          ))
        )}
      </div>

      {/* Purchase Receipt Details BottomSheet */}
      <BottomSheet open={!!selectedItem} onClose={() => setSelectedItem(null)} dark={dark} title="رسید سابقه خرید">
        {selectedItem && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingBottom: 24 }}>
            <div style={{
              background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
              borderRadius: 18, padding: 16, display: 'flex', flexDirection: 'column', gap: 12
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: fgSec }}>عنوان خرید:</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>{selectedItem.title}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: fgSec }}>تاریخ و زمان:</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: fg, fontFamily: 'var(--font-fa)' }}>{selectedItem.date}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: fgSec }}>دسته سابقه:</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--lino-blue)', fontFamily: 'var(--font-fa)' }}>{selectedItem.category}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: fgSec }}>مبلغ پرداختی:</span>
                <span style={{ fontSize: 15, fontWeight: 800, color: fg, fontFamily: 'var(--font-fa)' }}>{selectedItem.amount}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: fgSec }}>وضعیت تراکنش:</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--lino-green)' }}>موفق و تایید شده ✅</span>
              </div>
            </div>

            {selectedItem.code && (
              <div style={{
                background: 'var(--lino-green)', color: 'var(--lino-blue)', borderRadius: 16, padding: 16,
                display: 'flex', flexDirection: 'column', gap: 8, textAlign: 'center'
              }}>
                <span style={{ fontSize: 12, fontWeight: 700 }}>کد لایسنس گیفت کارت لینو:</span>
                <div style={{ background: '#fff', padding: 12, borderRadius: 12, fontWeight: 800, fontSize: 16, letterSpacing: 1.5, fontFamily: 'var(--font-en)' }}>
                  {selectedItem.code}
                </div>
                <Button variant="primary" icon="copy" onClick={(e) => handleCopyCode(e, selectedItem.id, selectedItem.code)}>
                  {copiedId === selectedItem.id ? 'کد کپی شد' : 'کپی کد گیفت کارت'}
                </Button>
              </div>
            )}
          </div>
        )}
      </BottomSheet>

    </div>
  );
}
