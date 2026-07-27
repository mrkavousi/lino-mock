import React, { useState } from 'react';
import { IconButton, Icon, Button } from '../../design-system/index.js';

const MAX_FINGERPRINTS = 5;

/** Biometrics — up to 5 registered fingerprints, with rename/delete. */
export function BiometricsPage({ dark, onBack }) {
  const [fingerprints, setFingerprints] = useState([
    { id: 1, name: 'انگشت شست راست' },
    { id: 2, name: 'انگشت اشاره راست' },
  ]);
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');

  const fg = dark ? '#FFFFFF' : '#000000';
  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-page)';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  function addFingerprint() {
    if (fingerprints.length >= MAX_FINGERPRINTS) return;
    const nextId = Math.max(0, ...fingerprints.map(f => f.id)) + 1;
    setFingerprints(list => [...list, { id: nextId, name: `اثر انگشت ${list.length + 1}` }]);
  }

  function removeFingerprint(id) {
    setFingerprints(list => list.filter(f => f.id !== id));
  }

  function startEdit(f) {
    setEditingId(f.id);
    setEditValue(f.name);
  }

  function saveEdit() {
    setFingerprints(list => list.map(f => f.id === editingId ? { ...f, name: editValue.trim() || f.name } : f));
    setEditingId(null);
  }

  return (
    <div data-name="biometrics-page" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>اثر انگشت و تشخیص چهره</span>
      </div>

      <div style={{
        background: 'linear-gradient(135deg, var(--lino-blue) 0%, var(--lino-blue-2) 100%)',
        borderRadius: 18, padding: 16, color: '#FFFFFF', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <div style={{ fontSize: 11, opacity: 0.85, fontFamily: 'var(--font-fa)' }}>اثرانگشت‌های ثبت‌شده</div>
          <div style={{ fontSize: 20, fontWeight: 800, fontFamily: 'var(--font-en)' }}>{fingerprints.length} / {MAX_FINGERPRINTS}</div>
        </div>
        <div style={{ width: 44, height: 44, borderRadius: 14, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="fingerprint" size={22} color="var(--lino-green)" />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {fingerprints.map(f => (
          <div key={f.id} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: 14 }}>
            {editingId === f.id ? (
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  autoFocus
                  style={{
                    flex: 1, padding: '8px 12px', borderRadius: 10, border: `1px solid ${border}`,
                    background: dark ? 'var(--dark-surface-page)' : 'var(--surface-muted)', color: fg, fontSize: 12, fontFamily: 'var(--font-fa)', outline: 'none',
                  }}
                />
                <Button variant="primary" size="sm" onClick={saveEdit} style={{ padding: '6px 14px' }}>ثبت</Button>
              </div>
            ) : (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--lino-blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name="fingerprint" size={16} color="var(--lino-blue)" />
                  </div>
                  <span style={{ fontWeight: 700, fontSize: 13, color: fg, fontFamily: 'var(--font-fa)' }}>{f.name}</span>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button onClick={() => startEdit(f)} aria-label="تغییر نام" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                    <Icon name="pencil" size={16} color="var(--lino-blue)" />
                  </button>
                  <button onClick={() => removeFingerprint(f.id)} aria-label="حذف" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                    <Icon name="trash-2" size={16} color="var(--status-error)" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
        {fingerprints.length === 0 && (
          <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: 20, textAlign: 'center', color: fg, fontSize: 12, fontFamily: 'var(--font-fa)' }}>
            هنوز اثر انگشتی ثبت نشده است
          </div>
        )}
      </div>

      <Button
        variant="primary" fullWidth icon="fingerprint"
        disabled={fingerprints.length >= MAX_FINGERPRINTS}
        onClick={addFingerprint}
      >
        {fingerprints.length >= MAX_FINGERPRINTS ? 'به سقف ۵ اثر انگشت رسیده‌اید' : 'ثبت اثر انگشت جدید'}
      </Button>
    </div>
  );
}
