import React, { useState } from 'react';
import { IconButton, ProgressBar, Button, Icon, Switch } from '../design-system/index.js';
import { Verification } from './Verification.jsx';
import { ShareAccountModal } from './ShareAccountModal.jsx';
import { UserInfoPage } from './profile/UserInfoPage.jsx';
import { DevicesPage } from './profile/DevicesPage.jsx';
import { PasswordPage } from './profile/PasswordPage.jsx';
import { TwoFactorPage } from './profile/TwoFactorPage.jsx';
import { BiometricsPage } from './profile/BiometricsPage.jsx';
import { NotificationsPage } from './profile/NotificationsPage.jsx';
import { FaqPage } from './profile/FaqPage.jsx';
import { SupportPage } from './profile/SupportPage.jsx';
import { copyToClipboard } from '../utils/clipboard.js';

const MOCK_PURCHASES = [
  { id: 101, service: 'PlayStation $20', value: 20, amount: '۱۹,۰۰۰,۰۰۰ تومان', code: 'PSN-7X89-KL42-MN91', date: '۱۴۰۳/۰۴/۲۴' },
  { id: 102, service: 'ChatGPT Plus', value: 20, amount: '۱۹,۰۰۰,۰۰۰ تومان', code: 'GPT-9921-AI4A-8812', date: '۱۴۰۳/۰۴/۲۰' },
  { id: 103, service: 'Spotify Premium 1M', value: 10, amount: '۹,۵۰۰,۰۰۰ تومان', code: 'SPOT-3312-MUSIC-771', date: '۱۴۰۳/۰۴/۱۵' },
];

const accountRows = [
  { icon: 'user', label: 'اطلاعات کاربر', sub: 'نام، ایمیل، شماره همراه', nav: 'userInfo' },
  { icon: 'share-2', label: 'اشتراک‌گذاری حساب', sub: 'اشتراک QR و شناسه کیف پول با دیگران', nav: 'share' },
  { icon: 'history', label: 'تاریخچه خریدها و کدها', sub: 'کدهای لایسنس، گیفت‌کارت و اشتراک‌ها', nav: 'purchaseHistory' },
  { icon: 'credit-card', label: 'احراز هویت', sub: 'مدیریت کارت‌ها و حساب‌های بانکی', nav: 'verification' },
  { icon: 'monitor-smartphone', label: 'دستگاه‌های متصل', sub: 'دستگاه‌های فعال و نشست‌ها', nav: 'devices' },
];

const securityRows = [
  { icon: 'lock', label: 'رمز عبور', sub: 'تغییر کلمه عبور', nav: 'password' },
  { icon: 'shield-check', label: 'ورود دو مرحله‌ای', sub: 'فعال است', nav: 'twoFactor' },
  { icon: 'fingerprint', label: 'اثر انگشت و تشخیص چهره', sub: 'فعال', nav: 'biometrics' },
];

const prefRows = [
  { icon: 'bell', label: 'اعلان‌ها', sub: 'پیامک و ایمیل', nav: 'notifications' },
];

const supportRows = [
  { icon: 'circle-help', label: 'سوالات متداول', sub: 'راهنما و پرسش‌های رایج', nav: 'faq' },
  { icon: 'headphones', label: 'پشتیبانی آنلاین', sub: 'پاسخگویی ۲۴ ساعته', nav: 'support' },
];

function Row({ icon, label, sub, dark, onClick }) {
  const fg = dark ? '#FFFFFF' : '#000000';
  const sc = dark ? '#FFFFFF' : '#000000';
  return (
    <div
      data-name="profile-row"
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '14px 4px',
        borderBottom: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      <Icon name={icon} size={18} color="var(--lino-blue)" />
      <div data-name="profile-row-text" style={{ flex: 1, textAlign: 'right' }}>
        <div data-name="profile-row-label" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg }}>{label}</div>
        <div data-name="profile-row-sub" style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: sc }}>{sub}</div>
      </div>
      <Icon name="chevron-left" size={16} color={sc} />
    </div>
  );
}

