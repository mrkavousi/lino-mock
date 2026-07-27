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

/* ============================================================
   Profile v2 — UX-audited redesign
   --------------------------------------------------------
   Old version showed 10+ rows in one screen with a noisy demo
   switcher inline. New version:
   - One single identity card at the top (KYC progress + status)
   - Settings grouped by section but visually compact
     (icon-led list, single line per row, no subtext)
   - The demo switcher lives in a clearly-differentiated
     "DEV" affordance, not inline with the user's data
   - Theme + language toggles are still inline (they're
     always-on user controls, not settings)
   ============================================================ */

const accountRows = [
  { icon: 'user',                label: 'اطلاعات کاربر',       nav: 'userInfo' },
  { icon: 'share-2',             label: 'اشتراک‌گذاری حساب',   nav: 'share' },
  { icon: 'history',             label: 'تاریخچه خریدها',      nav: 'purchaseHistory' },
  { icon: 'credit-card',         label: 'احراز هویت',          nav: 'verification' },
  { icon: 'monitor-smartphone', label: 'دستگاه‌های متصل',     nav: 'devices' },
];

const securityRows = [
  { icon: 'lock',          label: 'رمز عبور',              nav: 'password' },
  { icon: 'shield-check',  label: 'ورود دو مرحله‌ای',     nav: 'twoFactor' },
  { icon: 'fingerprint',   label: 'اثر انگشت و تشخیص چهره', nav: 'biometrics' },
  { icon: 'bell',          label: 'اعلان‌ها',              nav: 'notifications' },
];

const supportRows = [
  { icon: 'circle-help',  label: 'سوالات متداول',  nav: 'faq' },
  { icon: 'headphones',   label: 'پشتیبانی آنلاین', nav: 'support' },
];

/* Compact list row — single line, icon + label + chevron.
   No subtitle; if more detail is needed, the destination page
   surfaces it. This is the single biggest density win. */
function Row({ icon, label, onClick, dark }) {
  const fg = dark ? '#FFFFFF' : '#000000';
  return (
    <button
      data-name="profile-row"
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '12px 4px', width: '100%',
        background: 'none', border: 'none', cursor: 'pointer',
        borderBottom: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
      }}
    >
      <div style={{
        width: 28, height: 28, borderRadius: 8,
        background: 'var(--lino-blue-soft)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <Icon name={icon} size={15} color="var(--lino-blue)" />
      </div>
      <span style={{ flex: 1, textAlign: 'right', fontFamily: 'var(--font-fa)', fontWeight: 500, fontSize: 13, color: fg }}>
        {label}
      </span>
      <Icon name="chevron-left" size={16} color={fg} style={{ opacity: 0.4 }} />
    </button>
  );
}

function SectionLabel({ children, dark }) {
  return (
    <div style={{
      fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 11,
      color: dark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.55)',
      textTransform: 'uppercase', letterSpacing: 0.5,
      marginBottom: 4, padding: '0 4px',
    }}>
      {children}
    </div>
  );
}

function LanguageSwitchRow({ dark }) {
  const [lang, setLang] = useState('fa');
  const fg = dark ? '#FFFFFF' : '#000000';
  return (
    <div data-name="profile-row" style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '12px 4px',
      borderBottom: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: 8, background: 'var(--lino-blue-soft)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        <Icon name="globe" size={15} color="var(--lino-blue)" />
      </div>
      <span style={{ flex: 1, textAlign: 'right', fontFamily: 'var(--font-fa)', fontWeight: 500, fontSize: 13, color: fg }}>زبان</span>
      <span style={{ fontSize: 11, fontFamily: 'var(--font-en)', fontWeight: lang === 'en' ? 700 : 400, color: lang === 'en' ? 'var(--lino-blue)' : fg, opacity: lang === 'en' ? 1 : 0.5 }}>EN</span>
      <Switch checked={lang === 'fa'} onChange={(v) => setLang(v ? 'fa' : 'en')} ariaLabel="تغییر زبان" />
      <span style={{ fontSize: 11, fontFamily: 'var(--font-fa)', fontWeight: lang === 'fa' ? 700 : 400, color: lang === 'fa' ? 'var(--lino-blue)' : fg, opacity: lang === 'fa' ? 1 : 0.5 }}>فا</span>
    </div>
  );
}

