import React, { useState } from 'react';
import { IconButton, Icon, Button, Switch } from '../design-system/index.js';

const DEFAULT_SETTINGS = {
  IRR: { isFrozen: false, biometric: true, hideOnLaunch: true, notifications: true, dailyLimit: '50,000,000' },
  USD: { isFrozen: false, biometric: true, hideOnLaunch: true, notifications: false, dailyLimit: '5,000' },
  TRY: { isFrozen: false, biometric: true, hideOnLaunch: true, notifications: true, dailyLimit: '10,000' },
  GOLD: { isFrozen: false, biometric: true, hideOnLaunch: true, notifications: true, dailyLimit: '20' },
  SILVER: { isFrozen: false, biometric: true, hideOnLaunch: true, notifications: true, dailyLimit: '300' },
};

const LIMIT_OPTIONS = {
  IRR: ['50,000,000', '100,000,000', '250,000,000'],
  USD: ['2,500', '10,000', '25,000'],
  TRY: ['5,000', '25,000', '50,000'],
  GOLD: ['5', '20', '50'],
  SILVER: ['100', '300', '600'],
};

/** Dedicated Wallet Settings page (Feature 04) — reached via standard mobile
 *  navigation (Wallet → Wallet Settings) from a wallet card's Settings icon.
 *  Only wallet management/security settings live here: no Wallet ID, no
 *  Share Account, no Rename, no QR — those live on the card back face and
 *  the Share Account modal. */
