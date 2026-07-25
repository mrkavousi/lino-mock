import React, { useState } from 'react';
import { Icon, StatusBadge, ReceiptCard, Button } from '../design-system/index.js';
import { copyToClipboard } from '../utils/clipboard.js';

const STATUS_HERO = {
  done: { bg: 'var(--status-success-bg)', icon: 'circle-check', color: 'var(--lino-blue)', title: 'تراکنش موفق', subtitle: 'این تراکنش با موفقیت تکمیل شد.' },
  pending: { bg: 'var(--lino-blue-soft)', icon: 'clock', color: 'var(--lino-blue)', title: 'در حال بررسی', subtitle: 'این تراکنش در حال پردازش است.' },
  failed: { bg: 'var(--status-error-bg)', icon: 'x', color: 'var(--status-error-dark)', title: 'تراکنش ناموفق', subtitle: 'این تراکنش با خطا مواجه شد.' },
};

/** Transaction detail — same receipt language as the post-payment receipt
 *  (hero status icon, prominent amount, divided-row card, actions, footer).
 *  Shared by Home's recent-transactions list and the full Transaction Center. */
export function TransactionDetails({ tx, dark }) {
  const sub = dark ? '#94A3B8' : 'var(--text-secondary)';
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  const [copiedTracking, setCopiedTracking] = useState(false);
  const tracking = `LN-${(tx.name.length * 7919).toString().slice(0, 8)}`;
  const transactionId = `TXN-${(tx.name.length * 104729).toString().slice(0, 9)}`;
  const hero = STATUS_HERO[tx.status] || STATUS_HERO.done;

  function handleCopyTracking() {
    copyToClipboard(tracking);
    setCopiedTracking(true);
    setTimeout(() => setCopiedTracking(false), 1500);
  }

  const cardRows = [
    ['شناسه تراکنش', transactionId],
    ['وضعیت', <StatusBadge key="s" status={tx.status} />],
    ['گیرنده / پذیرنده', tx.name],
    ['کیف پول', tx.currency],
    ['کارمزد', tx.currency === 'IRR' ? 'رایگان' : '۰.۰۰'],
    ['تاریخ و ساعت', tx.date],
    ['کد رهگیری', (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        {tracking}
        <button onClick={handleCopyTracking} aria-label="کپی کد رهگیری" style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', padding: 0 }}>
          <Icon name={copiedTracking ? 'check' : 'copy'} size={12} color={copiedTracking ? 'var(--status-success)' : sub} />
        </button>
      </span>
    )],
  ];

  return (
    <div data-name="transaction-details" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div data-name="transaction-details-hero" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <div style={{
          width: 60, height: 60, borderRadius: 999, background: hero.bg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: 'lino-scale-in 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        }}>
          <Icon name={hero.icon} size={28} color={hero.color} />
        </div>
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 15, color: fg }}>{hero.title}</span>
        <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>{hero.subtitle}</span>
      </div>

      <div data-name="transaction-details-amount" style={{ textAlign: 'center' }}>
        <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 26, color: fg }}>{tx.negative ? '-' : ''}{tx.amount}</span>
      </div>

      <ReceiptCard dark={dark} rows={cardRows} style={{ animation: 'lino-slide-up 0.4s ease 0.1s both' }} />

      <div data-name="transaction-details-actions" style={{ display: 'flex', gap: 8 }}>
        <Button variant="secondary" size="sm" icon="download" style={{ flex: 1 }}>دریافت رسید</Button>
        <Button variant="secondary" size="sm" icon="share-2" style={{ flex: 1 }}>اشتراک‌گذاری</Button>
      </div>
      <Button variant="primary" icon="repeat" fullWidth>تکرار تراکنش</Button>

      <span style={{ textAlign: 'center', fontFamily: 'var(--font-fa)', fontSize: 11, color: sub, opacity: 0.7 }}>Powered by Lino</span>
    </div>
  );
}
