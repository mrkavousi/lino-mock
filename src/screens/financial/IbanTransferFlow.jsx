import React, { useEffect, useState } from 'react';
import { Icon, Button } from '../../design-system/index.js';
import { FlowShell } from './FlowShell.jsx';
import { AmountStep } from './steps/AmountStep.jsx';
import { ReviewStep } from './steps/ReviewStep.jsx';
import { AuthStep } from './steps/AuthStep.jsx';
import { ReceiptStep } from './steps/ReceiptStep.jsx';

const IBAN_LENGTH = 24;
const IBAN_BANKS = { '017': 'بانک ملی', '012': 'بانک ملت', '057': 'بانک پاسارگاد', '056': 'بانک سامان' };
const SETTLEMENT_SLOTS = ['03:45', '09:45', '12:45', '18:45'];

const VARIANTS = {
  paya: { title: 'پایا', sequence: ['iban', 'amount', 'description', 'settlement', 'review', 'auth', 'receipt'] },
  satna: { title: 'ساتنا', sequence: ['iban', 'amount', 'description', 'hours', 'review', 'auth', 'receipt'] },
  sheba: { title: 'شبا', sequence: ['iban', 'validate', 'amount', 'description', 'review', 'auth', 'receipt'] },
};

function formatIban(digits) {
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}
function nextSettlement() {
  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes();
  const slot = SETTLEMENT_SLOTS.find(s => {
    const [h, m] = s.split(':').map(Number);
    return h * 60 + m > mins;
  });
  return slot ? `امروز ساعت ${slot}` : `فردا ساعت ${SETTLEMENT_SLOTS[0]}`;
}
function businessHoursStatus() {
  const h = new Date().getHours();
  const open = h >= 8 && h < 15;
  return { open, text: open ? 'در ساعات اداری — واریز آنی انجام می‌شود' : 'خارج از ساعات اداری — در اولین فرصت اداری پردازش می‌شود' };
}

function ValidateStep({ dark, ibanDigits, onConfirm }) {
  const [loading, setLoading] = useState(true);
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';
  const bankName = IBAN_BANKS[ibanDigits.slice(0, 3)] || 'بانک شناسایی نشد';

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <div data-name="iban-validation-result" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, marginTop: 24 }}>
        {loading ? (
          <>
            <Icon name="loader" size={26} color="var(--lino-blue)" />
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 13, color: sub }}>در حال اعتبارسنجی شبا…</span>
          </>
        ) : (
          <>
            <div data-name="validation-success-badge" style={{ width: 56, height: 56, borderRadius: 999, background: 'var(--status-success-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="circle-check" size={24} color="var(--lino-blue)" />
            </div>
            <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 15, color: fg }}>شبا معتبر است</span>
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>{bankName}</span>
          </>
        )}
      </div>
      <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
        <Button variant="primary" fullWidth disabled={loading} onClick={onConfirm}>ادامه</Button>
      </div>
    </>
  );
}

export function IbanTransferFlow({ dark, onExit, variant }) {
  const { title, sequence } = VARIANTS[variant];
  const [step, setStep] = useState(0);
  const [ibanDigits, setIbanDigits] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';
  const key = sequence[step];

  function back() {
    if (step === 0) return onExit();
    setStep(s => s - 1);
  }
  function next() { setStep(s => s + 1); }

  const reviewRows = [['شماره شبا', `IR${ibanDigits}`]];
  if (description) reviewRows.push(['بابت', description]);

  return (
    <FlowShell dark={dark} title={title} step={step} steps={sequence.length} onBack={back}>
      {key === 'iban' && (
        <>
          <div data-name="iban-field">
            <div data-name="iban-field-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub, marginBottom: 8 }}>شماره شبا (IBAN)</div>
            <div data-name="iban-input-row" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '14px 16px', borderRadius: 14, border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`, background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)' }}>
              <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 16, color: fg }}>IR</span>
              <input
                value={formatIban(ibanDigits)}
                onChange={(e) => setIbanDigits(e.target.value.replace(/[^0-9]/g, '').slice(0, IBAN_LENGTH))}
                placeholder="xxxx xxxx xxxx xxxx xxxx xxxx"
                dir="ltr"
                inputMode="numeric"
                style={{ flex: 1, border: 'none', outline: 'none', background: 'none', fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 14, color: fg, letterSpacing: 1 }}
              />
            </div>
          </div>
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth disabled={ibanDigits.length !== IBAN_LENGTH} onClick={next}>ادامه</Button>
          </div>
        </>
      )}

      {key === 'validate' && <ValidateStep dark={dark} ibanDigits={ibanDigits} onConfirm={next} />}

      {key === 'amount' && (
        <AmountStep dark={dark} amount={amount} setAmount={setAmount} onConfirm={next} />
      )}

      {key === 'description' && (
        <>
          <div data-name="description-label" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 14, color: fg }}>بابت (اختیاری)</div>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value.slice(0, 60))}
            placeholder="توضیحات انتقال"
            style={{
              width: '100%', boxSizing: 'border-box', padding: '14px 16px', borderRadius: 14,
              border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`,
              background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', color: fg,
              fontFamily: 'var(--font-fa)', fontSize: 13,
            }}
          />
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth onClick={next}>ادامه</Button>
          </div>
        </>
      )}

      {key === 'settlement' && (
        <>
          <div data-name="settlement-info-banner" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px', borderRadius: 14, background: 'var(--lino-blue-soft)', marginTop: 12 }}>
            <Icon name="clock" size={18} color="var(--lino-blue)" />
            <div data-name="settlement-info-text">
              <div data-name="settlement-info-title" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: 'var(--lino-blue)' }}>تسویه پویا</div>
              <div data-name="settlement-info-subtitle" style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: 'var(--lino-blue)' }}>چرخه بعدی: {nextSettlement()}</div>
            </div>
          </div>
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth onClick={next}>ادامه</Button>
          </div>
        </>
      )}

      {key === 'hours' && (
        <>
          {(() => {
            const status = businessHoursStatus();
            return (
              <div data-name="business-hours-banner" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px', borderRadius: 14, background: 'var(--lino-blue-soft)', marginTop: 12 }}>
                <Icon name={status.open ? 'zap' : 'clock'} size={18} color="var(--lino-blue)" />
                <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: 'var(--lino-blue)' }}>{status.text}</span>
              </div>
            );
          })()}
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth onClick={next}>ادامه</Button>
          </div>
        </>
      )}

      {key === 'review' && (
        <ReviewStep dark={dark} amountLabel="مبلغ قابل انتقال" amount={`${amount} تومان`} rows={reviewRows} onConfirm={next} />
      )}

      {key === 'auth' && <AuthStep dark={dark} onConfirm={next} />}

      {key === 'receipt' && (
        <ReceiptStep dark={dark} amount={`${amount} تومان`} rows={reviewRows} onHome={onExit} />
      )}
    </FlowShell>
  );
}
