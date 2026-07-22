import React from 'react';

const CCY = {
  IRR: { label: 'ریال', symbol: 'IRR' },
  USD: { label: 'دلار', symbol: 'USD' },
  TRY: { label: 'لیر', symbol: 'TRY' },
};

/** Hero wallet/bank card — one of 3 swipeable currency accounts. */
export function WalletCard({ currency = 'IRR', balance = '10,000,000', last4 = '4291', expires = '12/28', activeDot = 0, dots = 3 }) {
  const c = CCY[currency] || CCY.IRR;
  return (
    <div style={{
      position: 'relative', width: '100%', aspectRatio: '1.68', borderRadius: 24,
      background: 'linear-gradient(135deg, var(--lino-blue) 0%, var(--lino-blue-2) 100%)',
      color: '#fff', padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      fontFamily: 'var(--font-en)', boxSizing: 'border-box',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontSize: 13, fontWeight: 600, opacity: 0.85 }}>{c.symbol}</span>
        <div style={{ width: 32, height: 32, borderRadius: 999, background: 'var(--status-gold)', boxShadow: '-10px 0 0 -4px var(--status-error)' }} />
      </div>
      <div>
        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 0.5 }}>TOTAL BALANCE</div>
        <div style={{ fontSize: 24, fontWeight: 700, margin: '4px 0' }}>{balance}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, opacity: 0.85, marginTop: 8 }}>
          <span>•••• •••• •••• {last4}</span>
          <span>{expires}</span>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: -18, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 4 }}>
        {Array.from({ length: dots }).map((_, i) => (
          <div key={i} style={{ width: 6, height: 6, borderRadius: 999, background: i === activeDot ? 'var(--lino-blue)' : 'var(--border-default)' }} />
        ))}
      </div>
    </div>
  );
}
