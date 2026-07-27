import React, { useState, useEffect } from 'react';
import { Icon, Button } from '../design-system/index.js';

export function SplashScreen({ dark, onLoginSuccess }) {
  const [step, setStep] = useState(1); // 1: Phone Input, 2: OTP Input
  const [phone, setPhone] = useState('09123456789');
  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(60);
  const [error, setError] = useState('');

  const bg = dark ? 'var(--dark-surface-page)' : '#F8FAFC';
  const fg = dark ? '#FFFFFF' : '#000000';
  const fgSec = dark ? '#FFFFFF' : '#000000';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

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
    setOtp('1234'); // Pre-fill test code
  }

  function handleVerifyOtp(statusOverride = 'VERIFIED') {
    setError('');
    if (step === 2 && otp !== '1234' && otp.length !== 4) {
      setError('کد تایید اشتباه است. (کد تست: ۱۲۳۴)');
      return;
    }
    onLoginSuccess({
      phone,
      kycStatus: statusOverride,
    });
  }

  return (
    <div data-name="splash-login-screen" style={{
      background: bg, minHeight: '100vh', padding: '32px 20px 40px', boxSizing: 'border-box',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24
    }}>
      
      {/* Top Demo Quick Login Bar */}
      <div style={{
        background: dark ? 'var(--dark-surface-card)' : '#FFFFFF', border: `1px dashed ${border}`,
        borderRadius: 14, padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <span style={{ fontSize: 10.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>🛠️ ورود سریع دمو:</span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            onClick={() => handleVerifyOtp('VERIFIED')}
            style={{
              padding: '4px 8px', borderRadius: 8, border: 'none', background: 'var(--lino-blue)',
              color: '#FFFFFF', fontSize: 10, fontWeight: 700, fontFamily: 'var(--font-fa)', cursor: 'pointer'
            }}
          >
            🟢 احراز شده (سطح ۲)
          </button>
          <button
            onClick={() => handleVerifyOtp('UNVERIFIED')}
            style={{
              padding: '4px 8px', borderRadius: 8, border: 'none', background: 'var(--status-gold)',
              color: '#000000', fontSize: 10, fontWeight: 700, fontFamily: 'var(--font-fa)', cursor: 'pointer'
            }}
          >
            🟡 احراز نشده (سطح ۱)
          </button>
        </div>
      </div>

      {/* Hero Branding Section */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16, marginTop: 10 }}>
        
        {/* Lino Logo Badge */}
        <div style={{
          width: 72, height: 72, borderRadius: 24, background: 'linear-gradient(135deg, var(--lino-blue) 0%, var(--lino-blue-2) 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 28px rgba(6,71,137,0.3)'
        }}>
          <span style={{ fontFamily: 'var(--font-en)', fontWeight: 900, fontSize: 36, color: 'var(--lino-green)' }}>L</span>
        </div>

        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900, color: fg, fontFamily: 'var(--font-fa)' }}>
            لینو <span style={{ color: 'var(--lino-blue)', fontFamily: 'var(--font-en)' }}>LINO</span>
          </h1>
          <p style={{ margin: '8px 0 0', fontSize: 12.5, color: fgSec, fontFamily: 'var(--font-fa)', lineHeight: 1.5 }}>
            پلتفرم یکپارچه خدمات مالی، کارت‌های ارزی و تبادلات بین‌المللی
          </p>
        </div>

        {/* Feature Badges */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginTop: 4 }}>
          <span style={{ fontSize: 10.5, background: 'var(--lino-blue-soft)', color: 'var(--lino-blue)', padding: '4px 10px', borderRadius: 8, fontWeight: 700, fontFamily: 'var(--font-fa)' }}>
            ⚡ کیف پول چند ارزی
          </span>
          <span style={{ fontSize: 10.5, background: 'var(--lino-green-soft)', color: 'var(--lino-blue)', padding: '4px 10px', borderRadius: 8, fontWeight: 700, fontFamily: 'var(--font-fa)' }}>
            💳 کارت اعتباری Liracard
          </span>
          <span style={{ fontSize: 10.5, background: 'var(--lino-blue-soft)', color: 'var(--lino-blue)', padding: '4px 10px', borderRadius: 8, fontWeight: 700, fontFamily: 'var(--font-fa)' }}>
            🔄 تبدیل آنی ارز
          </span>
        </div>

      </div>

      {/* Login & OTP Form Card */}
      <div style={{
        background: cardBg, borderRadius: 24, border: `1px solid ${border}`, padding: 22,
        display: 'flex', flexDirection: 'column', gap: 16, boxShadow: '0 4px 20px rgba(0,0,0,0.04)'
      }}>
        
        {step === 1 ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 40, height: 40, borderRadius: 14, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="smartphone" size={20} color="var(--lino-blue)" />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: fg, fontFamily: 'var(--font-fa)' }}>
                  ورود یا ثبت‌نام
                </h3>
                <span style={{ fontSize: 11, color: fgSec, fontFamily: 'var(--font-fa)' }}>
                  شماره همراه خود را جهت دریافت کد تایید وارد کنید
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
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
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 40, height: 40, borderRadius: 14, background: 'var(--lino-green-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="shield-check" size={20} color="var(--lino-blue)" />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: fg, fontFamily: 'var(--font-fa)' }}>
                  کد تایید را وارد کنید
                </h3>
                <span style={{ fontSize: 11, color: fgSec, fontFamily: 'var(--font-fa)' }}>
                  کد ارسال شده به <strong style={{ fontFamily: 'var(--font-en)' }}>{phone}</strong>
                </span>
              </div>
            </div>

            <div style={{
              background: 'var(--lino-green-soft)', border: '1px dashed var(--lino-green)', borderRadius: 10, padding: '6px 10px',
              fontSize: 10.5, fontWeight: 700, color: 'var(--lino-blue)', textAlign: 'center', fontFamily: 'var(--font-fa)'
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
                  width: '100%', boxSizing: 'border-box', padding: '12px', borderRadius: 14,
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
                تغییر شماره
              </button>
              <span>{timer > 0 ? `ارسال مجدد (${timer}s)` : 'ارسال مجدد کد'}</span>
            </div>

            <Button variant="primary" icon="check" fullWidth onClick={() => handleVerifyOtp('VERIFIED')}>
              تایید و ورود به لینو
            </Button>
          </>
        )}

      </div>

      {/* Footer Trust Bar */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 16, fontSize: 10.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>
        <span>🛡️ امن و رمزنگاری‌شده</span>
        <span>•</span>
        <span>⚡ پشتیبانی ۲۴ ساعته</span>
        <span>•</span>
        <span>🌐 لینو بین‌المللی</span>
      </div>

    </div>
  );
}