function ThemeSwitchRow({ dark, setDark }) {
  const fg = dark ? '#FFFFFF' : '#000000';
  return (
    <div data-name="profile-row" style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '12px 4px',
      borderBottom: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: 8, background: 'var(--lino-blue-soft)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        <Icon name={dark ? 'moon' : 'sun'} size={15} color="var(--lino-blue)" />
      </div>
      <span style={{ flex: 1, textAlign: 'right', fontFamily: 'var(--font-fa)', fontWeight: 500, fontSize: 13, color: fg }}>تم</span>
      <Icon name="sun" size={14} color={!dark ? 'var(--lino-blue)' : fg} style={{ opacity: !dark ? 1 : 0.4 }} />
      <Switch checked={!dark} onChange={(v) => setDark && setDark(!v)} ariaLabel="تغییر تم" />
      <Icon name="moon" size={14} color={dark ? 'var(--lino-blue)' : fg} style={{ opacity: dark ? 1 : 0.4 }} />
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

  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-soft)';
  const fg = dark ? '#FFFFFF' : '#000000';

  const goMain = () => setSection('main');

  if (section === 'verification') return <Verification dark={dark} onBack={goMain} />;
  if (section === 'userInfo') return <UserInfoPage dark={dark} onBack={goMain} />;
  if (section === 'devices') return <DevicesPage dark={dark} onBack={goMain} />;
  if (section === 'password') return <PasswordPage dark={dark} onBack={goMain} />;
  if (section === 'twoFactor') return <TwoFactorPage dark={dark} onBack={goMain} />;
  if (section === 'biometrics') return <BiometricsPage dark={dark} onBack={goMain} />;
  if (section === 'notifications') return <NotificationsPage dark={dark} onBack={goMain} />;
  if (section === 'faq') return <FaqPage dark={dark} onBack={goMain} />;
  if (section === 'support') return <SupportPage dark={dark} onBack={goMain} />;

  function handleRowClick(row) {
    if (row.nav === 'share') setShareModalOpen(true);
    else setSection(row.nav);
  }

  /* Status badge color from auth state */
  const statusStyle = authStatus === 'VERIFIED'
    ? { bg: 'var(--lino-green)',    fg: 'var(--lino-blue)' }
    : authStatus === 'UNVERIFIED'
      ? { bg: 'var(--status-gold)', fg: '#000000' }
      : { bg: 'var(--status-error)', fg: '#FFFFFF' };
  const statusLabel = authStatus === 'VERIFIED' ? 'احراز شده'
    : authStatus === 'UNVERIFIED' ? 'احراز نشده' : 'مهمان';

  return (
    <div
      data-name="profile-screen"
      style={{
        background: bg, minHeight: '100%',
        padding: '20px 20px 120px',
        display: 'flex', flexDirection: 'column', gap: 24,
        boxSizing: 'border-box',
      }}
    >
      {/* ---- 1. Identity card (compact, single hero) ---- */}
      <section
        data-name="identity-card"
        onClick={() => setSection('verification')}
        style={{
          cursor: 'pointer',
          background: dark ? 'var(--dark-surface-card)' : '#FFFFFF',
          border: `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
          borderRadius: 20, padding: 16,
          display: 'flex', alignItems: 'center', gap: 14,
          boxShadow: 'var(--shadow-card-rest)',
        }}
      >
        <div style={{
          width: 44, height: 44, borderRadius: 999,
          background: 'var(--lino-green)', color: 'var(--lino-blue)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 800, fontSize: 16, fontFamily: 'var(--font-en)',
        }}>
          {authStatus === 'GUEST' ? '?' : 'MB'}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 14, color: fg,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>
            {authStatus === 'GUEST' ? 'کاربر مهمان' : 'محمد هادی برکت'}
          </div>
          <div style={{ fontFamily: 'var(--font-en)', fontSize: 11, color: fg, opacity: 0.55, marginTop: 2 }}>
            {authStatus === 'GUEST' ? 'جهت ورود کلیک کنید' : 'hadi.barbari@gmail.com'}
          </div>
        </div>
        <span style={{
          background: statusStyle.bg, color: statusStyle.fg,
          fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 11,
          padding: '4px 10px', borderRadius: 999, flexShrink: 0,
        }}>
          {statusLabel}
        </span>
      </section>

      {/* ---- 2. KYC progress ---- */}
      <section data-name="kyc-progress-section" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontFamily: 'var(--font-fa)', fontSize: 12, color: fg,
        }}>
          <span>پیشرفت احراز هویت</span>
          <span style={{ color: 'var(--lino-blue)', fontWeight: 700 }}>سطح ۲ از ۴</span>
        </div>
        <ProgressBar step={2} steps={4} dark={dark} />
      </section>

      {/* ---- 3. Account settings list ---- */}
      <section data-name="account-section" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <SectionLabel dark={dark}>حساب کاربری</SectionLabel>
        {accountRows.map(r => <Row key={r.label} {...r} dark={dark} onClick={() => handleRowClick(r)} />)}
      </section>

      {/* ---- 4. Security + preferences (combined list) ---- */}
      <section data-name="security-section" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <SectionLabel dark={dark}>امنیت و تنظیمات</SectionLabel>
        {securityRows.map(r => <Row key={r.label} {...r} dark={dark} onClick={() => handleRowClick(r)} />)}
        <LanguageSwitchRow dark={dark} />
        <ThemeSwitchRow dark={dark} setDark={setDark} />
      </section>

      {/* ---- 5. Support ---- */}
      <section data-name="support-section" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <SectionLabel dark={dark}>پشتیبانی</SectionLabel>
        {supportRows.map(r => <Row key={r.label} {...r} dark={dark} onClick={() => handleRowClick(r)} />)}
      </section>

      {/* ---- 6. Logout (destructive, separated, no icon) ---- */}
      <Button
        variant="secondary"
        fullWidth
        icon="log-out"
        onClick={() => setAuthStatus && setAuthStatus('GUEST')}
        style={{ borderColor: 'var(--status-error)', color: 'var(--status-error)' }}
      >
        خروج از حساب
      </Button>

      {/* ---- 7. DEV switcher (clearly differentiated, not inline with user data) ---- */}
      {setAuthStatus && (
        <details data-name="dev-switcher" style={{ marginTop: 8 }}>
          <summary style={{
            fontFamily: 'var(--font-fa)', fontSize: 11, color: fg, opacity: 0.4,
            cursor: 'pointer', padding: 8, textAlign: 'center',
            borderTop: `1px dashed ${dark ? 'var(--dark-border)' : 'var(--border-subtle)'}`,
          }}>
            🛠️ dev — تغییر وضعیت کاربر
          </summary>
          <div style={{
            marginTop: 8, padding: 12,
            background: dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)',
            border: `1.5px dashed ${dark ? 'var(--lino-blue)' : 'var(--lino-blue-soft-2)'}`,
            borderRadius: 14,
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6,
          }}>
            {[
              { key: 'VERIFIED',   label: '🟢 سطح ۲',  bg: 'var(--lino-green)' },
              { key: 'UNVERIFIED', label: '🟡 سطح ۱',  bg: 'var(--status-gold)' },
              { key: 'GUEST',      label: '🔴 مهمان', bg: 'var(--status-error)' },
            ].map(s => (
              <button
                key={s.key}
                onClick={() => setAuthStatus(s.key)}
                style={{
                  padding: '6px 4px', borderRadius: 8, border: 'none',
                  background: authStatus === s.key ? s.bg : (dark ? 'var(--dark-surface-page)' : '#FFFFFF'),
                  color: authStatus === s.key ? (s.key === 'UNVERIFIED' ? '#000' : '#FFF') : fg,
                  fontWeight: authStatus === s.key ? 700 : 500, fontSize: 10, cursor: 'pointer',
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </details>
      )}

      <ShareAccountModal
        open={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        dark={dark}
        wallet={wallet}
      />
    </div>
  );
}
