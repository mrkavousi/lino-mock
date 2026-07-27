import React from 'react';
import { IconButton, ProgressBar } from '../../design-system/index.js';

/** Shared shell for every Financial Services flow: back button, title, step progress. */
export function FlowShell({ dark, title, step, steps, onBack, children }) {
  const bg = dark ? 'var(--dark-surface-page)' : '#fff';
  const fg = dark ? '#FFFFFF' : '#000000';
  return (
    <div data-name="flow-shell-container" style={{ background: bg, minHeight: '100%', padding: '16px 20px 32px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div data-name="flow-header" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>{title}</span>
      </div>
      {steps > 1 && <ProgressBar step={step + 1} steps={steps} dark={dark} />}
      <div data-name="flow-content" style={{ display: 'flex', flexDirection: 'column', gap: 20, flex: 1 }}>
        {children}
      </div>
    </div>
  );
}
