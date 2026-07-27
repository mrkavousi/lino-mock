import React, { useState } from 'react';
import { Icon, Button } from '../../design-system/index.js';
import { FlowShell } from './FlowShell.jsx';
import { ReviewStep } from './steps/ReviewStep.jsx';
import { AuthStep } from './steps/AuthStep.jsx';
import { ReceiptStep } from './steps/ReceiptStep.jsx';

const PLANS = [
  { id: 'p1', title: 'وام خرد', amount: '۵۰,۰۰۰,۰۰۰', rate: '۱۸٪ سالانه', duration: '۱۲ ماهه' },
  { id: 'p2', title: 'وام کالا', amount: '۱۵۰,۰۰۰,۰۰۰', rate: '۲۲٪ سالانه', duration: '۲۴ ماهه' },
  { id: 'p3', title: 'وام ازدواج', amount: '۵۰۰,۰۰۰,۰۰۰', rate: '۴٪ سالانه', duration: '۶۰ ماهه' },
];
const DOCS = ['تصویر کارت ملی', 'فیش حقوقی / گردش حساب'];
const STEPS = 6;

const DASHBOARD = {
  amount: '۱۵۰,۰۰۰,۰۰۰ تومان',
  installment: '۷,۲۰۰,۰۰۰ تومان',
  outstanding: '۹۸,۴۰۰,۰۰۰ تومان',
  caseNumber: 'LN-LOAN-88214',
  nextDue: '۱۴۰۴/۰۶/۰۱',
};

