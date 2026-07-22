import React, { useState } from 'react';
import { BottomNav, BottomSheet, Icon } from './design-system/index.js';
import { Home } from './screens/Home.jsx';
import { Transfer } from './screens/Transfer.jsx';
import { Financial } from './screens/Financial.jsx';
import { Investment } from './screens/Investment.jsx';
import { International } from './screens/International.jsx';
import { Profile } from './screens/Profile.jsx';
import { TransferCenter } from './screens/TransferCenter.jsx';
import { TransactionCenter } from './screens/TransactionCenter.jsx';
import { CurrencyExchange } from './screens/CurrencyExchange.jsx';
import { FlowRouter } from './screens/financial/FlowRouter.jsx';

function StatusBar({ dark }) {
  const c = dark ? '#fff' : '#121826';
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px', fontFamily: 'var(--font-en)', fontWeight: 600, fontSize: 13, color: c }}>
      <span>9:41</span>
      <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <span style={{ display: 'flex', gap: 2, alignItems: 'flex-end' }}>
          <span style={{ width: 3, height: 5, background: c, borderRadius: 1 }} />
          <span style={{ width: 3, height: 7, background: c, borderRadius: 1 }} />
          <span style={{ width: 3, height: 9, background: c, borderRadius: 1 }} />
          <span style={{ width: 3, height: 11, background: c, borderRadius: 1 }} />
        </span>
        <Icon name="wifi" size={13} color={c} />
        <span style={{ border: `1px solid ${c}`, borderRadius: 3, padding: '1px 3px', display: 'inline-flex' }}>
          <span style={{ width: 14, height: 7, background: c, borderRadius: 1 }} />
        </span>
      </span>
    </div>
  );
}

export function App() {
  const [tab, setTab] = useState('home');
  const [walletIndex, setWalletIndex] = useState(0);
  const [dark, setDark] = useState(false);
  const [transferSheetOpen, setTransferSheetOpen] = useState(false);
  const [activeFlow, setActiveFlow] = useState(null); // { key, preset } | null

  const goHome = () => setTab('home');
  const exitFlow = () => { setActiveFlow(null); setTab('home'); };

  const screens = {
    home: (
      <Home
        dark={dark}
        setDark={setDark}
        walletIndex={walletIndex}
        setWalletIndex={setWalletIndex}
        onOpenTransfer={() => setTransferSheetOpen(true)}
        onOpenExchange={() => setTab('currencyExchange')}
        onOpenTransactions={() => setTab('transactionCenter')}
      />
    ),
    financial: (
      <Financial
        dark={dark}
        onOpenTransfer={() => setTransferSheetOpen(true)}
        onOpenFlow={(key, preset) => setActiveFlow({ key, preset })}
      />
    ),
    investment: <Investment dark={dark} />,
    international: <International dark={dark} />,
    profile: <Profile dark={dark} />,
    transfer: <Transfer dark={dark} walletIndex={walletIndex} />,
    transactionCenter: <TransactionCenter dark={dark} onBack={goHome} />,
    currencyExchange: <CurrencyExchange dark={dark} onBack={goHome} />,
  };

  // Navigating a bottom-nav tab always exits whatever Financial Services flow is
  // in progress, so the nav stays clickable and predictable from anywhere.
  function changeTab(key) {
    setActiveFlow(null);
    setTab(key);
  }

  return (
    <div style={{ minHeight: '100vh', background: '#E8EDF2', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32, fontFamily: 'var(--font-fa)' }}>
      <div dir="rtl" style={{ position: 'relative', width: 393, height: 852, borderRadius: 44, overflow: 'hidden', background: dark ? 'var(--dark-surface-page)' : '#fff', boxShadow: 'var(--shadow-card)', display: 'flex', flexDirection: 'column', border: '1px solid rgba(6,71,137,0.1)' }}>
        <StatusBar dark={dark} />
        <div className="lino-scroll" style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 1 }}>
            {activeFlow ? <FlowRouter flow={activeFlow} dark={dark} onExit={exitFlow} /> : screens[tab]}
          </div>
          <div style={{ position: 'sticky', bottom: 0, flexShrink: 0, zIndex: 10 }}>
            <BottomNav active={tab} dark={dark} onChange={changeTab} />
          </div>
        </div>

        <BottomSheet open={transferSheetOpen} onClose={() => setTransferSheetOpen(false)} dark={dark} title="انتقال">
          <TransferCenter dark={dark} onSelect={() => setTransferSheetOpen(false)} />
        </BottomSheet>
      </div>
    </div>
  );
}
