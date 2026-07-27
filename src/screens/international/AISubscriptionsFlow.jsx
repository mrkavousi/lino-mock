import React, { useState } from 'react';
import { FlowShell } from '../financial/FlowShell.jsx';
import { ChoiceListStep } from '../financial/steps/ChoiceListStep.jsx';
import { ReviewStep } from '../financial/steps/ReviewStep.jsx';
import { AuthStep } from '../financial/steps/AuthStep.jsx';
import { ReceiptStep } from '../financial/steps/ReceiptStep.jsx';

const PLANS = [
  { key: 'go', label: 'Go', monthly: 99000 },
  { key: 'plus', label: 'Plus', monthly: 299000 },
  { key: 'pro', label: 'Pro', monthly: 599000 },
];
const ACCOUNT_TYPES = [
  { key: 'personal', label: 'شخصی' },
  { key: 'business', label: 'سازمانی' },
];
const BILLING = [
  { key: 'monthly', label: 'ماهانه' },
  { key: 'yearly', label: 'سالانه', sub: 'معادل ۲ ماه رایگان' },
];
const SEQUENCE = ['plan', 'accountType', 'billing', 'review', 'auth', 'receipt'];

export function AISubscriptionsFlow({ dark, preset, onExit }) {
  const [step, setStep] = useState(0);
  const [plan, setPlan] = useState(null);
  const [accountType, setAccountType] = useState(null);
  const [billing, setBilling] = useState(null);
  const service = preset?.service || 'اشتراک هوش مصنوعی';
  const key = SEQUENCE[step];

  function back() { if (step === 0) return onExit(); setStep(s => s - 1); }
  function next() { setStep(s => s + 1); }

  const planObj = PLANS.find(p => p.key === plan);
  const total = planObj ? (billing === 'yearly' ? planObj.monthly * 10 : planObj.monthly) : 0;
  const amount = total ? `${total.toLocaleString('en-US')} تومان` : '';

  const reviewRows = [
    ['سرویس', service],
    ['طرح', planObj?.label],
    ['نوع حساب', ACCOUNT_TYPES.find(a => a.key === accountType)?.label],
    ['دوره صورتحساب', BILLING.find(b => b.key === billing)?.label],
  ];

  return (
    <FlowShell dark={dark} title={service} step={step} steps={SEQUENCE.length} onBack={back}>
      {key === 'plan' && (
        <ChoiceListStep
          dark={dark} title="انتخاب طرح" value={plan} onSelect={setPlan} onConfirm={next}
          options={PLANS.map(p => ({ key: p.key, label: p.label, price: `${p.monthly.toLocaleString('en-US')} تومان/ماه` }))}
        />
      )}
      {key === 'accountType' && (
        <ChoiceListStep dark={dark} title="نوع حساب" value={accountType} onSelect={setAccountType} onConfirm={next} options={ACCOUNT_TYPES} />
      )}
      {key === 'billing' && planObj && (
        <ChoiceListStep
          dark={dark} title="دوره صورتحساب" value={billing} onSelect={setBilling} onConfirm={next}
          options={BILLING.map(b => ({
            ...b,
            price: `${(b.key === 'yearly' ? planObj.monthly * 10 : planObj.monthly).toLocaleString('en-US')} تومان`,
          }))}
        />
      )}
      {key === 'review' && <ReviewStep dark={dark} amountLabel="مبلغ قابل پرداخت" amount={amount} rows={reviewRows} onConfirm={next} />}
      {key === 'auth' && <AuthStep dark={dark} onConfirm={next} />}
      {key === 'receipt' && <ReceiptStep dark={dark} amount={amount} rows={reviewRows} onHome={onExit} />}
    </FlowShell>
  );
}
