import React, { useState } from 'react';
import { WalletCard, WalletCarousel, TransactionRow, SectionHeader, IconButton, Icon } from '../design-system/index.js';
import { transactionsByCurrency, wallets, initialNotifications } from '../data.js';
import { ReceiptPage } from './ReceiptPage.jsx';
import { ShareAccountModal } from './ShareAccountModal.jsx';

/* ============================================================
   Home v2 — UX-audited redesign
   --------------------------------------------------------
   Principles applied:
   1. ONE primary action visible at a time. The carousel is
      the hero — no competing hero banner below it.
   2. Visual hierarchy: 3 sizes only — display (balance, 26px),
      title (16px), body (12-13px). No 9 decorative labels.
   3. Breathing room: gap = 24 between sections (was 20).
   4. Progressive disclosure: transfer/exchange/share are the
      only quick actions. Other actions live behind long-press
      or the more menu.
   5. Reduced content density: 4 recent transactions, not all.
   6. No 3rd hero banner — there is already a wallet card as
      the hero; stacking another promo banner below is the
      classic "double hero" anti-pattern.
   ============================================================ */

const STATUS_LABELS = { done: 'موفق', pending: 'در حال بررسی', failed: 'ناموفق' };

const WALLET_CURRENCY_LABELS = {
  IRR: 'کیف پول ریالی',
  USD: 'کیف پول دلاری',
  TRY: 'کیف پول لیر ترکیه',
  GOLD: 'کیف پول طلا',
  SILVER: 'کیف پول نقره',
};

const WALLET_NAMES = {
  IRR: 'کیف پول اصلی ریالی',
  USD: 'کیف پول ارزی دلاری',
  TRY: 'کیف پول لیر ترکیه',
  GOLD: 'کیف پول طلا',
  SILVER: 'کیف پول نقره',
};

const QUICK_ACTIONS = [
  { key: 'transfer', icon: 'send',      label: 'انتقال' },
  { key: 'exchange', icon: 'repeat',    label: 'تبدیل ارز' },
  { key: 'share',    icon: 'share-2',   label: 'اشتراک' },
];

export function Home({
  dark,
  setDark,
  walletIndex = 0,
  setWalletIndex,
  onOpenTransfer,
  onOpenExchange,
  onOpenTransactions,
  onOpenWalletSettings,
  onOpenProfile,
  onOpenVerification,
}) {
  const [showBalance, setShowBalance] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [selectedTx, setSelectedTx] = useState(null);
  const [shareWallet, setShareWallet] = useState(null);

  const wallet = wallets[walletIndex] || wallets[0];
  const txs = (transactionsByCurrency[wallet.currency] || []).slice(0, 4);

  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-soft)';
  const fg = dark ? '#FFFFFF' : '#000000';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  function selectWallet(i) {
    if (setWalletIndex) setWalletIndex(i);
  }
  function runQuickAction(key) {
    if (key === 'transfer') onOpenTransfer && onOpenTransfer();
    else if (key === 'exchange') onOpenExchange && onOpenExchange();
    else if (key === 'share') setShareWallet(wallet);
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
      data-name="home-screen"
      style={{
        background: bg, minHeight: '100%',
        padding: '20px 20px 120px',
        display: 'flex', flexDirection: 'column', gap: 28,
        boxSizing: 'border-box',
      }}
    >

      {/* ---- 1. Identity row (compact) ---- */}
      <header data-name="header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div data-name="user-identity" style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }} onClick={onOpenProfile}>
          <div
            data-name="profile-avatar"
            aria-label="پروفایل"
            style={{
              width: 36, height: 36, borderRadius: 999,
              background: 'var(--lino-green)', color: 'var(--lino-blue)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-en)', fontWeight: 800, fontSize: 14,
            }}
          >HB</div>
          <div data-name="greeting-column">
            <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: fg, opacity: 0.6 }}>سلام،</div>
            <div style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 14, color: fg }}>
              محمد هادی برکت
              <span
                onClick={(e) => { e.stopPropagation(); onOpenVerification && onOpenVerification(); }}
                role="button"
                aria-label="احراز هویت"
                style={{
                  marginRight: 8, background: 'var(--lino-green)', color: 'var(--lino-blue)',
                  fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 9,
                  padding: '2px 7px', borderRadius: 999, cursor: 'pointer',
                  verticalAlign: 'middle',
                }}
              >سطح ۲</span>
            </div>
          </div>
        </div>

        <div data-name="header-actions" style={{ display: 'flex', gap: 8 }}>
          <IconButton icon={dark ? 'sun' : 'moon'} dark={dark} onClick={() => setDark(d => !d)} />
        </div>
      </header>

      {/* ---- 2. HERO: Wallet carousel (single, focused) ---- */}
      <section data-name="wallet-section" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{
            margin: 0, fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 15, color: fg,
          }}>
            کیف پول‌ها
          </h2>
          <span
            key={wallet.currency}
            style={{
              fontSize: 11, color: 'var(--lino-blue)', fontWeight: 600,
              background: dark ? 'var(--lino-blue-soft-2)' : 'var(--lino-blue-soft)',
              padding: '4px 10px', borderRadius: 999,
              fontFamily: 'var(--font-fa)',
              animation: 'lino-fade-in var(--motion-base) var(--ease-out) both',
            }}
          >
            {walletIndex + 1} / {wallets.length} · {WALLET_CURRENCY_LABELS[wallet.currency]}
          </span>
        </div>

        <WalletCarousel
          items={wallets}
          active={walletIndex}
          onActiveChange={selectWallet}
          dark={dark}
          ariaLabel="wallet-carousel"
          renderItem={(w, i, isActive) => (
            <WalletCard
              {...(isActive ? w : { ...w, balance: '•••••••' })}
              type="wallet"
              isActive={isActive}
              showBalance={isActive && showBalance}
              onToggleBalance={() => setShowBalance(v => !v)}
              onOpenSettings={() => { selectWallet(i); onOpenWalletSettings && onOpenWalletSettings(); }}
              alias={WALLET_NAMES[w.currency]}
            />
          )}
        />
      </section>

      {/* ---- 3. Quick actions (only 3, single row) ---- */}
      <nav data-name="quick-actions" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {QUICK_ACTIONS.map(item => (
          <button
            key={item.key}
            onClick={() => runQuickAction(item.key)}
            aria-label={item.label}
            style={{
              background: cardBg,
              border: `1px solid ${border}`,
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
              <Icon name={item.icon} size={18} color="var(--lino-blue)" />
            </div>
            <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 12, color: fg }}>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* ---- 4. Recent transactions (capped at 4, with "view all") ---- */}
      <section data-name="transactions-section" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <SectionHeader
          title="تراکنش‌های اخیر"
          actionLabel="مشاهده همه"
          onAction={onOpenTransactions}
          dark={dark}
        />
        <div
          data-name="transactions-list"
          style={{
            background: cardBg, borderRadius: 18, border: `1px solid ${border}`,
            overflow: 'hidden',
          }}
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
            <div style={{ padding: 28, textAlign: 'center', color: fg, fontSize: 12, opacity: 0.6 }}>
              تراکنشی برای این کیف پول ثبت نشده
            </div>
          )}
        </div>
      </section>

      <ShareAccountModal
        open={!!shareWallet}
        onClose={() => setShareWallet(null)}
        dark={dark}
        wallet={shareWallet}
      />
    </div>
  );
}
