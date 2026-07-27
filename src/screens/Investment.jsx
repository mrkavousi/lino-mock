import React, { useState } from 'react';
import { IconButton, Icon, Button, BottomSheet } from '../design-system/index.js';
import heroImg from '../assets/investment_hero.jpg';

export const INVESTMENT_FUNDS = [
  { id: 'fixed', name: 'کیف ثروت (درآمد ثابت)', yield: '+23.0%', risk: 'کم (تضمین‌شده)', min: '۱,۰۰۰,۰۰۰ تومان', desc: 'سود روزشمار با واریز ماهانه منظم به حساب', color: '#B7DD00', isPopular: true },
  { id: 'gold', name: 'صندوق طلای کیف ثروت', yield: '+28.4%', risk: 'متوسط', min: '۵۰۰,۰۰۰ تومان', desc: 'پوشش ریسک تورم با پشتوانه فیزیکی طلا', color: '#FFBE32', isPopular: true },
  { id: 'growth', name: 'صندوق سهامی رشد لینو', yield: '+34.8%', risk: 'زیاد', min: '۲,۰۰۰,۰۰۰ تومان', desc: 'بیشترین بازدهی اقتصادی در سهام برتر کشور', color: '#064789', isPopular: false },
  { id: 'gov', name: 'اوراق درآمد ثابت دولتی', yield: '+21.4%', risk: 'بدون ریسک', min: '۵,۰۰۰,۰۰۰ تومان', desc: 'سود تضمینی با معافیت کامل مالیاتی', color: '#12B76A', isPopular: false },
];

