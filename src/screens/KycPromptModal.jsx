import React from 'react';
import { Icon, Button, BottomSheet } from '../design-system/index.js';

export function KycPromptModal({ open, onClose, dark, onStartKyc, title = 'احراز هویت لینو (KYC) الزامی است' }) {
  const fg = dark ? '#FFFFFF' : '#000000';
  const fgSec = dark ? '#FFFFFF' : '#000000';

  return (
    <BottomSheet open={open} onClose={onClose} dark={dark} title={title}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16, paddingBottom: 24 }}>
        
        <div style={{
          width: 64, height: 64, borderRadius: 22, background: 'var(--status-error-bg)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(240,68,56,0.15)'
        }}>
          <Icon name="lock" size={32} color="var(--status-error)" />
        </div>

        <div>
          <h3 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: fg, fontFamily: 'var(--font-fa)' }}>
            دسترسی به کیف پول و خدمات محدود شده است
          </h3>
          <p style={{ margin: '8px 0 0', fontSize: 12, color: fgSec, lineHeight: 1.5, fontFamily: 'var(--font-fa)' }}>
            مطابق با قوانین بانک مرکزی، انجام کارت به کارت، تبادل ارز، خرید خدمات و سرمایه‌گذاری نیازمند تکمیل احراز هویت (سطح ۲) می‌باشد.
          </p>
        </div>

        {/* Feature locks checklist */}
        <div style={{
          width: '100%', background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
          borderRadius: 16, padding: 14, display: 'flex', flexDirection: 'column', gap: 8, textAlign: 'right'
        }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>محدودیت‌های حساب سطح ۱ (احراز نشده):</div>
          <div style={{ fontSize: 11, color: fgSec, display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-fa)' }}>
            <span style={{ color: 'var(--status-error)' }}>❌</span> عدم امکان تراکنش‌های کارت به کارت و شبا
          </div>
          <div style={{ fontSize: 11, color: fgSec, display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-fa)' }}>
            <span style={{ color: 'var(--status-error)' }}>❌</span> عدم امکان خرید گیفت کارت و خدمات بین‌المللی
          </div>
          <div style={{ fontSize: 11, color: fgSec, display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-fa)' }}>
            <span style={{ color: 'var(--status-error)' }}>❌</span> عدم امکان تبدیل ارز و سرمایه‌گذاری
          </div>
        </div>

        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
          <Button variant="primary" icon="shield-check" fullWidth onClick={() => { onClose(); onStartKyc(); }}>
            تکمیل احراز هویت (کمتر از ۲ دقیقه)
          </Button>
          <Button variant="secondary" fullWidth onClick={onClose}>
            انصراف
          </Button>
        </div>

      </div>
    </BottomSheet>
  );
}
