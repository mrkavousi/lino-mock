import React, { useEffect, useState } from 'react';
import { Icon, Button } from '../../design-system/index.js';
import { wallets } from '../../data.js';
import { FlowShell } from '../financial/FlowShell.jsx';
import { AmountStep } from '../financial/steps/AmountStep.jsx';
import { ChoiceListStep } from '../financial/steps/ChoiceListStep.jsx';
import { AuthStep } from '../financial/steps/AuthStep.jsx';
import { ReceiptStep } from '../financial/steps/ReceiptStep.jsx';
import { CURRENCY_TRANSFER_RATES } from '../International.jsx';

const CCY_LABEL = { IRR: 'ریال', USD: 'دلار', TRY: 'لیر', GOLD: 'طلا', SILVER: 'نقره' };
const WALLET_TOMAN_RATE = { IRR: 1, USD: CURRENCY_TRANSFER_RATES.USD.rate, TRY: CURRENCY_TRANSFER_RATES.TRY.rate, GOLD: 72200000, SILVER: 874000 };

function cleanIban(v) {
  return v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 34);
}
function groupIban(v) {
  return v.replace(/(.{4})(?=.)/g, '$1 ');
}

/** Shown only when the chosen wallet's balance falls short — auto tops up the Rial
 *  wallet by the shortfall at today's rate, then lets the user continue. */
function TopupStep({ dark, amount, onConfirm }) {
  const [loading, setLoading] = useState(true);
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <div data-name="topup-result" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, marginTop: 24 }}>
        {loading ? (
          <>
            <Icon name="loader" size={26} color="var(--lino-blue)" />
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 13, color: sub }}>در حال شارژ کیف پول ریالی…</span>
          </>
        ) : (
          <>
            <div data-name="topup-success-badge" style={{ width: 56, height: 56, borderRadius: 999, background: 'var(--status-success-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="circle-check" size={24} color="var(--lino-blue)" />
            </div>
            <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 15, color: fg }}>کیف پول ریالی شارژ شد</span>
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub, textAlign: 'center' }}>
              موجودی کیف پول انتخابی کافی نبود؛ به میزان {amount} تومان بر اساس نرخ لحظه‌ای شارژ شد.
            </span>
          </>
        )}
      </div>
      <div data-name="topup-footer" style={{ marginTop: 'auto' }}>
        <Button variant="primary" fullWidth disabled={loading} onClick={onConfirm}>ادامه</Button>
      </div>
    </>
  );
}

/** International currency transfer: amount → pay-from wallet → (auto top-up if that
 *  wallet's balance falls short) → destination IBAN → two-factor code → receipt. */
export function CurrencyTransferFlow({ dark, preset, onExit }) {
  const [step, setStep] = useState(0);
  const [amount, setAmount] = useState('');
  const [walletCcy, setWalletCcy] = useState(null);
  const [ibanDigits, setIbanDigits] = useState('');
  const currency = preset?.currency || 'USD';
  const { label, rate } = CURRENCY_TRANSFER_RATES[currency] || CURRENCY_TRANSFER_RATES.USD;
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';

  const toman = amount ? Number(amount.replace(/,/g, '')) : 0;
  const selectedWallet = wallets.find(w => w.currency === walletCcy);
  const selectedBalanceToman = selectedWallet ? Number(selectedWallet.balance.replace(/,/g, '')) * WALLET_TOMAN_RATE[walletCcy] : 0;
  const needsTopup = !!walletCcy && toman > selectedBalanceToman;
  const shortfall = needsTopup ? Math.round(toman - selectedBalanceToman) : 0;

  const sequence = needsTopup
    ? ['amount', 'wallet', 'topup', 'iban', 'auth', 'receipt']
    : ['amount', 'wallet', 'iban', 'auth', 'receipt'];
  const key = sequence[step];

  function back() { if (step === 0) return onExit(); setStep(s => s - 1); }
  function next() { setStep(s => s + 1); }

  const converted = toman ? toman / rate : 0;
  const amountLabel = amount ? `${amount} تومان` : '';
  const reviewRows = [
    ['پرداخت از', walletCcy ? `کیف پول ${CCY_LABEL[walletCcy]}` : ''],
    ['ارز مقصد', `${currency} — ${label}`],
    ['مبلغ ارزی', converted ? `${converted.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${currency}` : ''],
    ['شماره ایبان مقصد', ibanDigits],
  ];

  return (
    <FlowShell dark={dark} title="انتقال ارز" step={step} steps={sequence.length} onBack={back}>
      {key === 'amount' && (
        <AmountStep dark={dark} amount={amount} setAmount={setAmount} onConfirm={next} label={`مبلغ انتقال به ${currency} (تومان)`} />
      )}

      {key === 'wallet' && (
        <ChoiceListStep
          dark={dark} title="پرداخت از کدام کیف پول؟" value={walletCcy} onSelect={setWalletCcy} onConfirm={next}
          options={wallets.map(w => ({ key: w.currency, label: `کیف پول ${CCY_LABEL[w.currency]}`, sub: w.currency, price: `${w.balance} ${w.currency}` }))}
        />
      )}

      {key === 'topup' && (
        <TopupStep dark={dark} amount={shortfall.toLocaleString('en-US')} onConfirm={next} />
      )}

      {key === 'iban' && (
        <>
          <div data-name="iban-field">
            <div data-name="iban-field-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub, marginBottom: 8 }}>شماره ایبان مقصد (IBAN)</div>
            <div data-name="iban-input-row" style={{ padding: '14px 16px', borderRadius: 14, border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`, background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)' }}>
              <input
                value={groupIban(ibanDigits)}
                onChange={(e) => setIbanDigits(cleanIban(e.target.value))}
                placeholder="DE89 3704 0044 0532 0130 00"
                dir="ltr"
                style={{ width: '100%', boxSizing: 'border-box', border: 'none', outline: 'none', background: 'none', fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 14, color: fg, letterSpacing: 1 }}
              />
            </div>
          </div>
          <div data-name="iban-footer" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth disabled={ibanDigits.length < 15} onClick={next}>ادامه</Button>
          </div>
        </>
      )}

      {key === 'auth' && <AuthStep dark={dark} onConfirm={next} />}

      {key === 'receipt' && <ReceiptStep dark={dark} amount={amountLabel} rows={reviewRows} onHome={onExit} />}
    </FlowShell>
  );
}
