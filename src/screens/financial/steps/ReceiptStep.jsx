import React, { useState } from 'react';
import { Icon, Button, StatusBadge, ReceiptCard, BottomSheet } from '../../../design-system/index.js';
import { copyToClipboard } from '../../../utils/clipboard.js';

const MORE_OPTIONS = [
  { icon: 'printer', label: 'چاپ' },
  { icon: 'file-down', label: 'ذخیره PDF' },
  { icon: 'mail', label: 'ارسال ایمیل' },
  { icon: 'image', label: 'اشتراک‌گذاری تصویر' },
];

/** Shared success receipt — every flow returns Home from here. Premium fintech receipt
 *  layout (success animation, prominent amount, divided-row card, primary/secondary
 *  actions + a "more options" sheet) per the Transaction Receipt design spec.
 *  Optional `code` renders a copyable delivery code (e.g. a gift card code). */
export function ReceiptStep({ dark, amount, rows, code, onHome }) {
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';
  const [transactionId] = useState(() => `TXN-${Math.floor(100000000 + Math.random() * 899999999)}`);
  const [tracking] = useState(() => `LN-${Math.floor(10000000 + Math.random() * 89999999)}`);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedTracking, setCopiedTracking] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const now = new Date();
  const date = now.toLocaleDateString('fa-IR');
  const time = now.toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });

  function handleCopyCode() {
    copyToClipboard(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1500);
  }
  function handleCopyTracking() {
    copyToClipboard(tracking);
    setCopiedTracking(true);
    setTimeout(() => setCopiedTracking(false), 1500);
  }

  const cardRows = [
    ['شناسه تراکنش', transactionId],
    ['وضعیت', <StatusBadge key="status" status="done" />],
    ...rows,
    ['تاریخ', date],
    ['ساعت', time],
    ['کد رهگیری', tracking],
  ];

  return (
    <>
      <div data-name="receipt-success-section" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, marginTop: 8 }}>
        <div data-name="receipt-icon-circle" style={{
          width: 68, height: 68, borderRadius: 999, background: 'var(--status-success-bg)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: 'lino-scale-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        }}>
          <Icon name="circle-check" size={32} color="var(--lino-blue)" />
        </div>
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 17, color: fg, animation: 'lino-fade-in 0.4s ease 0.15s both' }}>تراکنش با موفقیت انجام شد</span>
        <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub, animation: 'lino-fade-in 0.4s ease 0.2s both' }}>تراکنش شما با موفقیت تکمیل شد</span>
      </div>

      {amount && (
        <div data-name="receipt-amount-block" style={{ textAlign: 'center', animation: 'lino-fade-in 0.4s ease 0.25s both' }}>
          <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 32, color: fg }}>{amount}</span>
        </div>
      )}

      <ReceiptCard dark={dark} rows={cardRows} style={{ animation: 'lino-slide-up 0.4s ease 0.1s both' }} />

      {code && (
        <div data-name="receipt-code-card" style={{
          background: 'linear-gradient(135deg, var(--lino-blue) 0%, var(--lino-blue-2) 100%)', borderRadius: 16,
          padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          animation: 'lino-fade-in 0.4s ease 0.3s both',
        }}>
          <div data-name="receipt-code-text">
            <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: 'rgba(255,255,255,0.75)' }}>کد گیفت کارت</div>
            <div style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 16, letterSpacing: 1, color: '#fff', marginTop: 3 }}>{code}</div>
          </div>
          <button
            data-name="receipt-code-copy-button"
            onClick={handleCopyCode}
            aria-label="کپی کد"
            style={{ background: 'rgba(255,255,255,0.16)', border: 'none', width: 32, height: 32, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}
          >
            <Icon name={copiedCode ? 'check' : 'copy'} size={14} color={copiedCode ? 'var(--lino-green)' : '#fff'} />
          </button>
        </div>
      )}

      <div data-name="receipt-primary-action" style={{ animation: 'lino-fade-in 0.35s ease 0.35s both' }}>
        <Button variant="primary" fullWidth icon="download">دریافت رسید</Button>
      </div>

      <div data-name="receipt-secondary-actions" style={{ display: 'flex', gap: 8, animation: 'lino-fade-in 0.35s ease 0.4s both' }}>
        <Button variant="secondary" size="sm" icon="share-2" style={{ flex: 1 }}>اشتراک‌گذاری</Button>
        <Button variant="secondary" size="sm" icon={copiedTracking ? 'check' : 'copy'} style={{ flex: 1 }} onClick={handleCopyTracking}>
          {copiedTracking ? 'کپی شد' : 'کپی کد رهگیری'}
        </Button>
      </div>

      <button
        data-name="receipt-more-options-trigger"
        onClick={() => setMoreOpen(true)}
        style={{
          background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
          fontFamily: 'var(--font-fa)', fontSize: 12, color: sub, padding: 8, animation: 'lino-fade-in 0.35s ease 0.45s both',
        }}
      >
        <Icon name="ellipsis" size={16} color={sub} />
        گزینه‌های بیشتر
      </button>

      <div data-name="receipt-footer" style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <span style={{ textAlign: 'center', fontFamily: 'var(--font-fa)', fontSize: 11, color: sub, opacity: 0.7 }}>Powered by Lino</span>
        <Button variant="secondary" fullWidth onClick={onHome}>بازگشت به خانه</Button>
      </div>

      <BottomSheet open={moreOpen} onClose={() => setMoreOpen(false)} dark={dark} title="گزینه‌های بیشتر">
        <div data-name="receipt-more-options-list" style={{ display: 'flex', flexDirection: 'column' }}>
          {MORE_OPTIONS.map((o, i) => (
            <button key={o.label} data-name="receipt-more-option-row" onClick={() => setMoreOpen(false)} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '14px 4px', background: 'none', border: 'none', cursor: 'pointer',
              borderBottom: i < MORE_OPTIONS.length - 1 ? `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}` : 'none',
              width: '100%', textAlign: 'right',
            }}>
              <Icon name={o.icon} size={18} color={dark ? 'var(--lino-green)' : 'var(--lino-blue)'} />
              <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 500, fontSize: 13, color: fg }}>{o.label}</span>
            </button>
          ))}
        </div>
      </BottomSheet>
    </>
  );
}
