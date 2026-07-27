import React, { useState } from 'react';
import { IconButton, Icon, Button, BottomSheet } from '../design-system/index.js';
import { wallets } from '../data.js';

const CCY_CONFIG = {
  IRR: { name: 'ریال ایران', symbol: 'تومان', flag: '🇮🇷', code: 'IRR' },
  USD: { name: 'دلار آمریکا', symbol: '$', flag: '🇺🇸', code: 'USD' },
  TRY: { name: 'لیر ترکیه', symbol: '₺', flag: '🇹🇷', code: 'TRY' },
  GOLD: { name: 'طلای آب‌شده (گرم)', symbol: 'گرم', flag: '🥇', code: 'GOLD' },
  SILVER: { name: 'نقره آب‌شده (گرم)', symbol: 'گرم', flag: '🥈', code: 'SILVER' },
};

// Exchange rates (1 unit of From = X units of To)
const FX_RATES = {
  IRR: { USD: 1 / 950000, TRY: 1 / 29500, GOLD: 1 / 72200000, SILVER: 1 / 874000, IRR: 1 },
  USD: { IRR: 950000, TRY: 32.2, GOLD: 1 / 76, SILVER: 1 / 0.92, USD: 1 },
  TRY: { IRR: 29500, USD: 1 / 32.2, GOLD: 1 / 2447.2, SILVER: 1 / 29.624, TRY: 1 },
  GOLD: { IRR: 72200000, USD: 76, TRY: 2447.2, SILVER: 76 / 0.92, GOLD: 1 },
  SILVER: { IRR: 874000, USD: 0.92, TRY: 29.624, GOLD: 0.92 / 76, SILVER: 1 },
};

