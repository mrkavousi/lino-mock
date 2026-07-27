import React, { useState } from 'react';
import { Icon, Button } from '../../design-system/index.js';
import { wallets } from '../../data.js';
import { FlowShell } from '../financial/FlowShell.jsx';
import { ChoiceListStep } from '../financial/steps/ChoiceListStep.jsx';
import { ReviewStep } from '../financial/steps/ReviewStep.jsx';
import { ReceiptStep } from '../financial/steps/ReceiptStep.jsx';

const GIFT_SERVICES = [
  { id: 'PlayStation', name: 'PlayStation', category: 'بازی و کنسول', icon: 'gamepad-2', desc: 'گیفت کارت شبکه پلی‌استیشن (PSN)', popular: true },
  { id: 'Spotify', name: 'Spotify', category: 'موسیقی و پادکست', icon: 'music', desc: 'اشتراک پریمیوم اسپاتیفای', popular: true },
  { id: 'Steam', name: 'Steam', category: 'بازی‌های PC', icon: 'gamepad-2', desc: 'شارژ کیف پول استیم کلید', popular: true },
  { id: 'Apple', name: 'Apple Store', category: 'اپلیکیشن و بازی', icon: 'smartphone', desc: 'گیفت کارت آیتونز و اپ استور اپل', popular: true },
  { id: 'Xbox', name: 'Xbox', category: 'کنسول ایکس‌باکس', icon: 'gamepad-2', desc: 'گیفت کارت گیم‌پاس و لایو ایکس‌باکس', popular: false },
  { id: 'Google Play', name: 'Google Play', category: 'برنامه‌های اندروید', icon: 'play', desc: 'شارژ اعتبار گوگل‌پلی استور', popular: false },
  { id: 'Amazon', name: 'Amazon', category: 'خرید اینترنتی', icon: 'shopping-cart', desc: 'اعتبار خرید خریدهای آمازون', popular: false },
  { id: 'Netflix', name: 'Netflix', category: 'فیلم و سریال', icon: 'tv', desc: 'اشتراک و گیفت کارت نتفلیکس', popular: true },
];

const VALUES = [5, 10, 20, 50, 100];
const USD_TOMAN = 950000; // mock exchange rate for display
const SEQUENCE = ['service', 'card', 'value', 'review', 'receipt'];

const BRAND_ICONS = {
  Steam: 'gamepad-2', PlayStation: 'gamepad-2', Xbox: 'gamepad-2',
  Apple: 'smartphone', 'Apple Store': 'smartphone', 'Google Play': 'play',
  Spotify: 'music', Amazon: 'shopping-cart', Netflix: 'tv',
};

const CCY_LABEL = { IRR: 'ریال', USD: 'دلار', TRY: 'لیر', GOLD: 'طلا', SILVER: 'نقره' };

function formatDigits(v) {
  return v.replace(/[^0-9]/g, '');
}

/** Gift card purchase flow with interactive service selection (PlayStation, Spotify, Steam, etc.),
 *  wallet selection, card value, review and copyable generated code receipt. */
