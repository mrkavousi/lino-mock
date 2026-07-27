import React, { useState } from 'react';
import { IconButton, Icon, Button } from '../../design-system/index.js';
import { copyToClipboard } from '../../utils/clipboard.js';

/** Receipt page (Feature 06, Final) — reused both right after a purchase
 *  (from the Success page's "View Receipt") and from a Purchase History item.
 *  Simplified schema: Service, Amount, Gift Code, Date, Status — the "Copy
 *  Gift Card Code" action sits at the bottom of the card. */
export function GiftCardReceipt({ dark, item, onBack }) {
  const [copied, setCopied] = useState(false);

  if (!item) return null;

  const bg = dark ? 'var(--dark-surface-page)' : '#F8FAFC';
  // Feature 07 — Color System: pure black/white for text & icons; no gray.
  const fg = dark ? '#FFFFFF' : '#000000';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  const statusLabel = item.status === 'done' ? 'موفق' : item.status === 'pending' ? 'در حال بررسی' : 'ناموفق';
  const statusColor = item.status === 'done' ? 'var(--lino-green-2)' : fg;

  const rows = [
    ['نام سرویس', item.merchantName],
    ['مبلغ', item.amountLabel],
    ['تاریخ', item.date],
  ];

  function handleCopyCode() {
    if (!item.code) return;
    copyToClipboard(item.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div data-name="giftcard-receipt-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>

      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>رسید خرید</span>
      </div>

      <div style={{
        background: cardBg, border: `1px solid ${border}`, borderRadius: 22, padding: 18,
        display: 'flex', flexDirection: 'column', gap: 14,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: 14, background: 'var(--lino-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon name={item.merchantIcon || 'gift'} size={22} color="#fff" />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 15, color: fg }}>{item.merchantName}</div>
            <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, fontWeight: 700, color: statusColor }}>{statusLabel}</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {rows.map(([label, val]) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, borderBottom: `1px solid ${border}`, paddingBottom: 8 }}>
              <span style={{ color: fg, fontFamily: 'var(--font-fa)' }}>{label}:</span>
              <span style={{ fontWeight: 700, color: fg, fontFamily: 'var(--font-en)' }}>{val}</span>
            </div>
          ))}
        </div>

        {item.code && (
          <div style={{
            background: 'var(--lino-blue-soft)', border: '1px solid var(--lino-blue)', borderRadius: 12, padding: '10px 12px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 600, color: fg, fontFamily: 'var(--font-fa)' }}>Gift Code:</div>
              <div style={{ fontFamily: 'var(--font-en)', fontWeight: 800, fontSize: 13, letterSpacing: 0.8, color: fg, marginTop: 2 }}>{item.code}</div>
            </div>
          </div>
        )}

        <Button variant="primary" fullWidth icon={copied ? 'check' : 'copy'} onClick={handleCopyCode} disabled={!item.code}>
          {copied ? 'کد کپی شد' : 'کپی کد گیفت کارت'}
        </Button>
      </div>

    </div>
  );
}
