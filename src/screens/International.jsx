import React from 'react';
import { IconButton, BentoTile, SectionHeader } from '../design-system/index.js';
import { internationalGroups } from '../data.js';

export function International({ dark }) {
  const bg = dark ? 'var(--dark-surface-page)' : '#fff';
  const fg = dark ? '#F8FAFC' : 'var(--text-primary)';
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
            {g.tiles.map((t, i) => <BentoTile key={i} {...t} />)}
          </div>
        </div>
      ))}
    </div>
  );
}
