import React, { useRef, useState } from 'react';
import { WalletCard, TransactionRow, SectionHeader, IconButton, Button, Icon, BottomSheet } from '../design-system/index.js';
import { transactionsByCurrency, wallets, initialNotifications } from '../data.js';
import { TransactionDetails } from './TransactionDetails.jsx';

// Quick Access per roadmap: Transfer, Exchange, Transactions only (Internet
// removed — it stays reachable from Financial Services instead).
const QUICK_ACTIONS = [
  { action: 'transfer', icon: 'send', label: 'انتقال' },
  { action: 'exchange', icon: 'repeat', label: 'تبدیل ارز' },
  { action: 'transactions', icon: 'list', label: 'تراکنش‌ها' },
];

export function Home({ dark, setDark, walletIndex, setWalletIndex, onOpenTransfer, onOpenExchange, onOpenTransactions, onOpenProfile, onOpenVerification }) {
  const [showBalance, setShowBalance] = useState(true);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [selectedTx, setSelectedTx] = useState(null);
  const unreadCount = notifications.filter(n => !n.read).length;
  const markAllRead = () => setNotifications(list => list.map(n => ({ ...n, read: true })));
  const wallet = wallets[walletIndex];
  const displayWallet = showBalance ? wallet : { ...wallet, balance: '•••••••' };
  const txs = transactionsByCurrency[wallet.currency] || [];
  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-page)';
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  const handlers = { transfer: onOpenTransfer, exchange: onOpenExchange, transactions: onOpenTransactions };
  const cardActions = QUICK_ACTIONS.map(q => ({ icon: q.icon, label: q.label, onClick: handlers[q.action] }));
  const cardRefs = useRef([]);

  function goToWallet(i) {
    setWalletIndex(i);
    cardRefs.current[i]?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
  }
  function handleCarouselScroll(e) {
    const el = e.currentTarget;
    const idx = Math.round(Math.abs(el.scrollLeft) / el.clientWidth);
    if (idx >= 0 && idx < wallets.length) setWalletIndex(idx);
  }

  return (
    <div data-name="home-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', display: 'flex', flexDirection: 'column', gap: 24, boxSizing: 'border-box' }}>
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
            <div data-name="greeting-text" style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: dark ? '#94A3B8' : 'var(--text-secondary)' }}>خوش آمدید</div>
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
                  background: dark ? 'var(--dark-surface-card)' : '#fff', borderRadius: 18,
                  border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
                  boxShadow: '0 20px 48px rgba(9,14,24,0.18)',
                  display: 'flex', flexDirection: 'column', gap: 12,
                }}>
                  <div data-name="notifications-toolbar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 14, color: fg }}>اعلان ها</span>
                    <Button variant="secondary" size="sm" disabled={unreadCount === 0} onClick={markAllRead} style={{ padding: '6px 10px', fontSize: 11 }}>
                      علامت‌گذاری همه
                    </Button>
                  </div>
                  <div data-name="notifications-list" style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {notifications.map(n => (
                      <div key={n.id} data-name="notification-row" style={{
                        display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 2px',
                        borderBottom: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
                      }}>
                        <div data-name="notification-icon-circle" style={{
                          width: 34, height: 34, borderRadius: 999, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                          background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
                        }}>
                          <Icon name={n.icon} size={15} color={dark ? 'var(--lino-green)' : 'var(--lino-blue)'} />
                        </div>
                        <div data-name="notification-text" style={{ flex: 1 }}>
                          <div data-name="notification-title-row" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 12, color: fg }}>{n.title}</span>
                            {!n.read && <span data-name="notification-unread-dot" style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--status-error)', flexShrink: 0 }} />}
                          </div>
                          <div data-name="notification-body" style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: dark ? '#94A3B8' : 'var(--text-secondary)', marginTop: 2 }}>{n.body}</div>
                          <div data-name="notification-time" style={{ fontFamily: 'var(--font-fa)', fontSize: 10, color: dark ? '#64748B' : '#94A3B8', marginTop: 3 }}>{n.time}</div>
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

      <div data-name="wallet-section" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div data-name="wallet-hero-card" style={{ position: 'relative' }}>
          <div
            data-name="wallet-carousel-track"
            onScroll={handleCarouselScroll}
            style={{
              display: 'flex', gap: 12, overflowX: 'auto',
              scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch',
            }}
          >
            {wallets.map((w, i) => (
              <div
                key={w.currency}
                data-name="wallet-carousel-slide"
                ref={(el) => { cardRefs.current[i] = el; }}
                onClick={() => goToWallet(i)}
                style={{ minWidth: '100%', flexShrink: 0, scrollSnapAlign: 'start', scrollSnapStop: 'always', cursor: 'pointer' }}
              >
                <WalletCard
                  {...(i === walletIndex ? displayWallet : w)}
                  actions={cardActions}
                  showBalance={showBalance}
                  onToggleBalance={() => setShowBalance(v => !v)}
                />
              </div>
            ))}
          </div>
        </div>

        <div data-name="wallet-dot-indicator" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8 }}>
          {wallets.map((w, i) => {
            const active = i === walletIndex;
            return (
              <button
                key={w.currency}
                onClick={() => goToWallet(i)}
                aria-label={w.currency}
                aria-current={active}
                style={{
                  width: 8, height: 8, borderRadius: 999, border: 'none', padding: 0, cursor: 'pointer',
                  background: active ? (dark ? 'var(--lino-green)' : 'var(--lino-blue)') : (dark ? 'var(--dark-border)' : 'var(--border-default)'),
                  transition: 'background-color 250ms ease',
                }}
              />
            );
          })}
        </div>
      </div>

      <div data-name="recent-transactions-section">
        <SectionHeader title="تراکنش های اخیر" actionLabel="مشاهده همه" onAction={onOpenTransactions} dark={dark} />
        <div data-name="recent-transactions-list" style={{ background: dark ? 'var(--dark-surface-card)' : '#fff', borderRadius: 20, border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`, overflow: 'hidden' }}>
          {txs.map((t, i) => (
            <div key={i} data-name="recent-transaction-item" onClick={() => setSelectedTx({ ...t, currency: wallet.currency })} style={{ cursor: 'pointer' }}>
              <TransactionRow {...t} dark={dark} />
            </div>
          ))}
        </div>
      </div>

      <BottomSheet open={!!selectedTx} onClose={() => setSelectedTx(null)} dark={dark} title="جزئیات تراکنش">
        {selectedTx && <TransactionDetails tx={selectedTx} dark={dark} />}
      </BottomSheet>
    </div>
  );
}
