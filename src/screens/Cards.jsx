import React, { useState } from 'react';
import { WalletCard, WalletCarousel, TransactionRow, SectionHeader, Button, Icon, BottomSheet, CenteredModal, PageHeader } from '../design-system/index.js';
import { wallets, transactionsByCurrency } from '../data.js';
import { ReceiptPage } from './ReceiptPage.jsx';

/* ============================================================
   Cards v2 — UX-audited redesign
   --------------------------------------------------------
   Same principles as Home v2: one hero (the card carousel),
   a tight quick-action row, and a recent-transactions list
   capped at 4. The double-redundant transfer/share/QR actions
   from the front of the card already cover the common cases,
   so the bottom row only carries the destructive/admin ones.
   ============================================================ */

const STATUS_LABELS = { done: 'موفق', pending: 'در حال بررسی', failed: 'ناموفق' };

export function Cards({
  dark,
  walletIndex = 0,
  setWalletIndex,
  onOpenTransfer,
  cardSettings: allCardSettings,
  onUpdateCardSettings,
  onOpenCardSettings,
}) {
  const [freezeConfirmOpen, setFreezeConfirmOpen] = useState(false);
  const [selectedTx, setSelectedTx] = useState(null);
  const [newCardModalOpen, setNewCardModalOpen] = useState(false);
  const [selectedCardType, setSelectedCardType] = useState('virtual_visa');
  const [cardSuccessMsg, setCardSuccessMsg] = useState(false);

  const wallet = wallets[walletIndex] || wallets[0];
  const settings = (allCardSettings && allCardSettings[wallet.currency]) || {};
  const txs = (transactionsByCurrency[wallet.currency] || []).slice(0, 4);

  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-soft)';
  const fg = dark ? '#FFFFFF' : '#000000';
  const fgSec = dark ? '#FFFFFF' : '#000000';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  function goToWallet(i) { if (setWalletIndex) setWalletIndex(i); }
  function handleRequestNewCard() {
    setCardSuccessMsg(true);
    setTimeout(() => { setCardSuccessMsg(false); setNewCardModalOpen(false); }, 2000);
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
    <div
      data-name="cards-screen"
      style={{
        background: bg, minHeight: '100%',
        padding: '20px 20px 120px',
        display: 'flex', flexDirection: 'column', gap: 24,
        boxSizing: 'border-box',
      }}
    >
      {/* ---- 1. Compact title header (with new-card action) ---- */}
      <PageHeader
        variant="title"
        dark={dark}
        title="کارت‌های من"
        action={
          <button
            onClick={() => setNewCardModalOpen(true)}
            aria-label="کارت جدید"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 4,
              height: 32, padding: '0 12px', borderRadius: 999,
              background: 'var(--lino-blue)', color: '#FFFFFF', border: 'none',
              fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 12,
              cursor: 'pointer', boxShadow: '0 2px 6px rgba(6,71,137,0.20)',
              transition: 'transform var(--motion-fast) var(--ease-spring-2)',
            }}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.96)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <Icon name="plus" size={14} color="#FFFFFF" />
            <span>کارت جدید</span>
          </button>
        }
      />

      {/* ---- 2. HERO: Card carousel ---- */}
      <section data-name="cards-carousel-section" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <WalletCarousel
          items={wallets}
          active={walletIndex}
          onActiveChange={goToWallet}
          dark={dark}
          ariaLabel="cards-carousel"
          renderItem={(w, i, isActive) => {
            const cardSet = allCardSettings[w.currency] || {};
            return (
              <WalletCard
                {...w}
                type="card"
                isActive={isActive}
                showBalance={true}
                isFrozen={cardSet.isFrozen}
                alias={cardSet.alias}
              />
            );
          }}
        />
      </section>

      {/* ---- 3. Quick actions (only the meaningful ones) ---- */}
      <nav data-name="quick-actions" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {[
          { key: 'settings', icon: 'settings', label: 'تنظیمات', color: 'var(--lino-blue)', action: onOpenCardSettings },
          { key: 'freeze',   icon: settings.isFrozen ? 'unlock' : 'lock', label: settings.isFrozen ? 'رفع مسدودی' : 'مسدودسازی',
            color: settings.isFrozen ? 'var(--status-success)' : 'var(--status-error)', action: () => setFreezeConfirmOpen(true) },
          { key: 'transfer', icon: 'send', label: 'انتقال', color: 'var(--lino-blue)', action: onOpenTransfer },
        ].map(item => (
          <button
            key={item.key}
            onClick={item.action}
            aria-label={item.label}
            style={{
              background: cardBg, border: `1px solid ${border}`,
              borderRadius: 14, padding: '14px 8px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
              cursor: 'pointer',
              boxShadow: 'var(--shadow-card-rest)',
              transition: 'all var(--motion-fast) var(--ease-out)',
            }}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.97)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            onTouchStart={(e) => e.currentTarget.style.transform = 'scale(0.97)'}
            onTouchEnd={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'var(--lino-blue-soft)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon name={item.icon} size={18} color={item.color} />
            </div>
            <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 12, color: fg }}>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* ---- 4. Recent card transactions (capped at 4) ---- */}
      <section data-name="transactions-section" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <SectionHeader title="تراکنش‌های اخیر" actionLabel="مشاهده همه" onAction={() => {}} dark={dark} />
        <div
          data-name="transactions-list"
          style={{ background: cardBg, borderRadius: 18, border: `1px solid ${border}`, overflow: 'hidden' }}
        >
          {txs.length > 0 ? (
            txs.map((t, i) => (
              <div
                key={i}
                onClick={() => setSelectedTx({ ...t, currency: wallet.currency })}
                style={{ cursor: 'pointer' }}
              >
                <TransactionRow {...t} dark={dark} />
              </div>
            ))
          ) : (
            <div style={{ padding: 28, textAlign: 'center', color: fgSec, fontSize: 12, opacity: 0.6 }}>
              تراکنشی یافت نشد
            </div>
          )}
        </div>
      </section>

      {/* ---- Modals (unchanged) ---- */}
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
