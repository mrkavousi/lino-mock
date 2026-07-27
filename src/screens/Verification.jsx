import React, { useState } from 'react';
import { IconButton, Icon, Button, ProgressBar } from '../design-system/index.js';

const CURRENT_LEVEL = 2;
const LEVELS = [
  { level: 1, name: 'پایه', benefits: ['افتتاح حساب', 'مشاهده موجودی و گردش حساب'] },
  { level: 2, name: 'تأیید شده', benefits: ['انتقال کارت به کارت', 'لینو به لینو بدون کارمزد'] },
  { level: 3, name: 'پیشرفته', benefits: ['افزایش سقف انتقال روزانه', 'درخواست وام'], docs: ['تصویر کارت ملی', 'سلفی احراز هویت'] },
  { level: 4, name: 'ویژه', benefits: ['بدون محدودیت سقف انتقال', 'خدمات اختصاصی VIP'], docs: ['فیش حقوقی یا گردش حساب', 'مدرک آدرس محل سکونت'] },
];

function LevelCard({ dark, entry, status, uploaded, onToggleDoc }) {
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';
  const border = dark ? 'var(--dark-border)' : 'var(--border-default)';
  const docs = entry.docs || [];
  const allUploaded = docs.length > 0 && docs.every(d => uploaded.includes(`${entry.level}-${d}`));

  return (
    <div data-name="level-card" style={{
      border: `1px solid ${status === 'current' ? 'var(--lino-blue)' : border}`, borderRadius: 18, padding: 16,
      display: 'flex', flexDirection: 'column', gap: 10, opacity: status === 'locked' ? 0.9 : 1,
    }}>
      <div data-name="level-card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div data-name="level-title-row" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div data-name="level-status-icon-circle" style={{
            width: 30, height: 30, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            background: status === 'done' ? 'var(--lino-green)' : status === 'current' ? 'var(--lino-blue)' : (dark ? 'var(--dark-surface-card)' : 'var(--surface-muted)'),
          }}>
            <Icon
              name={status === 'done' ? 'check' : status === 'current' ? 'star' : 'lock'}
              size={14}
              color={status === 'done' ? 'var(--lino-blue)' : status === 'current' ? '#fff' : sub}
            />
          </div>
          <div data-name="level-title-text">
            <div data-name="level-title" style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 14, color: fg }}>سطح {entry.level} — {entry.name}</div>
            {status === 'current' && <div data-name="level-status-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: 'var(--lino-blue)' }}>سطح فعلی شما</div>}
            {status === 'done' && <div data-name="level-status-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: sub }}>تکمیل شده</div>}
            {status === 'locked' && <div data-name="level-status-label" style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: sub }}>قفل شده</div>}
          </div>
        </div>
      </div>

      <div data-name="level-benefits-list" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {entry.benefits.map(b => (
          <div key={b} data-name="level-benefit-row" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="check" size={12} color={sub} />
            <span style={{ fontFamily: 'var(--font-fa)', fontSize: 12, color: sub }}>{b}</span>
          </div>
        ))}
      </div>

      {status === 'locked' && docs.length > 0 && (
        <div data-name="required-docs-section" style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
          <div data-name="required-docs-title" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 12, color: fg }}>مدارک لازم</div>
          {docs.map(d => {
            const key = `${entry.level}-${d}`;
            const done = uploaded.includes(key);
            return (
              <button key={d} onClick={() => onToggleDoc(key)} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', borderRadius: 14, cursor: 'pointer',
                border: `1px solid ${done ? 'var(--lino-blue)' : border}`,
                background: done ? 'var(--lino-blue-soft)' : 'transparent',
              }}>
                <Icon name={done ? 'circle-check' : 'upload'} size={16} color={done ? 'var(--lino-blue)' : sub} />
                <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 500, fontSize: 12, color: fg }}>{d}</span>
              </button>
            );
          })}
          <Button variant={allUploaded ? 'primary' : 'secondary'} size="sm" disabled={!allUploaded} fullWidth>
            {allUploaded ? 'ارسال برای بررسی' : 'آپلود مدارک'}
          </Button>
        </div>
      )}
    </div>
  );
}

export function Verification({ dark, onBack }) {
  const [uploaded, setUploaded] = useState([]);
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';

  function toggleDoc(key) {
    setUploaded(u => u.includes(key) ? u.filter(x => x !== key) : [...u, key]);
  }

  return (
    <div data-name="verification-screen" style={{ background: dark ? 'var(--dark-surface-page)' : '#fff', minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>احراز هویت</span>
      </div>

      <div data-name="current-level-hero-card" style={{ background: 'linear-gradient(135deg,var(--lino-blue),var(--lino-blue-2))', borderRadius: 20, padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div data-name="current-level-summary-row" style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-fa)', fontSize: 12, color: '#fff' }}>
          <span>سطح فعلی: {LEVELS[CURRENT_LEVEL - 1].name}</span>
          <span>سطح {CURRENT_LEVEL} از {LEVELS.length}</span>
        </div>
        <ProgressBar step={CURRENT_LEVEL} steps={LEVELS.length} dark />
      </div>

      <div data-name="level-cards-list" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {LEVELS.map(entry => (
          <LevelCard
            key={entry.level}
            dark={dark}
            entry={entry}
            status={entry.level < CURRENT_LEVEL ? 'done' : entry.level === CURRENT_LEVEL ? 'current' : 'locked'}
            uploaded={uploaded}
            onToggleDoc={toggleDoc}
          />
        ))}
      </div>
    </div>
  );
}