export function GiftCardsFlow({ dark, preset, onExit, onPurchase }) {
  const initialService = preset?.service && preset.service !== 'گیفت کارت' ? preset.service : null;
  const [step, setStep] = useState(initialService ? 1 : 0);
  const [selectedService, setSelectedService] = useState(initialService || 'PlayStation');
  const [searchQuery, setSearchQuery] = useState('');
  const [walletCcy, setWalletCcy] = useState(null);
  const [value, setValue] = useState(null);
  const [customValue, setCustomValue] = useState('');
  const [giftCode, setGiftCode] = useState('');

  const key = SEQUENCE[step];
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';
  const bgCard = dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  function back() {
    if (step === 0) return onExit();
    // If initialService was preset and going back from step 1, allow going to step 0 (service selection)
    setStep(s => s - 1);
  }

  function next() {
    setStep(s => s + 1);
  }

  function handleSelectService(srvName) {
    setSelectedService(srvName);
    setStep(1);
  }

  const filteredServices = GIFT_SERVICES.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.category.includes(searchQuery) ||
    s.desc.includes(searchQuery)
  );

  const effectiveValue = value || Number(customValue) || 0;
  const amount = effectiveValue ? `${(effectiveValue * USD_TOMAN).toLocaleString('en-US')} تومان` : '';
  const currentBrandIcon = BRAND_ICONS[selectedService] || 'gift';

  const reviewRows = [
    ['سرویس گیفت کارت', selectedService],
    ['پرداخت از', walletCcy ? `کیف پول ${CCY_LABEL[walletCcy]}` : ''],
    ['ارزش کارت', effectiveValue ? `$${effectiveValue}` : ''],
  ];

  function handleConfirm() {
    const code = `${selectedService.slice(0, 3).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    onPurchase && onPurchase({
      id: Date.now(), service: selectedService, value: effectiveValue, amount, code,
      date: new Date().toLocaleDateString('fa-IR'),
    });
    setGiftCode(code);
    next();
  }

  return (
    <FlowShell dark={dark} title={selectedService ? `گیفت کارت ${selectedService}` : 'خرید گیفت کارت'} step={step} steps={SEQUENCE.length} onBack={back}>
      
      {/* Brand Header when service selected */}
      {selectedService && step > 0 && (
        <div data-name="gift-brand-header" style={{
          display: 'flex', alignItems: 'center', gap: 12, padding: 12, borderRadius: 16,
          background: bgCard, border: `1px solid ${border}`
        }}>
          <div data-name="gift-brand-logo" style={{
            width: 44, height: 44, borderRadius: 14, background: 'var(--lino-blue)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
          }}>
            <Icon name={currentBrandIcon} size={22} color="var(--lino-green)" />
          </div>
          <div data-name="gift-brand-text" style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 15, color: fg }}>{selectedService}</div>
            <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: sub }}>گیفت کارت دیجیتال اختصاصی</div>
          </div>
          {step === 1 && (
            <button
              onClick={() => setStep(0)}
              style={{ background: 'none', border: 'none', color: 'var(--lino-blue)', fontSize: 11, fontWeight: 600, fontFamily: 'var(--font-fa)', cursor: 'pointer' }}
            >
              تغییر سرویس
            </button>
          )}
        </div>
      )}

      {/* Step 0: Select Service / Brand */}
      {key === 'service' && (
        <div data-name="service-selection-panel" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 15, color: fg }}>
            انتخاب سرویس یا برند گیفت کارت
          </div>
          <div style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub, marginTop: -8 }}>
            سرویس مورد نظر جهت خرید کد اعتباری را انتخاب کنید:
          </div>

          {/* Search Box */}
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجو (مانند PlayStation, Spotify, Steam ...)"
              style={{
                width: '100%', boxSizing: 'border-box', padding: '12px 14px', paddingLeft: 40, borderRadius: 14,
                border: `1px solid ${border}`, background: dark ? 'var(--dark-surface-card)' : '#FFFFFF',
                color: fg, fontSize: 12, fontFamily: 'var(--font-fa)', outline: 'none'
              }}
            />
            <div style={{ position: 'absolute', left: 12, top: 12, pointerEvents: 'none' }}>
              <Icon name="search" size={16} color={sub} />
            </div>
          </div>

          {/* Service List Grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
            {filteredServices.map((srv) => {
              const selected = selectedService === srv.name;
              return (
                <div
                  key={srv.id}
                  onClick={() => handleSelectService(srv.name)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 14, padding: 14, borderRadius: 16, cursor: 'pointer',
                    background: selected ? (dark ? 'rgba(6,71,137,0.3)' : 'var(--lino-blue-soft)') : bgCard,
                    border: `1px solid ${selected ? 'var(--lino-blue)' : border}`,
                    transition: 'all 150ms ease'
                  }}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 14, background: 'var(--lino-blue)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>
                    <Icon name={srv.icon} size={22} color="var(--lino-green)" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 15, color: fg }}>{srv.name}</span>
                      {srv.popular && (
                        <span style={{ fontSize: 9.5, background: 'var(--lino-green)', color: 'var(--lino-blue)', fontWeight: 700, padding: '1px 6px', borderRadius: 6, fontFamily: 'var(--font-fa)' }}>
                          پرفروش
                        </span>
                      )}
                    </div>
                    <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: sub, marginTop: 2 }}>{srv.desc}</div>
                  </div>
                  <Icon name="chevron-left" size={18} color="var(--lino-blue)" />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 1: Wallet Selection */}
      {key === 'card' && (
        <ChoiceListStep
          dark={dark} title="پرداخت از کدام کیف پول؟" value={walletCcy} onSelect={setWalletCcy} onConfirm={next}
          options={wallets.map(w => ({ key: w.currency, label: `کیف پول ${CCY_LABEL[w.currency]}`, sub: w.currency, price: `${w.balance} ${w.currency}` }))}
        />
      )}

      {/* Step 2: Value Selection */}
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
                  border: value === v ? '1.5px solid var(--lino-blue)' : `1px solid ${border}`,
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
                border: `1px solid ${border}`,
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

      {/* Step 3: Review */}
      {key === 'review' && <ReviewStep dark={dark} amountLabel="مبلغ قابل پرداخت" amount={amount} rows={reviewRows} onConfirm={handleConfirm} />}
      
      {/* Step 4: Receipt */}
      {key === 'receipt' && <ReceiptStep dark={dark} amount={amount} rows={reviewRows} code={giftCode} onHome={onExit} />}
    </FlowShell>
  );
}