/** Inline language toggle row — switches فارسی <-> English directly on the profile page. */
function LanguageSwitchRow({ dark }) {
  const [lang, setLang] = useState('fa');
  const fg = dark ? '#FFFFFF' : '#000000';
  return (
    <div
      data-name="profile-row"
      style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '14px 4px',
        borderBottom: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
      }}
    >
      <Icon name="globe" size={18} color="var(--lino-blue)" />
      <div data-name="profile-row-text" style={{ flex: 1, textAlign: 'right' }}>
        <div style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg }}>تغییر زبان</div>
        <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: fg }}>{lang === 'fa' ? 'فارسی' : 'English'}</div>
      </div>
      <span style={{ fontSize: 11, fontFamily: 'var(--font-en)', fontWeight: lang === 'en' ? 700 : 500, color: lang === 'en' ? 'var(--lino-blue)' : fg }}>EN</span>
      <Switch checked={lang === 'fa'} onChange={(v) => setLang(v ? 'fa' : 'en')} ariaLabel="تغییر زبان برنامه" />
      <span style={{ fontSize: 11, fontFamily: 'var(--font-fa)', fontWeight: lang === 'fa' ? 700 : 500, color: lang === 'fa' ? 'var(--lino-blue)' : fg }}>فا</span>
    </div>
  );
}

/** Inline theme toggle row — switches light/dark directly on the profile page, with sun/moon icons. */
function ThemeSwitchRow({ dark, setDark }) {
  const fg = dark ? '#FFFFFF' : '#000000';
  return (
    <div
      data-name="profile-row"
      style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '14px 4px',
        borderBottom: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
      }}
    >
      <Icon name={dark ? 'moon' : 'sun'} size={18} color="var(--lino-blue)" />
      <div data-name="profile-row-text" style={{ flex: 1, textAlign: 'right' }}>
        <div style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg }}>تم برنامه</div>
        <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: fg }}>{dark ? 'حالت تیره' : 'حالت روشن'}</div>
      </div>
      <Icon name="sun" size={15} color={!dark ? 'var(--lino-blue)' : fg} />
      <Switch checked={!dark} onChange={(v) => setDark && setDark(!v)} ariaLabel="تغییر تم برنامه" />
      <Icon name="moon" size={15} color={dark ? 'var(--lino-blue)' : fg} />
    </div>
  );
}

