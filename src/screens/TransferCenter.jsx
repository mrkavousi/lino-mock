import React, { useState } from 'react';
import { Icon, IconButton } from '../design-system/index.js';

const OPTIONS = [
  {
    key: 'cardToCard', icon: 'credit-card', label: 'کارت به کارت',
    help: 'انتقال با شماره ۱۶ رقمی کارت — تشخیص خودکار بانک',
  },
  {
    key: 'lino2lino', icon: 'zap', label: 'لینو به لینو',
    help: 'آنی — بدون کارمزد — فقط بین کاربران لینو',
  },
  {
    key: 'paya', icon: 'landmark', label: 'پایا',
    help: 'مناسب انتقال بالای ۱۰ میلیون تومان — تسویه پویا — چرخه‌ها: ۰۳:۴۵، ۰۹:۴۵، ۱۲:۴۵، ۱۸:۴۵',
  },
  {
    key: 'satna', icon: 'send', label: 'ساتنا',
    help: 'آنی در ساعات اداری — خارج از ساعات اداری ← زمان پردازش بعدی',
  },
  {
    key: 'sheba', icon: 'hash', label: 'شبا',
    help: 'انتقال با استفاده از شماره شبا (IBAN)',
  },
];

export function TransferCenter({ dark, onSelect }) {
  const [openHelp, setOpenHelp] = useState(null);
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';

  return (
    <div data-name="transfer-center-list" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {OPTIONS.map(opt => (
        <div key={opt.key} data-name="transfer-option-row" style={{ borderBottom: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}` }}>
          <div data-name="transfer-option-header" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 2px' }}>
            <div data-name="transfer-option-icon-circle" style={{ width: 40, height: 40, borderRadius: 999, background: 'var(--lino-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon name={opt.icon} size={18} color="#fff" />
            </div>
            <button
              onClick={() => onSelect && onSelect(opt.key)}
              style={{ flex: 1, textAlign: 'right', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 14, color: fg }}
            >
              {opt.label}
            </button>
            <IconButton
              icon="circle-help"
              size={28}
              dark={dark}
              onClick={() => setOpenHelp(h => (h === opt.key ? null : opt.key))}
            />
          </div>
          {openHelp === opt.key && (
            <div data-name="transfer-option-help-text" style={{ padding: '0 2px 14px', fontFamily: 'var(--font-fa)', fontSize: 12, color: sub, lineHeight: 1.9 }}>
              {opt.help}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
