import React, { useState } from 'react';
import { FlowShell } from '../financial/FlowShell.jsx';
import { ChoiceListStep } from '../financial/steps/ChoiceListStep.jsx';
import { ReviewStep } from '../financial/steps/ReviewStep.jsx';
import { AuthStep } from '../financial/steps/AuthStep.jsx';
import { ReceiptStep } from '../financial/steps/ReceiptStep.jsx';

const PACKAGES = [
  { key: '1gb', label: '۱ گیگابایت', base: 350000 },
  { key: '5gb', label: '۵ گیگابایت', base: 950000 },
  { key: '10gb', label: '۱۰ گیگابایت', base: 1650000 },
  { key: '25gb', label: '۲۵ گیگابایت', base: 3200000 },
];
const VALIDITY = [
  { key: '1m', label: '۱ ماهه', multiplier: 1 },
  { key: '3m', label: '۳ ماهه', sub: 'صرفه‌جویی نسبت به تمدید ماهانه', multiplier: 2.6 },
];
const SEQUENCE = ['package', 'validity', 'review', 'auth', 'receipt'];

export function ESIMFlow({ dark, preset, onExit }) {
  const [step, setStep] = useState(0);
  const [pkg, setPkg] = useState(null);
  const [validity, setValidity] = useState(null);
  const country = preset?.country || 'بین‌المللی';
  const key = SEQUENCE[step];

  function back() { if (step === 0) return onExit(); setStep(s => s - 1); }
  function next() { setStep(s => s + 1); }

  const pkgObj = PACKAGES.find(p => p.key === pkg);
  const validityObj = VALIDITY.find(v => v.key === validity);
  const total = pkgObj && validityObj ? Math.round(pkgObj.base * validityObj.multiplier) : 0;
  const amount = total ? `${total.toLocaleString('en-US')} تومان` : '';
  const reviewRows = [['کشور', country], ['بسته داده', pkgObj?.label], ['اعتبار', validityObj?.label]];

  return (
    <FlowShell dark={dark} title={`eSIM — ${country}`} step={step} steps={SEQUENCE.length} onBack={back}>
      {key === 'package' && (
        <ChoiceListStep
          dark={dark} title="بسته داده" value={pkg} onSelect={setPkg} onConfirm={next}
          options={PACKAGES.map(p => ({ key: p.key, label: p.label, price: `${p.base.toLocaleString('en-US')} تومان` }))}
        />
      )}
      {key === 'validity' && pkgObj && (
        <ChoiceListStep
          dark={dark} title="اعتبار زمانی" value={validity} onSelect={setValidity} onConfirm={next}
          options={VALIDITY.map(v => ({ ...v, price: `${Math.round(pkgObj.base * v.multiplier).toLocaleString('en-US')} تومان` }))}
        />
      )}
      {key === 'review' && <ReviewStep dark={dark} amountLabel="مبلغ قابل پرداخت" amount={amount} rows={reviewRows} onConfirm={next} />}
      {key === 'auth' && <AuthStep dark={dark} onConfirm={next} />}
      {key === 'receipt' && <ReceiptStep dark={dark} amount={amount} rows={reviewRows} onHome={onExit} />}
    </FlowShell>
  );
}