function PurchaseHistoryPage({ dark, purchaseHistory = [], onBack }) {
  const [copiedId, setCopiedId] = useState(null);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const bg = dark ? 'var(--dark-surface-page)' : '#F8FAFC';
  const fg = dark ? '#FFFFFF' : '#000000';
  const fgSec = dark ? '#FFFFFF' : '#000000';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  const list = [...purchaseHistory, ...MOCK_PURCHASES];

  function isGiftCardItem(item) {
    const s = item.service.toLowerCase();
    return s.includes('gift') || s.includes('گیفت') || s.includes('playstation') ||
           s.includes('spotify') || s.includes('steam') || s.includes('apple') ||
           s.includes('xbox') || s.includes('amazon') || s.includes('google');
  }

  const filtered = list.filter(item => {
    const matchSearch = item.service.toLowerCase().includes(search.toLowerCase()) ||
                        item.code.toLowerCase().includes(search.toLowerCase());
    const isGift = isGiftCardItem(item);
    if (activeTab === 'gift') return matchSearch && isGift;
    if (activeTab === 'sub') return matchSearch && !isGift;
    return matchSearch;
  });

  function copyCode(id, code) {
    copyToClipboard(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  }

  return (
    <div data-name="purchase-history-page" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>
      
      {/* Page Header */}
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <div>
          <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>تاریخچه خریدها و کدها</span>
        </div>
      </div>

      {/* Summary Stats Header */}
      <div style={{
        background: 'linear-gradient(135deg, var(--lino-blue) 0%, var(--lino-blue-2) 100%)',
        borderRadius: 20, padding: 16, color: '#FFFFFF', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontSize: 11, opacity: 0.85, fontFamily: 'var(--font-fa)' }}>تعداد کدهای خریداری شده</span>
          <span style={{ fontSize: 20, fontWeight: 700, fontFamily: 'var(--font-en)' }}>{list.length} کد فعال</span>
        </div>
        <div style={{ width: 44, height: 44, borderRadius: 14, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="history" size={22} color="var(--lino-green)" />
        </div>
      </div>

      {/* Search Input & Filter Tabs */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجو در خدمات یا کدها..."
            style={{
              width: '100%', boxSizing: 'border-box', padding: '12px 14px', paddingLeft: 40, borderRadius: 14,
              border: `1px solid ${border}`, background: cardBg, color: fg, fontSize: 12, fontFamily: 'var(--font-fa)', outline: 'none'
            }}
          />
          <div style={{ position: 'absolute', left: 12, top: 12, pointerEvents: 'none' }}>
            <Icon name="search" size={16} color={fgSec} />
          </div>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { key: 'all', label: 'همه خریدها' },
            { key: 'gift', label: '🎁 گیفت کارت‌ها' },
            { key: 'sub', label: '⚡ اشتراک‌ها' },
          ].map(t => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              style={{
                flex: 1, padding: '8px 4px', borderRadius: 12, border: `1px solid ${activeTab === t.key ? 'var(--lino-blue)' : border}`,
                background: activeTab === t.key ? 'var(--lino-blue)' : cardBg,
                color: activeTab === t.key ? '#FFFFFF' : fgSec,
                fontWeight: activeTab === t.key ? 700 : 500, fontSize: 11, fontFamily: 'var(--font-fa)', cursor: 'pointer'
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* History Items List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map(p => {
          const isGift = isGiftCardItem(p);

          return (
            <div
              key={p.id}
              style={{
                background: isGift
                  ? (dark ? 'linear-gradient(135deg, var(--dark-surface-card) 0%, rgba(183,221,0,0.12) 100%)' : 'linear-gradient(135deg, #FFFFFF 0%, rgba(183,221,0,0.12) 100%)')
                  : cardBg,
                borderRadius: 18,
                border: isGift ? '1.5px solid rgba(183,221,0,0.7)' : `1px solid ${border}`,
                borderRight: isGift ? '5px solid var(--lino-green)' : `1px solid ${border}`,
                padding: 16,
                display: 'flex', flexDirection: 'column', gap: 10,
                boxShadow: isGift ? '0 4px 14px rgba(183,221,0,0.15)' : '0 2px 8px rgba(0,0,0,0.02)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: 14,
                    background: isGift ? 'var(--lino-green)' : 'var(--lino-blue-soft)',
                    color: isGift ? 'var(--lino-blue)' : 'var(--lino-blue)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    boxShadow: isGift ? '0 3px 10px rgba(183,221,0,0.4)' : 'none'
                  }}>
                    <Icon name={isGift ? 'gift' : 'sparkles'} size={20} color={isGift ? 'var(--lino-blue)' : 'var(--lino-blue)'} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 14, color: fg }}>{p.service}</span>
                      <span style={{
                        fontSize: 9.5, fontWeight: 700, padding: '2px 7px', borderRadius: 6, fontFamily: 'var(--font-fa)',
                        background: isGift ? 'var(--lino-green)' : 'var(--lino-blue-soft)',
                        color: 'var(--lino-blue)'
                      }}>
                        {isGift ? '🎁 گیفت کارت' : '⚡ اشتراک آنلاین'}
                      </span>
                    </div>
                    <div style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: fgSec, marginTop: 3 }}>{p.date} • {p.amount}</div>
                  </div>
                </div>
                {p.value && (
                  <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--lino-blue)', fontFamily: 'var(--font-en)', background: 'var(--lino-green)', padding: '3px 9px', borderRadius: 8 }}>
                    ${p.value}
                  </span>
                )}
              </div>

              {/* Code Box */}
              <div style={{
                background: isGift
                  ? (dark ? 'rgba(183,221,0,0.12)' : 'rgba(183,221,0,0.25)')
                  : (dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)'),
                border: isGift ? '1px solid rgba(183,221,0,0.6)' : `1px solid ${border}`,
                borderRadius: 12, padding: '10px 12px',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }}>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 600, color: isGift ? 'var(--lino-blue)' : fgSec, fontFamily: 'var(--font-fa)' }}>
                    {isGift ? '🔑 کد لایسنس گیفت کارت:' : 'کد لایسنس / اشتراک:'}
                  </div>
                  <div style={{ fontFamily: 'var(--font-en)', fontWeight: 800, fontSize: 13, letterSpacing: 0.8, color: fg, marginTop: 2 }}>
                    {p.code}
                  </div>
                </div>
                <button
                  onClick={() => copyCode(p.id, p.code)}
                  aria-label="کپی کد"
                  style={{
                    background: copiedId === p.id ? 'var(--status-success)' : 'var(--lino-blue)',
                    color: '#FFFFFF', border: 'none', borderRadius: 8, padding: '6px 12px',
                    fontSize: 11, fontWeight: 700, fontFamily: 'var(--font-fa)', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: 4, transition: 'all 150ms ease',
                    boxShadow: '0 2px 6px rgba(6,71,137,0.2)'
                  }}
                >
                  <Icon name={copiedId === p.id ? 'check' : 'copy'} size={12} color="#FFFFFF" />
                  {copiedId === p.id ? 'کپی شد' : 'کپی'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}

export function Profile({
  dark,
  setDark,
  initialSection = 'main',
  purchaseHistory = [],
  authStatus = 'VERIFIED',
  setAuthStatus,
  onOpenAuthModal,
  onOpenKycModal,
  wallet,
}) {
  const [section, setSection] = useState(initialSection);
  const [shareModalOpen, setShareModalOpen] = useState(false);

  const bg = dark ? 'var(--dark-surface-page)' : '#fff';
  const fg = dark ? '#FFFFFF' : '#000000';
  const fgSec = dark ? '#FFFFFF' : '#000000';

  const goMain = () => setSection('main');

  if (section === 'verification') {
    return <Verification dark={dark} onBack={goMain} />;
  }
  if (section === 'purchaseHistory') {
    return <PurchaseHistoryPage dark={dark} purchaseHistory={purchaseHistory} onBack={goMain} />;
  }
  if (section === 'userInfo') {
    return <UserInfoPage dark={dark} onBack={goMain} />;
  }
  if (section === 'devices') {
    return <DevicesPage dark={dark} onBack={goMain} />;
  }
  if (section === 'password') {
    return <PasswordPage dark={dark} onBack={goMain} />;
  }
  if (section === 'twoFactor') {
    return <TwoFactorPage dark={dark} onBack={goMain} />;
  }
  if (section === 'biometrics') {
    return <BiometricsPage dark={dark} onBack={goMain} />;
  }
  if (section === 'notifications') {
    return <NotificationsPage dark={dark} onBack={goMain} />;
  }
  if (section === 'faq') {
    return <FaqPage dark={dark} onBack={goMain} />;
  }
  if (section === 'support') {
    return <SupportPage dark={dark} onBack={goMain} />;
  }

  function handleRowClick(row) {
    if (!row.nav) return;
    if (row.nav === 'share') {
      setShareModalOpen(true);
    } else {
      setSection(row.nav);
    }
  }

  return (
    <div data-name="profile-screen" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 18 }}>
      
      {/* Header */}
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>پروفایل کاربری</span>
      </div>

      {/* Demo Switcher Card for Testing KYC & User Types */}
      <div style={{
        background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)',
        border: `1.5px dashed ${dark ? 'var(--lino-blue)' : 'var(--lino-blue-soft-2)'}`,
        borderRadius: 20, padding: 16, display: 'flex', flexDirection: 'column', gap: 12
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="settings" size={18} color="var(--lino-blue)" />
            <span style={{ fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-fa)', color: fg }}>
              🛠️ تغییر وضعیت کاربر (حالت دمو)
            </span>
          </div>
          <span style={{
            fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 6, fontFamily: 'var(--font-fa)',
            background: authStatus === 'VERIFIED' ? 'var(--lino-green)' : authStatus === 'UNVERIFIED' ? 'var(--status-gold)' : 'var(--status-error-bg)',
            color: authStatus === 'VERIFIED' ? 'var(--lino-blue)' : authStatus === 'UNVERIFIED' ? '#000000' : 'var(--status-error)'
          }}>
            {authStatus === 'VERIFIED' ? 'احراز شده (سطح ۲)' : authStatus === 'UNVERIFIED' ? 'احراز نشده (سطح ۱)' : 'مهمان / خروج'}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          <button
            onClick={() => setAuthStatus && setAuthStatus('VERIFIED')}
            style={{
              flex: 1, padding: '8px 4px', borderRadius: 10, border: 'none', cursor: 'pointer',
              background: authStatus === 'VERIFIED' ? 'var(--lino-blue)' : (dark ? 'var(--dark-surface-page)' : '#FFFFFF'),
              color: authStatus === 'VERIFIED' ? '#FFFFFF' : fgSec,
              fontWeight: authStatus === 'VERIFIED' ? 700 : 500, fontSize: 10.5, fontFamily: 'var(--font-fa)'
            }}
          >
            🟢 احراز شده (سطح ۲)
          </button>

          <button
            onClick={() => setAuthStatus && setAuthStatus('UNVERIFIED')}
            style={{
              flex: 1, padding: '8px 4px', borderRadius: 10, border: 'none', cursor: 'pointer',
              background: authStatus === 'UNVERIFIED' ? 'var(--status-gold)' : (dark ? 'var(--dark-surface-page)' : '#FFFFFF'),
              color: authStatus === 'UNVERIFIED' ? '#000000' : fgSec,
              fontWeight: authStatus === 'UNVERIFIED' ? 700 : 500, fontSize: 10.5, fontFamily: 'var(--font-fa)'
            }}
          >
            🟡 احراز نشده (سطح ۱)
          </button>

          <button
            onClick={() => setAuthStatus && setAuthStatus('GUEST')}
            style={{
              flex: 1, padding: '8px 4px', borderRadius: 10, border: 'none', cursor: 'pointer',
              background: authStatus === 'GUEST' ? 'var(--status-error)' : (dark ? 'var(--dark-surface-page)' : '#FFFFFF'),
              color: authStatus === 'GUEST' ? '#FFFFFF' : fgSec,
              fontWeight: authStatus === 'GUEST' ? 700 : 500, fontSize: 10.5, fontFamily: 'var(--font-fa)'
            }}
          >
            🔴 مهمان / خروج
          </button>
        </div>
      </div>

      {/* Profile Identity Card */}
      <div data-name="identity-card" style={{ background: 'linear-gradient(135deg,var(--lino-blue),var(--lino-blue-2))', borderRadius: 20, padding: 18, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div data-name="identity-avatar" style={{ width: 48, height: 48, borderRadius: 999, background: 'var(--lino-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--lino-blue)', fontFamily: 'var(--font-en)' }}>
          {authStatus === 'GUEST' ? '?' : 'MB'}
        </div>
        <div data-name="identity-text" style={{ flex: 1 }}>
          <div data-name="identity-full-name" style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 14, color: '#fff' }}>
            {authStatus === 'GUEST' ? 'کاربر مهمان' : 'محمد هادی برکت'}
          </div>
          <div data-name="identity-email" style={{ fontFamily: 'var(--font-en)', fontSize: 11, color: 'rgba(255,255,255,0.8)' }}>
            {authStatus === 'GUEST' ? 'جهت ورود کلیک کنید' : 'hadi.barbari@gmail.com'}
          </div>
        </div>
        <span style={{
          background: authStatus === 'VERIFIED' ? 'var(--lino-green)' : authStatus === 'UNVERIFIED' ? 'var(--status-gold)' : 'var(--status-error)',
          color: authStatus === 'VERIFIED' ? 'var(--lino-blue)' : '#FFFFFF', fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 11, padding: '4px 10px', borderRadius: 999
        }}>
          {authStatus === 'VERIFIED' ? 'سطح ۲' : authStatus === 'UNVERIFIED' ? 'سطح ۱ (محدود)' : 'ورود / ثبت‌نام'}
        </span>
      </div>

      {/* KYC Progress Card */}
      <div data-name="kyc-progress-card" onClick={() => setSection('verification')} style={{ cursor: 'pointer' }}>
        <div data-name="kyc-progress-label-row" style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-fa)', fontSize: 12, color: fg, marginBottom: 8 }}>
          <span>پیشرفت احراز هویت (KYC)</span><span>سطح ۲ از ۴</span>
        </div>
        <ProgressBar step={2} steps={4} dark={dark} />
      </div>

      {/* Account Stats Row */}
      <div data-name="account-stats-row" style={{ display: 'flex', gap: 8 }}>
        {['2,000,000', '5,000,000', '15,000,000'].map((v, i) => (
          <div key={i} data-name="account-stat-card" style={{ flex: 1, textAlign: 'center', background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)', borderRadius: 14, padding: '10px 4px' }}>
            <div data-name="account-stat-value" style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 13, color: fg }}>{v} تومان</div>
            <div data-name="account-stat-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 10, color: dark ? '#FFFFFF' : '#000000' }}>{['ذخیره شده','دریافت شده','خرج شده'][i]}</div>
          </div>
        ))}
      </div>

      {/* Menu Sections */}
      <div data-name="account-section">
        <div data-name="section-label" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg, marginBottom: 4 }}>حساب کاربری</div>
        {accountRows.map(r => <Row key={r.label} {...r} dark={dark} onClick={() => handleRowClick(r)} />)}
      </div>

      <div data-name="security-section">
        <div data-name="section-label" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg, marginBottom: 4 }}>امنیت و تنظیمات</div>
        {securityRows.map(r => <Row key={r.label} {...r} dark={dark} onClick={() => handleRowClick(r)} />)}
        <LanguageSwitchRow dark={dark} />
        {prefRows.map(r => <Row key={r.label} {...r} dark={dark} onClick={() => handleRowClick(r)} />)}
        <ThemeSwitchRow dark={dark} setDark={setDark} />
      </div>

      <div data-name="support-section">
        <div data-name="section-label" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg, marginBottom: 4 }}>پشتیبانی</div>
        {supportRows.map(r => <Row key={r.label} {...r} dark={dark} onClick={() => handleRowClick(r)} />)}
      </div>

      <Button variant="secondary" style={{ borderColor: 'var(--status-error)', color: 'var(--status-error)' }} icon="log-out">خروج از حساب</Button>

      {/* Share Account — centered responsive modal */}
      <ShareAccountModal
        open={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        dark={dark}
        wallet={wallet}
      />
    </div>
  );
}
