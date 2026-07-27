import React, { useState } from 'react';
import { IconButton, Icon, Button } from '../../design-system/index.js';

const INITIAL_DEVICES = [
  { id: 1, name: 'iPhone 15 Pro', os: 'iOS 17.4', city: 'تهران', lastActive: 'اکنون فعال', isThisDevice: true, icon: 'smartphone' },
  { id: 2, name: 'Samsung Galaxy S23', os: 'Android 14', city: 'مشهد', lastActive: '۲ ساعت پیش', isThisDevice: false, icon: 'smartphone' },
  { id: 3, name: 'MacBook Air M2', os: 'macOS 14.4', city: 'تهران', lastActive: 'دیروز، ۱۸:۲۰', isThisDevice: false, icon: 'laptop' },
];

/** Connected Devices — active sessions with revoke support. */
export function DevicesPage({ dark, onBack }) {
  const [devices, setDevices] = useState(INITIAL_DEVICES);

  const fg = dark ? '#FFFFFF' : '#000000';
  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-page)';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  function revoke(id) {
    setDevices(list => list.filter(d => d.id !== id));
  }

  return (
    <div data-name="devices-page" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>دستگاه‌های متصل</span>
      </div>

      <div style={{
        background: 'linear-gradient(135deg, var(--lino-blue) 0%, var(--lino-blue-2) 100%)',
        borderRadius: 18, padding: 16, color: '#FFFFFF', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <div style={{ fontSize: 11, opacity: 0.85, fontFamily: 'var(--font-fa)' }}>تعداد دستگاه‌های فعال</div>
          <div style={{ fontSize: 22, fontWeight: 800, fontFamily: 'var(--font-en)' }}>{devices.length} دستگاه</div>
        </div>
        <div style={{ width: 44, height: 44, borderRadius: 14, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="monitor-smartphone" size={22} color="var(--lino-green)" />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {devices.map(d => (
          <div key={d.id} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 38, height: 38, borderRadius: 12, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name={d.icon} size={18} color="var(--lino-blue)" />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 13, color: fg }}>{d.name}</span>
                    {d.isThisDevice && (
                      <span style={{ fontSize: 9, fontWeight: 700, background: 'var(--lino-green)', color: 'var(--lino-blue)', padding: '2px 7px', borderRadius: 6, fontFamily: 'var(--font-fa)' }}>
                        این دستگاه
                      </span>
                    )}
                  </div>
                  <div style={{ fontFamily: 'var(--font-fa)', fontSize: 10.5, color: fg, marginTop: 2 }}>{d.os} • {d.city}</div>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `1px solid ${border}`, paddingTop: 8 }}>
              <span style={{ fontFamily: 'var(--font-fa)', fontSize: 10.5, color: fg }}>آخرین فعالیت: {d.lastActive}</span>
              {!d.isThisDevice && (
                <button
                  onClick={() => revoke(d.id)}
                  style={{ background: 'none', border: 'none', color: 'var(--status-error)', fontSize: 11, fontWeight: 700, fontFamily: 'var(--font-fa)', cursor: 'pointer' }}
                >
                  حذف دسترسی
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
