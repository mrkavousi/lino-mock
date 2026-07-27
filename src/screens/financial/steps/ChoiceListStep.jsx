import React from 'react';
import { Button } from '../../../design-system/index.js';

/** Shared single-select option list (plan/value/package pickers) + a Continue button. */
export function ChoiceListStep({ dark, title, options, value, onSelect, onConfirm }) {
  const fg = dark ? '#FFFFFF' : '#000000';
  const sub = dark ? '#FFFFFF' : '#000000';
  return (
    <>
      {title && <div data-name="choice-list-title" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 14, color: fg }}>{title}</div>}
      <div data-name="choice-list-options" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {options.map(o => (
          <button key={o.key} onClick={() => onSelect(o.key)} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderRadius: 16, cursor: 'pointer',
            border: value === o.key ? '1.5px solid var(--lino-blue)' : `1px solid ${dark ? 'var(--dark-border)' : 'var(--border-default)'}`,
            background: value === o.key ? 'var(--lino-blue-soft)' : 'transparent', textAlign: 'right',
          }}>
            <div data-name="choice-item-info">
              <div data-name="choice-item-label" style={{ fontFamily: 'var(--font-fa)', fontWeight: 600, fontSize: 13, color: fg }}>{o.label}</div>
              {o.sub && <div data-name="choice-item-sub" style={{ fontFamily: 'var(--font-fa)', fontSize: 11, color: sub }}>{o.sub}</div>}
            </div>
            {o.price && <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, fontSize: 12, color: fg }}>{o.price}</span>}
          </button>
        ))}
      </div>
      <div data-name="choice-list-footer" style={{ marginTop: 'auto' }}>
        <Button variant="primary" fullWidth disabled={!value} onClick={onConfirm}>ادامه</Button>
      </div>
    </>
  );
}
