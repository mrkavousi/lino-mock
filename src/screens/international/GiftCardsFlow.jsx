import React, { useState } from 'react';
import { Icon, Button } from '../../design-system/index.js';
import { wallets } from '../../data.js';
import { FlowShell } from '../financial/FlowShell.jsx';
import { ChoiceListStep } from '../financial/steps/ChoiceListStep.jsx';
import { ReviewStep } from '../financial/steps/ReviewStep.jsx';
import { ReceiptStep } from '../financial/steps/ReceiptStep.jsx';

const VALUES = [5, 10, 20, 50, 100];
const USD_TOMAN = 950000; // mock exchange rate for display
const SEQUENCE = ['card', 'value', 'review', 'receipt'];
const BRAND_ICONS = {
  Steam: 'gamepad-2', PlayStation: 'gamepad-2', Xbox: 'gamepad-2',
  Apple: 'apple', 'Google Play': 'play', Spotify: 'music', Amazon: 'shopping-cart',
};
const CCY_LABEL = { IRR: 'ریال', USD: 'دلار', TRY: 'لیر' };

function formatDigits(v) {
  return v.replace(/[^0-9]/g, '');
}

/** Gift card purchase — pays straight from an in-app wallet, no OTP step (per spec),
 *  and ends with a copyable gift card code that also gets logged to purchase history. */
export function GiftCardsFlow({ dark, preset, onExit, onPurchase }) {
  const [step, setStep] = useState(0);
  const [walletCcy, setWalletCcy] = useState(null);
  const [value, setValue] = useState(null);
  const [customValue, setCustomValue] = useState('');
  const [giftCode, setGiftCode] = useState('');
  const service = preset?.service || 'گیفت کارت';
  const key = SEQUENCE[step];
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
  const sub = dark ? '#94A3B8' : 'var(--text-secondary)';

  function back() { if (step === 0) return onExit(); setStep(s => s - 1); }
  function next() { setStep(s => s + 1); }

  const effectiveValue = value || Number(customValue) || 0;
  const amount = effectiveValue ? `${(effectiveValue * USD_TOMAN).toLocaleString('en-US')} تومان` : '';
  const reviewRows = [
    ['پرداخت از', walletCcy ? `کیف پول ${CCY_LABEL[walletCcy]}` : ''],
    ['سرویس', service],
    ['ارزش گیفت کارت', effectiveValue ? `$${effectiveValue}` : ''],
  ];

  function handleConfirm() {
    const code = `${service.slice(0, 3).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    onPurchase && onPurchase({
      id: Date.now(), service, value: effectiveValue, amount, code,
      date: new Date().toLocaleDateString('fa-IR'),
    });
    setGiftCode(code);
    next();
  }

  return (
    <FlowShell dark={dark} title={service} step={step} steps={SEQUENCE.length} onBack={back}>
      <div data-name="gift-brand-header" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div data-name="gift-brand-logo" style={{ width: 48, height: 48, borderRadius: 16, background: 'var(--lino-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon name={BRAND_ICONS[service] || 'gift'} size={22} color="#fff" />
        </div>
        <div data-name="gift-brand-text">
          <div style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 15, color: fg }}>{service}</div>
          <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: sub }}>گیفت کارت دیجیتال</div>
        </div>
      </div>

      {key === 'card' && (
        <ChoiceListStep
          dark={dark} title="پرداخت از کدام کیف پول؟" value={walletCcy} onSelect={setWalletCcy} onConfirm={next}
          options={wallets.map(w => ({ key: w.currency, label: `کیف پول ${CCY_LABEL[w.currency]}`, sub: w.currency, price: `${w.balance} ${w.currency}` }))}
        />
      )}

      {key === 'value' && (
        <>
          <div data-name="choice-list-title" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 14, color: fg }}>انتخاب ارزش کارت</div>
          <div data-name="gift-value-grid" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {VALUES.map(v => (
              <button
                key={v}
                onClick={() => { setValue(v); setCustomValue(''); }}
                style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 16, cursor: 'pointer', textAlign: 'right',
                  border: value === v ? '1.5px solid var(--lino-blue)' : `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`,
                  background: value === v ? 'var(--lino-blue-soft)' : 'transparent',
                }}
              >
                <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 14, color: fg }}>${v}</span>
                <span style={{ fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 12, color: fg }}>{(v * USD_TOMAN).toLocaleString('en-US')} تومان</span>
              </button>
            ))}
          </div>
          <div data-name="gift-custom-value" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ textAlign: 'center', fontFamily: 'var(--font-fa)', fontSize: 11, color: sub }}>یا مبلغ دلخواه (دلار) را وارد کنید</div>
            <input
              value={customValue}
              onChange={(e) => { const v = formatDigits(e.target.value); setCustomValue(v); if (v) setValue(null); }}
              placeholder="مثلاً 35"
              dir="ltr"
              inputMode="numeric"
              style={{
                width: '100%', boxSizing: 'border-box', padding: '14px 16px', borderRadius: 14,
                border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`,
                background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', color: fg,
                fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 18, textAlign: 'center',
              }}
            />
          </div>
          <div data-name="gift-value-footer" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth disabled={!effectiveValue} onClick={next}>ادامه</Button>
          </div>
        </>
      )}

      {key === 'review' && <ReviewStep dark={dark} amountLabel="مبلغ قابل پرداخت" amount={amount} rows={reviewRows} onConfirm={handleConfirm} />}
      {key === 'receipt' && <ReceiptStep dark={dark} amount={amount} rows={reviewRows} code={giftCode} onHome={onExit} />}
    </FlowShell>
  );
}
