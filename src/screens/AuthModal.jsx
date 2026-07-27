import React, { useState, useEffect } from 'react';
import { IconButton, Icon, Button, BottomSheet } from '../design-system/index.js';

export function AuthModal({ open, onClose, dark, onLoginSuccess }) {
  const [step, setStep] = useState(1); // 1: Phone Input, 2: OTP Input, 3: KYC Input
  const [phone, setPhone] = useState('09123456789');
  const [otp, setOtp] = useState('');
  const [nationalCode, setNationalCode] = useState('');
  const [timer, setTimer] = useState(60);
  const [error, setError] = useState('');

  const bg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';
  const fg = dark ? '#FFFFFF' : '#000000';
  const fgSec = dark ? '#FFFFFF' : '#000000';

  useEffect(() => {
    let interval;
    if (step === 2 && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  function handleSendOtp() {
    setError('');
    const cleanPhone = phone.trim();
    if (!/^09\d{9}$/.test(cleanPhone)) {
      setError('لطفاً شماره موبایل ۱۱ رقمی معتبر ایران را وارد کنید (مثال: 09123456789)');
      return;
    }
    setStep(2);
    setTimer(60);
    setOtp('1234'); // Pre-fill test code for convenience
  }

  function handleVerifyOtp() {
    setError('');
    if (otp !== '1234' && otp.length !== 4) {
      setError('کد تایید اشتباه است. (کد تست: ۱۲۳۴)');
      return;
    }
    // Proceed to KYC step or complete login
    setStep(3);
  }

  function handleCompleteKyc(isVerified) {
    if (onLoginSuccess) {
      onLoginSuccess({
        phone,
        nationalCode: isVerified ? (nationalCode || '0012345678') : '',
        kycStatus: isVerified ? 'VERIFIED' : 'UNVERIFIED',
      });
    }
    handleClose();
  }

  function handleClose() {
    setStep(1);
    setError('');
    onClose();
  }

  return (
    <BottomSheet open={open} onClose={handleClose} dark={dark} title={step === 3 ? 'احراز هویت لینو (KYC)' : 'ورود / ثبت‌نام به لینو'}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingBottom: 20 }}>
        
        {/* Step 1: Iranian Phone Number Input */}
        {step === 1 && (
          <>
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: 56, height: 56, borderRadius: 18, background: 'var(--lino-blue-soft)', margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="smartphone" size={28} color="var(--lino-blue)" />
              </div>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: fg, fontFamily: 'var(--font-fa)' }}>
                شماره موبایل خود را وارد کنید
              </h3>
              <p style={{ margin: '6px 0 0', fontSize: 11.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>
                کد تایید ورود از طریق پیامک برای شماره همراه شما ارسال می‌شود.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: fgSec, fontFamily: 'var(--font-fa)' }}>
                شماره همراه ایران:
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="tel"
                  maxLength={11}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                  placeholder="09123456789"
                  dir="ltr"
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '14px 16px', borderRadius: 14,
                    border: `1px solid ${error ? 'var(--status-error)' : border}`, background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
                    color: fg, fontSize: 16, fontWeight: 700, fontFamily: 'var(--font-en)', outline: 'none', letterSpacing: 1
                  }}
                />
                <span style={{ position: 'absolute', right: 14, top: 14, fontSize: 14, pointerEvents: 'none' }}>🇮🇷</span>
              </div>
              {error && <span style={{ fontSize: 11, color: 'var(--status-error)', fontFamily: 'var(--font-fa)' }}>{error}</span>}
            </div>

            <Button variant="primary" icon="send" fullWidth onClick={handleSendOtp}>
              ارسال کد تایید پیامکی
            </Button>
          </>
        )}

        {/* Step 2: OTP Verification Code */}
        {step === 2 && (
          <>
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: 56, height: 56, borderRadius: 18, background: 'var(--lino-green-soft)', margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="shield-check" size={28} color="var(--lino-blue)" />
              </div>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: fg, fontFamily: 'var(--font-fa)' }}>
                کد تایید را وارد کنید
              </h3>
              <p style={{ margin: '6px 0 0', fontSize: 11.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>
                کد تایید ۴ رقمی ارسال‌شده به شماره <strong style={{ fontFamily: 'var(--font-en)', color: fg }}>{phone}</strong>
              </p>
            </div>

            {/* Test Helper Banner */}
            <div style={{
              background: 'var(--lino-green-soft)', border: '1px dashed var(--lino-green)', borderRadius: 12, padding: '8px 12px',
              fontSize: 11, fontWeight: 700, color: 'var(--lino-blue)', textAlign: 'center', fontFamily: 'var(--font-fa)'
            }}>
              💡 کد تست ورود: <span style={{ fontFamily: 'var(--font-en)', fontSize: 13, letterSpacing: 2 }}>1234</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <input
                type="text"
                maxLength={4}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="1234"
                dir="ltr"
                style={{
                  width: '100%', boxSizing: 'border-box', padding: '14px', borderRadius: 14,
                  border: `1px solid ${error ? 'var(--status-error)' : border}`, background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
                  color: fg, fontSize: 22, fontWeight: 800, fontFamily: 'var(--font-en)', textAlign: 'center', outline: 'none', letterSpacing: 8
                }}
              />
              {error && <span style={{ fontSize: 11, color: 'var(--status-error)', textAlign: 'center', fontFamily: 'var(--font-fa)' }}>{error}</span>}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: fgSec }}>
              <button
                onClick={() => setStep(1)}
                style={{ background: 'none', border: 'none', color: 'var(--lino-blue)', fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font-fa)' }}
              >
                ویرایش شماره موبایل
              </button>
              <span>{timer > 0 ? `ارسال مجدد (${timer} ثانیه)` : 'ارسال مجدد کد'}</span>
            </div>

            <Button variant="primary" icon="check" fullWidth onClick={handleVerifyOtp}>
              تایید و ورود به برنامه
            </Button>
          </>
        )}

        {/* Step 3: Quick KYC Activation */}
        {step === 3 && (
          <>
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: 56, height: 56, borderRadius: 18, background: 'var(--lino-blue-soft)', margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="user-check" size={28} color="var(--lino-blue)" />
              </div>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: fg, fontFamily: 'var(--font-fa)' }}>
                احراز هویت هوشمند لینو (KYC)
              </h3>
              <p style={{ margin: '6px 0 0', fontSize: 11.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>
                جهت فعال‌سازی کیف پول، کارت‌ها و تراکنش‌های مالی، کد ملی خود را وارد کنید.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div>
                <label style={{ fontSize: 11, fontWeight: 600, color: fgSec, fontFamily: 'var(--font-fa)' }}>
                  کد ملی ۱۰ رقمی:
                </label>
                <input
                  type="text"
                  maxLength={10}
                  value={nationalCode}
                  onChange={(e) => setNationalCode(e.target.value.replace(/[^0-9]/g, ''))}
                  placeholder="0012345678"
                  dir="ltr"
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '12px 14px', borderRadius: 14,
                    border: `1px solid ${border}`, background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
                    color: fg, fontSize: 15, fontWeight: 700, fontFamily: 'var(--font-en)', outline: 'none', letterSpacing: 2
                  }}
                />
              </div>

              <div style={{
                background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)', borderRadius: 12, padding: 10,
                fontSize: 10.5, color: fgSec, display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-fa)'
              }}>
                <Icon name="shield-check" size={14} color="var(--status-success)" />
                احراز هویت به صورت خودکار با شاهکار انجام می‌شود.
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
              <Button variant="primary" icon="shield-check" fullWidth onClick={() => handleCompleteKyc(true)}>
                تکمیل احراز هویت و فعال‌سازی کامل
              </Button>
              <Button variant="secondary" fullWidth onClick={() => handleCompleteKyc(false)}>
                ادامه بدون احراز هویت (حساب محدود)
              </Button>
            </div>
          </>
        )}

      </div>
    </BottomSheet>
  );
}
