import React, { useState } from 'react';
import { Icon, Button } from '../../design-system/index.js';
import { FlowShell } from './FlowShell.jsx';
import { ReviewStep } from './steps/ReviewStep.jsx';
import { AuthStep } from './steps/AuthStep.jsx';
import { ReceiptStep } from './steps/ReceiptStep.jsx';

const BILL_TYPES = [
  { key: 'water', icon: 'droplet', label: 'آب' },
  { key: 'power', icon: 'zap', label: 'برق' },
  { key: 'gas', icon: 'flame', label: 'گاز' },
  { key: 'phone', icon: 'phone', label: 'تلفن ثابت' },
];
const STEPS = 6;

export function BillsFlow({ dark, preset, onExit }) {
  const [step, setStep] = useState(preset?.billType ? 1 : 0);
  const [billType, setBillType] = useState(preset?.billType || null);
  const [billId, setBillId] = useState('');
  const [bill, setBill] = useState(null);

  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';

  function back() {
    if (step === 0) return onExit();
    setStep(s => s - 1);
  }

  function retrieve() {
    setBill({ amount: '۴۸۵,۰۰۰ تومان', dueDate: '۱۴۰۴/۰۵/۱۰' });
    setStep(3);
  }

  return (
    <FlowShell dark={dark} title="پرداخت قبض" step={step} steps={STEPS} onBack={back}>
      {step === 0 && (
        <div data-name="bill-type-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 12 }}>
          {BILL_TYPES.map(t => (
            <button key={t.key} onClick={() => { setBillType(t.label); setStep(1); }} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '18px 0', borderRadius: 16, cursor: 'pointer',
              border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`, background: 'transparent',
            }}>
              <Icon name={t.icon} size={22} color="var(--lino-green)" />
              <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 12, color: fg }}>{t.label}</span>
            </button>
          ))}
        </div>
      )}

      {step === 1 && (
        <>
          <div data-name="bill-id-field">
            <div data-name="bill-id-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub, marginBottom: 8 }}>شناسه قبض ({billType})</div>
            <input
              value={billId}
              onChange={(e) => setBillId(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="شناسه قبض را وارد کنید"
              dir="ltr"
              style={{
                width: '100%', boxSizing: 'border-box', padding: '14px 16px', borderRadius: 14,
                border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`,
                background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', color: fg,
                fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 15, textAlign: 'center',
              }}
            />
          </div>
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth disabled={billId.length < 4} onClick={() => setStep(2)}>ادامه</Button>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <div data-name="bill-retrieval-loading" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, marginTop: 20 }}>
            <Icon name="loader" size={28} color="var(--lino-blue)" />
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 13, color: sub }}>در حال دریافت اطلاعات قبض...</span>
          </div>
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth onClick={retrieve}>دریافت قبض</Button>
          </div>
        </>
      )}

      {step === 3 && (
        <ReviewStep
          dark={dark}
          amountLabel="مبلغ قبض"
          amount={bill?.amount}
          rows={[['نوع قبض', billType], ['شناسه قبض', billId], ['سررسید', bill?.dueDate]]}
          onConfirm={() => setStep(4)}
        />
      )}

      {step === 4 && <AuthStep dark={dark} onConfirm={() => setStep(5)} />}

      {step === 5 && (
        <ReceiptStep
          dark={dark}
          amount={bill?.amount}
          rows={[['نوع قبض', billType], ['شناسه قبض', billId]]}
          onHome={onExit}
        />
      )}
    </FlowShell>
  );
}
