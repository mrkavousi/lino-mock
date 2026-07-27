import React, { useState } from 'react';
import { Icon } from '../../design-system/index.js';
import { FlowShell } from './FlowShell.jsx';
import { AmountStep } from './steps/AmountStep.jsx';
import { ReviewStep } from './steps/ReviewStep.jsx';
import { AuthStep } from './steps/AuthStep.jsx';
import { ReceiptStep } from './steps/ReceiptStep.jsx';
import { contacts } from '../../data.js';

const STEPS = 5;

export function Lino2LinoFlow({ dark, onExit }) {
  const [step, setStep] = useState(0);
  const [query, setQuery] = useState('');
  const [contact, setContact] = useState(null);
  const [amount, setAmount] = useState('');
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';
  const filtered = contacts.filter(c => c.name.includes(query));

  function back() {
    if (step === 0) return onExit();
    setStep(s => s - 1);
  }

  return (
    <FlowShell dark={dark} title="لینو به لینو" step={step} steps={STEPS} onBack={back}>
      {step === 0 && (
        <>
          <div data-name="contact-search-bar" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 14, border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}` }}>
            <Icon name="search" size={16} color={sub} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجوی مخاطب"
              style={{ flex: 1, border: 'none', outline: 'none', background: 'none', fontFamily: 'var(--font-fa)', fontSize: 13, color: fg }}
            />
          </div>
          <div data-name="contacts-list" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {filtered.map(c => (
              <button key={c.initials} onClick={() => { setContact(c); setStep(1); }} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 16, cursor: 'pointer',
                border: 'none', background: 'transparent', textAlign: 'right',
              }}>
                <div data-name="contact-avatar" style={{ width: 40, height: 40, borderRadius: 999, background: 'var(--lino-blue)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 13, flexShrink: 0 }}>
                  {c.initials}
                </div>
                <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg }}>{c.name}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {step === 1 && contact && (
        <AmountStep dark={dark} amount={amount} setAmount={setAmount} onConfirm={() => setStep(2)} label={`مبلغ انتقال به ${contact.name}`} />
      )}

      {step === 2 && contact && (
        <ReviewStep
          dark={dark}
          amountLabel="مبلغ قابل انتقال"
          amount={`${amount} تومان`}
          rows={[['دریافت‌کننده', contact.name], ['کارمزد', 'رایگان']]}
          onConfirm={() => setStep(3)}
        />
      )}

      {step === 3 && <AuthStep dark={dark} onConfirm={() => setStep(4)} />}

      {step === 4 && contact && (
        <ReceiptStep
          dark={dark}
          amount={`${amount} تومان`}
          rows={[['دریافت‌کننده', contact.name], ['کارمزد', 'رایگان']]}
          onHome={onExit}
        />
      )}
    </FlowShell>
  );
}
