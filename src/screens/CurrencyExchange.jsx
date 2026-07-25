import React, { useState } from 'react';
import { IconButton, Icon, Button } from '../design-system/index.js';
import { wallets } from '../data.js';

export function CurrencyExchange({ dark, onBack }) {
  const [fromIndex, setFromIndex] = useState(0);
  const [toIndex, setToIndex] = useState(1);
  const [amount, setAmount] = useState('');
  const bg = dark ? 'var(--dark-surface-page)' : '#fff';
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  const sub = dark ? '#94A3B8' : 'var(--text-secondary)';

  function swap() {
    setFromIndex(toIndex);
    setToIndex(fromIndex);
  }

  function WalletPicker({ label, value, onChange }) {
    return (
      <div data-name="wallet-picker" style={{ flex: 1 }}>
        <div data-name="wallet-picker-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: sub, marginBottom: 6 }}>{label}</div>
        <select
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          dir="rtl"
          style={{
            width: '100%', padding: '12px 14px', borderRadius: 14, border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`,
            background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', color: fg,
            fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 13,
          }}
        >
          {wallets.map((w, i) => (
            <option key={w.currency} value={i}>{w.currency}</option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div data-name="currency-exchange-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>تبدیل ارز</span>
      </div>

      <div data-name="wallet-picker-row" style={{ display: 'flex', alignItems: 'flex-end', gap: 10 }}>
        <WalletPicker label="از" value={fromIndex} onChange={setFromIndex} />
        <IconButton icon="repeat" dark={dark} onClick={swap} style={{ marginBottom: 2 }} />
        <WalletPicker label="به" value={toIndex} onChange={setToIndex} />
      </div>

      <div data-name="amount-field">
        <div data-name="amount-field-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: sub, marginBottom: 6 }}>مبلغ</div>
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value.replace(/[^0-9]/g, ''))}
          placeholder="0"
          dir="rtl"
          style={{
            width: '100%', boxSizing: 'border-box', padding: '16px', borderRadius: 16,
            border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`,
            background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', color: fg,
            fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 18,
          }}
        />
      </div>

      <div data-name="rate-notice" style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>
        <Icon name="info" size={14} color={sub} />
        نرخ تبدیل به صورت لحظه‌ای در مرحله بعد نمایش داده می‌شود
      </div>

      <div data-name="submit-button-wrap" style={{ marginTop: 'auto' }}>
        <Button variant="primary" icon="repeat" fullWidth disabled={!amount}>تبدیل ارز</Button>
      </div>
    </div>
  );
}
