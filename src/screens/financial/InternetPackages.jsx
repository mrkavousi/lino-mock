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

const PACKAGES = [
  { id: 'p1', title: '۱۰ گیگابایت', duration: '۱ ماهه', type: 'دائمی', price: '۹۹,۰۰۰ تومان' },
  { id: 'p2', title: '۳۰ گیگابایت', duration: '۱ ماهه', type: 'دائمی', price: '۱۹۹,۰۰۰ تومان' },
  { id: 'p3', title: '۵ گیگابایت', duration: '۱ هفته', type: 'شبانه', price: '۴۹,۰۰۰ تومان' },
  { id: 'p4', title: '۶۰ گیگابایت', duration: '۳ ماهه', type: 'دائمی', price: '۴۹۹,۰۰۰ تومان' },
];

const STEPS = 6;

export function InternetPackages({ dark, preset, onExit }) {
  const [step, setStep] = useState(0);
  const [phone, setPhone] = useState(preset?.phone || '');
  const [lineType, setLineType] = useState(null);
  const [pkg, setPkg] = useState(null);
  const [durationFilter, setDurationFilter] = useState('همه');

  const operator = useMemo(() => OPERATORS.find(o => phone.startsWith(o.prefix)), [phone]);
  const filteredPackages = PACKAGES.filter(p => durationFilter === 'همه' || p.duration === durationFilter);

  function back() {
    if (step === 0) return onExit();
    setStep(s => s - 1);
  }

  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';

  return (
    <FlowShell dark={dark} title="بسته اینترنت" step={step} steps={STEPS} onBack={back}>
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
              <Icon name="wifi" size={16} color="var(--lino-blue)" />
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
          <div data-name="line-type-label" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 14, color: fg }}>نوع خط</div>
          {['دائمی (Postpaid)', 'اعتباری (Prepaid)'].map(t => (
            <button key={t} onClick={() => setLineType(t)} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderRadius: 16, cursor: 'pointer',
              border: lineType === t ? '1.5px solid var(--lino-blue)' : `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`,
              background: lineType === t ? 'var(--lino-blue-soft)' : 'transparent',
              fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg,
            }}>
              {t}
              {lineType === t && <Icon name="check" size={16} color="var(--lino-blue)" />}
            </button>
          ))}
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth disabled={!lineType} onClick={() => setStep(2)}>ادامه</Button>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <div data-name="duration-filter-row" style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
            {['همه', '۱ هفته', '۱ ماهه', '۳ ماهه'].map(d => (
              <button key={d} onClick={() => setDurationFilter(d)} style={{
                flexShrink: 0, padding: '6px 14px', borderRadius: 999, cursor: 'pointer', border: 'none',
                fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 12,
                background: d === durationFilter ? 'var(--lino-blue)' : (dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)'),
                color: d === durationFilter ? '#fff' : sub,
              }}>{d}</button>
            ))}
          </div>
          <div data-name="package-list" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {filteredPackages.map(p => (
              <button key={p.id} onClick={() => setPkg(p)} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderRadius: 16, cursor: 'pointer',
                border: pkg?.id === p.id ? '1.5px solid var(--lino-blue)' : `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`,
                background: pkg?.id === p.id ? 'var(--lino-blue-soft)' : 'transparent', textAlign: 'right',
              }}>
                <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 13, color: fg }}>{p.price}</span>
                <div data-name="package-info">
                  <div data-name="package-title" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg }}>{p.title}</div>
                  <div data-name="package-meta" style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: sub }}>{p.duration} · {p.type}</div>
                </div>
              </button>
            ))}
          </div>
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth disabled={!pkg} onClick={() => setStep(3)}>ادامه</Button>
          </div>
        </>
      )}

      {step === 3 && (
        <ReviewStep
          dark={dark}
          amountLabel="مبلغ قابل پرداخت"
          amount={pkg?.price}
          rows={[
            ['شماره موبایل', phone],
            ['اپراتور', operator?.name],
            ['نوع خط', lineType],
            ['بسته', pkg?.title],
          ]}
          onConfirm={() => setStep(4)}
        />
      )}

      {step === 4 && <AuthStep dark={dark} onConfirm={() => setStep(5)} />}

      {step === 5 && (
        <ReceiptStep
          dark={dark}
          amount={pkg?.price}
          rows={[['شماره موبایل', phone], ['بسته', pkg?.title]]}
          onHome={onExit}
        />
      )}
    </FlowShell>
  );
}
