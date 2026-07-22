import React, { useState } from 'react';
import { WalletCard, TransactionRow, ServiceGridItem, SectionHeader, IconButton } from '../design-system/index.js';
import { transactionsByCurrency, wallets } from '../data.js';

// Quick Access per roadmap: Transfer, Exchange, Transactions only (Internet
// removed — it stays reachable from Financial Services instead).
const QUICK_ACTIONS = [
  { action: 'transfer', icon: 'send', label: 'انتقال' },
  { action: 'exchange', icon: 'repeat', label: 'تبدیل ارز' },
  { action: 'transactions', icon: 'list', label: 'تراکنش‌ها' },
];

export function Home({ dark, setDark, walletIndex, setWalletIndex, onOpenTransfer, onOpenExchange, onOpenTransactions }) {
  const [showBalance, setShowBalance] = useState(true);
  const wallet = wallets[walletIndex];
  const displayWallet = showBalance ? wallet : { ...wallet, balance: '•••••••' };
  const txs = transactionsByCurrency[wallet.currency] || [];
  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-page)';
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  const handlers = { transfer: onOpenTransfer, exchange: onOpenExchange, transactions: onOpenTransactions };

  return (
    <div style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', display: 'flex', flexDirection: 'column', gap: 24, boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 40, height: 40, borderRadius: 999, background: 'var(--lino-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-en)', fontWeight: 700, color: 'var(--lino-blue)' }}>HB</div>
          <div>
            <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: dark ? '#94A3B8' : 'var(--text-secondary)' }}>خوش آمدید</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 14, color: fg }}>محمد هادی برکت</span>
              <span style={{ background: 'var(--lino-green)', color: 'var(--lino-blue)', fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 9, padding: '2px 7px', borderRadius: 999 }}>سطح ۲</span>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <IconButton icon="bell" dark={dark} />
          <IconButton icon={dark ? 'sun' : 'moon'} dark={dark} onClick={() => setDark(d => !d)} />
        </div>
      </div>

      <div style={{ borderRadius: 24, overflow: 'hidden', boxShadow: 'var(--shadow-card)' }}>
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', top: 12, left: 16, zIndex: 2 }}>
            <IconButton icon={showBalance ? 'eye' : 'eye-off'} size={28} onClick={() => setShowBalance(v => !v)} />
          </div>
          <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 4 }}>
            {wallets.map((w, i) => (
              <div key={w.currency} onClick={() => setWalletIndex(i)} style={{ minWidth: '100%', cursor: 'pointer' }}>
                <WalletCard {...(i === walletIndex ? displayWallet : w)} activeDot={walletIndex} dots={wallets.length} />
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: 'var(--lino-blue-2)', display: 'flex', justifyContent: 'space-around', padding: '18px 8px 14px' }}>
          {QUICK_ACTIONS.map(q => <ServiceGridItem key={q.action} icon={q.icon} label={q.label} dark onClick={handlers[q.action]} />)}
        </div>
      </div>

      <div>
        <SectionHeader title="تراکنش های اخیر" actionLabel="مشاهده همه" onAction={onOpenTransactions} dark={dark} />
        <div style={{ background: dark ? 'var(--dark-surface-card)' : '#fff', borderRadius: 20, border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`, overflow: 'hidden' }}>
          {txs.map((t, i) => <TransactionRow key={i} {...t} />)}
        </div>
      </div>
    </div>
  );
}
