import React from 'react';
import { Icon, Button } from '../../design-system/index.js';

/** Purchase Success page (Feature 05) — a dedicated screen, not a sheet. */
export function GiftCardSuccess({ dark, order, onViewReceipt, onBackHome }) {
  if (!order) return null;

  const bg = dark ? 'var(--dark-surface-page)' : '#F8FAFC';
  // Feature 07 — Color System: pure black/white for text & icons; no gray.
  const fg = dark ? '#FFFFFF' : '#000000';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  const rows = [
    ['فروشگاه / سرویس', order.merchant.name],
    ['محصول', `اعتبار $${order.value}`],
    ['مبلغ پرداختی', `${order.amountToman.toLocaleString('fa-IR')} تومان`],
    ['کیف پول پرداخت', order.walletUsed],
    ['شناسه سفارش', order.orderId],
    ['تاریخ و ساعت', order.date],
  ];

  return (
    <div data-name="giftcard-success-screen" style={{ background: bg, minHeight: '100%', padding: '24px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20 }}>

      <div style={{
        background: cardBg, borderRadius: 24, border: `1px solid ${border}`, padding: 24,
        display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14,
        boxShadow: '0 10px 30px rgba(0,0,0,0.04)', marginTop: 10,
      }}>
        <div style={{
          width: 68, height: 68, borderRadius: 999, background: 'var(--lino-green)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(183,221,0,0.45)',
        }}>
          <Icon name="check" size={38} color="var(--lino-blue)" />
        </div>

        <div>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: fg, fontFamily: 'var(--font-fa)' }}>خرید با موفقیت انجام شد</h2>
          <span style={{ fontSize: 12, color: fg, fontFamily: 'var(--font-fa)', marginTop: 4, display: 'block' }}>
            اعتبار خریداری‌شده به‌زودی روی حساب {order.merchant.name} شما فعال می‌شود
          </span>
        </div>

        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
          {rows.map(([label, val]) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, borderBottom: `1px solid ${border}`, paddingBottom: 8 }}>
              <span style={{ color: fg, fontFamily: 'var(--font-fa)' }}>{label}:</span>
              <span style={{ fontWeight: 700, color: fg, fontFamily: 'var(--font-en)' }}>{val}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 'auto', display: 'flex', gap: 10 }}>
        <Button variant="secondary" fullWidth icon="receipt" onClick={onViewReceipt}>مشاهده رسید</Button>
        <Button variant="primary" fullWidth onClick={onBackHome}>بازگشت به خانه</Button>
      </div>

    </div>
  );
}
