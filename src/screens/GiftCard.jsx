import React, { useState } from 'react';
import { Button, Icon, CenteredModal } from '../design-system/index.js';
import { CATEGORIES, MERCHANTS_CATALOG, categoryLabel } from './giftcard/merchants.js';
import { GiftCardCheckout } from './giftcard/GiftCardCheckout.jsx';
import { GiftCardSuccess } from './giftcard/GiftCardSuccess.jsx';
import { GiftCardReceipt } from './giftcard/GiftCardReceipt.jsx';
import { copyToClipboard } from '../utils/clipboard.js';

const TOPUP_PRESETS = [10, 25, 50, 100];
const USD_RATE_TOMAN = 98500;

const SEED_HISTORY = [
  {
    id: 'seed-1', merchantId: 'chatgpt', merchantName: 'ChatGPT Plus', merchantIcon: 'bot',
    typeLabel: 'هوش مصنوعی', amountLabel: '$20', date: 'چهارشنبه, ۴ تیر', status: 'done',
    orderId: 'LINO-40021198', walletUsed: 'کیف پول لینو', code: 'AI-GPT-1120-7798',
  },
  {
    id: 'seed-2', merchantId: 'steam', merchantName: 'Steam Wallet', merchantIcon: 'gamepad-2',
    typeLabel: 'بازی', amountLabel: '$25', date: 'یکشنبه, ۸ تیر', status: 'done',
    orderId: 'LINO-40088231', walletUsed: 'کیف پول لینو', code: 'STEAM-772A-991B-4412',
  },
  {
    id: 'seed-3', merchantId: 'netflix', merchantName: 'Netflix', merchantIcon: 'tv',
    typeLabel: 'فیلم و سریال', amountLabel: '$15', date: 'دوشنبه, ۹ تیر', status: 'done',
    orderId: 'LINO-40093310', walletUsed: 'کیف پول لینو', code: 'NFLX-3391-KLM2-8871',
  },
  {
    id: 'seed-4', merchantId: 'spotify', merchantName: 'Spotify Premium', merchantIcon: 'music',
    typeLabel: 'موسیقی', amountLabel: '$10', date: 'سه‌شنبه, ۱۰ تیر', status: 'pending',
    orderId: 'LINO-40099120', walletUsed: 'کیف پول لینو', code: 'SPOT-9021-MUS3-7710',
  },
];

function splitDateTime(dateStr) {
  if (!dateStr) return { date: '—', time: '—' };
  const parts = dateStr.split(' - ');
  return parts.length === 2 ? { date: parts[0], time: parts[1] } : { date: dateStr, time: '—' };
}

function mapExternalPurchase(p) {
  return {
    id: `ext-${p.id}`, merchantId: null, merchantName: p.service, merchantIcon: 'sparkles',
    typeLabel: 'سرویس بین‌المللی', amountLabel: p.amount, date: p.date, status: 'done',
    orderId: `LINO-${p.id}`, walletUsed: 'کیف پول ریالی', code: p.code,
  };
}

