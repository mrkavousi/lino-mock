import React, { useEffect, useState } from 'react';
import { Button, Icon } from '../design-system/index.js';
import { copyToClipboard } from '../utils/clipboard.js';
import { transactionsByCurrency } from '../data.js';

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

// Mock IBAN-lookup provider data — keyed by destination country, used to auto-fill the
// account holder name once a structurally valid IBAN is entered.
const MOCK_HOLDER_NAMES = {
  us: 'David Miller', eu: 'Hans Mueller', gb: 'James Wilson', tr: 'Mehmet Yilmaz',
  ae: 'Ahmed Al Farsi', ca: 'Liam Tremblay', au: 'Jack Anderson',
};

const FEE_TOMAN = 150000;
const USD_THRESHOLD = 5000;

function cleanIban(v) {
  return v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 34);
}
function groupIban(v) {
  return v.replace(/(.{4})(?=.)/g, '$1 ');
}
function ibanStructureValid(v) {
  return /^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$/.test(v);
}
function nowLabel() {
  return new Date().toLocaleString('fa-IR', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
}

export function Transfer({ dark, onReturnWallet }) {
  const [activeTab, setActiveTab] = useState('new_transfer'); // 'new_transfer' | 'tracking' | 'history'

  // New Transfer Form State
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);

  // IBAN Registration
  const [ibanDigits, setIbanDigits] = useState('');
  const [holderName, setHolderName] = useState('');
  const [fetchedHolderName, setFetchedHolderName] = useState('');
  const [bankName, setBankName] = useState('');
  const [swiftInput, setSwiftInput] = useState('');

  // Amount
  const [amountUSD, setAmountUSD] = useState('1000');
  const [selectedWallet, setSelectedWallet] = useState('IRR');

  // Additional verification (transfers above USD 5,000)
  const [passportNumber, setPassportNumber] = useState('');
  const [passportUploaded, setPassportUploaded] = useState(false);
  const [agreementSigned, setAgreementSigned] = useState(false);

  // Final confirmation
  const [purpose, setPurpose] = useState(PURPOSES[0]);
  const [notesInput, setNotesInput] = useState('');
  const [saveRecipient, setSaveRecipient] = useState(false);
  const [savedRecipients, setSavedRecipients] = useState([]);

  // Submitted Transfer State
  const [submittedTransfer, setSubmittedTransfer] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [shareCopied, setShareCopied] = useState(false);

  // Remittance Log (Tracking = pending, History = approved / rejected)
  const [historyLogs, setHistoryLogs] = useState([
    { id: 'TRF-INT-99824291', country: '🇪🇺 کشورهای حوزه یورو', to: 'Hans Mueller', iban: 'DE89 3704 0044 0532 0130 00', amount: '۱,۵۰۰ EUR', currency: 'EUR', fee: '۱۵۰,۰۰۰ تومان', total: '۱۵۴,۶۵۰,۰۰۰ تومان', date: 'امروز, ۱۴:۲۰', status: 'pending', statusLabel: 'در حال بررسی' },
    { id: 'TRF-INT-77102938', country: '🇺🇸 ایالات متحده آمریکا', to: 'David Miller', iban: 'US64 SVBK 2100 0009 1234 5678', amount: '$۲,۵۰۰ USD', currency: 'USD', fee: '۱۵۰,۰۰۰ تومان', total: '۲۳۷,۶۵۰,۰۰۰ تومان', date: 'دیروز, ۱۰:۱۵', status: 'approved', statusLabel: 'تایید شد' },
    { id: 'TRF-INT-44120982', country: '🇹🇷 ترکیه', to: 'Mehmet Yilmaz', iban: 'TR33 0006 1005 1978 6457 8413 26', amount: '۱۰,۰۰۰ TRY', currency: 'TRY', fee: '۱۵۰,۰۰۰ تومان', total: '۲۷,۶۵۰,۰۰۰ تومان', date: '۳ روز پیش', status: 'approved', statusLabel: 'تایید شد' },
    { id: 'TRF-INT-33012765', country: '🇦🇪 امارات متحده عربی', to: 'Ahmed Al Farsi', iban: 'AE07 0331 2345 6789 0123 456', amount: '۵۰۰ AED', currency: 'AED', fee: '۱۵۰,۰۰۰ تومان', total: '۱۳,۰۵۰,۰۰۰ تومان', date: '۵ روز پیش', status: 'rejected', statusLabel: 'رد شده' },
  ]);

  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-page)';
  const fg = dark ? '#FFFFFF' : '#000000';
  const fgSec = dark ? '#FFFFFF' : '#000000';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  const usdCountry = COUNTRIES.find(c => c.currency === 'USD');
  const parsedAmount = parseFloat(amountUSD || '0') || 0;
  const amountToman = parsedAmount * selectedCountry.rate;
  const usdEquivalent = amountToman / usdCountry.rate;
  const needsVerification = usdEquivalent > USD_THRESHOLD;
  const totalToman = amountToman + FEE_TOMAN;

  const flowSteps = needsVerification
    ? ['country', 'account', 'amount', 'verify', 'confirm']
    : ['country', 'account', 'amount', 'confirm'];
  const stepKey = flowSteps[Math.min(stepIndex, flowSteps.length - 1)];

  const ibanValid = ibanStructureValid(ibanDigits);
  const nameMismatch = !!fetchedHolderName && holderName.trim() !== '' && holderName.trim() !== fetchedHolderName;

  // Real-time IBAN validation + auto-fill of account holder name from provider data.
  useEffect(() => {
    if (ibanValid) {
      const mock = MOCK_HOLDER_NAMES[selectedCountry.id] || 'John Smith';
      setHolderName(current => (!current || current === fetchedHolderName ? mock : current));
      setFetchedHolderName(mock);
    } else {
      setFetchedHolderName('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ibanDigits, selectedCountry.id]);

  function back() { if (stepIndex === 0) return; setStepIndex(s => s - 1); }
  function next() { setStepIndex(s => s + 1); }

  function handleCopy(id, code) {
    copyToClipboard(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  }

  function selectSavedRecipient(r) {
    setSelectedCountry(COUNTRIES.find(c => c.id === r.country) || selectedCountry);
    setIbanDigits(r.iban);
    setHolderName(r.holderName);
    setFetchedHolderName(r.holderName);
    setBankName(r.bank || '');
    setSwiftInput(r.swift || '');
  }

  function handleFinalSubmit() {
    const refNo = `TRF-INT-${Math.floor(10000000 + Math.random() * 90000000)}`;
    const dateLabel = nowLabel();
    const groupedIban = groupIban(ibanDigits);

    const newRecord = {
      id: refNo,
      country: `${selectedCountry.flag} ${selectedCountry.name}`,
      to: holderName || 'حساب بین‌المللی',
      iban: groupedIban,
      amount: `${parsedAmount.toLocaleString('en-US')} ${selectedCountry.currency}`,
      currency: selectedCountry.currency,
      fee: `${FEE_TOMAN.toLocaleString('fa-IR')} تومان`,
      total: `${totalToman.toLocaleString('fa-IR')} تومان`,
      date: `امروز, ${dateLabel}`,
      status: 'pending',
      statusLabel: 'در حال بررسی',
      bank: bankName,
      swift: swiftInput,
      purpose,
      notes: notesInput,
    };

    setSubmittedTransfer(newRecord);
    setHistoryLogs(prev => [newRecord, ...prev]);

    if (saveRecipient) {
      setSavedRecipients(prev => [
        { iban: ibanDigits, holderName, bank: bankName, swift: swiftInput, country: selectedCountry.id },
        ...prev.filter(r => r.iban !== ibanDigits),
      ]);
    }

    // Every successful transfer appears in the paying wallet's transaction history.
    const txEntry = {
      icon: 'send',
      name: `حواله بین‌المللی - ${holderName || selectedCountry.name}`,
      date: `امروز, ${dateLabel}`,
      amount: `${totalToman.toLocaleString('en-US')} ${selectedWallet}`,
      negative: true,
      status: 'pending',
    };
    if (transactionsByCurrency[selectedWallet]) {
      transactionsByCurrency[selectedWallet].unshift(txEntry);
    }

    // Simulate bank-side approval: request moves out of Tracking and into Transfer History.
    setTimeout(() => {
      setHistoryLogs(prev => prev.map(item => (item.id === refNo ? { ...item, status: 'approved', statusLabel: 'تایید شد' } : item)));
      const walletTxs = transactionsByCurrency[selectedWallet];
      const tx = walletTxs && walletTxs.find(t => t === txEntry);
      if (tx) tx.status = 'done';
    }, 6000);
  }

  function handleDownloadReceipt() {
    if (!submittedTransfer) return;
    const lines = [
      'رسید انتقال بین‌المللی لینو',
      `کد پیگیری: ${submittedTransfer.id}`,
      `گیرنده: ${submittedTransfer.to}`,
      `شماره ایبان: ${submittedTransfer.iban}`,
      `کشور مقصد: ${submittedTransfer.country}`,
      `مبلغ: ${submittedTransfer.amount}`,
      `ارز: ${submittedTransfer.currency}`,
      `کارمزد: ${submittedTransfer.fee}`,
      `مبلغ کل: ${submittedTransfer.total}`,
      `تاریخ و ساعت: ${submittedTransfer.date}`,
      `وضعیت: ${submittedTransfer.statusLabel}`,
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Lino-Receipt-${submittedTransfer.id}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function handleShareReceipt() {
    if (!submittedTransfer) return;
    const text = [
      'رسید انتقال وجه لینو', `کد پیگیری: ${submittedTransfer.id}`, `گیرنده: ${submittedTransfer.to}`,
      `مبلغ کل: ${submittedTransfer.total}`, `وضعیت: ${submittedTransfer.statusLabel}`,
    ].join('\n');
    if (navigator.share) {
      try { await navigator.share({ title: 'رسید انتقال وجه لینو', text }); return; } catch { /* user cancelled */ }
    }
    copyToClipboard(text);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 1500);
  }

  function handleReturnWallet() {
    setSubmittedTransfer(null);
    setStepIndex(0);
    setIbanDigits(''); setHolderName(''); setFetchedHolderName(''); setBankName(''); setSwiftInput('');
    setPassportNumber(''); setPassportUploaded(false); setAgreementSigned(false);
    setSaveRecipient(false); setNotesInput(''); setPurpose(PURPOSES[0]);
    setActiveTab('new_transfer');
    if (onReturnWallet) onReturnWallet();
  }

  const pendingLogs = historyLogs.filter(item => item.status === 'pending');
  const resolvedLogs = historyLogs.filter(item => item.status !== 'pending');

  const stepLabels = { country: 'انتخاب کشور مقصد', account: 'ثبت مشخصات حساب مقصد (IBAN)', amount: 'تعیین مقدار و ارز', verify: 'احراز هویت تکمیلی', confirm: 'توضیحات و تایید نهایی' };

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
            {t.key === 'tracking' && pendingLogs.length > 0 && (
              <span style={{ background: 'var(--lino-green)', color: 'var(--lino-blue)', fontSize: 9, fontWeight: 800, borderRadius: 999, minWidth: 15, height: 15, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 3px' }}>
                {pendingLogs.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* TAB 1: NEW TRANSFER MULTI-STEP FLOW */}
      {activeTab === 'new_transfer' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Step Progress Indicator */}
          {!submittedTransfer && (
            <div style={{ background: cardBg, borderRadius: 16, padding: '12px 16px', border: `1px solid ${border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--lino-blue)', fontFamily: 'var(--font-fa)' }}>
                مرحله {stepIndex + 1} از {flowSteps.length}: {stepLabels[stepKey]}
              </span>
              <div style={{ display: 'flex', gap: 4 }}>
                {flowSteps.map((s, i) => (
                  <div
                    key={s}
                    style={{
                      width: i === stepIndex ? 20 : 8, height: 8, borderRadius: 999,
                      background: i <= stepIndex ? 'var(--lino-blue)' : (dark ? 'var(--dark-border)' : 'var(--border-default)'),
                      transition: 'all 200ms ease'
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* STEP: SELECT COUNTRY */}
          {!submittedTransfer && stepKey === 'country' && (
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
              <Button variant="primary" icon="arrow-left" fullWidth onClick={next} style={{ padding: '14px', marginTop: 8 }}>
                مرحله بعد: ثبت مشخصات حساب مقصد
              </Button>
            </div>
          )}

          {/* STEP: IBAN REGISTRATION */}
          {!submittedTransfer && stepKey === 'account' && (
            <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 20, padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 24 }}>{selectedCountry.flag}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>مشخصات حساب در {selectedCountry.name}</div>
                  <div style={{ fontSize: 10.5, color: fgSec, fontFamily: 'var(--font-en)' }}>{selectedCountry.currency} - {selectedCountry.network}</div>
                </div>
              </div>

              {savedRecipients.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: 11, fontWeight: 600, color: fgSec, fontFamily: 'var(--font-fa)' }}>گیرندگان ذخیره‌شده:</label>
                  <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
                    {savedRecipients.map(r => (
                      <button
                        key={r.iban}
                        onClick={() => selectSavedRecipient(r)}
                        style={{
                          flexShrink: 0, padding: '8px 12px', borderRadius: 999, border: `1.5px solid var(--lino-blue)`,
                          background: 'transparent', color: 'var(--lino-blue)', fontSize: 11, fontWeight: 700,
                          fontFamily: 'var(--font-en)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6
                        }}
                      >
                        <Icon name="bookmark" size={12} color="var(--lino-blue)" />
                        {r.holderName}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 11.5, fontWeight: 600, color: fg, fontFamily: 'var(--font-fa)' }}>شماره حساب بین‌المللی (IBAN):</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    value={groupIban(ibanDigits)}
                    onChange={(e) => setIbanDigits(cleanIban(e.target.value))}
                    placeholder="DE89 3704 0044 0532 0130 00"
                    dir="ltr"
                    style={{
                      width: '100%', boxSizing: 'border-box', padding: '12px 40px 12px 14px', borderRadius: 12,
                      border: `1.5px solid ${ibanDigits.length === 0 ? border : (ibanValid ? 'var(--status-success)' : 'var(--status-error)')}`,
                      background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
                      color: fg, fontSize: 13, fontFamily: 'var(--font-en)', outline: 'none', letterSpacing: 0.5
                    }}
                  />
                  {ibanDigits.length > 0 && (
                    <span style={{ position: 'absolute', left: 12, top: 12 }}>
                      <Icon name={ibanValid ? 'circle-check' : 'circle-x'} size={17} color={ibanValid ? 'var(--status-success)' : 'var(--status-error)'} />
                    </span>
                  )}
                </div>
                <div style={{ fontSize: 10, color: fgSec, fontFamily: 'var(--font-fa)' }}>
                  ساختار: کد کشور (۲ حرف) + رقم کنترلی (۲ رقم) + شماره حساب کامل
                  {ibanValid && (
                    <span style={{ color: 'var(--lino-blue)', fontWeight: 700 }}> — کد کشور: {ibanDigits.slice(0, 2)} • رقم کنترلی: {ibanDigits.slice(2, 4)}</span>
                  )}
                </div>
              </div>

              {ibanValid && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: 11.5, fontWeight: 600, color: fg, fontFamily: 'var(--font-fa)', display: 'flex', alignItems: 'center', gap: 6 }}>
                    نام صاحب حساب <Icon name="user-check" size={13} color="var(--lino-blue)" />
                    <span style={{ fontSize: 10, fontWeight: 500, color: fgSec }}>(استعلام خودکار — قابل ویرایش)</span>
                  </label>
                  <input
                    type="text"
                    value={holderName}
                    onChange={(e) => setHolderName(e.target.value)}
                    style={{
                      width: '100%', boxSizing: 'border-box', padding: '12px 14px', borderRadius: 12,
                      border: `1.5px solid ${nameMismatch ? 'var(--status-error)' : border}`,
                      background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
                      color: fg, fontSize: 13, fontFamily: 'var(--font-en)', outline: 'none'
                    }}
                  />
                  {nameMismatch && (
                    <span style={{ fontSize: 11, color: 'var(--status-error)', fontFamily: 'var(--font-fa)' }}>
                      شماره حساب یا نام صاحب حساب معتبر نیست.
                    </span>
                  )}
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: 11, fontWeight: 600, color: fg, fontFamily: 'var(--font-fa)' }}>نام بانک مقصد (اختیاری):</label>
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
                  <label style={{ fontSize: 11, fontWeight: 600, color: fg, fontFamily: 'var(--font-fa)' }}>کد SWIFT (اختیاری):</label>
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
                <Button variant="secondary" onClick={back} style={{ flex: 1 }}>بازگشت</Button>
                <Button variant="primary" disabled={!ibanValid || !holderName || nameMismatch} onClick={next} style={{ flex: 2 }}>مرحله بعد: تعیین مقدار</Button>
              </div>
            </div>
          )}

          {/* STEP: AMOUNT & SOURCE WALLET */}
          {!submittedTransfer && stepKey === 'amount' && (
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
                {needsVerification && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--status-gold-bg, rgba(234,179,8,0.12))', borderRadius: 10, padding: '8px 10px' }}>
                    <Icon name="shield-alert" size={14} color="var(--status-gold)" />
                    <span style={{ fontSize: 10.5, color: fg, fontFamily: 'var(--font-fa)' }}>
                      مبالغ بالای ۵,۰۰۰ دلار نیاز به مرحله احراز هویت تکمیلی (پاسپورت و امضای دیجیتال) دارند.
                    </span>
                  </div>
                )}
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
                <div style={{ borderTop: `1px solid ${border}`, paddingTop: 8, display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700, color: fg }}>
                  <span>معادل مبلغ انتقال:</span>
                  <span style={{ color: 'var(--lino-blue)' }}>{amountToman.toLocaleString('fa-IR')} تومان</span>
                </div>
                <div style={{ fontSize: 10, color: fgSec, fontFamily: 'var(--font-fa)' }}>کارمزد و مبلغ نهایی در مرحله تایید نمایش داده می‌شود.</div>
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <Button variant="secondary" onClick={back} style={{ flex: 1 }}>بازگشت</Button>
                <Button variant="primary" disabled={parsedAmount <= 0} onClick={next} style={{ flex: 2 }}>
                  مرحله بعد: {needsVerification ? 'احراز هویت تکمیلی' : 'توضیحات و تایید'}
                </Button>
              </div>
            </div>
          )}

          {/* STEP: ADDITIONAL VERIFICATION (transfers above USD 5,000) */}
          {!submittedTransfer && stepKey === 'verify' && (
            <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 20, padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon name="shield-alert" size={18} color="var(--lino-blue)" />
                <span style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>احراز هویت تکمیلی</span>
              </div>
              <p style={{ margin: 0, fontSize: 11, color: fgSec, fontFamily: 'var(--font-fa)', lineHeight: 1.8 }}>
                از آنجا که مبلغ این انتقال بیش از ۵,۰۰۰ دلار آمریکا است، تکمیل موارد زیر برای ثبت درخواست الزامی است.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 11.5, fontWeight: 600, color: fg, fontFamily: 'var(--font-fa)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Icon name="id-card" size={14} color="var(--lino-blue)" /> شماره پاسپورت:
                </label>
                <input
                  type="text"
                  value={passportNumber}
                  onChange={(e) => setPassportNumber(e.target.value)}
                  placeholder="مثلا: A12345678"
                  dir="ltr"
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '12px 14px', borderRadius: 12,
                    border: `1px solid ${border}`, background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
                    color: fg, fontSize: 13, fontFamily: 'var(--font-en)', outline: 'none'
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 11.5, fontWeight: 600, color: fg, fontFamily: 'var(--font-fa)' }}>تصویر پاسپورت:</label>
                <button
                  onClick={() => setPassportUploaded(true)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '14px',
                    borderRadius: 12, border: `1.5px dashed ${passportUploaded ? 'var(--status-success)' : border}`,
                    background: passportUploaded ? 'var(--status-success-bg)' : (dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)'),
                    color: passportUploaded ? 'var(--status-success)' : fgSec, cursor: 'pointer'
                  }}
                >
                  <Icon name={passportUploaded ? 'circle-check' : 'file-up'} size={16} color={passportUploaded ? 'var(--status-success)' : fgSec} />
                  <span style={{ fontSize: 12, fontWeight: 700, fontFamily: 'var(--font-fa)' }}>
                    {passportUploaded ? 'تصویر پاسپورت آپلود شد' : 'آپلود تصویر پاسپورت'}
                  </span>
                </button>
              </div>

              <div
                onClick={() => setAgreementSigned(s => !s)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: 14, borderRadius: 14, cursor: 'pointer',
                  border: `1.5px solid ${agreementSigned ? 'var(--lino-blue)' : border}`,
                  background: agreementSigned ? (dark ? 'var(--lino-blue-soft-2)' : 'var(--lino-blue-soft)') : 'transparent',
                }}
              >
                <div style={{
                  width: 34, height: 34, borderRadius: 10, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: agreementSigned ? 'var(--lino-blue)' : (dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)'),
                }}>
                  <Icon name="signature" size={16} color={agreementSigned ? '#FFFFFF' : 'var(--lino-blue)'} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>امضای دیجیتال توافقنامه</div>
                  <div style={{ fontSize: 10.5, color: fgSec, fontFamily: 'var(--font-fa)', marginTop: 2 }}>
                    با امضای دیجیتال، صحت اطلاعات فوق را تایید می‌کنم.
                  </div>
                </div>
                <Icon name={agreementSigned ? 'circle-check' : 'circle'} size={20} color={agreementSigned ? 'var(--lino-blue)' : fgSec} />
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <Button variant="secondary" onClick={back} style={{ flex: 1 }}>بازگشت</Button>
                <Button variant="primary" disabled={!passportNumber || !passportUploaded || !agreementSigned} onClick={next} style={{ flex: 2 }}>
                  مرحله بعد: توضیحات و تایید
                </Button>
              </div>
            </div>
          )}

          {/* STEP: PURPOSE, NOTES & FINAL CONFIRMATION */}
          {!submittedTransfer && stepKey === 'confirm' && (
            <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 20, padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>بابت و توضیحات حواله ارزی:</span>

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

              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input type="checkbox" checked={saveRecipient} onChange={(e) => setSaveRecipient(e.target.checked)} style={{ width: 16, height: 16, accentColor: 'var(--lino-blue)' }} />
                <Icon name="bookmark" size={14} color="var(--lino-blue)" />
                <span style={{ fontSize: 11.5, color: fg, fontFamily: 'var(--font-fa)' }}>این گیرنده را برای انتقال‌های بعدی ذخیره کن</span>
              </label>

              {/* Final Confirmation Summary */}
              <div style={{ background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)', borderRadius: 16, padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)', marginBottom: 2 }}>خلاصه نهایی سفارش حواله بین‌المللی:</div>
                {[
                  ['نام گیرنده', holderName],
                  ['شماره ایبان', groupIban(ibanDigits)],
                  ['کشور مقصد', `${selectedCountry.flag} ${selectedCountry.name}`],
                  ['مبلغ', `${parsedAmount.toLocaleString('en-US')} ${selectedCountry.currency}`],
                  ['کارمزد', `${FEE_TOMAN.toLocaleString('fa-IR')} تومان`],
                  ['مبلغ کل', `${totalToman.toLocaleString('fa-IR')} تومان`],
                  ['تاریخ', `امروز, ${nowLabel()}`],
                ].map(([label, value]) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
                    <span style={{ color: fgSec, fontFamily: 'var(--font-fa)' }}>{label}:</span>
                    <span style={{ fontWeight: 700, color: fg, fontFamily: 'var(--font-en)', direction: 'ltr' }}>{value}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <Button variant="secondary" onClick={back} style={{ flex: 1 }}>بازگشت</Button>
                <Button variant="primary" icon="send" onClick={handleFinalSubmit} style={{ flex: 2 }}>ثبت نهایی درخواست انتقال</Button>
              </div>
            </div>
          )}

          {/* SUCCESS RECEIPT SCREEN */}
          {submittedTransfer && (
            <div style={{ background: cardBg, border: `2px solid var(--lino-green)`, borderRadius: 24, padding: 20, display: 'flex', flexDirection: 'column', gap: 16, textAlign: 'center' }}>
              <div style={{ width: 64, height: 64, borderRadius: 999, background: 'var(--lino-green)', color: 'var(--lino-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
                <Icon name="circle-check" size={36} color="var(--lino-blue)" />
              </div>

              <div>
                <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: fg, fontFamily: 'var(--font-fa)' }}>درخواست با موفقیت ثبت شد 🎉</h2>
                <p style={{ margin: '4px 0 0', fontSize: 11.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>درخواست انتقال ارزی شما در شبکه صرافی بین‌المللی لینو ثبت شد</p>
              </div>

              {/* Tracking Code Box */}
              <div style={{ background: dark ? 'rgba(183,221,0,0.1)' : 'var(--lino-green-soft)', border: '1px solid rgba(183,221,0,0.5)', borderRadius: 16, padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 10, color: fgSec, fontFamily: 'var(--font-fa)' }}>کد پیگیری (Tracking ID):</div>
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
                {[
                  ['گیرنده', submittedTransfer.to],
                  ['شماره ایبان', submittedTransfer.iban],
                  ['مبلغ', submittedTransfer.amount],
                  ['ارز', submittedTransfer.currency],
                  ['کارمزد', submittedTransfer.fee],
                  ['مبلغ کل', submittedTransfer.total],
                  ['تاریخ و ساعت', submittedTransfer.date],
                ].map(([label, value]) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                    <span style={{ color: fgSec }}>{label}:</span>
                    <span style={{ fontWeight: 700, color: fg, fontFamily: 'var(--font-en)', direction: 'ltr' }}>{value}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                  <span style={{ color: fgSec }}>وضعیت درخواست:</span>
                  <span style={{ fontWeight: 700, color: 'var(--lino-blue)' }}>{submittedTransfer.statusLabel}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                <Button variant="primary" size="sm" icon="download" onClick={handleDownloadReceipt} style={{ flex: 1 }}>
                  دانلود رسید
                </Button>
                <Button variant="secondary" size="sm" icon="wallet" onClick={handleReturnWallet} style={{ flex: 1 }}>
                  بازگشت به کیف پول
                </Button>
              </div>
              <button
                onClick={handleShareReceipt}
                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, fontFamily: 'var(--font-fa)', fontSize: 11.5, color: 'var(--lino-blue)', padding: 6, margin: '0 auto' }}
              >
                <Icon name="share-2" size={13} color="var(--lino-blue)" />
                {shareCopied ? 'متن رسید کپی شد' : 'اشتراک‌گذاری رسید'}
              </button>
            </div>
          )}

        </div>
      )}

      {/* TAB 2: LIVE REMITTANCE TRACKING PAGE (صفحه پیگیری درخواست) */}
      {activeTab === 'tracking' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {pendingLogs.length === 0 ? (
            <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 20, padding: 28, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <Icon name="activity" size={26} color={fgSec} />
              <span style={{ fontSize: 12, color: fgSec, fontFamily: 'var(--font-fa)' }}>در حال حاضر درخواستی در وضعیت «در حال بررسی» ندارید.</span>
            </div>
          ) : pendingLogs.map(item => (
            <div key={item.id} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 20, padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>{item.country} — {item.to}</div>
                  <div style={{ fontSize: 10.5, color: fgSec, fontFamily: 'var(--font-en)', marginTop: 2 }}>{item.id}</div>
                </div>
                <span style={{ fontSize: 10, background: 'rgba(6,71,137,0.1)', color: 'var(--lino-blue)', padding: '3px 9px', borderRadius: 8, fontWeight: 700, fontFamily: 'var(--font-fa)' }}>
                  {item.statusLabel} ⏳
                </span>
              </div>

              <div style={{ background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)', borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { label: 'ثبت اولیه درخواست حواله ارزی', time: item.date, done: true, current: false },
                  { label: 'بررسی توسط کارشناس صرافی لینو', time: 'در حال انجام', done: false, current: true },
                  { label: 'تایید نهایی و نشست وجه در حساب مقصد', time: 'در انتظار تایید', done: false, current: false },
                ].map((t, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <div style={{
                      width: 24, height: 24, borderRadius: 999,
                      background: t.done ? 'var(--lino-green)' : t.current ? 'var(--lino-blue)' : (dark ? 'var(--dark-border)' : 'var(--border-default)'),
                      color: t.done ? 'var(--lino-blue)' : '#fff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, flexShrink: 0
                    }}>
                      {t.done ? '✓' : idx + 1}
                    </div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: t.current ? 700 : 600, color: t.current ? 'var(--lino-blue)' : fg, fontFamily: 'var(--font-fa)' }}>
                        {t.label} {t.current && '⏳'}
                      </div>
                      <div style={{ fontSize: 10, color: fgSec, fontFamily: 'var(--font-fa)', marginTop: 2 }}>{t.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: REMITTANCE HISTORY PAGE (صفحه سوابق درخواست‌ها) */}
      {activeTab === 'history' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>سوابق کلی درخواست‌های بین‌المللی</h2>
            <span style={{ fontSize: 11, color: fgSec }}>{resolvedLogs.length} درخواست</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {resolvedLogs.map(item => (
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
                    background: item.status === 'approved' ? (dark ? 'var(--dark-surface-page)' : 'var(--lino-green-soft)') : 'var(--status-error-bg)',
                    color: item.status === 'approved' ? (dark ? 'var(--lino-green)' : 'var(--lino-blue)') : 'var(--status-error)'
                  }}>
                    {item.statusLabel} {item.status === 'approved' ? '✅' : '❌'}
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
