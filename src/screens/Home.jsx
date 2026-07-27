import React, { useRef, useState } from 'react';
import { WalletCard, TransactionRow, SectionHeader, IconButton, Button, Icon } from '../design-system/index.js';
import { transactionsByCurrency, wallets, initialNotifications } from '../data.js';
import { ReceiptPage } from './ReceiptPage.jsx';
import { ShareAccountModal } from './ShareAccountModal.jsx';

const STATUS_LABELS = { done: 'موفق', pending: 'در حال بررسی', failed: 'ناموفق' };

const WALLET_CURRENCY_LABELS = {
  IRR: 'کیف پول ریالی',
  USD: 'کیف پول دلاری',
  TRY: 'کیف پول لیر ترکیه',
  GOLD: 'کیف پول طلا',
  SILVER: 'کیف پول نقره',
};

/** Compact banking-style quick-access tile (Revolut/Wise/Monzo-like): square-ish,
 *  72px tall, soft-blue press state, single-line label. */
function QuickAccessButton({ icon, label, onClick, dark, fg }) {
  const [pressed, setPressed] = useState(false);
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  return (
    <button
      onClick={onClick}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      style={{
        width: '100%', height: 72, maxHeight: 76, boxSizing: 'border-box',
        background: pressed ? 'var(--lino-blue-soft)' : cardBg,
        border: `1px solid ${border}`, borderRadius: 12, padding: 10,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4,
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)', cursor: 'pointer', transition: 'background 120ms ease',
      }}
    >
      <div style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon name={icon} size={16} color="var(--lino-blue)" />
      </div>
      <span style={{ fontSize: 11, fontWeight: 600, color: fg, fontFamily: 'var(--font-fa)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%' }}>{label}</span>
    </button>
  );
}

