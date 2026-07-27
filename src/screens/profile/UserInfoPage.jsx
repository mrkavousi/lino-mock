import React, { useState } from 'react';
import { IconButton, Button, Icon } from '../../design-system/index.js';

/** Editable user information: first name, last name, email, mobile number. */
export function UserInfoPage({ dark, onBack }) {
  const [firstName, setFirstName] = useState('محمد هادی');
  const [lastName, setLastName] = useState('برکت');
  const [email, setEmail] = useState('hadi.barbari@gmail.com');
  const [mobile, setMobile] = useState('0912 345 6789');
  const [toast, setToast] = useState(false);

  const fg = dark ? '#FFFFFF' : '#000000';
  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-page)';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  const fieldStyle = {
    width: '100%', boxSizing: 'border-box', padding: '11px 12px', borderRadius: 12,
    border: `1px solid ${border}`, background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)',
    color: fg, fontSize: 12.5, fontFamily: 'var(--font-fa)', outline: 'none',
  };
  const labelStyle = { fontFamily: 'var(--font-fa)', fontSize: 11.5, fontWeight: 700, color: fg, marginBottom: 6, display: 'block' };

  function handleSave() {
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  }

  const fields = [
    { label: 'نام', value: firstName, set: setFirstName },
    { label: 'نام خانوادگی', value: lastName, set: setLastName },
    { label: 'ایمیل', value: email, set: setEmail, dir: 'ltr' },
    { label: 'شماره همراه', value: mobile, set: setMobile, dir: 'ltr' },
  ];

  return (
    <div data-name="user-info-page" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>اطلاعات کاربر</span>
      </div>

      <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 18, padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {fields.map(f => (
          <div key={f.label}>
            <label style={labelStyle}>{f.label}</label>
            <input
              type="text"
              value={f.value}
              dir={f.dir}
              onChange={(e) => f.set(e.target.value)}
              style={fieldStyle}
            />
          </div>
        ))}
      </div>

      <Button variant="primary" fullWidth icon="check" onClick={handleSave}>ذخیره تغییرات</Button>

      {toast && (
        <div style={{
          position: 'fixed', bottom: 90, left: '50%', transform: 'translateX(-50%)', zIndex: 30,
          background: 'var(--lino-blue)', color: '#FFFFFF', borderRadius: 14, padding: '12px 16px',
          display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 8px 24px rgba(6,71,137,0.35)',
          fontFamily: 'var(--font-fa)', fontSize: 12.5, fontWeight: 600,
        }}>
          <Icon name="circle-check" size={16} color="var(--lino-green)" />
          اطلاعات با موفقیت ذخیره شد.
        </div>
      )}
    </div>
  );
}