export function CurrencyExchange({ dark, onBack }) {
  const [fromCcy, setFromCcy] = useState('IRR');
  const [toCcy, setToCcy] = useState('USD');
  const [amountInput, setAmountInput] = useState('10000000'); // Default 10M IRR
  const [agreed, setAgreed] = useState(true);
  const [confirmSheetOpen, setConfirmSheetOpen] = useState(false);
  const [swapSuccess, setSwapSuccess] = useState(false);
  const [txDetails, setTxDetails] = useState(null);

  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-soft)';
  const fg = dark ? '#FFFFFF' : '#000000';
  const fgSec = dark ? '#FFFFFF' : '#000000';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  const fromWallet = wallets.find(w => w.currency === fromCcy) || wallets[0];
  const toWallet = wallets.find(w => w.currency === toCcy) || wallets[1];

  const rate = FX_RATES[fromCcy]?.[toCcy] || 1;
  const numAmount = Number(amountInput.replace(/[^0-9.]/g, '')) || 0;

  // Commission fee is 0.5%
  const commissionRate = 0.005;
  const grossConverted = numAmount * rate;
  const commissionAmount = grossConverted * commissionRate;
  const netConverted = Math.max(0, grossConverted - commissionAmount);

  function handleSwapCurrencies() {
    const prevFrom = fromCcy;
    setFromCcy(toCcy);
    setToCcy(prevFrom);
  }

  function handleOpenConfirmation() {
    if (!numAmount || numAmount <= 0) return;
    setConfirmSheetOpen(true);
  }

  function handleFinalConfirmAndSwap() {
    setConfirmSheetOpen(false);

    const tx = {
      id: `SWAP-${Math.floor(100000 + Math.random() * 900000)}`,
      fromCcy,
      toCcy,
      fromAmount: `${numAmount.toLocaleString('en-US')} ${CCY_CONFIG[fromCcy].symbol}`,
      toAmount: `${netConverted < 1 ? netConverted.toFixed(4) : netConverted.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${CCY_CONFIG[toCcy].symbol}`,
      rateText: `۱ ${fromCcy} = ${rate < 1 ? rate.toFixed(6) : rate.toLocaleString('en-US')} ${toCcy}`,
      date: new Date().toLocaleDateString('fa-IR') + ' - ' + new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
    };

    setTxDetails(tx);
    setSwapSuccess(true);
  }

  function handleReset() {
    setSwapSuccess(false);
    setTxDetails(null);
    setConfirmSheetOpen(false);
    setAmountInput('10000000');
  }

  // Render Full Success Receipt View after Swap
  if (swapSuccess && txDetails) {
    return (
      <div data-name="exchange-success-screen" style={{ background: bg, minHeight: '100%', padding: '24px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <IconButton icon="chevron-right" dark={dark} onClick={handleReset} />
          <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>رسید معامله تبادل ارز</span>
        </div>

        <div style={{
          background: cardBg, borderRadius: 24, border: `1px solid ${border}`, padding: 24,
          display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16,
          boxShadow: '0 10px 30px rgba(0,0,0,0.04)', marginTop: 10
        }}>
          <div style={{
            width: 68, height: 68, borderRadius: 999, background: 'var(--lino-green)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(183,221,0,0.45)'
          }}>
            <Icon name="check" size={38} color="var(--lino-blue)" />
          </div>

          <div>
            <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: fg, fontFamily: 'var(--font-fa)' }}>
              تبدیل ارز با موفقیت انجام شد
            </h2>
            <span style={{ fontSize: 12, color: fgSec, fontFamily: 'var(--font-fa)', marginTop: 4, display: 'block' }}>
              مبلغ نهایی با موفقیت به کیف پول مقصد واریز گردید
            </span>
          </div>

          {/* Amount Badge Banner */}
          <div style={{
            background: dark ? 'rgba(6,71,137,0.3)' : 'var(--lino-blue-soft)', borderRadius: 18, padding: '16px 20px',
            width: '100%', boxSizing: 'border-box', display: 'flex', justifyContent: 'space-around', alignItems: 'center',
            border: `1px solid ${dark ? 'var(--lino-blue)' : 'var(--lino-blue-soft-2)'}`
          }}>
            <div>
              <div style={{ fontSize: 11, color: fgSec, fontFamily: 'var(--font-fa)' }}>پرداخت‌شده (مبدا):</div>
              <div style={{ fontSize: 15, fontWeight: 800, color: fg, fontFamily: 'var(--font-en)', marginTop: 2 }}>
                {txDetails.fromAmount}
              </div>
            </div>
            <Icon name="arrow-left" size={22} color="var(--lino-blue)" />
            <div>
              <div style={{ fontSize: 11, color: fgSec, fontFamily: 'var(--font-fa)' }}>دریافت‌شده (مقصد):</div>
              <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--status-success)', fontFamily: 'var(--font-en)', marginTop: 2 }}>
                {txDetails.toAmount}
              </div>
            </div>
          </div>

          {/* Transaction Summary Table */}
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, borderBottom: `1px solid ${border}`, paddingBottom: 8 }}>
              <span style={{ color: fgSec, fontFamily: 'var(--font-fa)' }}>کد پیگیری معامله:</span>
              <span style={{ fontWeight: 700, color: fg, fontFamily: 'var(--font-en)' }}>{txDetails.id}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, borderBottom: `1px solid ${border}`, paddingBottom: 8 }}>
              <span style={{ color: fgSec, fontFamily: 'var(--font-fa)' }}>تاریخ و زمان معامله:</span>
              <span style={{ fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>{txDetails.date}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, borderBottom: `1px solid ${border}`, paddingBottom: 8 }}>
              <span style={{ color: fgSec, fontFamily: 'var(--font-fa)' }}>نرخ لحظه‌ای اعمال شده:</span>
              <span style={{ fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>{txDetails.rateText}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, borderBottom: `1px solid ${border}`, paddingBottom: 8 }}>
              <span style={{ color: fgSec, fontFamily: 'var(--font-fa)' }}>کارمزد تبدیل (۰.۵٪):</span>
              <span style={{ fontWeight: 700, color: 'var(--status-success)', fontFamily: 'var(--font-fa)' }}>رایگان (سطح ۲)</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span style={{ color: fgSec, fontFamily: 'var(--font-fa)' }}>وضعیت تسویه:</span>
              <span style={{ fontWeight: 700, color: 'var(--status-success)', fontFamily: 'var(--font-fa)' }}>تسویه آنی و موفق</span>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', gap: 10 }}>
          <Button variant="primary" fullWidth onClick={handleReset}>
            تبدیل جدید
          </Button>
          <Button variant="secondary" fullWidth onClick={onBack}>
            بازگشت به خانه
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div data-name="currency-exchange-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20 }}>
      
      {/* Header Bar */}
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <div>
          <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>تبدیل و تبادل ارز</span>
        </div>
      </div>

      {/* Main Swap Card Box */}
      <div style={{
        background: cardBg, borderRadius: 24, border: `1px solid ${border}`, padding: 18,
        display: 'flex', flexDirection: 'column', gap: 14, boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
        position: 'relative'
      }}>
        
        {/* From Currency Block */}
        <div style={{
          background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)', borderRadius: 18, padding: 14,
          border: `1px solid ${border}`, display: 'flex', flexDirection: 'column', gap: 8
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: fgSec, fontFamily: 'var(--font-fa)' }}>از حساب (مبدا):</span>
            <span style={{ fontSize: 11, color: fgSec, fontFamily: 'var(--font-fa)' }}>
              موجود: {fromWallet.balance}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <select
              value={fromCcy}
              onChange={(e) => {
                const val = e.target.value;
                setFromCcy(val);
                if (val === toCcy) setToCcy(Object.keys(CCY_CONFIG).find(k => k !== val));
              }}
              style={{
                padding: '8px 12px', borderRadius: 12, border: `1px solid ${border}`,
                background: dark ? 'var(--dark-surface-card)' : '#FFFFFF', color: fg,
                fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 14, cursor: 'pointer', outline: 'none'
              }}
            >
              {Object.entries(CCY_CONFIG).map(([code, cfg]) => (
                <option key={code} value={code}>
                  {cfg.flag} {code} ({cfg.name})
                </option>
              ))}
            </select>

            <input
              type="text"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="0"
              dir="ltr"
              style={{
                flex: 1, padding: '8px 12px', borderRadius: 12, border: 'none', background: 'transparent',
                color: fg, fontFamily: 'var(--font-en)', fontWeight: 800, fontSize: 20, textAlign: 'right', outline: 'none'
              }}
            />
          </div>
        </div>

        {/* Floating Swap Button */}
        <div style={{ display: 'flex', justifyContent: 'center', margin: '-10px 0', zIndex: 3 }}>
          <button
            onClick={handleSwapCurrencies}
            aria-label="تعویض مبدا و مقصد"
            style={{
              width: 40, height: 40, borderRadius: 999, background: 'var(--lino-blue)', border: `3px solid ${cardBg}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(6,71,137,0.3)', transition: 'transform 200ms ease'
            }}
          >
            <Icon name="repeat" size={18} color="var(--lino-green)" />
          </button>
        </div>

        {/* To Currency Block */}
        <div style={{
          background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)', borderRadius: 18, padding: 14,
          border: `1px solid ${border}`, display: 'flex', flexDirection: 'column', gap: 8
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: fgSec, fontFamily: 'var(--font-fa)' }}>به حساب (مقصد):</span>
            <span style={{ fontSize: 11, color: fgSec, fontFamily: 'var(--font-fa)' }}>
              موجود فعلی: {toWallet.balance}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <select
              value={toCcy}
              onChange={(e) => {
                const val = e.target.value;
                setToCcy(val);
                if (val === fromCcy) setFromCcy(Object.keys(CCY_CONFIG).find(k => k !== val));
              }}
              style={{
                padding: '8px 12px', borderRadius: 12, border: `1px solid ${border}`,
                background: dark ? 'var(--dark-surface-card)' : '#FFFFFF', color: fg,
                fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 14, cursor: 'pointer', outline: 'none'
              }}
            >
              {Object.entries(CCY_CONFIG).map(([code, cfg]) => (
                <option key={code} value={code}>
                  {cfg.flag} {code} ({cfg.name})
                </option>
              ))}
            </select>

            <div style={{
              flex: 1, padding: '8px 12px', color: 'var(--status-success)',
              fontFamily: 'var(--font-en)', fontWeight: 800, fontSize: 20, textAlign: 'right'
            }}>
              {netConverted < 1 ? netConverted.toFixed(4) : netConverted.toLocaleString('en-US', { maximumFractionDigits: 2 })}
            </div>
          </div>
        </div>

      </div>

      {/* FX Rate & Commission Breakdown Card */}
      {numAmount > 0 && (
        <div style={{
          background: cardBg, borderRadius: 20, border: `1px solid ${border}`, padding: 16,
          display: 'flex', flexDirection: 'column', gap: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
        }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>
            جزئیات نرخ مبادله و کارمزد
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span style={{ color: fgSec, fontFamily: 'var(--font-fa)' }}>نرخ لحظه‌ای (FX Rate):</span>
              <span style={{ fontWeight: 700, color: fg, fontFamily: 'var(--font-en)' }}>
                1 {fromCcy} = {rate < 1 ? rate.toFixed(6) : rate.toLocaleString('en-US')} {toCcy}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span style={{ color: fgSec, fontFamily: 'var(--font-fa)' }}>کارمزد تبدیل (۰.۵٪):</span>
              <span style={{ fontWeight: 700, color: 'var(--status-success)', fontFamily: 'var(--font-fa)' }}>
                {commissionAmount < 1 ? commissionAmount.toFixed(4) : commissionAmount.toLocaleString('en-US', { maximumFractionDigits: 2 })} {toCcy}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, borderTop: `1px solid ${border}`, paddingTop: 8 }}>
              <span style={{ color: fgSec, fontFamily: 'var(--font-fa)', fontWeight: 600 }}>مبلغ دریافتی خالص:</span>
              <span style={{ fontWeight: 800, color: 'var(--lino-blue)', fontFamily: 'var(--font-en)', fontSize: 13 }}>
                {netConverted < 1 ? netConverted.toFixed(4) : netConverted.toLocaleString('en-US', { maximumFractionDigits: 2 })} {CCY_CONFIG[toCcy].symbol}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Agreement Checkbox */}
      <div
        onClick={() => setAgreed(a => !a)}
        style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', padding: '0 4px' }}
      >
        <div style={{
          width: 20, height: 20, borderRadius: 6, border: `2px solid ${agreed ? 'var(--lino-blue)' : border}`,
          background: agreed ? 'var(--lino-blue)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          {agreed && <Icon name="check" size={14} color="#FFFFFF" />}
        </div>
        <span style={{ fontSize: 11.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>
          با نرخ لحظه‌ای و قوانین تبدیل ارز موافقم.
        </span>
      </div>

      {/* Action Button: Opens Final Confirmation Step */}
      <div style={{ marginTop: 'auto' }}>
        <Button
          variant="primary"
          icon="repeat"
          fullWidth
          disabled={!numAmount || numAmount <= 0 || !agreed}
          onClick={handleOpenConfirmation}
        >
          ادامه و تایید نهایی تبادل ارز
        </Button>
      </div>

      {/* Final Confirmation BottomSheet Step */}
      <BottomSheet open={confirmSheetOpen} onClose={() => setConfirmSheetOpen(false)} dark={dark} title="تایید نهایی معامله تبادل ارز">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingBottom: 24 }}>
          
          <div style={{
            background: 'linear-gradient(135deg, var(--lino-blue) 0%, var(--lino-blue-2) 100%)',
            borderRadius: 18, padding: 16, color: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 10
          }}>
            <div style={{ fontSize: 12, opacity: 0.85, fontFamily: 'var(--font-fa)' }}>خلاصه معامله تبدیل ارز:</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 10, opacity: 0.7 }}>پرداخت از {CCY_CONFIG[fromCcy].name}</div>
                <div style={{ fontSize: 16, fontWeight: 800, fontFamily: 'var(--font-en)', marginTop: 2 }}>
                  {numAmount.toLocaleString('en-US')} {CCY_CONFIG[fromCcy].symbol}
                </div>
              </div>
              <Icon name="arrow-left" size={20} color="var(--lino-green)" />
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: 10, opacity: 0.7 }}>واریز به {CCY_CONFIG[toCcy].name}</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--lino-green)', fontFamily: 'var(--font-en)', marginTop: 2 }}>
                  {netConverted < 1 ? netConverted.toFixed(4) : netConverted.toLocaleString('en-US', { maximumFractionDigits: 2 })} {CCY_CONFIG[toCcy].symbol}
                </div>
              </div>
            </div>
          </div>

          <div style={{
            background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', borderRadius: 16, padding: 14,
            border: `1px solid ${border}`, display: 'flex', flexDirection: 'column', gap: 8
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span style={{ color: fgSec, fontFamily: 'var(--font-fa)' }}>نرخ لحظه‌ای:</span>
              <span style={{ fontWeight: 700, color: fg, fontFamily: 'var(--font-en)' }}>
                1 {fromCcy} = {rate < 1 ? rate.toFixed(6) : rate.toLocaleString('en-US')} {toCcy}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span style={{ color: fgSec, fontFamily: 'var(--font-fa)' }}>کارمزد تبدیل:</span>
              <span style={{ fontWeight: 700, color: 'var(--status-success)', fontFamily: 'var(--font-fa)' }}>رایگان (ویژه کاربر سطح ۲)</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span style={{ color: fgSec, fontFamily: 'var(--font-fa)' }}>زمان تسویه:</span>
              <span style={{ fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>آنی آنلاین</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 6 }}>
            <Button variant="primary" icon="check-circle" fullWidth onClick={handleFinalConfirmAndSwap}>
              تایید نهایی و انجام معامله
            </Button>
            <Button variant="secondary" fullWidth onClick={() => setConfirmSheetOpen(false)}>
              ویرایش / انصراف
            </Button>
          </div>

        </div>
      </BottomSheet>

    </div>
  );
}
