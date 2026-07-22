import React from 'react';
import { IconButton, BentoTile, SectionHeader } from '../design-system/index.js';
import { internationalGroups } from '../data.js';

/** Maps an International Services group + tile label to a flow, per the roadmap's per-service navigation. */
function resolveFlow(groupTitle, label) {
  switch (groupTitle) {
    case 'اشتراک هوش مصنوعی':
      return { key: 'aiSubscriptions', preset: { service: label } };
    case 'گیفت کارت':
      return { key: 'giftCards', preset: { service: label } };
    case 'اشتراک فیلم و سریال':
      return { key: 'streaming', preset: { service: label } };
    case 'سیم کارت مجازی (E-sim)':
      return { key: 'esim', preset: { country: label } };
    default:
      return null;
  }
}

export function International({ dark, onOpenFlow }) {
  const bg = dark ? 'var(--dark-surface-page)' : '#fff';
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';

  function handleTile(groupTitle, label) {
    const flow = resolveFlow(groupTitle, label);
    if (flow) onOpenFlow(flow.key, flow.preset);
  }

  return (
    <div style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>خدمات بین المللی</span>
      </div>
      {internationalGroups.map(g => (
        <div key={g.title}>
          <SectionHeader title={g.title} dark={dark} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 8 }}>
            {g.tiles.map((t, i) => <BentoTile key={i} {...t} onClick={() => handleTile(g.title, t.label)} />)}
          </div>
        </div>
      ))}
    </div>
  );
}
