import React, { useState } from 'react';
import { Icon, Button } from '../../design-system/index.js';
import { FlowShell } from './FlowShell.jsx';

const TYPES = [
  { key: 'third-party', icon: 'shield', label: 'شخص ثالث' },
  { key: 'car-body', icon: 'car', label: 'بدنه' },
  { key: 'health', icon: 'heart-pulse', label: 'سلامت' },
  { key: 'life', icon: 'shield-plus', label: 'عمر' },
];

const PROVIDERS = ['بیمه بازار', 'آزکی', 'بیمه.کام', 'بیمه ایران', 'بیمه آسیا', 'بیمه البرز', 'بیمه دانا', 'بیمه پارسیان', 'بیمه ملت', 'بیمه دی'];

function makeOffers(typeLabel) {
  return PROVIDERS.slice(0, 4).map((p, i) => ({
    id: `${typeLabel}-${i}`,
    provider: p,
    price: `${(2 + i) * 850},۰۰۰ تومان`,
  }));
}

const STEPS = 6;

export function InsuranceFlow({ dark, preset, onExit }) {
  const [step, setStep] = useState(preset?.type ? 1 : 0);
  const [type, setType] = useState(preset?.type || null);
  const [offer, setOffer] = useState(null);
  const offers = type ? makeOffers(type) : [];

  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';

  function back() {
    if (step === 0) return onExit();
    setStep(s => s - 1);
  }

  return (
    <FlowShell dark={dark} title="بیمه" step={step} steps={STEPS} onBack={back}>
      {step === 0 && (
        <div data-name="insurance-type-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 12 }}>
          {TYPES.map(t => (
            <button key={t.key} onClick={() => { setType(t.label); setStep(1); }} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '18px 0', borderRadius: 16, cursor: 'pointer',
              border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`, background: 'transparent',
            }}>
              <Icon name={t.icon} size={22} color="var(--lino-green)" />
              <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 12, color: fg }}>{t.label}</span>
            </button>
          ))}
        </div>
      )}

      {step === 1 && (
        <>
          <div data-name="offers-heading" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 14, color: fg }}>پیشنهادهای بیمه {type}</div>
          <div data-name="insurance-offers-list" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {offers.map(o => (
              <button key={o.id} onClick={() => setOffer(o)} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderRadius: 16, cursor: 'pointer',
                border: offer?.id === o.id ? '1.5px solid var(--lino-blue)' : `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`,
                background: offer?.id === o.id ? 'var(--lino-blue-soft)' : 'transparent', textAlign: 'right',
              }}>
                <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 13, color: fg }}>{o.price}</span>
                <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg }}>{o.provider}</span>
              </button>
            ))}
          </div>
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth disabled={!offer} onClick={() => setStep(2)}>انتخاب پیشنهاد</Button>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <div data-name="provider-redirect-info" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, marginTop: 20, textAlign: 'center' }}>
            <Icon name="external-link" size={28} color="var(--lino-blue)" />
            <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 14, color: fg }}>انتقال به سایت {offer?.provider}</span>
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub, lineHeight: 1.9 }}>
              تکمیل خرید بیمه {type} در وب‌سایت ارائه‌دهنده انجام می‌شود. پس از پرداخت به لینو بازمی‌گردید.
            </span>
          </div>
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth onClick={() => setStep(3)}>ادامه در سایت ارائه‌دهنده</Button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <div data-name="purchase-loading" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, marginTop: 20 }}>
            <Icon name="loader" size={28} color="var(--lino-blue)" />
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 13, color: sub }}>در حال تکمیل خرید در سایت {offer?.provider}...</span>
          </div>
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth onClick={() => setStep(4)}>تکمیل خرید</Button>
          </div>
        </>
      )}

      {step === 4 && (
        <>
          <div data-name="purchase-success" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, marginTop: 8 }}>
            <div data-name="success-badge" style={{ width: 64, height: 64, borderRadius: 999, background: 'var(--status-success-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="check" size={30} color="var(--lino-blue)" />
            </div>
            <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 16, color: fg }}>خرید بیمه با موفقیت انجام شد</span>
          </div>
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth onClick={() => setStep(5)}>مشاهده بیمه من</Button>
          </div>
        </>
      )}

      {step === 5 && (
        <>
          <div data-name="my-policy-heading" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 14, color: fg }}>بیمه من</div>
          <div data-name="policy-details-card" style={{ border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`, borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              ['بیمه‌نامه خریداری‌شده', `بیمه ${type}`],
              ['ارائه‌دهنده', offer?.provider],
              ['وضعیت', 'فعال'],
              ['تاریخ خرید', new Date().toLocaleDateString('fa-IR')],
            ].map(([label, value]) => (
              <div key={label} data-name="policy-detail-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>{label}</span>
                <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg }}>{value}</span>
              </div>
            ))}
          </div>
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth onClick={onExit}>بازگشت به خانه</Button>
          </div>
        </>
      )}
    </FlowShell>
  );
}
