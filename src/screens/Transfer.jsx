import React, { useState } from 'react';
import { IconButton, Button, Icon, BottomSheet } from '../design-system/index.js';
import { copyToClipboard } from '../utils/clipboard.js';

const COUNTRIES = [
  { id: 'us', name: 'ایالات متحده آمریکا', flag: '🇺🇸', currency: 'USD', network: 'SWIFT / ACH / FedWire', rate: 95000 },
  { id: 'eu', name: 'کشورهای حوزه یورو (اروپا)', flag: '🇪🇺', currency: 'EUR', network: 'SEPA / SEPA Instant', rate: 103000 },
  { id: 'gb', name: 'بریتانیا (انگلیس)', flag: '🇬🇧', currency: 'GBP', network: 'Faster Payments / BACS', rate: 121000 },
  { id: 'tr', name: 'ترکیه', flag: '🇹🇷', currency: 'TRY', network: 'FAST / EFT / Lira Transfer', rate: 2750 },
  { id: 'ae', name: 'امارات متحده عربی', flag: '🇦🇪', currency: 'AED', network: 'UAE FT / Central Bank', rate: 25800 },
  { id: 'ca', name: 'کانادا', flag: '🇨🇦', currency: 'CAD', network: 'Interac / Wire Transfer', rate: 69500 },
  { id: 'au', name: 'استرالیا', flag: '🇦🇺', currency: 'AUD', network: 'PayID / Osko Transfer', rate: 62000 },
];

const PURPOSES = [
  '🎓 هزینه تحصیل و شهریه دانشگاه',
  '🛒 خرید کالا و خدمات بین‌المللی',
  '✈️ هزینه سفر، هتل و اقامت',
  '👨‍👩‍👧 کمک‌خرج خانواده و بستگان',
  '🏢 قرارداد کاری و امور تجاری',
  '📑 سایر موارد',
];

