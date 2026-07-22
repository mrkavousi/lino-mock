import React, { useMemo, useState } from 'react';
import { IconButton, Icon, TransactionRow, StatusBadge, Button, BottomSheet } from '../design-system/index.js';
import { transactionsByCurrency } from '../data.js';

const WALLET_FILTERS = ['همه', 'IRR', 'USD', 'TRY'];
const DATE_FILTERS = ['امروز', 'هفته گذشته', 'ماه گذشته', '۳ ماه گذشته', 'دلخواه'];

const ALL_TRANSACTIONS = Object.entries(transactionsByCurrency).flatMap(([currency, txs]) =>
  txs.map(t => ({ ...t, currency }))
);

function TransactionDetails({ tx, dark }) {
  const sub = dark ? '#94A3B8' : 'var(--text-secondary)';
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  const rows = [
    ['وضعیت', <StatusBadge key="s" status={tx.status} />],
    ['مبلغ', `${tx.negative ? '-' : ''}${tx.amount}`],
    ['کیف پول', tx.currency],
    ['گیرنده / پذیرنده', tx.name],
    ['تاریخ و ساعت', tx.date],
    ['شماره پیگیری', `LN-${(tx.name.length * 7919).toString().slice(0, 8)}`],
    ['کارمزد', tx.currency === 'IRR' ? 'رایگان' : '۰.۰۰'],
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {rows.map(([label, value]) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>{label}</span>
            <span style={{ fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 13, color: fg }}>{value}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button variant="secondary" size="sm" icon="download" style={{ flex: 1 }}>دریافت رسید</Button>
        <Button variant="secondary" size="sm" icon="share-2" style={{ flex: 1 }}>اشتراک‌گذاری</Button>
      </div>
      <Button variant="primary" icon="repeat" fullWidth>تکرار تراکنش</Button>
    </div>
  );
}

export function TransactionCenter({ dark, onBack }) {
  const [search, setSearch] = useState('');
  const [walletFilter, setWalletFilter] = useState('همه');
  const [dateFilter, setDateFilter] = useState('امروز');
  const [selectedTx, setSelectedTx] = useState(null);

  const bg = dark ? 'var(--dark-surface-page)' : '#fff';
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  const sub = dark ? '#94A3B8' : 'var(--text-secondary)';

  const filtered = useMemo(() => {
    return ALL_TRANSACTIONS.filter(t => {
      if (walletFilter !== 'همه' && t.currency !== walletFilter) return false;
      if (search && !t.name.includes(search)) return false;
      return true;
    });
  }, [walletFilter, search]);

  return (
    <div style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 18, position: 'relative' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>مرکز تراکنش‌ها</span>
      </div>

      <div style={{
        display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 14,
        background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
      }}>
        <Icon name="search" size={16} color={sub} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="جستجوی تراکنش..."
          dir="rtl"
          style={{
            flex: 1, border: 'none', outline: 'none', background: 'none',
            fontFamily: 'var(--font-fa)', fontSize: 13, color: fg,
          }}
        />
      </div>

      <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
        {WALLET_FILTERS.map(w => (
          <button key={w} onClick={() => setWalletFilter(w)} style={{
            flexShrink: 0, padding: '6px 16px', borderRadius: 999, cursor: 'pointer',
            fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 12, whiteSpace: 'nowrap',
            border: w === walletFilter ? 'none' : `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`,
            background: w === walletFilter ? 'var(--lino-blue)' : 'transparent',
            color: w === walletFilter ? '#fff' : sub,
          }}>{w}</button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
        {DATE_FILTERS.map(d => (
          <button key={d} onClick={() => setDateFilter(d)} style={{
            flexShrink: 0, padding: '6px 14px', borderRadius: 999, cursor: 'pointer',
            fontFamily: 'var(--font-fa)', fontWeight: 500, fontSize: 11, whiteSpace: 'nowrap',
            border: 'none',
            background: d === dateFilter ? 'var(--lino-green-soft)' : 'transparent',
            color: d === dateFilter ? 'var(--lino-blue)' : sub,
          }}>{d}</button>
        ))}
      </div>

      <div style={{ background: dark ? 'var(--dark-surface-card)' : '#fff', borderRadius: 20, border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`, overflow: 'hidden' }}>
        {filtered.length === 0 && (
          <div style={{ padding: 24, textAlign: 'center', fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>تراکنشی یافت نشد</div>
        )}
        {filtered.map((t, i) => (
          <div key={i} onClick={() => setSelectedTx(t)}>
            <TransactionRow {...t} />
          </div>
        ))}
      </div>

      <BottomSheet open={!!selectedTx} onClose={() => setSelectedTx(null)} dark={dark} title="جزئیات تراکنش">
        {selectedTx && <TransactionDetails tx={selectedTx} dark={dark} />}
      </BottomSheet>
    </div>
  );
}