const WALLET_NAMES = {
  IRR: 'کیف پول اصلی ریالی',
  USD: 'کیف پول ارزی دلاری',
  TRY: 'کیف پول لیر ترکیه',
  GOLD: 'کیف پول طلا',
  SILVER: 'کیف پول نقره',
};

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
  onOpenVerification
}) {
  // Balance is hidden by default; the eye toggle only ever reveals the
  // currently-selected wallet — every other card in the carousel stays masked.
  const [showBalance, setShowBalance] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [selectedTx, setSelectedTx] = useState(null);
  const [shareWallet, setShareWallet] = useState(null);

  const unreadCount = notifications.filter(n => !n.read).length;
  const markAllRead = () => setNotifications(list => list.map(n => ({ ...n, read: true })));
  const wallet = wallets[walletIndex] || wallets[0];
  const displayWallet = showBalance ? wallet : { ...wallet, balance: '•••••••' };
  const txs = transactionsByCurrency[wallet.currency] || [];

  // Feature 05: gray is reserved for borders/dividers/placeholders — all text
  // and icon colors in this module are pure black (light) / pure white (dark).
  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-page)';
  const fg = dark ? '#FFFFFF' : '#000000';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  const cardRefs = useRef([]);

  function goToWallet(i) {
    if (setWalletIndex) setWalletIndex(i);
    cardRefs.current[i]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  function selectWallet(i) {
    if (setWalletIndex) setWalletIndex(i);
  }

  function handleCarouselScroll(e) {
    const el = e.currentTarget;
    const cardWidth = el.firstElementChild ? el.firstElementChild.clientWidth : el.clientWidth * 0.84;
    const idx = Math.round(Math.abs(el.scrollLeft) / (cardWidth + 14));
    if (idx >= 0 && idx < wallets.length && setWalletIndex && idx !== walletIndex) {
      setWalletIndex(idx);
    }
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
    <div data-name="home-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', display: 'flex', flexDirection: 'column', gap: 20, boxSizing: 'border-box' }}>

      {/* User Identity & Header */}
      <div data-name="header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div data-name="user-identity" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            data-name="profile-avatar"
            onClick={onOpenProfile}
            role="button"
            aria-label="پروفایل"
            style={{ width: 40, height: 40, borderRadius: 999, background: 'var(--lino-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-en)', fontWeight: 700, color: 'var(--lino-blue)', cursor: 'pointer' }}
          >HB</div>
          <div data-name="greeting-column">
            <div data-name="greeting-text" style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: fg }}>کیف پول دیجیتال لینو</div>
            <div data-name="name-and-badge-row" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 14, color: fg }}>محمد هادی برکت</span>
              <span
                onClick={onOpenVerification}
                role="button"
                aria-label="احراز هویت"
                style={{ background: 'var(--lino-green)', color: 'var(--lino-blue)', fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 9, padding: '2px 7px', borderRadius: 999, cursor: 'pointer' }}
              >سطح ۲</span>
            </div>
          </div>
        </div>

        <div data-name="header-actions" style={{ display: 'flex', gap: 8 }}>
          <div data-name="bell-button-wrapper" style={{ position: 'relative' }}>
            <IconButton icon="bell" dark={dark} onClick={() => setNotificationsOpen(o => !o)} />
            {unreadCount > 0 && (
              <span data-name="bell-unread-dot" style={{ position: 'absolute', top: -1, left: -1, width: 9, height: 9, borderRadius: 999, background: 'var(--status-error)', border: `2px solid ${dark ? 'var(--dark-surface-page)' : 'var(--surface-page)'}` }} />
            )}
            {notificationsOpen && (
              <>
                <div data-name="notifications-backdrop" onClick={() => setNotificationsOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 15 }} />
                <div data-name="notifications-dropdown" style={{
                  position: 'absolute', top: 'calc(100% + 10px)', left: 0, width: 290, maxWidth: '78vw', maxHeight: 380,
                  overflowY: 'auto', zIndex: 16, boxSizing: 'border-box', padding: 14,
                  background: cardBg, borderRadius: 18, border: `1px solid ${border}`,
                  boxShadow: '0 20px 48px rgba(9,14,24,0.18)', display: 'flex', flexDirection: 'column', gap: 12,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 14, color: fg }}>اعلان‌ها</span>
                    <Button variant="secondary" size="sm" disabled={unreadCount === 0} onClick={markAllRead} style={{ padding: '6px 10px', fontSize: 11 }}>
                      علامت‌گذاری همه
                    </Button>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {notifications.map(n => (
                      <div key={n.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 2px', borderBottom: `1px solid ${border}` }}>
                        <div style={{ width: 34, height: 34, borderRadius: 999, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)' }}>
                          <Icon name={n.icon} size={15} color={dark ? 'var(--lino-green)' : 'var(--lino-blue)'} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 12, color: fg }}>{n.title}</span>
                            {!n.read && <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--status-error)', flexShrink: 0 }} />}
                          </div>
                          <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: fg, marginTop: 2 }}>{n.body}</div>
                          <div style={{ fontFamily: 'var(--font-fa)', fontSize: 10, color: fg, marginTop: 3 }}>{n.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
          <IconButton icon={dark ? 'sun' : 'moon'} dark={dark} onClick={() => setDark(d => !d)} />
        </div>
      </div>

      {/* Digital Wallets Carousel */}
      <div data-name="wallet-section" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>
            کیف پول‌های فعال ({walletIndex + 1} از {wallets.length})
          </span>
          <span style={{ fontSize: 11, color: 'var(--lino-blue)', fontWeight: 700, background: dark ? 'var(--lino-blue-soft-2)' : 'var(--lino-blue-soft)', padding: '2px 8px', borderRadius: 8 }}>
            {WALLET_CURRENCY_LABELS[wallet.currency] || wallet.currency}
          </span>
        </div>

        {/* Carousel Container with Peeking effect */}
        <div style={{ margin: '0 -20px', overflow: 'hidden' }}>
          <div
            onScroll={handleCarouselScroll}
            style={{
              display: 'flex', gap: 14, overflowX: 'auto',
              scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch',
              padding: '4px 28px 10px',
            }}
          >
            {wallets.map((w, i) => (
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
                  {...(i === walletIndex ? displayWallet : { ...w, balance: '•••••••' })}
                  type="wallet"
                  showBalance={i === walletIndex && showBalance}
                  onToggleBalance={() => setShowBalance(v => !v)}
                  onOpenSettings={() => { selectWallet(i); onOpenWalletSettings && onOpenWalletSettings(); }}
                  alias={WALLET_NAMES[w.currency]}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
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

      {/* Quick Access: Transfer, Exchange, Share Account — small, minimal, premium */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {[
          { icon: 'send', label: 'انتقال', action: onOpenTransfer },
          { icon: 'repeat', label: 'تبدیل ارز', action: onOpenExchange },
          { icon: 'share-2', label: 'اشتراک حساب', action: () => setShareWallet(wallet) },
        ].map((item, idx) => (
          <QuickAccessButton key={idx} icon={item.icon} label={item.label} onClick={item.action} dark={dark} fg={fg} />
        ))}
      </div>

      {/* Inter-Wallet Transfer & Exchange Banner */}
      <div style={{
        background: 'linear-gradient(135deg, var(--lino-blue) 0%, var(--lino-blue-2) 100%)',
        borderRadius: 20, padding: 18, color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        boxShadow: '0 8px 24px rgba(6,71,137,0.18)'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxWidth: '65%' }}>
          <span style={{ fontSize: 10, background: 'var(--lino-green)', color: 'var(--lino-blue)', padding: '2px 8px', borderRadius: 6, fontWeight: 700, width: 'fit-content' }}>
            انتقال بین کیف پول‌ها
          </span>
          <span style={{ fontSize: 14, fontWeight: 800, fontFamily: 'var(--font-fa)' }}>تبدیل ارز آنی بین کیف پول‌های ریالی، دلاری و لیر</span>
          <span style={{ fontSize: 11, opacity: 0.85, fontFamily: 'var(--font-fa)' }}>نرخ لحظه‌ای شفاف بدون کارمزد پنهان</span>
        </div>
        <Button variant="secondary" size="sm" icon="repeat" onClick={onOpenExchange}>
          تبدیل ارز
        </Button>
      </div>

      {/* Transactions for Current Wallet */}
      <div>
        <SectionHeader title={`تراکنش‌های کیف پول ${wallet.currency}`} actionLabel="مشاهده همه" onAction={onOpenTransactions} dark={dark} />
        <div style={{ background: cardBg, borderRadius: 20, border: `1px solid ${border}`, overflow: 'hidden' }}>
          {txs.length > 0 ? (
            txs.map((t, i) => (
              <div key={i} onClick={() => setSelectedTx({ ...t, currency: wallet.currency })} style={{ cursor: 'pointer' }}>
                <TransactionRow {...t} dark={dark} />
              </div>
            ))
          ) : (
            <div style={{ padding: 24, textAlign: 'center', color: fg, fontSize: 12 }}>تراکنشی برای این کیف پول ثبت نشده است</div>
          )}
        </div>
      </div>

      {/* Share Account — centered responsive modal */}
      <ShareAccountModal
        open={!!shareWallet}
        onClose={() => setShareWallet(null)}
        dark={dark}
        wallet={shareWallet}
      />

    </div>
  );
}
