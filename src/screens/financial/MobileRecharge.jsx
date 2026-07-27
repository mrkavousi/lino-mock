import React, { useMemo, useState } from 'react';
import { Icon, Button } from '../../design-system/index.js';
import { FlowShell } from './FlowShell.jsx';
import { ReviewStep } from './steps/ReviewStep.jsx';
import { AuthStep } from './steps/AuthStep.jsx';
import { ReceiptStep } from './steps/ReceiptStep.jsx';

const OPERATORS = [
  { prefix: '091', name: 'همراه اول' },
  { prefix: '093', name: 'ایرانسل' },
  { prefix: '090', name: 'رایتل' },
];
const AMOUNTS = ['10,000', '20,000', '50,000', '100,000'];
const STEPS = 5;

export function MobileRecharge({ dark, preset, onExit }) {
  const [step, setStep] = useState(0);
  const [phone, setPhone] = useState(preset?.phone || '');
  const [amount, setAmount] = useState(null);

  const operator = useMemo(() => OPERATORS.find(o => phone.startsWith(o.prefix)), [phone]);
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';

  function back() {
    if (step === 0) return onExit();
    setStep(s => s - 1);
  }

  return (
    <FlowShell dark={dark} title="شارژ سیم‌کارت" step={step} steps={STEPS} onBack={back}>
      {step === 0 && (
        <>
          <div data-name="phone-number-field">
            <div data-name="phone-number-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub, marginBottom: 8 }}>شماره موبایل</div>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, '').slice(0, 11))}
              placeholder="09xxxxxxxxx"
              dir="ltr"
              style={{
                width: '100%', boxSizing: 'border-box', padding: '14px 16px', borderRadius: 14,
                border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`,
                background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', color: fg,
                fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 16, textAlign: 'center', letterSpacing: 1,
              }}
            />
          </div>
          {phone.length === 11 && (
            <div data-name="operator-detected-banner" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 14, background: 'var(--lino-blue-soft)' }}>
              <Icon name="smartphone" size={16} color="var(--lino-blue)" />
              <span style={{ fontFamily: 'var(--font-fa)', fontSize: 13, color: 'var(--lino-blue)' }}>
                {operator ? `اپراتور شناسایی شد: ${operator.name}` : 'اپراتور شناسایی نشد'}
              </span>
            </div>
          )}
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth disabled={phone.length !== 11 || !operator} onClick={() => setStep(1)}>ادامه</Button>
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <div data-name="amount-label" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 14, color: fg }}>مبلغ شارژ</div>
          <div data-name="amount-options-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 10 }}>
            {AMOUNTS.map(a => (
              <button key={a} onClick={() => setAmount(a)} style={{
                padding: '18px 0', borderRadius: 16, cursor: 'pointer', textAlign: 'center',
                border: amount === a ? '1.5px solid var(--lino-blue)' : `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`,
                background: amount === a ? 'var(--lino-blue-soft)' : 'transparent',
                fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 15, color: fg,
              }}>{a} تومان</button>
            ))}
          </div>
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth disabled={!amount} onClick={() => setStep(2)}>ادامه</Button>
          </div>
        </>
      )}

      {step === 2 && (
        <ReviewStep
          dark={dark}
          amountLabel="مبلغ قابل پرداخت"
          amount={`${amount} تومان`}
          rows={[['شماره موبایل', phone], ['اپراتور', operator?.name]]}
          onConfirm={() => setStep(3)}
        />
      )}

      {step === 3 && <AuthStep dark={dark} onConfirm={() => setStep(4)} />}

      {step === 4 && (
        <ReceiptStep
          dark={dark}
          amount={`${amount} تومان`}
          rows={[['شماره موبایل', phone], ['اپراتور', operator?.name]]}
          onHome={onExit}
        />
      )}
    </FlowShell>
  );
}
