import React, { useState } from 'react';
import { IconButton, Icon, Button, ReceiptCard } from '../design-system/index.js';
import { copyToClipboard } from '../utils/clipboard.js';

const STATUS_HERO = {
  done: { bg: 'var(--status-success-bg)', icon: 'circle-check', color: 'var(--lino-blue)', title: 'تراکنش موفق', subtitle: 'این تراکنش با موفقیت تکمیل شد.' },
  pending: { bg: 'var(--lino-blue-soft)', icon: 'clock', color: 'var(--lino-blue)', title: 'در حال بررسی', subtitle: 'این تراکنش در حال پردازش است.' },
  failed: { bg: 'var(--status-error-bg)', icon: 'x', color: 'var(--status-error-dark)', title: 'تراکنش ناموفق', subtitle: 'این تراکنش با خطا مواجه شد.' },
};

/** Shared full-screen banking-style receipt page (Receipt Screen UI Update spec).
 *  Never a Bottom Sheet — standard page navigation with a header + back button.
 *  Used for every completed-transaction receipt across the app (wallet transactions,
 *  card transactions, purchase history, international transfers). */
export function ReceiptPage({
  dark,
  onBack,
  title = 'رسید انتقال وجه',
  status = 'done',
  amount,
  trackingId,
  rows = [],
  code,
  codeLabel = 'کد',
  onDownload,
  downloadLabel = 'دانلود رسید',
  backLabel = 'بازگشت',
}) {
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';
  const [copiedTracking, setCopiedTracking] = useState(false);
  const [shareState, setShareState] = useState('idle'); // 'idle' | 'copied'
  const hero = STATUS_HERO[status] || STATUS_HERO.done;

  function handleCopyTracking() {
    if (!trackingId) return;
    copyToClipboard(trackingId);
    setCopiedTracking(true);
    setTimeout(() => setCopiedTracking(false), 1500);
  }

  function summaryText() {
    const lines = [title, ...(trackingId ? [`کد پیگیری: ${trackingId}`] : []), ...rows.map(([l, v]) => `${l}: ${typeof v === 'string' ? v : ''}`)];
    return lines.filter(Boolean).join('\n');
  }

  async function handleShare() {
    const text = summaryText();
    if (navigator.share) {
      try { await navigator.share({ title, text }); return; } catch { /* user cancelled */ }
    }
    copyToClipboard(text);
    setShareState('copied');
    setTimeout(() => setShareState('idle'), 1500);
  }

  function handleDownload() {
    if (onDownload) return onDownload();
    const lines = [title, ...(trackingId ? [`کد پیگیری: ${trackingId}`] : []), ...rows.map(([l, v]) => `${l}: ${typeof v === 'string' ? v : ''}`)];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Lino-Receipt-${trackingId || Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div data-name="receipt-page" style={{ background: dark ? 'var(--dark-surface-page)' : '#FFFFFF', minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* Header */}
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>{title}</span>
      </div>

      {/* Receipt Card */}
      <div data-name="receipt-hero" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, marginTop: 4 }}>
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

      {amount && (
        <div data-name="receipt-amount-block" style={{ textAlign: 'center' }}>
          <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 28, color: fg }}>{amount}</span>
        </div>
      )}

      {trackingId && (
        <div data-name="receipt-tracking-box" style={{
          background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
          borderRadius: 16, padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <div>
            <div style={{ fontSize: 10, color: sub, fontFamily: 'var(--font-fa)' }}>کد پیگیری (Tracking ID):</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: fg, fontFamily: 'var(--font-en)', letterSpacing: 0.8, marginTop: 2 }}>{trackingId}</div>
          </div>
          <button
            onClick={handleCopyTracking}
            aria-label="کپی کد پیگیری"
            style={{
              background: copiedTracking ? 'var(--status-success)' : 'var(--lino-blue)', color: '#fff', border: 'none',
              borderRadius: 10, width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0
            }}
          >
            <Icon name={copiedTracking ? 'check' : 'copy'} size={14} color="#fff" />
          </button>
        </div>
      )}

      <ReceiptCard dark={dark} rows={rows} />

      {code && (
        <div data-name="receipt-code-card" style={{
          background: 'var(--lino-blue)', borderRadius: 16, padding: '14px 16px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div>
            <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: 'rgba(255,255,255,0.75)' }}>{codeLabel}</div>
            <div style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 15, letterSpacing: 1, color: '#fff', marginTop: 3 }}>{code}</div>
          </div>
          <button
            onClick={() => { copyToClipboard(code); }}
            aria-label="کپی کد"
            style={{ background: 'rgba(255,255,255,0.16)', border: 'none', width: 32, height: 32, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}
          >
            <Icon name="copy" size={14} color="#fff" />
          </button>
        </div>
      )}

      {/* Actions — two compact primary actions */}
      <div data-name="receipt-actions" style={{ display: 'flex', gap: 8 }}>
        <Button variant="primary" size="sm" icon="download" onClick={handleDownload} style={{ flex: 1 }}>{downloadLabel}</Button>
        <Button variant="secondary" size="sm" onClick={onBack} style={{ flex: 1 }}>{backLabel}</Button>
      </div>

      {/* Optional Actions */}
      <div data-name="receipt-optional-actions" style={{ display: 'flex', justifyContent: 'center', gap: 18 }}>
        <button onClick={handleShare} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-fa)', fontSize: 11.5, color: 'var(--lino-blue)', padding: 6 }}>
          <Icon name="share-2" size={13} color="var(--lino-blue)" />
          {shareState === 'copied' ? 'متن رسید کپی شد' : 'اشتراک‌گذاری رسید'}
        </button>
        {trackingId && (
          <button onClick={handleCopyTracking} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, fontFamily: 'var(--font-fa)', fontSize: 11.5, color: 'var(--lino-blue)', padding: 6 }}>
            <Icon name={copiedTracking ? 'check' : 'copy'} size={13} color="var(--lino-blue)" />
            {copiedTracking ? 'کپی شد' : 'کپی کد پیگیری'}
          </button>
        )}
      </div>

      <span style={{ textAlign: 'center', fontFamily: 'var(--font-fa)', fontSize: 11, color: sub, opacity: 0.7, marginTop: 'auto' }}>Powered by Lino</span>
    </div>
  );
}