export function Transfer({ dark, onOpenTransfer }) {
  const [activeTab, setActiveTab] = useState('new_transfer'); // 'new_transfer' | 'tracking' | 'history'

  // New Transfer Form State
  const [step, setStep] = useState(1); // 1: Country, 2: Account Details, 3: Amount, 4: Notes, 5: Success
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [holderName, setHolderName] = useState('');
  const [ibanInput, setIbanInput] = useState('');
  const [bankName, setBankName] = useState('');
  const [swiftInput, setSwiftInput] = useState('');
  const [amountUSD, setAmountUSD] = useState('1000');
  const [selectedWallet, setSelectedWallet] = useState('IRR');
  const [purpose, setPurpose] = useState(PURPOSES[0]);
  const [notesInput, setNotesInput] = useState('');

  // Submitted Transfer State
  const [submittedTransfer, setSubmittedTransfer] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  // Remittance History Log
  const [historyLogs, setHistoryLogs] = useState([
    { id: 'TRF-INT-99824291', country: '🇪🇺 کشورهای حوزه یورو', amount: '۱,۵۰۰ EUR', to: 'Hans Mueller', date: 'امروز, ۱۴:۲۰', status: 'processing', statusLabel: 'در حال پردازش شبکه‌ای ⏳' },
    { id: 'TRF-INT-77102938', country: '🇺🇸 ایالات متحده آمریکا', amount: '$۲,۵۰۰ USD', to: 'David Miller', date: 'دیروز, ۱۰:۱۵', status: 'completed', statusLabel: 'تکمیل شده و نشست وجه ✅' },
    { id: 'TRF-INT-44120982', country: '🇹🇷 ترکیه', amount: '۱۰,۰۰۰ TRY', to: 'Mehmet Yilmaz', date: '۳ روز پیش', status: 'completed', statusLabel: 'تکمیل شده ✅' },
  ]);

  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-page)';
  const fg = dark ? '#FFFFFF' : '#000000';
  const fgSec = dark ? '#FFFFFF' : '#000000';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  const parsedAmount = parseFloat(amountUSD || '0') || 0;
  const totalToman = parsedAmount * selectedCountry.rate;

  function handleCopy(id, code) {
    copyToClipboard(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  }

  function handleFinalSubmit() {
    const refNo = `TRF-INT-${Math.floor(10000000 + Math.random() * 90000000)}`;
    const newRecord = {
      id: refNo,
      country: `${selectedCountry.flag} ${selectedCountry.name}`,
      amount: `${parsedAmount.toLocaleString('en-US')} ${selectedCountry.currency}`,
      to: holderName || 'حساب بین‌المللی',
      date: 'هم‌اکنون',
      status: 'processing',
      statusLabel: 'در حال پردازش بانکی ⏳',
      iban: ibanInput,
      bank: bankName,
      swift: swiftInput,
      purpose,
      notes: notesInput,
      tomanTotal: totalToman,
    };

    setSubmittedTransfer(newRecord);
    setHistoryLogs(prev => [newRecord, ...prev]);
    setStep(5); // Step 5: Success screen
  }

  return (
    <div data-name="transfer-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 18 }}>
      
      {/* Header */}
      <div data-name="header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--lino-blue)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="globe" size={22} color="#fff" />
          </div>
          <div>
            <h1 style={{ margin: 0, fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>انتقال و حواله بین‌المللی لینو</h1>
            <p style={{ margin: 0, fontFamily: 'var(--font-fa)', fontSize: 11, color: fgSec }}>ارسال مستقیم پول به تمام حساب‌های بانکی معتبر جهان</p>
          </div>
        </div>
      </div>

      {/* Main Mode Navigation Tabs (درخواست جدید / پیگیری درخواست / سوابق درخواست‌ها) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, background: cardBg, padding: 4, borderRadius: 16, border: `1px solid ${border}` }}>
        {[
          { key: 'new_transfer', label: 'درخواست جدید', icon: 'send' },
          { key: 'tracking', label: 'پیگیری درخواست', icon: 'activity' },
          { key: 'history', label: 'سوابق درخواست‌ها', icon: 'history' },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            style={{
              padding: '10px 4px', borderRadius: 12, border: 'none',
              background: activeTab === t.key ? 'var(--lino-blue)' : 'transparent',
              color: activeTab === t.key ? '#FFFFFF' : fgSec,
              fontWeight: activeTab === t.key ? 700 : 500, fontSize: 11, fontFamily: 'var(--font-fa)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, transition: 'all 150ms ease'
            }}
          >
            <Icon name={t.icon} size={15} color={activeTab === t.key ? '#FFFFFF' : fgSec} />
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: NEW TRANSFER MULTI-STEP FLOW */}
      {activeTab === 'new_transfer' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          
          {/* Step Progress Indicator (1 to 5) */}
          {step < 5 && (
            <div style={{ background: cardBg, borderRadius: 16, padding: '12px 16px', border: `1px solid ${border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--lino-blue)', fontFamily: 'var(--font-fa)' }}>
                مرحله {step} از ۴: {step === 1 ? 'انتخاب کشور مقصد' : step === 2 ? 'مشخصات حساب مقصد' : step === 3 ? 'تعیین مقدار و ارز' : 'توضیحات و تایید نهایی'}
              </span>
              <div style={{ display: 'flex', gap: 4 }}>
                {[1, 2, 3, 4].map(s => (
                  <div
                    key={s}
                    style={{
                      width: s === step ? 20 : 8, height: 8, borderRadius: 999,
                      background: s <= step ? 'var(--lino-blue)' : (dark ? 'var(--dark-border)' : 'var(--border-default)'),
                      transition: 'all 200ms ease'
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* STEP 1: SELECT COUNTRY */}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>۱. کشور مقصد انتقال را انتخاب کنید:</span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 8 }}>
                {COUNTRIES.map(country => (
                  <div
                    key={country.id}
                    onClick={() => setSelectedCountry(country)}
                    style={{
                      background: cardBg, border: `2px solid ${selectedCountry.id === country.id ? 'var(--lino-blue)' : border}`,
                      borderRadius: 16, padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer',
                      transition: 'all 150ms ease'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ fontSize: 28 }}>{country.flag}</span>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>{country.name}</div>
                        <div style={{ fontSize: 11, color: fgSec, fontFamily: 'var(--font-en)', marginTop: 2 }}>شبکه: {country.network}</div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'left' }}>
                      <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--lino-blue)', fontFamily: 'var(--font-en)' }}>{country.currency}</span>
                      <div style={{ fontSize: 10, color: fgSec, fontFamily: 'var(--font-fa)', marginTop: 2 }}>
                        نرخ: {country.rate.toLocaleString('fa-IR')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="primary" icon="arrow-left" fullWidth onClick={() => setStep(2)} style={{ padding: '14px', marginTop: 8 }}>
                مرحله بعد: مشخصات حساب مقصد
              </Button>
            </div>
          )}

          {/* STEP 2: DESTINATION ACCOUNT DETAILS */}
          {step === 2 && (
            <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 20, padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 24 }}>{selectedCountry.flag}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>مشخصات حساب در {selectedCountry.name}</div>
                  <div style={{ fontSize: 10.5, color: fgSec, fontFamily: 'var(--font-en)' }}>{selectedCountry.currency} - {selectedCountry.network}</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 11.5, fontWeight: 600, color: fg, fontFamily: 'var(--font-fa)' }}>نام و نام خانوادگی کامل صاحب حساب (Holder Name):</label>
                <input
                  type="text"
                  value={holderName}
                  onChange={(e) => setHolderName(e.target.value)}
                  placeholder="مثلا: Hans Mueller یا David Miller"
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '12px 14px', borderRadius: 12,
                    border: `1px solid ${border}`, background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
                    color: fg, fontSize: 13, fontFamily: 'var(--font-en)', outline: 'none'
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 11.5, fontWeight: 600, color: fg, fontFamily: 'var(--font-fa)' }}>شماره حساب بین‌المللی (IBAN / Account Number):</label>
                <input
                  type="text"
                  value={ibanInput}
                  onChange={(e) => setIbanInput(e.target.value)}
                  placeholder="مثلا: DE89 3704 0044 0532 0130 00"
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '12px 14px', borderRadius: 12,
                    border: `1px solid ${border}`, background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
                    color: fg, fontSize: 13, fontFamily: 'var(--font-en)', outline: 'none', direction: 'ltr'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: 11, fontWeight: 600, color: fg, fontFamily: 'var(--font-fa)' }}>نام بانک مقصد:</label>
                  <input
                    type="text"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    placeholder="مثلا: Deutsche Bank"
                    style={{
                      width: '100%', boxSizing: 'border-box', padding: '10px 12px', borderRadius: 12,
                      border: `1px solid ${border}`, background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
                      color: fg, fontSize: 12, fontFamily: 'var(--font-en)', outline: 'none'
                    }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: 11, fontWeight: 600, color: fg, fontFamily: 'var(--font-fa)' }}>کد SWIFT / Routing:</label>
                  <input
                    type="text"
                    value={swiftInput}
                    onChange={(e) => setSwiftInput(e.target.value)}
                    placeholder="مثلا: DEUTDEDDBXX"
                    style={{
                      width: '100%', boxSizing: 'border-box', padding: '10px 12px', borderRadius: 12,
                      border: `1px solid ${border}`, background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
                      color: fg, fontSize: 12, fontFamily: 'var(--font-en)', outline: 'none', direction: 'ltr'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <Button variant="secondary" onClick={() => setStep(1)} style={{ flex: 1 }}>بازگشت</Button>
                <Button variant="primary" disabled={!holderName || !ibanInput} onClick={() => setStep(3)} style={{ flex: 2 }}>مرحله بعد: تعیین مقدار</Button>
              </div>
            </div>
          )}

          {/* STEP 3: AMOUNT & SOURCE WALLET */}
          {step === 3 && (
            <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 20, padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>۳. تعیین مقدار ارز و کیف پول مبدا:</span>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 11.5, fontWeight: 600, color: fgSec, fontFamily: 'var(--font-fa)' }}>مبلغ واریزی به حساب مقصد ({selectedCountry.currency}):</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="number"
                    value={amountUSD}
                    onChange={(e) => setAmountUSD(e.target.value)}
                    placeholder="مثلا: 1000"
                    style={{
                      width: '100%', boxSizing: 'border-box', padding: '12px 14px', borderRadius: 12,
                      border: `1px solid ${border}`, background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
                      color: fg, fontSize: 16, fontWeight: 800, fontFamily: 'var(--font-en)', outline: 'none'
                    }}
                  />
                  <span style={{ position: 'absolute', left: 14, top: 12, fontWeight: 800, color: 'var(--lino-blue)', fontFamily: 'var(--font-en)' }}>
                    {selectedCountry.currency}
                  </span>
                </div>
              </div>

              {/* Source Wallet Selector */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 11.5, fontWeight: 600, color: fgSec, fontFamily: 'var(--font-fa)' }}>کیف پول منبع جهت پرداخت:</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <button
                    onClick={() => setSelectedWallet('IRR')}
                    style={{
                      padding: '12px', borderRadius: 12,
                      border: `2px solid ${selectedWallet === 'IRR' ? 'var(--lino-blue)' : border}`,
                      background: selectedWallet === 'IRR' ? (dark ? 'var(--lino-blue-soft-2)' : 'var(--lino-blue-soft)') : 'transparent',
                      color: selectedWallet === 'IRR' ? 'var(--lino-blue)' : fg,
                      fontWeight: 700, fontSize: 11.5, fontFamily: 'var(--font-fa)', cursor: 'pointer'
                    }}
                  >
                    کیف پول اصلی ریالی
                  </button>
                  <button
                    onClick={() => setSelectedWallet('USD')}
                    style={{
                      padding: '12px', borderRadius: 12,
                      border: `2px solid ${selectedWallet === 'USD' ? 'var(--lino-blue)' : border}`,
                      background: selectedWallet === 'USD' ? (dark ? 'var(--lino-blue-soft-2)' : 'var(--lino-blue-soft)') : 'transparent',
                      color: selectedWallet === 'USD' ? 'var(--lino-blue)' : fg,
                      fontWeight: 700, fontSize: 11.5, fontFamily: 'var(--font-fa)', cursor: 'pointer'
                    }}
                  >
                    کیف پول ارزی (دلاری)
                  </button>
                </div>
              </div>

              {/* Real-time Calculation Summary */}
              <div style={{ background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)', borderRadius: 14, padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: fgSec }}>
                  <span>نرخ محاسبه {selectedCountry.currency}:</span>
                  <span style={{ fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>{selectedCountry.rate.toLocaleString('fa-IR')} تومان</span>
                </div>
                <div style={{ borderTop: `1px solid ${border}`, paddingTop: 8, display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 800, color: fg }}>
                  <span>معادل کل پرداختی شما:</span>
                  <span style={{ color: 'var(--lino-blue)' }}>{totalToman.toLocaleString('fa-IR')} تومان</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <Button variant="secondary" onClick={() => setStep(2)} style={{ flex: 1 }}>بازگشت</Button>
                <Button variant="primary" disabled={parsedAmount <= 0} onClick={() => setStep(4)} style={{ flex: 2 }}>مرحله بعد: توضیحات و تایید</Button>
              </div>
            </div>
          )}

          {/* STEP 4: PURPOSE, NOTES & FINAL CONFIRMATION */}
          {step === 4 && (
            <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 20, padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>۴. بابت و توضیحات حواله ارزی:</span>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 11.5, fontWeight: 600, color: fgSec, fontFamily: 'var(--font-fa)' }}>بابت / بابت ارز:</label>
                <select
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '12px 14px', borderRadius: 12,
                    border: `1px solid ${border}`, background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
                    color: fg, fontSize: 12, fontFamily: 'var(--font-fa)', outline: 'none'
                  }}
                >
                  {PURPOSES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 11.5, fontWeight: 600, color: fgSec, fontFamily: 'var(--font-fa)' }}>توضیحات اختیاری کارشناس مالی:</label>
                <textarea
                  rows={2}
                  value={notesInput}
                  onChange={(e) => setNotesInput(e.target.value)}
                  placeholder="هرگونه توضیحات یا کد دانشجویی/کالا را وارد کنید..."
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 12px', borderRadius: 12,
                    border: `1px solid ${border}`, background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
                    color: fg, fontSize: 12, fontFamily: 'var(--font-fa)', outline: 'none', resize: 'none'
                  }}
                />
              </div>

              {/* Order Final Summary */}
              <div style={{ background: 'linear-gradient(135deg, var(--lino-blue) 0%, var(--lino-blue-2) 100%)', color: '#fff', borderRadius: 16, padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ fontSize: 12, fontWeight: 700 }}>خلاصه نهایی سفارش حواله بین‌المللی:</div>
                <div style={{ fontSize: 11, opacity: 0.9 }}>مقصد: {selectedCountry.flag} {selectedCountry.name} ({holderName})</div>
                <div style={{ fontSize: 11, opacity: 0.9 }}>مبلغ ارزی: {parsedAmount.toLocaleString('en-US')} {selectedCountry.currency}</div>
                <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--lino-green)' }}>کل مبلغ پرداختی: {totalToman.toLocaleString('fa-IR')} تومان</div>
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <Button variant="secondary" onClick={() => setStep(3)} style={{ flex: 1 }}>بازگشت</Button>
                <Button variant="primary" icon="send" onClick={handleFinalSubmit} style={{ flex: 2 }}>ثبت نهایی درخواست انتقال</Button>
              </div>
            </div>
          )}

          {/* STEP 5: SUCCESS RECEIPT SCREEN */}
          {step === 5 && submittedTransfer && (
            <div style={{ background: cardBg, border: `2px solid var(--lino-green)`, borderRadius: 24, padding: 20, display: 'flex', flexDirection: 'column', gap: 16, textAlign: 'center' }}>
              <div style={{ width: 64, height: 64, borderRadius: 999, background: 'var(--lino-green)', color: 'var(--lino-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
                <Icon name="check-circle" size={36} color="var(--lino-blue)" />
              </div>

              <div>
                <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: fg, fontFamily: 'var(--font-fa)' }}>درخواست با موفقیت ثبت شد 🎉</h2>
                <p style={{ margin: '4px 0 0', fontSize: 11.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>درخواست انتقال ارزی شما در شبکه صرافی بین‌المللی لینو ثبت شد</p>
              </div>

              {/* Tracking Code Box */}
              <div style={{ background: dark ? 'rgba(183,221,0,0.1)' : 'var(--lino-green-soft)', border: '1px solid rgba(183,221,0,0.5)', borderRadius: 16, padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 10, color: fgSec, fontFamily: 'var(--font-fa)' }}>کد پیگیری اختصاری:</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: fg, fontFamily: 'var(--font-en)', letterSpacing: 1, marginTop: 2 }}>
                    {submittedTransfer.id}
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(submittedTransfer.id, submittedTransfer.id)}
                  style={{
                    background: copiedId === submittedTransfer.id ? 'var(--status-success)' : 'var(--lino-blue)',
                    color: '#fff', border: 'none', borderRadius: 10, padding: '6px 12px', fontSize: 11, fontWeight: 700, cursor: 'pointer'
                  }}
                >
                  {copiedId === submittedTransfer.id ? 'کپی شد' : 'کپی کد پیگیری'}
                </button>
              </div>

              {/* Receipt Summary Details */}
              <div style={{ background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)', borderRadius: 16, padding: 14, display: 'flex', flexDirection: 'column', gap: 10, textAlign: 'right' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                  <span style={{ color: fgSec }}>کشور و بانک مقصد:</span>
                  <span style={{ fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>{submittedTransfer.country} - {submittedTransfer.bank || 'بانک بین‌المللی'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                  <span style={{ color: fgSec }}>صاحب حساب:</span>
                  <span style={{ fontWeight: 700, color: fg, fontFamily: 'var(--font-en)' }}>{submittedTransfer.to}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                  <span style={{ color: fgSec }}>مبلغ ارزی:</span>
                  <span style={{ fontWeight: 800, color: 'var(--lino-blue)', fontFamily: 'var(--font-en)' }}>{submittedTransfer.amount}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                  <span style={{ color: fgSec }}>وضعیت درخواست:</span>
                  <span style={{ fontWeight: 700, color: 'var(--lino-green)' }}>{submittedTransfer.statusLabel}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                <Button variant="secondary" icon="activity" onClick={() => setActiveTab('tracking')} style={{ flex: 1 }}>
                  صفحه پیگیری درخواست
                </Button>
                <Button variant="primary" icon="history" onClick={() => setActiveTab('history')} style={{ flex: 1 }}>
                  صفحه سوابق درخواست‌ها
                </Button>
              </div>
            </div>
          )}

        </div>
      )}

      {/* TAB 2: LIVE REMITTANCE TRACKING PAGE (صفحه پیگیری درخواست) */}
      {activeTab === 'tracking' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 20, padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>صفحه پیگیری لحظه‌ای درخواست‌های ارزی</h2>
                <p style={{ margin: '2px 0 0', fontSize: 11, color: fgSec, fontFamily: 'var(--font-fa)' }}>رهگیری آخرین مراحل ارسال حواله بین‌المللی</p>
              </div>
              <span style={{ fontSize: 10, background: 'var(--lino-green)', color: 'var(--lino-blue)', padding: '2px 8px', borderRadius: 8, fontWeight: 700 }}>
                رهگیری زنده
              </span>
            </div>

            {/* Timeline Steps Card */}
            <div style={{ background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)', borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>
                کد پیگیری: TRF-INT-99824291 (حواله حوزه یورو - Hans Mueller)
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, position: 'relative', paddingRight: 10 }}>
                {[
                  { stepNo: 1, label: 'ثبت اولیه درخواست حواله ارزی', time: '۱۴:۲۰ - امروز', done: true, current: false },
                  { stepNo: 2, label: 'تایید کارشناس صرافی لینو و تخصیص منابع', time: '۱۴:۲۵ - امروز', done: true, current: false },
                  { stepNo: 3, label: 'ارسال به شبکه بانکی بین‌المللی (SEPA Instant / SWIFT)', time: 'در حال انجام کارگزاری', done: false, current: true },
                  { stepNo: 4, label: 'تایید نهایی و نشست وجه در حساب مقصد', time: 'تخمین: تا ۲ ساعت دیگر', done: false, current: false },
                ].map((t, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <div style={{
                      width: 24, height: 24, borderRadius: 999,
                      background: t.done ? 'var(--lino-green)' : t.current ? 'var(--lino-blue)' : (dark ? 'var(--dark-border)' : 'var(--border-default)'),
                      color: t.done ? 'var(--lino-blue)' : '#fff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, flexShrink: 0
                    }}>
                      {t.done ? '✓' : t.stepNo}
                    </div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: t.current ? 700 : 600, color: t.current ? 'var(--lino-blue)' : fg, fontFamily: 'var(--font-fa)' }}>
                        {t.label} {t.current && '⏳ (در حال اجرا)'}
                      </div>
                      <div style={{ fontSize: 10, color: fgSec, fontFamily: 'var(--font-fa)', marginTop: 2 }}>{t.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: REMITTANCE HISTORY PAGE (صفحه سوابق درخواست‌ها) */}
      {activeTab === 'history' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>سوابق کلی درخواست‌های بین‌المللی</h2>
            <span style={{ fontSize: 11, color: fgSec }}>{historyLogs.length} درخواست ثبت شده</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {historyLogs.map(item => (
              <div
                key={item.id}
                style={{
                  background: cardBg, border: `1px solid ${border}`, borderRadius: 18, padding: 14,
                  display: 'flex', flexDirection: 'column', gap: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>{item.country}</span>
                  <span style={{ fontSize: 10.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>{item.date}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: 11.5, color: fgSec }}>دریافت کننده: <span style={{ fontWeight: 700, color: fg, fontFamily: 'var(--font-en)' }}>{item.to}</span></div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--lino-blue)', fontFamily: 'var(--font-en)' }}>{item.amount}</div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `1px solid ${border}`, paddingTop: 6, marginTop: 2 }}>
                  <span style={{ fontSize: 10, color: fgSec, fontFamily: 'var(--font-en)' }}>کد: {item.id}</span>
                  <span style={{
                    fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 6,
                    background: item.status === 'completed' ? (dark ? 'var(--dark-surface-page)' : 'var(--lino-green-soft)') : 'rgba(6,71,137,0.1)',
                    color: item.status === 'completed' ? (dark ? 'var(--lino-green)' : 'var(--lino-blue)') : 'var(--lino-blue)'
                  }}>
                    {item.statusLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