export function LoansFlow({ dark, preset, onExit }) {
  const [step, setStep] = useState(preset?.step ?? 0);
  const [plan, setPlan] = useState(null);
  const [uploaded, setUploaded] = useState([]);
  const [payAction, setPayAction] = useState(null); // { label, amount } | null
  const [paySubStep, setPaySubStep] = useState(0); // 0 review, 1 auth, 2 receipt

  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';

  function back() {
    if (payAction) {
      if (paySubStep === 0) { setPayAction(null); return; }
      setPaySubStep(s => s - 1);
      return;
    }
    if (step === 0) return onExit();
    setStep(s => s - 1);
  }

  function startPay(label, amount) {
    setPayAction({ label, amount });
    setPaySubStep(0);
  }

  if (payAction) {
    return (
      <FlowShell dark={dark} title={payAction.label} step={paySubStep} steps={3} onBack={back}>
        {paySubStep === 0 && (
          <ReviewStep
            dark={dark}
            amountLabel="مبلغ قابل پرداخت"
            amount={`${payAction.amount} تومان`}
            rows={[['شماره پرونده', DASHBOARD.caseNumber]]}
            onConfirm={() => setPaySubStep(1)}
          />
        )}
        {paySubStep === 1 && <AuthStep dark={dark} onConfirm={() => setPaySubStep(2)} />}
        {paySubStep === 2 && (
          <ReceiptStep
            dark={dark}
            amount={`${payAction.amount} تومان`}
            rows={[['شماره پرونده', DASHBOARD.caseNumber]]}
            onHome={onExit}
          />
        )}
      </FlowShell>
    );
  }

  return (
    <FlowShell dark={dark} title="وام" step={step} steps={STEPS} onBack={back}>
      {step === 0 && (
        <div data-name="loan-plans-list" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {PLANS.map(p => (
            <button key={p.id} onClick={() => { setPlan(p); setStep(1); }} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderRadius: 16, cursor: 'pointer',
              border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`, background: 'transparent', textAlign: 'right',
            }}>
              <Icon name="chevron-left" size={16} color={sub} />
              <div data-name="loan-plan-info">
                <div data-name="loan-plan-title" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg }}>{p.title}</div>
                <div data-name="loan-plan-amount" style={{ fontFamily: 'var(--font-en)', fontSize: 11, color: sub }}>{p.amount} تومان · {p.duration}</div>
              </div>
            </button>
          ))}
        </div>
      )}

      {step === 1 && plan && (
        <>
          <div data-name="loan-plan-detail-card" style={{ background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', borderRadius: 20, padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 15, color: fg }}>{plan.title}</span>
            {[['سقف تسهیلات', `${plan.amount} تومان`], ['نرخ سود', plan.rate], ['مدت بازپرداخت', plan.duration]].map(([l, v]) => (
              <div key={l} data-name="loan-plan-detail-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>{l}</span>
                <span style={{ fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 13, color: fg }}>{v}</span>
              </div>
            ))}
          </div>
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth onClick={() => setStep(2)}>درخواست وام</Button>
          </div>
        </>
      )}

      {step === 2 && (
        <ReviewStep
          dark={dark}
          amountLabel="مبلغ درخواستی"
          amount={`${plan.amount} تومان`}
          rows={[['طرح', plan.title], ['مدت', plan.duration]]}
          onConfirm={() => setStep(3)}
        />
      )}

      {step === 3 && (
        <>
          <div data-name="docs-heading" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 14, color: fg }}>مدارک لازم</div>
          {DOCS.map(d => {
            const done = uploaded.includes(d);
            return (
              <button key={d} onClick={() => setUploaded(u => done ? u.filter(x => x !== d) : [...u, d])} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderRadius: 16, cursor: 'pointer',
                border: `1px solid ${done ? 'var(--lino-blue)' : (dark ? 'var(--dark-border)' : 'var(--border-default)')}`,
                background: done ? 'var(--lino-blue-soft)' : 'transparent',
              }}>
                <Icon name={done ? 'circle-check' : 'upload'} size={18} color={done ? 'var(--lino-blue)' : sub} />
                <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg }}>{d}</span>
              </button>
            );
          })}
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth disabled={uploaded.length < DOCS.length} onClick={() => setStep(4)}>ارسال مدارک</Button>
          </div>
        </>
      )}

      {step === 4 && (
        <>
          <div data-name="approval-waiting-info" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, marginTop: 24, textAlign: 'center' }}>
            <Icon name="clock" size={30} color="var(--lino-blue)" />
            <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 15, color: fg }}>در انتظار تأیید اعتبارسنجی</span>
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>معمولاً کمتر از ۲۴ ساعت زمان می‌برد</span>
          </div>
          <div data-name="continue-button-wrap" style={{ marginTop: 'auto' }}>
            <Button variant="primary" fullWidth onClick={() => setStep(5)}>مشاهده وضعیت (شبیه‌سازی تأیید)</Button>
          </div>
        </>
      )}

      {step === 5 && (
        <>
          <div data-name="loan-amount-card" style={{ background: 'linear-gradient(135deg,var(--lino-blue),var(--lino-blue-2))', borderRadius: 20, padding: 18, color: '#fff' }}>
            <div data-name="loan-amount-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 12, opacity: 0.8 }}>مبلغ وام</div>
            <div data-name="loan-amount-value" style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 22, marginTop: 4 }}>{DASHBOARD.amount} تومان</div>
          </div>
          <div data-name="loan-dashboard-list" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[['قسط جاری', DASHBOARD.installment], ['مانده بدهی', DASHBOARD.outstanding], ['شماره پرونده', DASHBOARD.caseNumber], ['سررسید بعدی', DASHBOARD.nextDue]].map(([l, v]) => (
              <div key={l} data-name="loan-dashboard-row" style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 2px', borderBottom: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}` }}>
                <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>{l}</span>
                <span style={{ fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 13, color: fg }}>{v}</span>
              </div>
            ))}
          </div>
          <div data-name="loan-actions-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 'auto' }}>
            <Button variant="primary" fullWidth onClick={() => startPay('پرداخت قسط جاری', DASHBOARD.installment)}>پرداخت قسط جاری</Button>
            <Button variant="secondary" fullWidth onClick={() => startPay('تسویه مانده بدهی', DASHBOARD.outstanding)}>تسویه مانده بدهی</Button>
            <Button variant="secondary" fullWidth onClick={() => startPay('پرداخت مبلغ دلخواه', '۱,۰۰۰,۰۰۰')}>پرداخت مبلغ دلخواه</Button>
          </div>
        </>
      )}
    </FlowShell>
  );
}