export function WalletSettingsPage({ dark, wallet, onBack }) {
  const [settingsByCurrency, setSettingsByCurrency] = useState(DEFAULT_SETTINGS);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordSaved, setPasswordSaved] = useState(false);

  if (!wallet) return null;

  const settings = settingsByCurrency[wallet.currency] || DEFAULT_SETTINGS.IRR;
  const limitOptions = LIMIT_OPTIONS[wallet.currency] || LIMIT_OPTIONS.IRR;

  const fg = dark ? '#FFFFFF' : '#000000';
  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-soft)';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  function patchSettings(patch) {
    setSettingsByCurrency(prev => ({
      ...prev,
      [wallet.currency]: { ...(prev[wallet.currency] || DEFAULT_SETTINGS.IRR), ...patch },
    }));
  }

  function handleSavePassword() {
    if (!newPassword || newPassword !== confirmPassword) return;
    setPasswordSaved(true);
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => { setPasswordSaved(false); setPasswordOpen(false); }, 1200);
  }

  const rowStyle = {
    background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: 14,
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12,
    boxShadow: 'var(--shadow-card-rest)',
    transition: 'box-shadow var(--motion-base) var(--ease-out), transform var(--motion-fast) var(--ease-spring-2)',
  };
  const rowTextStyle = { fontWeight: 700, fontSize: 13, color: fg, fontFamily: 'var(--font-fa)' };
  const rowSubTextStyle = { fontSize: 11, color: fg, fontFamily: 'var(--font-fa)', marginTop: 2 };
  const iconBoxStyle = {
    width: 34, height: 34, borderRadius: 10, background: 'var(--lino-blue-soft)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  };

  return (
    <div data-name="wallet-settings-page" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>

      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <div>
          <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>تنظیمات کیف پول</span>
        </div>
        <span style={{
          fontSize: 10.5, fontWeight: 700, background: dark ? 'var(--lino-blue-soft-2)' : 'var(--lino-blue-soft)',
          color: 'var(--lino-blue)', padding: '2px 8px', borderRadius: 8, fontFamily: 'var(--font-en)', marginRight: 'auto',
        }}>
          {wallet.currency}
        </span>
      </div>

      {/* Change Wallet Password */}
      <div style={{ ...rowStyle, flexDirection: 'column', alignItems: 'stretch', gap: passwordOpen ? 14 : 0 }}>
        <div
          onClick={() => setPasswordOpen(o => !o)}
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={iconBoxStyle}><Icon name="key-round" size={16} color="var(--lino-blue)" /></div>
            <span style={rowTextStyle}>تغییر رمز عبور کیف پول</span>
          </div>
          <Icon name={passwordOpen ? 'chevron-up' : 'chevron-down'} size={16} color={fg} />
        </div>

        {passwordOpen && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="رمز عبور جدید"
              style={{
                width: '100%', boxSizing: 'border-box', padding: '10px 12px', borderRadius: 10,
                border: `1px solid ${border}`, background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
                color: fg, fontSize: 12, fontFamily: 'var(--font-fa)', outline: 'none',
              }}
            />
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="تکرار رمز عبور جدید"
              style={{
                width: '100%', boxSizing: 'border-box', padding: '10px 12px', borderRadius: 10,
                border: `1px solid ${border}`, background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
                color: fg, fontSize: 12, fontFamily: 'var(--font-fa)', outline: 'none',
              }}
            />
            <Button
              variant="primary" size="sm" icon={passwordSaved ? 'check' : 'check'}
              disabled={!newPassword || newPassword !== confirmPassword}
              onClick={handleSavePassword}
            >
              {passwordSaved ? 'رمز عبور تغییر کرد' : 'ذخیره رمز جدید'}
            </Button>
          </div>
        )}
      </div>

      {/* Temporarily Block Wallet */}
      <div style={rowStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={iconBoxStyle}><Icon name="lock" size={16} color="var(--lino-blue)" /></div>
          <div>
            <div style={rowTextStyle}>مسدودسازی موقت کیف پول</div>
            <div style={rowSubTextStyle}>غیرفعال کردن موقت واریز و برداشت از این کیف پول</div>
          </div>
        </div>
        <Switch checked={settings.isFrozen} onChange={(v) => patchSettings({ isFrozen: v })} ariaLabel="مسدودسازی موقت" />
      </div>

      {/* Biometric Authentication */}
      <div style={rowStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={iconBoxStyle}><Icon name="fingerprint" size={16} color="var(--lino-blue)" /></div>
          <div>
            <div style={rowTextStyle}>احراز هویت بیومتریک</div>
            <div style={rowSubTextStyle}>تایید اثر انگشت یا چهره هنگام برداشت و انتقال</div>
          </div>
        </div>
        <Switch checked={settings.biometric} onChange={(v) => patchSettings({ biometric: v })} ariaLabel="احراز هویت بیومتریک" />
      </div>

      {/* Hide Balance on App Launch */}
      <div style={rowStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={iconBoxStyle}><Icon name="eye-off" size={16} color="var(--lino-blue)" /></div>
          <div>
            <div style={rowTextStyle}>مخفی‌سازی موجودی هنگام ورود</div>
            <div style={rowSubTextStyle}>پنهان کردن موجودی این کیف پول در باز شدن اپلیکیشن</div>
          </div>
        </div>
        <Switch checked={settings.hideOnLaunch} onChange={(v) => patchSettings({ hideOnLaunch: v })} ariaLabel="مخفی‌سازی موجودی هنگام ورود" />
      </div>

      {/* Deposit & Withdrawal Notifications */}
      <div style={rowStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={iconBoxStyle}><Icon name="bell" size={16} color="var(--lino-blue)" /></div>
          <div>
            <div style={rowTextStyle}>اعلان واریز و برداشت</div>
            <div style={rowSubTextStyle}>ارسال نوتیفیکیشن پس از تغییر موجودی کیف پول</div>
          </div>
        </div>
        <Switch checked={settings.notifications} onChange={(v) => patchSettings({ notifications: v })} ariaLabel="اعلان واریز و برداشت" />
      </div>

      {/* Daily Transfer Limit */}
      <div style={{ ...rowStyle, flexDirection: 'column', alignItems: 'stretch', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={iconBoxStyle}><Icon name="sliders-horizontal" size={16} color="var(--lino-blue)" /></div>
          <div>
            <div style={rowTextStyle}>سقف انتقال روزانه</div>
            <div style={rowSubTextStyle}>سقف جاری: {settings.dailyLimit} {wallet.currency}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {limitOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => patchSettings({ dailyLimit: opt })}
              style={{
                flex: 1, padding: '8px 4px', borderRadius: 10, border: `1px solid ${settings.dailyLimit === opt ? 'var(--lino-blue)' : border}`,
                background: settings.dailyLimit === opt ? (dark ? 'var(--lino-blue-soft-2)' : 'var(--lino-blue-soft)') : 'transparent',
                color: settings.dailyLimit === opt ? 'var(--lino-blue)' : fg,
                fontWeight: settings.dailyLimit === opt ? 700 : 500, fontSize: 11, fontFamily: 'var(--font-fa)', cursor: 'pointer',
                transition: 'all 150ms ease',
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
