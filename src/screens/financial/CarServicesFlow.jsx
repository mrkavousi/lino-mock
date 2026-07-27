import React, { useState } from 'react';
import { Icon, Button } from '../../design-system/index.js';
import { FlowShell } from './FlowShell.jsx';
import { ReviewStep } from './steps/ReviewStep.jsx';
import { AuthStep } from './steps/AuthStep.jsx';
import { ReceiptStep } from './steps/ReceiptStep.jsx';

const SERVICES = [
  { key: 'violations', icon: 'car', label: 'خلافی خودرو' },
  { key: 'toll', icon: 'route', label: 'عوارض آزادراهی' },
  { key: 'traffic', icon: 'map', label: 'طرح ترافیک' },
  { key: 'annual', icon: 'file-text', label: 'عوارض سالیانه' },
];
const STEPS = 6;

export function CarServicesFlow({ dark, preset, onExit }) {
  const [step, setStep] = useState(preset?.service ? 1 : 0);
  const [service, setService] = useState(preset?.service || null);
  const [plate, setPlate] = useState('');
  const [info, setInfo] = useState(null);

  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';

  function back() {
    if (step === 0) return onExit();
    setStep(s => s - 1);
  }

  function retrieve() {
    setInfo({ amount: '۲۲۰,۰۰۰ تومان', count: '۲ مورد' });
    setStep(3);
  }

  return (
    <FlowShell dark={dark} title="خدمات خودرو" step={step} steps={STEPS} onBack={back}>
      {step === 0 && (
        <div data-name="service-type-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 12 }}>
          {SERVICES.map(s => (
            <button key={s.key} onClick={() => { setService(s.label); setStep(1); }} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '18px 0', borderRadius: 16, cursor: 'pointer',
              border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`, background: 'transparent',
            }}>
              <Icon name={s.icon} size={22} color="var(--lino-green)" />
              <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 12, color: fg }}>{s.label}</span>
            </button>
          ))}
        </div>
      )}

      {step === 1 && (
        <>
          <div data-name="plate-number-field">
            <div data-name="plate-number-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub, marginBottom: 8 }}>شماره پلاک ({service})</div>
            <input
              value={plate}
              onChange={(e) => setPlate(e.target.value.slice(0, 10))}
              placeholder="۱۲ الف ۳۴۵ - ۶۷"
              dir="rtl"
              style={{
                width: '100%', boxSizing: 'border-box', padding: '14px 16px', borderRadius: 14,
                border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`,
                background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', color: fg,
                fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 15, textAlign: 'center',
              }}
            />
          </div>
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth disabled={plate.length < 4} onClick={() => setStep(2)}>ادامه</Button>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <div data-name="vehicle-inquiry-loading" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, marginTop: 20 }}>
            <Icon name="loader" size={28} color="var(--lino-blue)" />
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 13, color: sub }}>در حال استعلام خودرو...</span>
          </div>
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth onClick={retrieve}>استعلام</Button>
          </div>
        </>
      )}

      {step === 3 && (
        <ReviewStep
          dark={dark}
          amountLabel="مبلغ قابل پرداخت"
          amount={info?.amount}
          rows={[['نوع خدمت', service], ['شماره پلاک', plate], ['تعداد موارد', info?.count]]}
          onConfirm={() => setStep(4)}
        />
      )}

      {step === 4 && <AuthStep dark={dark} onConfirm={() => setStep(5)} />}

      {step === 5 && (
        <ReceiptStep
          dark={dark}
          amount={info?.amount}
          rows={[['نوع خدمت', service], ['شماره پلاک', plate]]}
          onHome={onExit}
        />
      )}
    </FlowShell>
  );
}
