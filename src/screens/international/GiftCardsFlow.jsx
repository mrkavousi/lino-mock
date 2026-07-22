import React, { useState } from 'react';
import { FlowShell } from '../financial/FlowShell.jsx';
import { ChoiceListStep } from '../financial/steps/ChoiceListStep.jsx';
import { ReviewStep } from '../financial/steps/ReviewStep.jsx';
import { AuthStep } from '../financial/steps/AuthStep.jsx';
import { ReceiptStep } from '../financial/steps/ReceiptStep.jsx';

const VALUES = [5, 10, 20, 50, 100];
const USD_TOMAN = 950000; // mock exchange rate for display
const SEQUENCE = ['value', 'review', 'auth', 'receipt'];

export function GiftCardsFlow({ dark, preset, onExit }) {
  const [step, setStep] = useState(0);
  const [value, setValue] = useState(null);
  const service = preset?.service || 'گیفت کارت';
  const key = SEQUENCE[step];

  function back() { if (step === 0) return onExit(); setStep(s => s - 1); }
  function next() { setStep(s => s + 1); }

  const amount = value ? `${(value * USD_TOMAN).toLocaleString('en-US')} تومان` : '';
  const reviewRows = [['سرویس', service], ['ارزش گیفت کارت', value ? `$${value}` : '']];

  return (
    <FlowShell dark={dark} title={service} step={step} steps={SEQUENCE.length} onBack={back}>
      {key === 'value' && (
        <ChoiceListStep
          dark={dark} title="انتخاب ارزش کارت" value={value} onSelect={setValue} onConfirm={next}
          options={VALUES.map(v => ({ key: v, label: `$${v}`, price: `${(v * USD_TOMAN).toLocaleString('en-US')} تومان` }))}
        />
      )}
      {key === 'review' && <ReviewStep dark={dark} amountLabel="مبلغ قابل پرداخت" amount={amount} rows={reviewRows} onConfirm={next} />}
      {key === 'auth' && <AuthStep dark={dark} onConfirm={next} />}
      {key === 'receipt' && <ReceiptStep dark={dark} amount={amount} rows={reviewRows} onHome={onExit} />}
    </FlowShell>
  );
}
