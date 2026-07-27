import React, { useState } from 'react';
import { IconButton, Icon, Button, Switch } from '../design-system/index.js';
import { copyToClipboard } from '../utils/clipboard.js';

const DEFAULT_DAILY_LIMIT = {
  IRR: '50,000,000',
  USD: '5,000',
  TRY: '10,000',
  GOLD: '20',
  SILVER: '300',
};

const LIMIT_OPTIONS_BY_CURRENCY = {
  IRR: ['10,000,000', '50,000,000', '100,000,000'],
  USD: ['1,000', '5,000', '10,000'],
  TRY: ['2,000', '10,000', '25,000'],
  GOLD: ['5', '20', '50'],
  SILVER: ['100', '300', '600'],
};

/** Dedicated Card Settings page (Card Module Updates — Final). Reached from
 *  the "تنظیمات" Quick Access button — no Bottom Sheet. Card header (name,
 *  currency badge, status, 16-digit number + Copy) lives only on this page,
 *  never on the main Cards screen. Freezing is a Quick Access action with its
 *  own confirm dialog, so there's no freeze toggle here — only PIN change,
 *  nickname, SMS notifications and the daily limit. */
export function CardSettingsPage({ dark, wallet, settings = {}, onUpdateSettings, onBack }) {
  if (!wallet) return null;

  const currentSettings = {
    isFrozen: false,
    smsNotice: true,
    dailyLimit: DEFAULT_DAILY_LIMIT[wallet.currency] || '10,000',
    alias: '',
    ...settings,
  };

  const [pinOpen, setPinOpen] = useState(false);
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [pinSaved, setPinSaved] = useState(false);

  const [aliasOpen, setAliasOpen] = useState(false);
  const [aliasInput, setAliasInput] = useState(currentSettings.alias || '');

  const [copied, setCopied] = useState(false);

  const fg = dark ? '#FFFFFF' : '#000000';
  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-soft)';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  const limitOptions = LIMIT_OPTIONS_BY_CURRENCY[wallet.currency] || LIMIT_OPTIONS_BY_CURRENCY.TRY;
  const cardNumber = (wallet.cardNumber || '').trim();

  function patchSettings(patch) {
    onUpdateSettings({ ...currentSettings, ...patch });
  }

  function handleSavePin() {
    if (!currentPin || !newPin || newPin !== confirmPin) return;
    setPinSaved(true);
    setCurrentPin('');
    setNewPin('');
    setConfirmPin('');
    setTimeout(() => { setPinSaved(false); setPinOpen(false); }, 1200);
  }

  function handleSaveAlias() {
    patchSettings({ alias: aliasInput.trim() });
    setAliasOpen(false);
  }

  function handleCopyCardNumber() {
    copyToClipboard(cardNumber.replace(/\s/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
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
  const pinInputStyle = {
    width: '100%', boxSizing: 'border-box', padding: '10px 12px', borderRadius: 10,
    border: `1px solid ${border}`, background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
    color: fg, fontSize: 12, fontFamily: 'var(--font-en)', textAlign: 'center', letterSpacing: 2, outline: 'none',
  };

  return (
    <div data-name="card-settings-page" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>

      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>تنظیمات کارت</span>
      </div>

      {/* Card Header Summary — name, currency badge, status, number + Copy */}
      <div data-name="card-summary-box" style={{
        background: 'linear-gradient(135deg, var(--lino-blue) 0%, var(--lino-blue-2) 100%)',
        borderRadius: 18, padding: 16, color: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 12,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 14, fontWeight: 700, fontFamily: 'var(--font-fa)' }}>
                {currentSettings.alias || wallet.title || 'کارت لینو'}
              </span>
              <span style={{ fontSize: 10.5, fontWeight: 700, background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: 8, fontFamily: 'var(--font-en)' }}>
                {wallet.currency}
              </span>
            </div>
          </div>
          <span style={{
            fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 999,
            background: currentSettings.isFrozen ? 'var(--status-error)' : 'var(--lino-green)',
            color: currentSettings.isFrozen ? '#FFFFFF' : 'var(--lino-blue)',
            display: 'inline-flex', alignItems: 'center', gap: 4, flexShrink: 0,
          }}>
            <Icon name={currentSettings.isFrozen ? 'lock' : 'circle-check'} size={12} color="currentColor" />
            {currentSettings.isFrozen ? 'مسدود شده' : 'کارت فعال'}
          </span>
        </div>

        <div style={{ background: 'rgba(0,0,0,0.18)', borderRadius: 12, padding: '10px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <span style={{ fontFamily: 'var(--font-en)', fontSize: 14, fontWeight: 700, letterSpacing: 1.5 }}>
            {cardNumber || '—'}
          </span>
          <button
            onClick={handleCopyCardNumber}
            aria-label="کپی شماره کارت"
            style={{ background: 'rgba(255,255,255,0.2)', border: 'none', width: 30, height: 30, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}
          >
            <Icon name={copied ? 'check' : 'copy'} size={14} color="#FFFFFF" />
          </button>
        </div>
      </div>

      {/* Change Card PIN — Expandable */}
      <div style={{ ...rowStyle, flexDirection: 'column', alignItems: 'stretch', gap: pinOpen ? 14 : 0 }}>
        <div onClick={() => setPinOpen(o => !o)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={iconBoxStyle}><Icon name="key" size={16} color="var(--lino-blue)" /></div>
            <span style={rowTextStyle}>تغییر رمز کارت</span>
          </div>
          <Icon name={pinOpen ? 'chevron-up' : 'chevron-down'} size={16} color={fg} />
        </div>

        {pinOpen && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <input type="password" maxLength={4} value={currentPin} onChange={(e) => setCurrentPin(e.target.value.replace(/\D/g, ''))} placeholder="رمز فعلی (۴ رقم)" style={pinInputStyle} />
            <input type="password" maxLength={4} value={newPin} onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))} placeholder="رمز جدید (۴ رقم)" style={pinInputStyle} />
            <input type="password" maxLength={4} value={confirmPin} onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ''))} placeholder="تایید رمز جدید (۴ رقم)" style={pinInputStyle} />
            <Button
              variant="primary" size="sm" icon="check"
              disabled={!currentPin || !newPin || newPin !== confirmPin}
              onClick={handleSavePin}
            >
              {pinSaved ? 'رمز کارت با موفقیت تغییر کرد' : 'ثبت رمز جدید کارت'}
            </Button>
          </div>
        )}
      </div>

      {/* Card Nickname — Expandable */}
      <div style={{ ...rowStyle, flexDirection: 'column', alignItems: 'stretch', gap: aliasOpen ? 14 : 0 }}>
        <div onClick={() => setAliasOpen(o => !o)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={iconBoxStyle}><Icon name="tag" size={16} color="var(--lino-blue)" /></div>
            <div>
              <div style={rowTextStyle}>نام مستعار کارت</div>
              {!aliasOpen && currentSettings.alias && (
                <div style={rowSubTextStyle}>«{currentSettings.alias}»</div>
              )}
            </div>
          </div>
          <Icon name={aliasOpen ? 'chevron-up' : 'chevron-down'} size={16} color={fg} />
        </div>

        {aliasOpen && (
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              type="text"
              value={aliasInput}
              onChange={(e) => setAliasInput(e.target.value)}
              placeholder="مثلا: کارت اصلی، حساب پس‌انداز"
              style={{
                flex: 1, padding: '8px 12px', borderRadius: 10, border: `1px solid ${border}`,
                background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)', color: fg, fontSize: 12, fontFamily: 'var(--font-fa)', outline: 'none',
              }}
            />
            <Button variant="primary" size="sm" onClick={handleSaveAlias} style={{ padding: '6px 14px' }}>ثبت</Button>
          </div>
        )}
      </div>

      {/* SMS Notification Switch */}
      <div style={rowStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={iconBoxStyle}><Icon name="message-square" size={16} color="var(--lino-blue)" /></div>
          <div>
            <div style={rowTextStyle}>اطلاعیه‌های پیامکی</div>
            <div style={rowSubTextStyle}>ارسال پیامک آنی پس از هر تراکنش</div>
          </div>
        </div>
        <Switch checked={currentSettings.smsNotice} onChange={() => patchSettings({ smsNotice: !currentSettings.smsNotice })} ariaLabel="پیامک تراکنش" />
      </div>

      {/* Daily Transfer Limit */}
      <div style={{ ...rowStyle, flexDirection: 'column', alignItems: 'stretch', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={iconBoxStyle}><Icon name="sliders-horizontal" size={16} color="var(--lino-blue)" /></div>
          <div>
            <div style={rowTextStyle}>سقف برداشت روزانه</div>
            <div style={rowSubTextStyle}>مبلغ جاری: {currentSettings.dailyLimit} {wallet.currency}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {limitOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => patchSettings({ dailyLimit: opt })}
              style={{
                flex: 1, padding: '8px 4px', borderRadius: 10, border: `1px solid ${currentSettings.dailyLimit === opt ? 'var(--lino-blue)' : border}`,
                background: currentSettings.dailyLimit === opt ? (dark ? 'var(--lino-blue-soft-2)' : 'var(--lino-blue-soft)') : 'transparent',
                color: currentSettings.dailyLimit === opt ? 'var(--lino-blue)' : fg,
                fontWeight: currentSettings.dailyLimit === opt ? 700 : 500, fontSize: 11, fontFamily: 'var(--font-fa)', cursor: 'pointer',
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