export function Investment({ dark }) {
  const [investAmount, setInvestAmount] = useState(50000000); // default 50 million IRR / Tomans
  const [selectedFund, setSelectedFund] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [investSuccess, setInvestSuccess] = useState(false);

  const bg = dark ? 'var(--dark-surface-page)' : '#F8FAFC';
  const fg = dark ? '#FFFFFF' : '#000000';
  const fgSec = dark ? '#FFFFFF' : '#000000';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  // Calculate estimated monthly & annual profit for simulator
  const annualProfit = Math.round(investAmount * 0.23);
  const monthlyProfit = Math.round(annualProfit / 12);

  function handleOpenInvest(fund) {
    setSelectedFund(fund);
    setInvestSuccess(false);
    setModalOpen(true);
  }

  function handleConfirmInvest() {
    setInvestSuccess(true);
    setTimeout(() => {
      setModalOpen(false);
      setInvestSuccess(false);
    }, 2000);
  }

  return (
    <div data-name="investment-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20 }}>
      
      {/* Header Bar */}
      <div data-name="header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <IconButton icon="chevron-right" dark={dark} />
          <div>
            <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>سرمایه‌گذاری و مدیریت ثروت</span>
          </div>
        </div>
        <span style={{
          background: 'linear-gradient(135deg, var(--status-gold) 0%, var(--status-gold-2) 100%)', color: '#000000',
          fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 10, padding: '4px 10px', borderRadius: 999,
          boxShadow: '0 2px 8px rgba(255,190,50,0.3)'
        }}>
          سود تا ۳۵٪ سالانه
        </span>
      </div>

      {/* Hero Marketing Banner with Generated Asset */}
      <div data-name="investment-hero-card" style={{
        position: 'relative', borderRadius: 24, overflow: 'hidden', minHeight: 210,
        boxShadow: '0 20px 40px rgba(6,71,137,0.18)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end'
      }}>
        <img
          src={heroImg}
          alt="Investment Wealth Hero"
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover',
            filter: dark ? 'brightness(0.6) contrast(1.1)' : 'brightness(0.75) contrast(1.05)'
          }}
        />

        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(6,71,137,0.15) 0%, rgba(4,32,59,0.94) 100%)'
        }} />

        <div style={{ position: 'relative', zIndex: 2, padding: '20px 18px 18px', color: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '4px 10px', borderRadius: 999, width: 'fit-content' }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--lino-green)' }} />
            <span style={{ fontSize: 11, fontWeight: 600, fontFamily: 'var(--font-fa)', color: '#FFFFFF' }}>صندوق‌های سودده لینو</span>
          </div>

          <div>
            <h1 style={{ margin: 0, fontSize: 19, fontWeight: 800, fontFamily: 'var(--font-fa)', lineHeight: 1.3 }}>
              ثروت خود را با سود تضمینی و معاف از مالیات رشد دهید
            </h1>
            <p style={{ margin: '6px 0 0', fontSize: 11.5, opacity: 0.9, lineHeight: 1.5, fontFamily: 'var(--font-fa)' }}>
              سرمایه‌گذاری آنلاین در صندوق درآمد ثابت، طلای عیار و اوراق بهادار با واریز سود ماهانه.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
            <span style={{ fontSize: 10, background: 'rgba(255,255,255,0.18)', padding: '3px 9px', borderRadius: 8, backdropFilter: 'blur(4px)' }}>
              📈 واریز روزشمار سود
            </span>
            <span style={{ fontSize: 10, background: 'rgba(255,255,255,0.18)', padding: '3px 9px', borderRadius: 8, backdropFilter: 'blur(4px)' }}>
              🛡️ بدون ریسک اصل سرمایه
            </span>
            <span style={{ fontSize: 10, background: 'rgba(255,255,255,0.18)', padding: '3px 9px', borderRadius: 8, backdropFilter: 'blur(4px)' }}>
              ⚡ نقدشوندگی آنی ۲۴/۷
            </span>
          </div>
        </div>
      </div>

      {/* Profit Simulator Widget */}
      <div data-name="profit-simulator-card" style={{
        background: cardBg, borderRadius: 22, border: `1px solid ${border}`, padding: 18,
        display: 'flex', flexDirection: 'column', gap: 14, boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="calculator" size={18} color="var(--lino-blue)" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>محاسبه‌گر پیش‌بینی سود</h3>
              <span style={{ fontSize: 10.5, color: fgSec }}>مبلغ سرمایه‌گذاری خود را تعیین کنید</span>
            </div>
          </div>
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--status-success)', background: 'rgba(183,221,0,0.25)', padding: '2px 8px', borderRadius: 6, fontFamily: 'var(--font-fa)' }}>
            بازدهی ۲۳٪ سالانه
          </span>
        </div>

        {/* Range Slider & Value */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, color: fgSec, fontFamily: 'var(--font-fa)' }}>مبلغ سرمایه‌گذاری:</span>
            <span style={{ fontSize: 15, fontWeight: 800, color: fg, fontFamily: 'var(--font-fa)' }}>
              {(investAmount / 10000).toLocaleString('fa-IR')} میلیون تومان
            </span>
          </div>
          <input
            type="range"
            min="10000000"
            max="500000000"
            step="10000000"
            value={investAmount}
            onChange={(e) => setInvestAmount(Number(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--lino-blue)', cursor: 'pointer' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: fgSec }}>
            <span>۱۰ میلیون</span>
            <span>۲۵۰ میلیون</span>
            <span>۵۰۰ میلیون</span>
          </div>
        </div>

        {/* Calculated Monthly & Annual Result Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginTop: 4 }}>
          <div style={{
            background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)', borderRadius: 14, padding: 12,
            border: `1px solid ${border}`, display: 'flex', flexDirection: 'column', gap: 2
          }}>
            <span style={{ fontSize: 10.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>سود ماهانه پیش‌بینی شده:</span>
            <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--status-success)', fontFamily: 'var(--font-fa)', marginTop: 2 }}>
              {Math.round(monthlyProfit / 10).toLocaleString('fa-IR')} تومان
            </span>
          </div>

          <div style={{
            background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)', borderRadius: 14, padding: 12,
            border: `1px solid ${border}`, display: 'flex', flexDirection: 'column', gap: 2
          }}>
            <span style={{ fontSize: 10.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>سود کل ۱ ساله:</span>
            <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--lino-blue)', fontFamily: 'var(--font-fa)', marginTop: 2 }}>
              {Math.round(annualProfit / 10).toLocaleString('fa-IR')} تومان
            </span>
          </div>
        </div>

        <Button
          variant="primary"
          icon="trending-up"
          fullWidth
          onClick={() => handleOpenInvest(INVESTMENT_FUNDS[0])}
          style={{ marginTop: 4 }}
        >
          سرمایه‌گذاری سریع در این صندوق
        </Button>
      </div>

      {/* Marketing Bento Grid for Investment Funds */}
      <div data-name="investment-bento-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
        
        {/* Bento Tile 1: Fixed Income Wealth Box (Span 2) */}
        <div
          data-name="bento-tile-income"
          onClick={() => handleOpenInvest(INVESTMENT_FUNDS[0])}
          style={{
            gridColumn: 'span 2', minHeight: 140, borderRadius: 22, padding: 18, cursor: 'pointer',
            background: 'linear-gradient(135deg, var(--lino-blue) 0%, var(--lino-blue-2) 100%)', color: '#FFFFFF',
            position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            boxShadow: '0 10px 24px rgba(6,71,137,0.15)', border: '1px solid rgba(255,255,255,0.1)'
          }}
        >
          <div style={{ position: 'absolute', top: -20, left: -20, width: 120, height: 120, borderRadius: 999, background: 'var(--lino-green)', opacity: 0.15, filter: 'blur(30px)' }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 40, height: 40, borderRadius: 14, background: 'rgba(255,255,255,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="shield-check" size={22} color="var(--lino-green)" />
              </div>
              <div>
                <span style={{ fontSize: 10, background: 'var(--lino-green)', color: 'var(--lino-blue)', fontWeight: 800, padding: '2px 8px', borderRadius: 999, fontFamily: 'var(--font-fa)' }}>
                  سود روزشمار
                </span>
                <h3 style={{ margin: '4px 0 0', fontSize: 16, fontWeight: 700, fontFamily: 'var(--font-fa)' }}>کیف ثروت لینو (درآمد ثابت)</h3>
              </div>
            </div>
            <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--lino-green)', fontFamily: 'var(--font-en)' }}>+23.0%</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 12 }}>
            <div>
              <p style={{ margin: 0, fontSize: 11.5, opacity: 0.85, fontFamily: 'var(--font-fa)' }}>
                بدون ریسک اصل سرمایه، با واریز منظم سود در اول هر ماه
              </p>
            </div>
            <button style={{
              background: 'var(--lino-green)', color: 'var(--lino-blue)', border: 'none', borderRadius: 12,
              padding: '8px 14px', fontSize: 11, fontWeight: 700, fontFamily: 'var(--font-fa)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0
            }}>
              سرمایه‌گذاری <Icon name="arrow-left" size={13} color="var(--lino-blue)" />
            </button>
          </div>
        </div>

        {/* Bento Tile 2: Gold Fund (Span 1) */}
        <div
          data-name="bento-tile-gold"
          onClick={() => handleOpenInvest(INVESTMENT_FUNDS[1])}
          style={{
            borderRadius: 22, padding: 16, cursor: 'pointer',
            background: 'linear-gradient(135deg, var(--status-gold) 0%, var(--status-gold-2) 100%)', color: '#000000',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            minHeight: 145, boxShadow: '0 4px 16px rgba(255,190,50,0.25)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ width: 36, height: 36, borderRadius: 12, background: 'rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="coins" size={20} color="#000000" />
            </div>
            <span style={{ fontSize: 11, fontWeight: 800, fontFamily: 'var(--font-en)' }}>+28.4%</span>
          </div>

          <div>
            <h4 style={{ margin: '10px 0 2px', fontSize: 14, fontWeight: 800, fontFamily: 'var(--font-fa)' }}>طلای کیف ثروت</h4>
            <p style={{ margin: 0, fontSize: 10.5, opacity: 0.85, fontFamily: 'var(--font-fa)' }}>
              پوشش تورم با شمش طلا
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
            <span style={{ fontSize: 10, fontWeight: 800 }}>خرید طلا</span>
            <Icon name="arrow-left" size={14} color="#000000" />
          </div>
        </div>

        {/* Bento Tile 3: Growth Equity Fund (Span 1) */}
        <div
          data-name="bento-tile-growth"
          onClick={() => handleOpenInvest(INVESTMENT_FUNDS[2])}
          style={{
            borderRadius: 22, padding: 16, cursor: 'pointer', background: cardBg,
            border: `1px solid ${border}`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            minHeight: 145, boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ width: 36, height: 36, borderRadius: 12, background: 'rgba(183,221,0,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="trending-up" size={20} color="var(--lino-blue)" />
            </div>
            <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--status-success)', fontFamily: 'var(--font-en)' }}>+34.8%</span>
          </div>

          <div>
            <h4 style={{ margin: '10px 0 2px', fontSize: 14, fontWeight: 700, color: fg, fontFamily: 'var(--font-fa)' }}>صندوق سهامی رشد</h4>
            <p style={{ margin: 0, fontSize: 10.5, color: fgSec, fontFamily: 'var(--font-fa)' }}>
              بیشترین بازدهی بورس
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--lino-blue)' }}>مشاهده سبد</span>
            <Icon name="chevron-left" size={14} color="var(--lino-blue)" />
          </div>
        </div>

      </div>

      {/* Opportunities List Section */}
      <div data-name="investment-opportunities-section" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 15, color: fg }}>فرصت‌های سرمایه‌گذاری لینو</span>
          <span style={{ fontSize: 11, color: fgSec }}>معاف از مالیات</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {INVESTMENT_FUNDS.map((fund) => (
            <div
              key={fund.id}
              onClick={() => handleOpenInvest(fund)}
              style={{
                background: cardBg, border: `1px solid ${border}`, borderRadius: 18, padding: 16,
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer',
                transition: 'all 150ms ease', boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 12, background: 'var(--lino-blue-soft)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                  <Icon name="chart-pie" size={20} color="var(--lino-blue)" />
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 13.5, color: fg }}>{fund.name}</div>
                  <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: fgSec, marginTop: 2 }}>{fund.desc}</div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                    <span style={{ fontSize: 9.5, color: fgSec }}>ریسک: {fund.risk}</span>
                    <span style={{ fontSize: 9.5, color: fgSec }}>• حداقل: {fund.min}</span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                <span style={{ fontFamily: 'var(--font-en)', fontWeight: 800, fontSize: 15, color: 'var(--status-success)' }}>{fund.yield}</span>
                <span style={{ fontSize: 10, color: 'var(--lino-blue)', fontWeight: 700, fontFamily: 'var(--font-fa)' }}>سرمایه‌گذاری</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Investment BottomSheet Dialog */}
      <BottomSheet open={modalOpen} onClose={() => setModalOpen(false)} dark={dark} title="درخواست سرمایه‌گذاری آنلاین">
        {selectedFund && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingBottom: 20 }}>
            {investSuccess ? (
              <div style={{ padding: '24px 16px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 60, height: 60, borderRadius: 999, background: 'var(--lino-green)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="check" size={32} color="var(--lino-blue)" />
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: fg }}>سرمایه‌گذاری با موفقیت انجام شد!</div>
                <div style={{ fontSize: 12, color: fgSec }}>گواهی واحدها صادر گردید و سود شما از امروز محاسبه می‌شود.</div>
              </div>
            ) : (
              <>
                <div style={{
                  background: 'linear-gradient(135deg, var(--lino-blue) 0%, var(--lino-blue-2) 100%)',
                  borderRadius: 16, padding: 16, color: '#FFFFFF', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, fontFamily: 'var(--font-fa)' }}>{selectedFund.name}</div>
                    <div style={{ fontSize: 11, opacity: 0.85, marginTop: 2 }}>بازدهی پیش‌بینی شده: {selectedFund.yield} سالانه</div>
                  </div>
                  <span style={{ fontSize: 11, background: 'var(--lino-green)', color: 'var(--lino-blue)', fontWeight: 800, padding: '4px 10px', borderRadius: 8 }}>
                    {selectedFund.risk}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: fg, fontFamily: 'var(--font-fa)' }}>مبلغ سرمایه‌گذاری (تومان):</label>
                  <input
                    type="text"
                    readOnly
                    value={`${(investAmount / 10).toLocaleString('fa-IR')} تومان`}
                    style={{
                      padding: 14, borderRadius: 12, border: `1px solid ${border}`,
                      background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)',
                      color: fg, fontSize: 15, fontWeight: 700, fontFamily: 'var(--font-fa)', textAlign: 'center'
                    }}
                  />
                </div>

                <div style={{ background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', borderRadius: 14, padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                    <span style={{ color: fgSec }}>پرداخت از:</span>
                    <span style={{ fontWeight: 700, color: fg }}>کیف پول ریالی لینو</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                    <span style={{ color: fgSec }}>نقدشوندگی:</span>
                    <span style={{ fontWeight: 700, color: 'var(--status-success)' }}>روزشمار آنی</span>
                  </div>
                </div>

                <Button variant="primary" icon="check-circle" fullWidth onClick={handleConfirmInvest}>
                  تایید و شروع سرمایه‌گذاری
                </Button>
              </>
            )}
          </div>
        )}
      </BottomSheet>

    </div>
  );
}
