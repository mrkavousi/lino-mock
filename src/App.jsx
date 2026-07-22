import React, { useState } from 'react';
import { BottomNav, BottomSheet } from './design-system/index.js';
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
    international: <International dark={dark} onOpenFlow={(key, preset) => setActiveFlow({ key, preset })} />,
    profile: <Profile dark={dark} />,
    transfer: <Transfer dark={dark} walletIndex={walletIndex} onOpenTransfer={() => setTransferSheetOpen(true)} />,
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
    <div style={{ minHeight: '100vh', background: dark ? 'var(--dark-surface-page)' : '#E8EDF2', display: 'flex', justifyContent: 'center' }}>
      <div dir="rtl" className="lino-app-shell" style={{ maxWidth: 480, width: '100%', background: dark ? 'var(--dark-surface-page)' : '#fff', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-fa)' }}>
        <div className="lino-scroll" style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 1 }}>
            {activeFlow ? <FlowRouter flow={activeFlow} dark={dark} onExit={exitFlow} /> : screens[tab]}
          </div>
          <div style={{ position: 'sticky', bottom: 0, flexShrink: 0, zIndex: 10 }}>
            <BottomNav active={tab} dark={dark} onChange={changeTab} />
          </div>
        </div>

        <BottomSheet open={transferSheetOpen} onClose={() => setTransferSheetOpen(false)} dark={dark} title="انتقال">
          <TransferCenter dark={dark} onSelect={(key) => { setTransferSheetOpen(false); setActiveFlow({ key }); }} />
        </BottomSheet>
      </div>
    </div>
  );
}
