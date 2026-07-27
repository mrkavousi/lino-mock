import React, { useState } from 'react';
import { Icon, Button } from '../../../design-system/index.js';

const PIN_LENGTH = 4;

/** Shared authentication step — mock PIN entry used by every flow before Receipt. */
export function AuthStep({ dark, onConfirm }) {
  const [pin, setPin] = useState('');
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';

  function press(d) {
    if (pin.length >= PIN_LENGTH) return;
    const next = pin + d;
    setPin(next);
    if (next.length === PIN_LENGTH) setTimeout(() => onConfirm(), 350);
  }
  function backspace() {
    setPin(p => p.slice(0, -1));
  }

  return (
    <>
      <div data-name="auth-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, marginTop: 12 }}>
        <div data-name="auth-icon-circle" style={{ width: 56, height: 56, borderRadius: 999, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="shield-check" size={24} color="var(--lino-blue)" />
        </div>
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 15, color: fg }}>رمز پویا را وارد کنید</span>
        <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>برای تأیید تراکنش، رمز ۴ رقمی خود را وارد کنید</span>
      </div>

      <div data-name="pin-dots-row" style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
        {Array.from({ length: PIN_LENGTH }).map((_, i) => (
          <div key={i} data-name="pin-dot" style={{
            width: 16, height: 16, borderRadius: 999,
            border: `1.5px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`,
            background: i < pin.length ? 'var(--lino-blue)' : 'transparent',
          }} />
        ))}
      </div>

      <div data-name="keypad-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginTop: 8 }}>
        {['۱','۲','۳','۴','۵','۶','۷','۸','۹'].map((d, i) => (
          <button key={d} onClick={() => press(String(i + 1))} style={{
            padding: '16px 0', borderRadius: 16, border: 'none', cursor: 'pointer',
            background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)',
            fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 18, color: fg,
          }}>{d}</button>
        ))}
        <div data-name="keypad-spacer" />
        <button onClick={() => press('0')} style={{
          padding: '16px 0', borderRadius: 16, border: 'none', cursor: 'pointer',
          background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)',
          fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 18, color: fg,
        }}>۰</button>
        <button onClick={backspace} style={{
          padding: '16px 0', borderRadius: 16, border: 'none', cursor: 'pointer',
          background: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><Icon name="delete" size={18} color={sub} /></button>
      </div>

      <div data-name="auth-footer" style={{ marginTop: 'auto' }}>
        <Button variant="secondary" fullWidth disabled={pin.length < PIN_LENGTH} onClick={onConfirm}>تأیید</Button>
      </div>
    </>
  );
}
