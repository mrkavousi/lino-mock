import React, { useEffect, useState } from 'react';
import { Icon, Button } from '../../design-system/index.js';
import { FlowShell } from './FlowShell.jsx';
import { AmountStep } from './steps/AmountStep.jsx';
import { ReviewStep } from './steps/ReviewStep.jsx';
import { AuthStep } from './steps/AuthStep.jsx';
import { ReceiptStep } from './steps/ReceiptStep.jsx';
import { recentCardRecipients } from '../../data.js';

const BANKS = [
  { prefix: '6037', name: 'بانک ملی' },
  { prefix: '6104', name: 'بانک ملت' },
  { prefix: '5022', name: 'بانک پاسارگاد' },
  { prefix: '6219', name: 'بانک سامان' },
  { prefix: '5892', name: 'بانک سرمایه' },
  { prefix: '6274', name: 'بانک آینده' },
];
const NAME_POOL = ['علی رضایی', 'مریم احمدی', 'حسین نوری', 'زهرا کریمی', 'رضا صادقی'];
const STEPS = 7;

function detectBank(digits) {
  return BANKS.find(b => digits.startsWith(b.prefix));
}
function formatCard(digits) {
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

/** Card inquiry — simulates a brief bank lookup, then reveals the cardholder name. */
function InquiryStep({ dark, bank, onConfirm }) {
  const [loading, setLoading] = useState(true);
  const [name] = useState(() => NAME_POOL[Math.floor(Math.random() * NAME_POOL.length)]);
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <div data-name="card-inquiry-result" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, marginTop: 24 }}>
        {loading ? (
          <>
            <Icon name="loader" size={26} color="var(--lino-blue)" />
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 13, color: sub }}>در حال استعلام کارت…</span>
          </>
        ) : (
          <>
            <div data-name="inquiry-avatar-badge" style={{ width: 56, height: 56, borderRadius: 999, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="user-check" size={24} color="var(--lino-blue)" />
            </div>
            <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 15, color: fg }}>{name}</span>
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>{bank?.name || 'بانک شناسایی نشد'}</span>
          </>
        )}
      </div>
      <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
        <Button variant="primary" fullWidth disabled={loading} onClick={() => onConfirm(name)}>تأیید دریافت‌کننده</Button>
      </div>
    </>
  );
}

export function CardToCardFlow({ dark, onExit }) {
  const [step, setStep] = useState(0);
  const [viaRecent, setViaRecent] = useState(false);
  const [cardDigits, setCardDigits] = useState('');
  const [recipient, setRecipient] = useState(null); // { name, bank, last4 }
  const [amount, setAmount] = useState('');
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';
  const bank = detectBank(cardDigits);

  function back() {
    if (step === 3 && viaRecent) { setStep(0); return; }
    if (step === 0) return onExit();
    setStep(s => s - 1);
  }

  function pickRecent(r) {
    setRecipient({ name: r.name, bank: r.bank, last4: r.last4 });
    setViaRecent(true);
    setStep(3);
  }

  return (
    <FlowShell dark={dark} title="کارت به کارت" step={step} steps={STEPS} onBack={back}>
      {step === 0 && (
        <>
          {recentCardRecipients.length > 0 && (
            <div data-name="recent-recipients-section">
              <div data-name="recent-recipients-heading" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg, marginBottom: 10 }}>دریافت‌کنندگان اخیر</div>
              <div data-name="recent-recipients-list" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {recentCardRecipients.map(r => (
                  <button key={r.last4} onClick={() => pickRecent(r)} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 16, cursor: 'pointer',
                    border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`, background: 'transparent', textAlign: 'right',
                  }}>
                    <div data-name="recent-recipient-avatar" style={{ width: 36, height: 36, borderRadius: 999, background: 'var(--lino-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon name="credit-card" size={16} color="#fff" />
                    </div>
                    <div data-name="recent-recipient-info" style={{ flex: 1 }}>
                      <div data-name="recent-recipient-name" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg }}>{r.name}</div>
                      <div data-name="recent-recipient-bank" style={{ fontFamily: 'var(--font-en)', fontSize: 11, color: sub }}>{r.bank} · •••• {r.last4}</div>
                    </div>
                    <Icon name="chevron-left" size={14} color={sub} />
                  </button>
                ))}
              </div>
            </div>
          )}
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth icon="plus" onClick={() => { setViaRecent(false); setStep(1); }}>انتقال جدید</Button>
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <div data-name="card-number-field">
            <div data-name="card-number-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub, marginBottom: 8 }}>شماره کارت مقصد</div>
            <input
              value={formatCard(cardDigits)}
              onChange={(e) => setCardDigits(e.target.value.replace(/[^0-9]/g, '').slice(0, 16))}
              placeholder="xxxx xxxx xxxx xxxx"
              dir="ltr"
              inputMode="numeric"
              style={{
                width: '100%', boxSizing: 'border-box', padding: '14px 16px', borderRadius: 14,
                border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`,
                background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', color: fg,
                fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 16, textAlign: 'center', letterSpacing: 1,
              }}
            />
          </div>
          {cardDigits.length >= 4 && (
            <div data-name="bank-detected-banner" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 14, background: 'var(--lino-blue-soft)' }}>
              <Icon name="landmark" size={16} color="var(--lino-blue)" />
              <span style={{ fontFamily: 'var(--font-fa)', fontSize: 13, color: 'var(--lino-blue)' }}>
                {bank ? `بانک شناسایی شد: ${bank.name}` : 'بانک شناسایی نشد'}
              </span>
            </div>
          )}
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth disabled={cardDigits.length !== 16} onClick={() => setStep(2)}>ادامه</Button>
          </div>
        </>
      )}

      {step === 2 && (
        <InquiryStep dark={dark} bank={bank} onConfirm={(name) => {
          setRecipient({ name, bank: bank?.name || 'نامشخص', last4: cardDigits.slice(-4) });
          setStep(3);
        }} />
      )}

      {step === 3 && (
        <AmountStep dark={dark} amount={amount} setAmount={setAmount} onConfirm={() => setStep(4)} />
      )}

      {step === 4 && recipient && (
        <ReviewStep
          dark={dark}
          amountLabel="مبلغ قابل انتقال"
          amount={`${amount} تومان`}
          rows={[['دریافت‌کننده', recipient.name], ['بانک', recipient.bank], ['شماره کارت', `•••• ${recipient.last4}`]]}
          onConfirm={() => setStep(5)}
        />
      )}

      {step === 5 && <AuthStep dark={dark} onConfirm={() => setStep(6)} />}

      {step === 6 && recipient && (
        <ReceiptStep
          dark={dark}
          amount={`${amount} تومان`}
          rows={[['دریافت‌کننده', recipient.name], ['بانک', recipient.bank], ['شماره کارت', `•••• ${recipient.last4}`]]}
          onHome={onExit}
        />
      )}
    </FlowShell>
  );
}