export function GiftCard({ dark, onPurchaseGiftCard, purchaseHistory = [] }) {
  // 'main' | 'checkout' | 'success' | 'receipt'
  const [view, setView] = useState('main');
  const [checkoutMerchant, setCheckoutMerchant] = useState(null);
  const [lastOrder, setLastOrder] = useState(null);
  const [receiptItemId, setReceiptItemId] = useState(null);
  const [localHistory, setLocalHistory] = useState(SEED_HISTORY);

  // Payment balance backing the Gift Card wallet (used by Top Up + Checkout)
  const [giftWalletBalance, setGiftWalletBalance] = useState(0);

  // Feature 02 — Top Up Wallet
  const [topUpAmount, setTopUpAmount] = useState(50);
  const [topUpCustom, setTopUpCustom] = useState('');
  const [isTopUpCustom, setIsTopUpCustom] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [helpModalOpen, setHelpModalOpen] = useState(false);
  const [selectedPaymentWallet, setSelectedPaymentWallet] = useState('IRR');
  const [topUpSuccess, setTopUpSuccess] = useState(false);

  // Feature 03 — Search & Filter
  const [search, setSearch] = useState('');
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [showAllServices, setShowAllServices] = useState(false);
  const [visibleCount, setVisibleCount] = useState(8);

  // Purchase History — copy feedback toast
  const [toast, setToast] = useState(null);
  const [copiedHistoryId, setCopiedHistoryId] = useState(null);

  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-page)';
  // Merchant Visual System: text/icons are pure black (light) / pure white
  // (dark) everywhere in this module; merchant icon containers use Lino Blue
  // only — no brand colors anywhere (Merchant Visual System Update).
  const fg = dark ? '#FFFFFF' : '#000000';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  const effectiveTopUp = isTopUpCustom ? Math.max(1, parseInt(topUpCustom || '0', 10)) : topUpAmount;

  const hasActiveFilter = search.trim() !== '' || selectedCategories.length > 0 || showAllServices;
  const allCatalogFiltered = MERCHANTS_CATALOG.filter(m => {
    const q = search.trim().toLowerCase();
    const matchSearch = !q || m.name.toLowerCase().includes(q) || m.desc.includes(search.trim());
    if (showAllServices) return matchSearch;
    const matchCat = selectedCategories.length === 0 || selectedCategories.includes(m.category);
    return matchSearch && matchCat;
  });
  // Feature 01 — progressive loading (batches of 8) only applies to the "All
  // Services" filter; specific category filters and search still show every match at once.
  const visibleMerchants = hasActiveFilter
    ? (showAllServices ? allCatalogFiltered.slice(0, visibleCount) : allCatalogFiltered)
    : MERCHANTS_CATALOG.filter(m => m.popular);
  const canLoadMore = showAllServices && visibleCount < allCatalogFiltered.length;

  const combinedHistory = [...localHistory, ...purchaseHistory.map(mapExternalPurchase)];
  const receiptItem = combinedHistory.find(h => h.orderId === receiptItemId) || null;
  // Feature 01 — Active Gift Cards: every completed purchase whose code is
  // still usable (pending/failed purchases aren't shown here).
  const activeGiftCards = combinedHistory.filter(item => item.status === 'done');

  function toggleCategory(key) {
    setSelectedCategories(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    setShowAllServices(false);
  }

  function toggleAllServices() {
    setShowAllServices(prev => {
      const next = !prev;
      if (next) {
        setSelectedCategories([]);
        setVisibleCount(8);
      }
      return next;
    });
  }

  function handleCopyHistoryCode(item) {
    copyToClipboard(item.code);
    setCopiedHistoryId(item.id);
    setToast('کد گیفت کارت کپی شد.');
    setTimeout(() => setCopiedHistoryId(null), 1500);
    setTimeout(() => setToast(null), 2200);
  }

  function openTopUpFlow() {
    setPaymentModalOpen(true);
  }

  function handleConfirmTopUp() {
    setGiftWalletBalance(b => b + effectiveTopUp);
    setTopUpSuccess(true);
    setTimeout(() => {
      setTopUpSuccess(false);
      setPaymentModalOpen(false);
    }, 1200);
  }

  function handleOpenCheckout(merchant) {
    setCheckoutMerchant(merchant);
    setView('checkout');
  }

  function handleConfirmPurchase({ merchant, value, amountToman }) {
    const orderId = `LINO-${Date.now().toString().slice(-8)}`;
    const code = `${merchant.id.slice(0, 4).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const date = new Date().toLocaleDateString('fa-IR') + ' - ' + new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
    const walletUsed = 'کیف پول لینو';

    const order = { merchant, value, amountToman, orderId, walletUsed, date, code };
    const historyItem = {
      id: orderId, merchantId: merchant.id, merchantName: merchant.name, merchantIcon: merchant.icon,
      typeLabel: categoryLabel(merchant.category), amountLabel: `$${value}`, date, status: 'done', orderId, walletUsed, code,
    };

    setGiftWalletBalance(b => b - value);
    setLocalHistory(list => [historyItem, ...list]);
    if (onPurchaseGiftCard) {
      onPurchaseGiftCard({ id: Date.now(), service: merchant.name, value, amount: `${amountToman.toLocaleString('fa-IR')} تومان`, code, date });
    }
    setLastOrder(order);
    setCheckoutMerchant(null);
    setView('success');
  }

  function handleViewReceiptFromSuccess() {
    if (lastOrder) setReceiptItemId(lastOrder.orderId);
    setView('receipt');
  }

  function handleBackToMain() {
    setView('main');
    setCheckoutMerchant(null);
    setLastOrder(null);
    setReceiptItemId(null);
  }

  // ---- Sub-views ----

  if (view === 'checkout') {
    return (
      <GiftCardCheckout
        dark={dark}
        merchant={checkoutMerchant}
        giftWalletBalance={giftWalletBalance}
        onBack={() => { setCheckoutMerchant(null); setView('main'); }}
        onConfirm={handleConfirmPurchase}
        onTopUp={() => setPaymentModalOpen(true)}
      />
    );
  }

  if (view === 'success') {
    return (
      <GiftCardSuccess
        dark={dark}
        order={lastOrder}
        onViewReceipt={handleViewReceiptFromSuccess}
        onBackHome={handleBackToMain}
      />
    );
  }

  if (view === 'receipt') {
    return <GiftCardReceipt dark={dark} item={receiptItem} onBack={handleBackToMain} />;
  }

  // ---- Main view ----

  return (
    <div data-name="giftcard-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* Header */}
      <div data-name="header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--lino-green)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="gift" size={22} color="var(--lino-blue)" />
          </div>
          <div>
            <h1 style={{ margin: 0, fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>گیفت کارت بین‌المللی لینو</h1>
            <p style={{ margin: 0, fontFamily: 'var(--font-fa)', fontSize: 11, color: fg }}>خرید اعتبار برای محبوب‌ترین سرویس‌های جهانی</p>
          </div>
        </div>
      </div>

      {/* Feature 01 — Active Gift Cards (replaces the Gift Wallet hero) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>گیفت کارت‌های فعال</span>
        {activeGiftCards.length > 0 ? (
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', margin: '0 -20px', padding: '2px 20px 6px', WebkitOverflowScrolling: 'touch' }}>
            {activeGiftCards.map(item => (
              <div key={item.id} style={{
                minWidth: 220, maxWidth: 220, flexShrink: 0,
                background: cardBg, borderRadius: 16, border: `1.5px solid var(--lino-blue)`,
                display: 'flex', flexDirection: 'column',
              }}>
                <div style={{ padding: '12px 14px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 13, color: fg }}>{item.merchantName}</span>
                  <span style={{ fontFamily: 'var(--font-en)', fontWeight: 800, fontSize: 13, color: 'var(--lino-blue)' }}>{item.amountLabel}</span>
                </div>

                {/* Ticket-stub perforation between the header and the code */}
                <div style={{ position: 'relative', borderTop: `1.5px dashed ${border}` }}>
                  <div style={{ position: 'absolute', left: -1, top: -8, width: 16, height: 16, borderRadius: 999, background: bg }} />
                  <div style={{ position: 'absolute', right: -1, top: -8, width: 16, height: 16, borderRadius: 999, background: bg }} />
                </div>

                <div style={{ padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontFamily: 'var(--font-en)', fontWeight: 800, fontSize: 11, letterSpacing: 0.4, color: fg, wordBreak: 'break-all' }}>
                    {item.code}
                  </span>
                  <button
                    onClick={() => handleCopyHistoryCode(item)}
                    aria-label="کپی کد گیفت کارت"
                    style={{
                      background: 'var(--lino-green)', color: 'var(--lino-blue)', border: 'none', borderRadius: 7,
                      width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0,
                    }}
                  >
                    <Icon name={copiedHistoryId === item.id ? 'check' : 'copy'} size={12} color="var(--lino-blue)" />
                  </button>
                </div>
                <span style={{ padding: '0 14px 12px', fontSize: 10, opacity: 0.7, color: fg, fontFamily: 'var(--font-fa)' }}>{splitDateTime(item.date).date}</span>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: 20, textAlign: 'center', color: fg, fontSize: 12, fontFamily: 'var(--font-fa)' }}>
            هنوز هیچ گیفت‌کارت فعالی ندارید
          </div>
        )}
      </div>

      {/* Delivery badge (right) + purchase-guide help icon (left) — both outside the "شارژ والت" card, top row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{
          background: 'var(--lino-green)', color: '#000000', border: 'none', borderRadius: 999,
          padding: '5px 12px', fontSize: 10, fontWeight: 700, fontFamily: 'var(--font-fa)',
        }}>
          دریافت در کمتر از ۵ دقیقه
        </span>
        <button
          onClick={() => setHelpModalOpen(true)}
          aria-label="راهنمای خرید"
          style={{
            width: 26, height: 26, borderRadius: 999, border: `1.5px solid var(--lino-blue)`, background: 'transparent',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0,
          }}
        >
          <Icon name="circle-help" size={15} color="var(--lino-blue)" />
        </button>
      </div>

      {/* Card 2 — Top Up Wallet: coupon/ticket design — mostly black & white, Lino Blue accent */}
      <div style={{
        background: cardBg, borderRadius: 20, padding: 18, display: 'flex', flexDirection: 'column', gap: 12,
        border: `2px solid var(--lino-blue)`,
      }}>
        {/* 1 — Title, aligned with the real-time rate on the same row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-fa)', color: fg }}>شارژ والت</span>
          <span style={{ fontSize: 10.5, opacity: 0.75, fontFamily: 'var(--font-fa)', color: fg }}>
            نرخ لحظه‌ای دلار: {USD_RATE_TOMAN.toLocaleString('fa-IR')} تومان
          </span>
        </div>

        {/* 2 — Amount input row: custom amount + CTA in the same row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input
            type="text"
            value={topUpCustom}
            onChange={(e) => { const v = e.target.value.replace(/[^0-9]/g, ''); setTopUpCustom(v); if (v) setIsTopUpCustom(true); }}
            placeholder="مبلغ مورد نظر (دلار)"
            dir="ltr"
            style={{
              flex: 1, minWidth: 0, boxSizing: 'border-box', padding: '10px 12px', borderRadius: 10,
              border: `1px solid ${isTopUpCustom ? 'var(--lino-blue)' : border}`,
              background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)', color: fg,
              fontSize: 12.5, fontFamily: 'var(--font-en)', fontWeight: 700, outline: 'none',
            }}
          />
          <Button variant="primary" size="sm" icon="plus" onClick={openTopUpFlow} style={{ flexShrink: 0 }}>
            شارژ سریع
          </Button>
        </div>

        {/* Ticket-stub perforation dividing the amount section from the presets */}
        <div style={{ position: 'relative', borderTop: `2px dashed ${border}`, margin: '0 -18px' }}>
          <div style={{ position: 'absolute', left: -10, top: -10, width: 20, height: 20, borderRadius: 999, background: bg }} />
          <div style={{ position: 'absolute', right: -10, top: -10, width: 20, height: 20, borderRadius: 999, background: bg }} />
        </div>

        {/* 3 — Suggested amounts, below the input, center aligned / equal width / equal spacing */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, justifyItems: 'center' }}>
          {TOPUP_PRESETS.map(amt => (
            <button
              key={amt}
              onClick={() => { setTopUpAmount(amt); setIsTopUpCustom(false); }}
              style={{
                width: '100%', padding: '9px 0', borderRadius: 10, cursor: 'pointer', textAlign: 'center',
                border: `1.5px solid ${!isTopUpCustom && topUpAmount === amt ? 'var(--lino-blue)' : border}`,
                background: !isTopUpCustom && topUpAmount === amt ? 'var(--lino-blue)' : 'transparent',
                color: !isTopUpCustom && topUpAmount === amt ? '#FFFFFF' : fg,
                fontWeight: 800, fontSize: 12.5, fontFamily: 'var(--font-en)',
              }}
            >
              ${amt}
            </button>
          ))}
        </div>
      </div>

      {/* Feature 03 — Search & Filter */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جست‌وجوی سرویس"
              style={{
                width: '100%', boxSizing: 'border-box', padding: '12px 14px', paddingLeft: 40, borderRadius: 14,
                border: `1px solid ${border}`, background: cardBg, color: fg, fontSize: 12, fontFamily: 'var(--font-fa)', outline: 'none',
              }}
            />
            <div style={{ position: 'absolute', left: 12, top: 12, pointerEvents: 'none' }}>
              <Icon name="search" size={16} color={fg} />
            </div>
          </div>
          <button
            onClick={() => setFilterModalOpen(true)}
            aria-label="فیلتر"
            style={{
              width: 44, borderRadius: 14, border: `1px solid ${(selectedCategories.length > 0 || showAllServices) ? 'var(--lino-blue)' : border}`,
              background: (selectedCategories.length > 0 || showAllServices) ? 'var(--lino-blue-soft)' : cardBg,
              display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative',
            }}
          >
            <Icon name="sliders-horizontal" size={17} color="var(--lino-blue)" />
            {(selectedCategories.length > 0 || showAllServices) && (
              <span style={{
                position: 'absolute', top: 4, left: 4, width: 8, height: 8, borderRadius: 999,
                background: 'var(--lino-green)', border: `2px solid ${cardBg}`,
              }} />
            )}
          </button>
        </div>

        {(selectedCategories.length > 0 || showAllServices) && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {showAllServices && (
              <button
                onClick={toggleAllServices}
                style={{
                  display: 'flex', alignItems: 'center', gap: 4, padding: '5px 10px', borderRadius: 999,
                  border: '1px solid var(--lino-blue)', background: 'var(--lino-blue-soft)', color: 'var(--lino-blue)',
                  fontSize: 10.5, fontWeight: 700, fontFamily: 'var(--font-fa)', cursor: 'pointer',
                }}
              >
                همه سرویس‌ها
                <Icon name="x" size={11} color="var(--lino-blue)" />
              </button>
            )}
            {selectedCategories.map(key => (
              <button
                key={key}
                onClick={() => toggleCategory(key)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 4, padding: '5px 10px', borderRadius: 999,
                  border: '1px solid var(--lino-blue)', background: 'var(--lino-blue-soft)', color: 'var(--lino-blue)',
                  fontSize: 10.5, fontWeight: 700, fontFamily: 'var(--font-fa)', cursor: 'pointer',
                }}
              >
                {categoryLabel(key)}
                <Icon name="x" size={11} color="var(--lino-blue)" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Merchants Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>
          {hasActiveFilter ? `نتایج جست‌وجو (${visibleMerchants.length})` : 'محبوب‌ترین سرویس‌ها'}
        </span>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
          {visibleMerchants.map(merchant => (
            <div
              key={merchant.id}
              onClick={() => { if (!merchant.soldOut) handleOpenCheckout(merchant); }}
              style={{
                position: 'relative',
                background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: 12,
                display: 'flex', flexDirection: 'column', gap: 8,
                cursor: merchant.soldOut ? 'not-allowed' : 'pointer',
                opacity: merchant.soldOut ? 0.55 : 1,
              }}
            >
              {merchant.soldOut && (
                <span style={{
                  position: 'absolute', top: 8, left: 8, background: '#000000', color: '#FFFFFF',
                  fontSize: 9, fontWeight: 700, padding: '2px 8px', borderRadius: 6, fontFamily: 'var(--font-fa)',
                }}>
                  اتمام موجودی
                </span>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--lino-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon name={merchant.icon} size={18} color="#fff" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: fg, fontFamily: 'var(--font-en)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {merchant.name}
                  </div>
                  <div style={{ fontSize: 9.5, color: fg, fontFamily: 'var(--font-fa)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: 1 }}>
                    {categoryLabel(merchant.category)}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {visibleMerchants.length === 0 && (
            <div style={{ gridColumn: 'span 2', padding: 24, textAlign: 'center', color: fg, fontSize: 12, fontFamily: 'var(--font-fa)' }}>
              سرویسی با این مشخصات یافت نشد
            </div>
          )}
        </div>
        {canLoadMore && (
          <Button variant="secondary" fullWidth onClick={() => setVisibleCount(v => v + 8)}>
            نمایش بیشتر
          </Button>
        )}
      </div>

      {/* Feature 04 — Gift Card History: service, type, value, date, time, status */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>تاریخچه گیفت کارت</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {combinedHistory.map(item => {
            const { date: pDate, time: pTime } = splitDateTime(item.date);
            const statusLabel = item.status === 'done' ? 'تکمیل شده' : item.status === 'pending' ? 'در حال بررسی' : 'ناموفق';
            const statusColor = item.status === 'done' ? 'var(--lino-green-2)' : item.status === 'pending' ? 'var(--status-gold)' : 'var(--status-error)';
            return (
              <div key={item.id} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 13, color: fg }}>{item.merchantName}</div>
                    <div style={{ fontFamily: 'var(--font-fa)', fontSize: 10.5, color: fg, marginTop: 2 }}>{item.typeLabel}</div>
                  </div>
                  <span style={{ fontFamily: 'var(--font-en)', fontWeight: 800, fontSize: 13, color: fg }}>{item.amountLabel}</span>
                </div>
                <div style={{
                  background: 'var(--lino-blue-soft)', border: '1px solid var(--lino-blue)', borderRadius: 10, padding: '8px 12px',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8,
                }}>
                  <span style={{ fontFamily: 'var(--font-en)', fontWeight: 800, fontSize: 12.5, letterSpacing: 0.6, color: fg, wordBreak: 'break-all' }}>
                    {item.code}
                  </span>
                  <button
                    onClick={() => handleCopyHistoryCode(item)}
                    aria-label="کپی کد گیفت کارت"
                    style={{
                      background: copiedHistoryId === item.id ? 'var(--lino-green)' : 'var(--lino-blue)',
                      color: copiedHistoryId === item.id ? 'var(--lino-blue)' : '#fff', border: 'none', borderRadius: 8,
                      padding: '5px 10px', fontSize: 10.5, fontWeight: 700, cursor: 'pointer', flexShrink: 0,
                      display: 'flex', alignItems: 'center', gap: 4,
                    }}
                  >
                    <Icon name={copiedHistoryId === item.id ? 'check' : 'copy'} size={12} color={copiedHistoryId === item.id ? 'var(--lino-blue)' : '#fff'} />
                    {copiedHistoryId === item.id ? 'کپی شد' : 'کپی'}
                  </button>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `1px solid ${border}`, paddingTop: 6 }}>
                  <span style={{ fontFamily: 'var(--font-fa)', fontSize: 10.5, color: fg }}>{pDate} • {pTime}</span>
                  <span style={{ fontFamily: 'var(--font-fa)', fontSize: 10.5, fontWeight: 700, color: statusColor }}>{statusLabel}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Feature 02 — Payment Wallet Selection (centered modal, no Bottom Sheet) */}
      <CenteredModal open={paymentModalOpen} onClose={() => setPaymentModalOpen(false)} dark={dark}>
        {topUpSuccess ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, padding: '12px 0' }}>
            <div style={{ width: 56, height: 56, borderRadius: 999, background: 'var(--lino-green)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="check" size={26} color="var(--lino-blue)" />
            </div>
            <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 14, color: fg }}>کیف پول لینو شارژ شد</span>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 16, color: fg }}>انتخاب کیف پول پرداخت</span>
              <span style={{ fontFamily: 'var(--font-fa)', fontSize: 11.5, color: fg }}>
                شارژ ${effectiveTopUp} به کیف پول لینو — از کدام کیف پول پرداخت شود؟
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button
                onClick={() => setSelectedPaymentWallet('IRR')}
                style={{
                  padding: '14px 8px', borderRadius: 14,
                  border: `2px solid ${selectedPaymentWallet === 'IRR' ? 'var(--lino-blue)' : border}`,
                  background: selectedPaymentWallet === 'IRR' ? 'var(--lino-blue-soft)' : 'transparent',
                  color: selectedPaymentWallet === 'IRR' ? 'var(--lino-blue)' : fg,
                  fontWeight: 700, fontSize: 12, fontFamily: 'var(--font-fa)', cursor: 'pointer',
                }}
              >
                کیف پول ریالی
              </button>
              <button
                onClick={() => setSelectedPaymentWallet('USD')}
                style={{
                  padding: '14px 8px', borderRadius: 14,
                  border: `2px solid ${selectedPaymentWallet === 'USD' ? 'var(--lino-blue)' : border}`,
                  background: selectedPaymentWallet === 'USD' ? 'var(--lino-blue-soft)' : 'transparent',
                  color: selectedPaymentWallet === 'USD' ? 'var(--lino-blue)' : fg,
                  fontWeight: 700, fontSize: 12, fontFamily: 'var(--font-fa)', cursor: 'pointer',
                }}
              >
                کیف پول دلاری
              </button>
            </div>

            <Button variant="primary" icon="shopping-bag" fullWidth onClick={handleConfirmTopUp}>
              پرداخت و شارژ کیف پول
            </Button>
          </>
        )}
      </CenteredModal>

      {/* Purchase guide — how buying a gift card works, step by step */}
      <CenteredModal open={helpModalOpen} onClose={() => setHelpModalOpen(false)} dark={dark}>
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 16, color: fg }}>راهنمای خرید گیفت کارت</span>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            'اول سرویس مورد نظر خود را انتخاب می‌کنید.',
            'بعد حساب گیفت کارت خود را شارژ می‌کنید.',
            'سپس سرویس مورد نظر را خریداری می‌کنید.',
            'می‌توانید کد گیفت کارت خود را در بالای صفحه گیفت کارت مشاهده کنید.',
          ].map((step, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <span style={{
                width: 22, height: 22, borderRadius: 999, background: 'var(--lino-blue)', color: '#FFFFFF',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 11,
              }}>{i + 1}</span>
              <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12.5, color: fg, lineHeight: 1.7, marginTop: 2 }}>{step}</span>
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--lino-blue-soft)', borderRadius: 12, padding: 12 }}>
          <span style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: fg, lineHeight: 1.7 }}>
            هر گیفت‌کارت فقط یک‌بار قابل خریداری است و تا زمانی که کد آن به‌طور کامل استفاده نشده معتبر می‌ماند. برخی سرویس‌ها ممکن است به‌صورت موقت «اتمام موجودی» داشته باشند.
          </span>
        </div>

        <Button variant="primary" fullWidth onClick={() => setHelpModalOpen(false)}>
          متوجه شدم
        </Button>
      </CenteredModal>

      {/* Feature 03 — Filter (centered modal, no Bottom Sheet, multi-select) */}
      <CenteredModal open={filterModalOpen} onClose={() => setFilterModalOpen(false)} dark={dark}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 16, color: fg }}>فیلتر بر اساس دسته‌بندی</span>
          {(selectedCategories.length > 0 || showAllServices) && (
            <button onClick={() => { setSelectedCategories([]); setShowAllServices(false); }} style={{ background: 'none', border: 'none', color: 'var(--lino-blue)', fontSize: 11.5, fontWeight: 700, fontFamily: 'var(--font-fa)', cursor: 'pointer' }}>
              پاک کردن
            </button>
          )}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button
            onClick={toggleAllServices}
            style={{
              padding: '9px 14px', borderRadius: 999, cursor: 'pointer',
              border: `1.5px solid ${showAllServices ? 'var(--lino-blue)' : border}`,
              background: showAllServices ? 'var(--lino-blue)' : (dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)'),
              color: showAllServices ? '#fff' : fg,
              fontWeight: showAllServices ? 700 : 500, fontSize: 12, fontFamily: 'var(--font-fa)',
            }}
          >
            همه سرویس‌ها
          </button>
          {CATEGORIES.map(c => {
            const active = selectedCategories.includes(c.key);
            return (
              <button
                key={c.key}
                onClick={() => toggleCategory(c.key)}
                style={{
                  padding: '9px 14px', borderRadius: 999, cursor: 'pointer',
                  border: `1.5px solid ${active ? 'var(--lino-blue)' : border}`,
                  background: active ? 'var(--lino-blue)' : (dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)'),
                  color: active ? '#fff' : fg,
                  fontWeight: active ? 700 : 500, fontSize: 12, fontFamily: 'var(--font-fa)',
                }}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <Button variant="primary" fullWidth onClick={() => setFilterModalOpen(false)}>
          نمایش نتایج
        </Button>
      </CenteredModal>

      {/* Copy-to-clipboard toast (Feature 03) */}
      {toast && (
        <div style={{
          position: 'fixed', bottom: 90, left: '50%', transform: 'translateX(-50%)', zIndex: 30,
          maxWidth: 420, width: 'calc(100% - 40px)', boxSizing: 'border-box',
          background: 'var(--lino-blue)', color: '#FFFFFF', borderRadius: 14, padding: '12px 16px',
          display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 8px 24px rgba(6,71,137,0.35)',
          fontFamily: 'var(--font-fa)', fontSize: 12.5, fontWeight: 600,
        }}>
          <Icon name="circle-check" size={16} color="var(--lino-green)" />
          {toast}
        </div>
      )}

    </div>
  );
}
