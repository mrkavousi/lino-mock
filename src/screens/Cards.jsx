import React, { useState, useRef } from 'react';
import { WalletCard, TransactionRow, SectionHeader, Button, Icon, BottomSheet, CenteredModal } from '../design-system/index.js';
import { wallets, transactionsByCurrency } from '../data.js';
import { ReceiptPage } from './ReceiptPage.jsx';

const STATUS_LABELS = { done: 'موفق', pending: 'در حال بررسی', failed: 'ناموفق' };

export function Cards({ dark, walletIndex = 0, setWalletIndex, onOpenTransfer, cardSettings: allCardSettings, onUpdateCardSettings, onOpenCardSettings }) {
  const [showBalance, setShowBalance] = useState(true);
  const [freezeConfirmOpen, setFreezeConfirmOpen] = useState(false);
  const [selectedTx, setSelectedTx] = useState(null);
  const [newCardModalOpen, setNewCardModalOpen] = useState(false);
  const [selectedCardType, setSelectedCardType] = useState('virtual_visa');
  const [cardSuccessMsg, setCardSuccessMsg] = useState(false);

  const wallet = wallets[walletIndex] || wallets[0];
  const settings = (allCardSettings && allCardSettings[wallet.currency]) || {};
  const displayWallet = showBalance ? wallet : { ...wallet, balance: '•••••••' };
  const txs = transactionsByCurrency[wallet.currency] || [];
  const cardRefs = useRef([]);

  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-page)';
  const fg = dark ? '#FFFFFF' : '#000000';
  const fgSec = dark ? '#FFFFFF' : '#000000';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  function goToWallet(i) {
    if (setWalletIndex) setWalletIndex(i);
    cardRefs.current[i]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  function handleCarouselScroll(e) {
    const el = e.currentTarget;
    const cardWidth = el.firstElementChild ? el.firstElementChild.clientWidth : el.clientWidth * 0.84;
    const idx = Math.round(Math.abs(el.scrollLeft) / (cardWidth + 14));
    if (idx >= 0 && idx < wallets.length && setWalletIndex && idx !== walletIndex) {
      setWalletIndex(idx);
    }
  }

  function handleRequestNewCard() {
    setCardSuccessMsg(true);
    setTimeout(() => {
      setCardSuccessMsg(false);
      setNewCardModalOpen(false);
    }, 2000);
  }

  if (selectedTx) {
    const tracking = `LN-${(selectedTx.name.length * 7919).toString().slice(0, 8)}`;
    return (
      <ReceiptPage
        dark={dark}
        onBack={() => setSelectedTx(null)}
        title="رسید تراکنش"
        status={selectedTx.status}
        amount={`${selectedTx.negative ? '-' : ''}${selectedTx.amount}`}
        trackingId={tracking}
        rows={[
          ['وضعیت', STATUS_LABELS[selectedTx.status] || STATUS_LABELS.done],
          ['گیرنده / پذیرنده', selectedTx.name],
          ['کیف پول', selectedTx.currency],
          ['کارمزد', selectedTx.currency === 'IRR' ? 'رایگان' : '۰.۰۰'],
          ['تاریخ و ساعت', selectedTx.date],
        ]}
      />
    );
  }

  return (
    <div data-name="cards-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20 }}>
      
      {/* Header */}
      <div data-name="header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="credit-card" size={20} color="var(--lino-blue)" />
          </div>
          <div>
            <h1 style={{ margin: 0, fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>مدیریت کارت‌ها</h1>
            <p style={{ margin: 0, fontFamily: 'var(--font-fa)', fontSize: 11, color: fgSec }}>کارت‌های اعتباری بین‌المللی فعال</p>
          </div>
        </div>

        <Button variant="primary" size="sm" icon="plus" onClick={() => setNewCardModalOpen(true)}>
          کارت جدید
        </Button>
      </div>

      {/* Cards Carousel (Peeking Effect: Adjacent cards visible at corners) */}
      <div data-name="cards-carousel-container" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: fgSec, fontFamily: 'var(--font-fa)' }}>
            انتخاب کارت ({walletIndex + 1} از {wallets.length})
          </span>
          {settings.alias && (
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--lino-blue)', background: dark ? 'var(--lino-blue-soft-2)' : 'var(--lino-blue-soft)', padding: '2px 8px', borderRadius: 8 }}>
              {settings.alias}
            </span>
          )}
        </div>

        {/* Outer container with edge-to-edge overflow */}
        <div style={{ margin: '0 -20px', overflow: 'hidden' }}>
          <div
            onScroll={handleCarouselScroll}
            style={{
              display: 'flex', gap: 14, overflowX: 'auto',
              scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch',
              padding: '8px 28px 14px',
            }}
          >
            {wallets.map((w, i) => {
              const cardSet = allCardSettings[w.currency] || {};
              return (
                <div
                  key={w.currency}
                  ref={(el) => { cardRefs.current[i] = el; }}
                  onClick={() => goToWallet(i)}
                  style={{
                    minWidth: '84%', maxWidth: '84%', flexShrink: 0,
                    scrollSnapAlign: 'center', scrollSnapStop: 'always', cursor: 'pointer',
                    transition: 'transform 200ms ease',
                    transform: i === walletIndex ? 'scale(1)' : 'scale(0.96)',
                    opacity: i === walletIndex ? 1 : 0.85,
                  }}
                >
                  <WalletCard
                    {...(i === walletIndex ? displayWallet : w)}
                    type="card"
                    showBalance={showBalance}
                    onToggleBalance={() => setShowBalance(v => !v)}
                    onOpenSettings={onOpenCardSettings}
                    isFrozen={cardSet.isFrozen}
                    alias={cardSet.alias}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6 }}>
          {wallets.map((w, i) => (
            <button
              key={w.currency}
              onClick={() => goToWallet(i)}
              aria-label={w.currency}
              style={{
                width: i === walletIndex ? 22 : 8, height: 8, borderRadius: 999, border: 'none', padding: 0, cursor: 'pointer',
                background: i === walletIndex ? (dark ? 'var(--lino-green)' : 'var(--lino-blue)') : (dark ? 'var(--dark-border)' : 'var(--border-default)'),
                transition: 'all 250ms ease',
              }}
            />
          ))}
        </div>
      </div>

      {/* Quick Action Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {[
          { icon: 'settings', label: 'تنظیمات', color: '#064789', action: onOpenCardSettings },
          { icon: 'lock', label: settings.isFrozen ? 'رفع مسدودی' : 'مسدودسازی', color: settings.isFrozen ? 'var(--status-success)' : 'var(--status-error)', action: () => setFreezeConfirmOpen(true) },
          { icon: 'send', label: 'انتقال', color: '#064789', action: onOpenTransfer },
        ].map((item, idx) => (
          <button
            key={idx}
            onClick={item.action}
            style={{
              background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: '14px 6px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.02)', transition: 'transform 150ms ease',
            }}
          >
            <div style={{
              width: 38, height: 38, borderRadius: 12, background: 'var(--lino-blue-soft)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Icon name={item.icon} size={18} color={item.color} />
            </div>
            <span style={{ fontSize: 11, fontWeight: 600, color: fg, fontFamily: 'var(--font-fa)' }}>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Card Transactions */}
      <div>
        <SectionHeader title="تراکنش‌های این کارت" actionLabel="مشاهده همه" onAction={() => {}} dark={dark} />
        <div style={{ background: cardBg, borderRadius: 20, border: `1px solid ${border}`, overflow: 'hidden' }}>
          {txs.length > 0 ? (
            txs.map((t, i) => (
              <div key={i} onClick={() => setSelectedTx({ ...t, currency: wallet.currency })} style={{ cursor: 'pointer' }}>
                <TransactionRow {...t} dark={dark} />
              </div>
            ))
          ) : (
            <div style={{ padding: 24, textAlign: 'center', color: fgSec, fontSize: 12 }}>تراکنشی یافت نشد</div>
          )}
        </div>
      </div>

      {/* Freeze / Unfreeze Confirmation Dialog */}
      <CenteredModal open={freezeConfirmOpen} onClose={() => setFreezeConfirmOpen(false)} dark={dark}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 18,
            background: settings.isFrozen ? 'var(--lino-blue-soft)' : 'var(--status-error-bg)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name={settings.isFrozen ? 'unlock' : 'lock'} size={26} color={settings.isFrozen ? 'var(--lino-blue)' : 'var(--status-error)'} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: fg, fontFamily: 'var(--font-fa)' }}>
              {settings.isFrozen ? 'رفع مسدودی کارت' : 'مسدودسازی موقت کارت'}
            </h3>
            <p style={{ margin: '8px 0 0', fontSize: 12, color: fg, lineHeight: 1.6, fontFamily: 'var(--font-fa)' }}>
              {settings.isFrozen
                ? 'با تایید، تمامی تراکنش‌های این کارت مجدداً فعال می‌شود.'
                : 'با تایید، تمامی تراکنش‌های این کارت تا رفع مسدودی غیرفعال می‌شود.'}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, width: '100%', marginTop: 4 }}>
            <Button variant="secondary" fullWidth onClick={() => setFreezeConfirmOpen(false)}>انصراف</Button>
            <Button
              variant="primary" fullWidth icon="check"
              onClick={() => {
                onUpdateCardSettings(wallet.currency, { ...settings, isFrozen: !settings.isFrozen });
                setFreezeConfirmOpen(false);
              }}
            >
              تایید
            </Button>
          </div>
        </div>
      </CenteredModal>

      {/* Request New Card Modal / BottomSheet */}
      <BottomSheet open={newCardModalOpen} onClose={() => setNewCardModalOpen(false)} dark={dark} title="درخواست کارت جدید">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingBottom: 24 }}>
          {cardSuccessMsg ? (
            <div style={{ background: 'var(--lino-green)', color: 'var(--lino-blue)', borderRadius: 16, padding: 20, textAlign: 'center', fontWeight: 700, fontSize: 14 }}>
              ✅ درخواست کارت با موفقیت ثبت شد! کارت شما به زودی صادر می‌گردد.
            </div>
          ) : (
            <>
              <div style={{ fontSize: 12, color: fgSec, fontFamily: 'var(--font-fa)' }}>
                نوع کارت مورد نظر خود را جهت صدور آنی انتخاب کنید:
              </div>

              {[
                { id: 'virtual_visa', title: 'ویزا کارت مجازی (USD)', desc: 'تحویل آنلاین و آنی جهت خریدهای اینترنتی خارجی', icon: 'globe', tag: 'مجازی آنی' },
                { id: 'physical_lino', title: 'لینو کارت فیزیکی (IRR)', desc: 'ارسال با پست پیشتاز به آدرس شما با امکان شخصی‌سازی', icon: 'credit-card', tag: 'فیزیکی' },
                { id: 'try_card', title: 'لیر کارت ترکیه (TRY)', desc: 'کارت اعتباری معتبر ترکیه جهت پرداخت‌های ترکیه', icon: 'landmark', tag: 'ارزی' },
              ].map(c => (
                <div
                  key={c.id}
                  onClick={() => setSelectedCardType(c.id)}
                  style={{
                    background: selectedCardType === c.id ? (dark ? 'var(--lino-blue-soft-2)' : 'var(--lino-blue-soft)') : cardBg,
                    border: `2px solid ${selectedCardType === c.id ? 'var(--lino-blue)' : border}`,
                    borderRadius: 16, padding: 14, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer'
                  }}
                >
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--lino-blue)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name={c.icon} size={20} color="#fff" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>{c.title}</span>
                      <span style={{ fontSize: 9.5, background: 'var(--lino-green)', color: 'var(--lino-blue)', padding: '2px 6px', borderRadius: 6, fontWeight: 700 }}>{c.tag}</span>
                    </div>
                    <div style={{ fontSize: 11, color: fgSec, marginTop: 2, fontFamily: 'var(--font-fa)' }}>{c.desc}</div>
                  </div>
                </div>
              ))}

              <Button variant="primary" icon="check" fullWidth onClick={handleRequestNewCard} style={{ marginTop: 10 }}>
                ثبت درخواست و صدور کارت
              </Button>
            </>
          )}
        </div>
      </BottomSheet>

    </div>
  );
}
