import React from 'react';
import { IconButton, ContactAvatar, TransactionRow, SectionHeader, Button } from '../design-system/index.js';
import { contacts, transactionsByCurrency, wallets } from '../data.js';

export function Transfer({ dark, walletIndex, onOpenTransfer }) {
  const wallet = wallets[walletIndex];
  const txs = transactionsByCurrency[wallet.currency] || [];
  const bg = dark ? 'var(--dark-surface-page)' : '#fff';
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  return (
    <div data-name="transfer-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div data-name="header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <IconButton icon="chevron-right" dark={dark} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>انتقال</span>
        <div data-name="header-spacer" style={{ width: 36 }} />
      </div>

      <SectionHeader title="مخاطبین اخیر" actionLabel="مشاهده همه" onAction={() => {}} dark={dark} />
      <div data-name="recent-contacts-row" style={{ display: 'flex', gap: 14 }}>
        {contacts.map(c => <ContactAvatar key={c.initials} {...c} dark={dark} />)}
      </div>

      <SectionHeader title="انتقال های اخیر" actionLabel="مشاهده همه" onAction={() => {}} dark={dark} />
      <div data-name="recent-transfers-list" style={{ background: dark ? 'var(--dark-surface-card)' : '#fff', borderRadius: 20, border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`, overflow: 'hidden' }}>
        {txs.map((t, i) => <TransactionRow key={i} {...t} dark={dark} />)}
      </div>

      <div data-name="new-transfer-footer" style={{ marginTop: 'auto' }}>
        <Button variant="primary" icon="send" fullWidth onClick={onOpenTransfer}>انتقال جدید</Button>
      </div>
    </div>
  );
}
