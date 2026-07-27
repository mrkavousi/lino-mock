import React, { useState } from 'react';
import { Button } from '../../design-system/index.js';
import { FlowShell } from '../financial/FlowShell.jsx';
import { ChoiceListStep } from '../financial/steps/ChoiceListStep.jsx';
import { ReviewStep } from '../financial/steps/ReviewStep.jsx';
import { AuthStep } from '../financial/steps/AuthStep.jsx';
import { ReceiptStep } from '../financial/steps/ReceiptStep.jsx';

const PLANS = [
  { key: 'ads', label: 'استاندارد با تبلیغات', monthly: 129000, resolution: 'Full HD', devices: '۲', simultaneous: '۲', download: '۲', ads: 'دارد' },
  { key: 'standard', label: 'استاندارد', monthly: 229000, resolution: 'Full HD', devices: '۲', simultaneous: '۲', download: '۲', ads: 'ندارد' },
  { key: 'premium', label: 'پرمیوم', monthly: 329000, resolution: '۴K + HDR', devices: '۴', simultaneous: '۴', download: '۶', ads: 'ندارد' },
];
const SEQUENCE = ['plan', 'details', 'review', 'auth', 'receipt'];

export function StreamingFlow({ dark, preset, onExit }) {
  const [step, setStep] = useState(0);
  const [plan, setPlan] = useState(null);
  const service = preset?.service || 'اشتراک فیلم و سریال';
  const key = SEQUENCE[step];
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';

  function back() { if (step === 0) return onExit(); setStep(s => s - 1); }
  function next() { setStep(s => s + 1); }

  const planObj = PLANS.find(p => p.key === plan);
  const amount = planObj ? `${planObj.monthly.toLocaleString('en-US')} تومان` : '';
  const reviewRows = [['سرویس', service], ['طرح', planObj?.label]];

  return (
    <FlowShell dark={dark} title={service} step={step} steps={SEQUENCE.length} onBack={back}>
      {key === 'plan' && (
        <ChoiceListStep
          dark={dark} title="انتخاب طرح" value={plan} onSelect={setPlan} onConfirm={next}
          options={PLANS.map(p => ({ key: p.key, label: p.label, price: `${p.monthly.toLocaleString('en-US')} تومان/ماه` }))}
        />
      )}

      {key === 'details' && planObj && (
        <>
          <div data-name="plan-detail-card" style={{ background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', borderRadius: 20, padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 15, color: fg }}>{planObj.label}</span>
            {[
              ['قیمت ماهانه', `${planObj.monthly.toLocaleString('en-US')} تومان`],
              ['کیفیت تصویر و صدا', planObj.resolution],
              ['رزولوشن', planObj.resolution],
              ['دستگاه‌های پشتیبانی‌شده', planObj.devices],
              ['پخش همزمان', planObj.simultaneous],
              ['دانلود روی دستگاه', planObj.download],
              ['تبلیغات', planObj.ads],
            ].map(([l, v]) => (
              <div key={l} data-name="plan-detail-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>{l}</span>
                <span style={{ fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 13, color: fg }}>{v}</span>
              </div>
            ))}
          </div>
          <div data-name="plan-details-footer" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth onClick={next}>ادامه</Button>
          </div>
        </>
      )}

      {key === 'review' && <ReviewStep dark={dark} amountLabel="مبلغ قابل پرداخت" amount={amount} rows={reviewRows} onConfirm={next} />}
      {key === 'auth' && <AuthStep dark={dark} onConfirm={next} />}
      {key === 'receipt' && <ReceiptStep dark={dark} amount={amount} rows={reviewRows} onHome={onExit} />}
    </FlowShell>
  );
}
