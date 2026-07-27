import React, { useState } from 'react';
import { IconButton, Icon } from '../design-system/index.js';
import heroImg from '../assets/international_hero.jpg';

export const CURRENCY_TRANSFER_RATES = {
  USD: { label: 'دلار آمریکا', symbol: '$', rate: 950000, change: '+0.8%' },
  EUR: { label: 'یورو اروپا', symbol: '€', rate: 1030000, change: '+0.5%' },
  GBP: { label: 'پوند انگلیس', symbol: '£', rate: 1190000, change: '+1.2%' },
  AED: { label: 'درهم امارات', symbol: 'د.إ', rate: 258000, change: '+0.3%' },
  TRY: { label: 'لیر ترکیه', symbol: '₺', rate: 29500, change: '-0.4%' },
};

const CATEGORIES = [
  { key: 'all', label: 'همه خدمات' },
  { key: 'ai', label: 'هوش مصنوعی' },
  { key: 'gift', label: 'گیفت کارت' },
  { key: 'esim', label: 'سیم‌کارت E-Sim' },
  { key: 'transfer', label: 'انتقال ارز' },
  { key: 'streaming', label: 'استریم و فیلم' },
];

export function International({ dark, onOpenFlow }) {
  const [activeTab, setActiveTab] = useState('all');

  const bg = dark ? 'var(--dark-surface-page)' : '#F8FAFC';
  const fg = dark ? '#FFFFFF' : '#000000';
  const fgSec = dark ? '#FFFFFF' : '#000000';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  function handleOpenFlow(key, preset) {
    if (onOpenFlow) onOpenFlow(key, preset);
  }

  const showAI = activeTab === 'all' || activeTab === 'ai';
  const showGift = activeTab === 'all' || activeTab === 'gift';
  const showEsim = activeTab === 'all' || activeTab === 'esim';
  const showTransfer = activeTab === 'all' || activeTab === 'transfer';
  const showStreaming = activeTab === 'all' || activeTab === 'streaming';

  return (
    <div data-name="international-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20 }}>
      
      {/* Header Bar */}
      <div data-name="header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <IconButton icon="chevron-right" dark={dark} />
          <div>
            <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>خدمات بین‌المللی</span>
          </div>
        </div>
        <span style={{
          background: 'var(--lino-green)', color: 'var(--lino-blue)',
          fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 10, padding: '4px 10px', borderRadius: 999,
          boxShadow: '0 2px 8px rgba(183,221,0,0.25)'
        }}>
          ویژه کاربران لینو
        </span>
      </div>

      {/* Hero Marketing Banner with Generated Photo */}
      <div data-name="international-hero-card" style={{
        position: 'relative', borderRadius: 24, overflow: 'hidden', minHeight: 200,
        boxShadow: 'var(--shadow-card)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end'
      }}>
        {/* Photo Background */}
        <img
          src={heroImg}
          alt="International Services"
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover',
            filter: dark ? 'brightness(0.65) contrast(1.1)' : 'brightness(0.8) contrast(1.05)'
          }}
        />

        {/* Gradient Overlay using Lino Brand Colors */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(6,71,137,0.2) 0%, rgba(4,48,87,0.94) 100%)'
        }} />

        {/* Hero Content */}
        <div style={{ position: 'relative', zIndex: 2, padding: '20px 18px 18px', color: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '4px 10px', borderRadius: 999, width: 'fit-content' }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--lino-green)' }} />
            <span style={{ fontSize: 11, fontWeight: 600, fontFamily: 'var(--font-fa)', color: '#FFFFFF' }}>ارتباط بی‌مرز جهانی</span>
          </div>

          <div>
            <h1 style={{ margin: 0, fontSize: 19, fontWeight: 800, fontFamily: 'var(--font-fa)', lineHeight: 1.3 }}>
              دسترسی آسان و مستقیم به خدمات مالی و دیجیتال جهان
            </h1>
            <p style={{ margin: '6px 0 0', fontSize: 11.5, opacity: 0.9, lineHeight: 1.5, fontFamily: 'var(--font-fa)' }}>
              خرید بی‌واسطه گیفت کارت، اکانت هوش مصنوعی، سیم‌کارت بین‌المللی و حواله ارزی آنی.
            </p>
          </div>

          {/* Quick Stats Badges */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
            <span style={{ fontSize: 10, background: 'rgba(255,255,255,0.18)', padding: '3px 9px', borderRadius: 8, backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', gap: 4 }}>
              ⚡ تحویل آنلاین فوری
            </span>
            <span style={{ fontSize: 10, background: 'rgba(255,255,255,0.18)', padding: '3px 9px', borderRadius: 8, backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', gap: 4 }}>
              🛡️ تضمین اصالت و کارمزد کم
            </span>
            <span style={{ fontSize: 10, background: 'rgba(255,255,255,0.18)', padding: '3px 9px', borderRadius: 8, backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', gap: 4 }}>
              🌐 ۵۰+ کشور پشتیبانی شده
            </span>
          </div>
        </div>
      </div>

      {/* Category Pills Bar */}
      <div data-name="category-pills-scroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4, scrollbarWidth: 'none' }}>
        {CATEGORIES.map((c) => {
          const active = activeTab === c.key;
          return (
            <button
              key={c.key}
              onClick={() => setActiveTab(c.key)}
              style={{
                padding: '8px 14px', borderRadius: 12, border: `1px solid ${active ? 'var(--lino-blue)' : border}`,
                background: active ? 'var(--lino-blue)' : cardBg,
                color: active ? '#FFFFFF' : fgSec,
                fontWeight: active ? 700 : 500, fontSize: 12, fontFamily: 'var(--font-fa)',
                cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 200ms ease', flexShrink: 0
              }}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      {/* Bento Grid Section - Strict Design System Colors */}
      <div data-name="bento-grid-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
        
        {/* Bento Tile 1: AI Subscriptions - Lino Blue Hero (Span 2) */}
        {showAI && (
          <div
            data-name="bento-tile-ai"
            onClick={() => handleOpenFlow('aiSubscriptions')}
            style={{
              gridColumn: 'span 2', minHeight: 140, borderRadius: 22, padding: 18, cursor: 'pointer',
              background: 'linear-gradient(135deg, var(--lino-blue) 0%, var(--lino-blue-2) 100%)', color: '#FFFFFF',
              position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              boxShadow: 'var(--shadow-card)'
            }}
          >
            <div style={{ position: 'absolute', top: -20, left: -20, width: 120, height: 120, borderRadius: 999, background: 'var(--lino-green)', opacity: 0.15, filter: 'blur(30px)' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 40, height: 40, borderRadius: 14, background: 'rgba(255,255,255,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="sparkles" size={22} color="var(--lino-green)" />
                </div>
                <div>
                  <span style={{ fontSize: 10, background: 'var(--lino-green)', color: 'var(--lino-blue)', fontWeight: 800, padding: '2px 8px', borderRadius: 999, fontFamily: 'var(--font-fa)' }}>
                    محبوب‌ترین
                  </span>
                  <h3 style={{ margin: '4px 0 0', fontSize: 16, fontWeight: 700, fontFamily: 'var(--font-fa)' }}>اشتراک هوش مصنوعی</h3>
                </div>
              </div>
              <span style={{ fontSize: 11, background: 'rgba(255,255,255,0.15)', padding: '4px 10px', borderRadius: 10 }}>ChatGPT & Claude</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 12 }}>
              <div>
                <p style={{ margin: 0, fontSize: 11.5, opacity: 0.85, fontFamily: 'var(--font-fa)' }}>
                  خرید اکانت‌های ChatGPT Plus، Claude Pro، Midjourney و Copilot
                </p>
                <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                  <span style={{ fontSize: 9.5, background: 'rgba(255,255,255,0.12)', padding: '2px 7px', borderRadius: 6 }}>پرداخت ریالی</span>
                  <span style={{ fontSize: 9.5, background: 'rgba(255,255,255,0.12)', padding: '2px 7px', borderRadius: 6 }}>تحویل آنی</span>
                </div>
              </div>
              <button style={{
                background: 'var(--lino-green)', color: 'var(--lino-blue)', border: 'none', borderRadius: 12,
                padding: '8px 14px', fontSize: 11, fontWeight: 700, fontFamily: 'var(--font-fa)', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0
              }}>
                سفارش <Icon name="arrow-left" size={13} color="var(--lino-blue)" />
              </button>
            </div>
          </div>
        )}

        {/* Bento Tile 2: Gift Cards (Span 1) */}
        {showGift && (
          <div
            data-name="bento-tile-gift"
            onClick={() => handleOpenFlow('giftCards')}
            style={{
              borderRadius: 22, padding: 16, cursor: 'pointer', background: cardBg,
              border: `1px solid ${border}`, borderTop: '3.5px solid var(--lino-green)',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              minHeight: 145, boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: 'var(--lino-green-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="gift" size={20} color="var(--lino-blue)" />
              </div>
              <span style={{ fontSize: 9.5, background: 'var(--lino-green)', color: 'var(--lino-blue)', padding: '2px 7px', borderRadius: 6, fontWeight: 700, fontFamily: 'var(--font-fa)' }}>
                گیفت کارت
              </span>
            </div>

            <div>
              <h4 style={{ margin: '10px 0 2px', fontSize: 14, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>گیفت کارت دیجیتال</h4>
              <p style={{ margin: 0, fontSize: 10.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>
                Steam, PlayStation, Apple, Spotify
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
              <span style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--lino-blue)', fontFamily: 'var(--font-fa)' }}>خرید آنلاین</span>
              <Icon name="chevron-left" size={14} color="var(--lino-blue)" />
            </div>
          </div>
        )}

        {/* Bento Tile 3: E-SIM Travel (Span 1) */}
        {showEsim && (
          <div
            data-name="bento-tile-esim"
            onClick={() => handleOpenFlow('esim')}
            style={{
              borderRadius: 22, padding: 16, cursor: 'pointer', background: cardBg,
              border: `1px solid ${border}`, borderTop: '3.5px solid var(--lino-blue)',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              minHeight: 145, boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="wifi" size={20} color="var(--lino-blue)" />
              </div>
              <span style={{ fontSize: 9.5, background: 'var(--lino-blue-soft-2)', color: 'var(--lino-blue)', padding: '2px 7px', borderRadius: 6, fontWeight: 700, fontFamily: 'var(--font-fa)' }}>
                E-SIM
              </span>
            </div>

            <div>
              <h4 style={{ margin: '10px 0 2px', fontSize: 14, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>سیم‌کارت E-SIM</h4>
              <p style={{ margin: 0, fontSize: 10.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>
                آمریکا، اروپا، ترکیه، امارات
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
              <span style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--lino-blue)', fontFamily: 'var(--font-fa)' }}>QR Code آنی</span>
              <Icon name="chevron-left" size={14} color="var(--lino-blue)" />
            </div>
          </div>
        )}

        {/* Bento Tile 4: Currency Transfer Rates Ticker (Span 2) */}
        {showTransfer && (
          <div
            data-name="bento-tile-transfer"
            style={{
              gridColumn: 'span 2', borderRadius: 22, padding: 18, background: cardBg,
              border: `1px solid ${border}`, display: 'flex', flexDirection: 'column', gap: 12,
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 12, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="send" size={18} color="var(--lino-blue)" />
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: 14.5, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>انتقال ارز و حواله بین‌المللی</h4>
                  <span style={{ fontSize: 10.5, color: fgSec }}>نرخ زنده ارزها با تضمین تسویه</span>
                </div>
              </div>
              <button
                onClick={() => handleOpenFlow('currencyTransfer')}
                style={{ background: 'none', border: 'none', color: 'var(--lino-blue)', fontWeight: 700, fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 2, fontFamily: 'var(--font-fa)' }}
              >
                ارسال حواله <Icon name="chevron-left" size={14} color="var(--lino-blue)" />
              </button>
            </div>

            {/* Currency Rates Ticker */}
            <div style={{ display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none', paddingBottom: 2 }}>
              {Object.entries(CURRENCY_TRANSFER_RATES).map(([code, c]) => (
                <div
                  key={code}
                  onClick={() => handleOpenFlow('currencyTransfer', { currency: code })}
                  style={{
                    flexShrink: 0, width: 120, padding: 10, borderRadius: 14,
                    background: dark ? 'var(--dark-surface-muted)' : 'var(--surface-muted)',
                    border: `1px solid ${border}`, cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 4
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 12.5, fontWeight: 700, fontFamily: 'var(--font-en)', color: fg }}>{code}</span>
                    <span style={{ fontSize: 9.5, fontWeight: 700, color: c.change.startsWith('+') ? 'var(--status-success)' : 'var(--status-error)' }}>
                      {c.change}
                    </span>
                  </div>
                  <div style={{ fontSize: 10, color: fgSec, fontFamily: 'var(--font-fa)' }}>{c.label}</div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: fg, marginTop: 2, fontFamily: 'var(--font-en)' }}>
                    {c.rate.toLocaleString('en-US')} تومان
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bento Tile 5: Streaming & Media (Span 1) */}
        {showStreaming && (
          <div
            data-name="bento-tile-streaming"
            onClick={() => handleOpenFlow('streaming')}
            style={{
              borderRadius: 22, padding: 16, cursor: 'pointer', background: cardBg,
              border: `1px solid ${border}`, borderTop: '3.5px solid var(--status-error)',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              minHeight: 145, boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: 'var(--status-error-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="play" size={20} color="var(--status-error)" />
              </div>
              <span style={{ fontSize: 9.5, background: 'var(--status-error-bg)', color: 'var(--status-error-dark)', padding: '2px 7px', borderRadius: 6, fontWeight: 700, fontFamily: 'var(--font-fa)' }}>
                استریم
              </span>
            </div>

            <div>
              <h4 style={{ margin: '10px 0 2px', fontSize: 14, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>اشتراک فیلم و رسانه</h4>
              <p style={{ margin: 0, fontSize: 10.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>
                Netflix, Spotify, Youtube
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
              <span style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--lino-blue)', fontFamily: 'var(--font-fa)' }}>حساب اختصاصی</span>
              <Icon name="chevron-left" size={14} color="var(--lino-blue)" />
            </div>
          </div>
        )}

        {/* Bento Tile 6: Instant Currency Exchange - Lino Lime Accent (Span 1) */}
        {showTransfer && (
          <div
            data-name="bento-tile-exchange"
            onClick={() => handleOpenFlow('currencyTransfer')}
            style={{
              borderRadius: 22, padding: 16, cursor: 'pointer',
              background: 'linear-gradient(135deg, var(--lino-green) 0%, var(--lino-green-2) 100%)',
              color: 'var(--lino-blue)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              minHeight: 145, boxShadow: '0 4px 16px rgba(183,221,0,0.25)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(6,71,137,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="repeat" size={20} color="var(--lino-blue)" />
              </div>
              <span style={{ fontSize: 9.5, background: 'var(--lino-blue)', color: '#FFFFFF', padding: '2px 7px', borderRadius: 6, fontWeight: 700, fontFamily: 'var(--font-fa)' }}>
                تبدیل آنی
              </span>
            </div>

            <div>
              <h4 style={{ margin: '10px 0 2px', fontSize: 14, fontWeight: 800, fontFamily: 'var(--font-fa)' }}>تبدیل ارز کیف پول</h4>
              <p style={{ margin: 0, fontSize: 10.5, opacity: 0.85, fontFamily: 'var(--font-fa)' }}>
                تبدیل مستقیم ریال، دلار و لیر
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
              <span style={{ fontSize: 10.5, fontWeight: 800, fontFamily: 'var(--font-fa)' }}>محاسبه نرخ</span>
              <Icon name="arrow-left" size={14} color="var(--lino-blue)" />
            </div>
          </div>
        )}

      </div>

      {/* Marketing Trust & Benefits Footer */}
      <div data-name="trust-banner" style={{
        background: cardBg, border: `1px solid ${border}`, borderRadius: 20, padding: 16,
        display: 'flex', flexDirection: 'column', gap: 12, marginTop: 4
      }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>چرا خدمات بین‌المللی لینو؟</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, textAlign: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="zap" size={16} color="var(--lino-blue)" />
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>تحویل آنی</span>
            <span style={{ fontSize: 9.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>صدور خودکار کدها</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="shield-check" size={16} color="var(--lino-blue)" />
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>پرداخت مستقیم</span>
            <span style={{ fontSize: 9.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>تضمین بازگشت وجه</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="headset" size={16} color="var(--lino-blue)" />
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>پشتیبانی ۲۴/۷</span>
            <span style={{ fontSize: 9.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>راهنمایی فعال‌سازی</span>
          </div>
        </div>
      </div>

    </div>
  );
}
