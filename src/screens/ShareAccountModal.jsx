import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { CenteredModal, Button, Icon } from '../design-system/index.js';
import { copyToClipboard } from '../utils/clipboard.js';

/** Share Account — centered responsive modal. Premium layout centered on
 *  identity + QR: avatar, full name, QR code, Wallet ID, then compact equal
 *  width action buttons (Share Wallet Modal UI Update). */
export function ShareAccountModal({ open, onClose, dark, wallet, holderName = 'محمد هادی برکت' }) {
  const [qrDataUrl, setQrDataUrl] = useState(null);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  const walletId = wallet ? `LINO-W-${wallet.currency}-${wallet.last4}` : '';
  const deepLink = wallet ? `lino://wallet/${walletId}` : '';
  const fg = dark ? '#FFFFFF' : '#000000';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';
  const bgMuted = dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)';

  useEffect(() => {
    if (!open || !wallet) { setQrDataUrl(null); return; }
    let cancelled = false;
    QRCode.toDataURL(deepLink, { width: 220, margin: 1, color: { dark: '#000000', light: '#00000000' } })
      .then((url) => { if (!cancelled) setQrDataUrl(url); })
      .catch(() => { if (!cancelled) setQrDataUrl(null); });
    return () => { cancelled = true; };
  }, [open, wallet, deepLink]);

  if (!wallet) return null;

  function handleCopy() {
    copyToClipboard(walletId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  async function handleShare() {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'حساب لینو من', text: `شناسه کیف پول: ${walletId}`, url: deepLink });
        return;
      } catch {
        // user cancelled or share failed — fall back to copy below
      }
    }
    copyToClipboard(deepLink);
    setShared(true);
    setTimeout(() => setShared(false), 1500);
  }

  const compactButtonStyle = { height: 44, borderRadius: 14, padding: '0 16px' };

  return (
    <CenteredModal open={open} onClose={onClose} dark={dark}>
      <div data-name="share-account-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 16, color: fg }}>اشتراک‌گذاری حساب</span>
        <button
          onClick={onClose}
          aria-label="بستن"
          style={{
            background: bgMuted, border: 'none', width: 28, height: 28, borderRadius: 999, flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}
        >
          <Icon name="x" size={14} color={fg} />
        </button>
      </div>

      {/* 1 & 2 — Avatar (top center) + full name below it */}
      <div data-name="share-profile-section" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <div style={{
          width: 60, height: 60, borderRadius: 999, background: 'var(--lino-green)', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 18, color: 'var(--lino-blue)',
        }}>HB</div>
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 14, color: fg }}>{holderName}</span>
      </div>

      {/* 3 — QR Code, directly below the name */}
      <div data-name="share-qr-box" style={{
        alignSelf: 'center', background: bgMuted, border: `1px solid ${border}`, borderRadius: 20,
        padding: 24, display: 'flex', alignItems: 'center', justifyContent: 'center',
        width: 220, height: 220, boxSizing: 'border-box',
      }}>
        {qrDataUrl ? (
          <img src={qrDataUrl} alt="QR کد کیف پول" width={184} height={184} style={{ display: 'block' }} />
        ) : (
          <Icon name="qr-code" size={48} color={fg} />
        )}
      </div>

      {/* 4 — Wallet ID, directly under the QR code */}
      <span style={{ fontFamily: 'var(--font-en)', fontSize: 16, fontWeight: 700, color: fg, letterSpacing: 0.5, direction: 'ltr', textAlign: 'center' }}>
        {walletId}
      </span>

      {/* 5 — Action buttons, compact, equal width, single row */}
      <div data-name="share-actions" style={{ display: 'flex', gap: 10 }}>
        <Button variant="secondary" fullWidth icon={copied ? 'check' : 'copy'} onClick={handleCopy} style={compactButtonStyle}>
          {copied ? 'کپی شد' : 'کپی شناسه'}
        </Button>
        <Button variant="primary" fullWidth icon={shared ? 'check' : 'share-2'} onClick={handleShare} style={compactButtonStyle}>
          {shared ? 'لینک کپی شد' : 'اشتراک‌گذاری'}
        </Button>
      </div>
    </CenteredModal>
  );
}
