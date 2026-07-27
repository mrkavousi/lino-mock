import React, { useState } from 'react';
import { BottomNav, BottomSheet } from './design-system/index.js';
import { Home } from './screens/Home.jsx';
import { Transfer } from './screens/Transfer.jsx';
import { Cards } from './screens/Cards.jsx';
import { GiftCard } from './screens/GiftCard.jsx';
import { Profile } from './screens/Profile.jsx';
import { TransferCenter } from './screens/TransferCenter.jsx';
import { TransactionCenter } from './screens/TransactionCenter.jsx';
import { CurrencyExchange } from './screens/CurrencyExchange.jsx';
import { WalletSettingsPage } from './screens/WalletSettingsPage.jsx';
import { CardSettingsPage } from './screens/CardSettingsPage.jsx';
import { wallets } from './data.js';
import { FlowRouter } from './screens/financial/FlowRouter.jsx';
import { AuthModal } from './screens/AuthModal.jsx';
import { KycPromptModal } from './screens/KycPromptModal.jsx';
import { SplashScreen } from './screens/SplashScreen.jsx';

export function App() {
  const [tab, setTab] = useState('wallet');
  const [walletIndex, setWalletIndex] = useState(0);
  const [dark, setDark] = useState(false);
  const [transferSheetOpen, setTransferSheetOpen] = useState(false);
  const [activeFlow, setActiveFlow] = useState(null); // { key, preset } | null
  const [profileSection, setProfileSection] = useState('main'); // 'main' | 'verification'
  const [purchaseHistory, setPurchaseHistory] = useState([]);
  const [allCardSettings, setAllCardSettings] = useState({
    IRR: { isFrozen: false, smsNotice: true, dailyLimit: '50,000,000', alias: 'کارت اصلی ریالی' },
    USD: { isFrozen: false, smsNotice: false, dailyLimit: '5,000', alias: 'ویزا کارت مجازی' },
    TRY: { isFrozen: false, smsNotice: true, dailyLimit: '10,000', alias: 'لیر کارت ترکیه' },
    GOLD: { isFrozen: false, smsNotice: true, dailyLimit: '20', alias: 'کارت طلا' },
    SILVER: { isFrozen: false, smsNotice: true, dailyLimit: '300', alias: 'کارت نقره' },
  });

  // User Auth & KYC status: 'VERIFIED' | 'UNVERIFIED' | 'GUEST'
  const [authStatus, setAuthStatus] = useState('VERIFIED');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [kycPromptOpen, setKycPromptOpen] = useState(false);

  const addPurchase = (entry) => setPurchaseHistory(list => [entry, ...list]);

  const goHome = () => setTab('wallet');
  const goCards = () => setTab('cards');
  function updateCardSettings(currency, updated) {
    setAllCardSettings(prev => ({ ...prev, [currency]: updated }));
  }
  const exitFlow = () => { setActiveFlow(null); setTab('wallet'); };
  const openProfile = () => { setActiveFlow(null); setProfileSection('main'); setTab('profile'); };
  const openVerification = () => { setActiveFlow(null); setProfileSection('verification'); setTab('profile'); };

  // Access guard for financial & wallet operations
  function checkAccess(actionCallback) {
    if (authStatus === 'VERIFIED') {
      actionCallback();
    } else if (authStatus === 'UNVERIFIED') {
      setKycPromptOpen(true);
    } else {
      setAuthModalOpen(true);
    }
  }

  function handleLoginSuccess(userData) {
    setAuthStatus(userData.kycStatus || 'VERIFIED');
    setAuthModalOpen(false);
  }

  // Render Splash & Login screen directly for unauthenticated / non-logged-in users ('GUEST')
  if (authStatus === 'GUEST') {
    return (
      <div data-name="app-letterbox" style={{ minHeight: '100vh', background: dark ? 'var(--dark-surface-page)' : '#E8EDF2', display: 'flex', justifyContent: 'center' }}>
        <div data-name="app-shell" dir="rtl" className="lino-app-shell" style={{ maxWidth: 480, width: '100%', background: dark ? 'var(--dark-surface-page)' : '#fff', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-fa)' }}>
          <SplashScreen
            dark={dark}
            onLoginSuccess={handleLoginSuccess}
          />
        </div>
      </div>
    );
  }

  const screens = {
    cards: (
      <Cards
        dark={dark}
        walletIndex={walletIndex}
        setWalletIndex={setWalletIndex}
        onOpenTransfer={() => checkAccess(() => setTab('transfer'))}
        cardSettings={allCardSettings}
        onUpdateCardSettings={updateCardSettings}
        onOpenCardSettings={() => checkAccess(() => setTab('cardSettings'))}
      />
    ),
    giftCard: (
      <GiftCard
        dark={dark}
        onPurchaseGiftCard={addPurchase}
        purchaseHistory={purchaseHistory}
      />
    ),
    wallet: (
      <Home
        dark={dark}
        setDark={setDark}
        walletIndex={walletIndex}
        setWalletIndex={setWalletIndex}
        onOpenTransfer={() => checkAccess(() => setTransferSheetOpen(true))}
        onOpenExchange={() => checkAccess(() => setTab('currencyExchange'))}
        onOpenTransactions={() => checkAccess(() => setTab('transactionCenter'))}
        onOpenWalletSettings={() => checkAccess(() => setTab('walletSettings'))}
        onOpenProfile={openProfile}
        onOpenVerification={openVerification}
      />
    ),
    transfer: (
      <Transfer
        dark={dark}
        walletIndex={walletIndex}
        onOpenTransfer={() => checkAccess(() => setTransferSheetOpen(true))}
      />
    ),
    profile: (
      <Profile
        dark={dark}
        setDark={setDark}
        initialSection={profileSection}
        purchaseHistory={purchaseHistory}
        authStatus={authStatus}
        setAuthStatus={setAuthStatus}
        onOpenAuthModal={() => setAuthModalOpen(true)}
        onOpenKycModal={() => setKycPromptOpen(true)}
        wallet={wallets[walletIndex] || wallets[0]}
      />
    ),
    transactionCenter: <TransactionCenter dark={dark} onBack={goHome} />,
    currencyExchange: <CurrencyExchange dark={dark} onBack={goHome} />,
    walletSettings: <WalletSettingsPage dark={dark} wallet={wallets[walletIndex] || wallets[0]} onBack={goHome} />,
    cardSettings: (
      <CardSettingsPage
        dark={dark}
        wallet={wallets[walletIndex] || wallets[0]}
        settings={allCardSettings[(wallets[walletIndex] || wallets[0]).currency]}
        onUpdateSettings={(updated) => updateCardSettings((wallets[walletIndex] || wallets[0]).currency, updated)}
        onBack={goCards}
      />
    ),
  };

  // Navigating a bottom-nav tab always exits whatever Financial Services flow is
  // in progress, so the nav stays clickable and predictable from anywhere.
  function changeTab(key) {
    setActiveFlow(null);
    if (key === 'profile') setProfileSection('main');
    setTab(key);
  }

  return (
    <div data-name="app-letterbox" style={{ minHeight: '100vh', background: dark ? 'var(--dark-surface-page)' : '#E8EDF2', display: 'flex', justifyContent: 'center' }}>
      <div data-name="app-shell" dir="rtl" className="lino-app-shell" style={{ maxWidth: 480, width: '100%', background: dark ? 'var(--dark-surface-page)' : '#fff', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-fa)' }}>
        <div data-name="app-scroll-container" className="lino-scroll" style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div data-name="active-screen-container" style={{ flex: 1 }}>
            {activeFlow ? <FlowRouter flow={activeFlow} dark={dark} onExit={exitFlow} onPurchase={addPurchase} /> : screens[tab]}
          </div>
          <div data-name="bottom-nav-wrapper" style={{ position: 'sticky', bottom: 0, flexShrink: 0, zIndex: 10 }}>
            <BottomNav active={tab} dark={dark} onChange={changeTab} />
          </div>
        </div>

        {/* Transfer Center BottomSheet */}
        <BottomSheet open={transferSheetOpen} onClose={() => setTransferSheetOpen(false)} dark={dark} title="انتقال">
          <TransferCenter dark={dark} onSelect={(key) => { setTransferSheetOpen(false); setActiveFlow({ key }); }} />
        </BottomSheet>

        {/* Authentication Modal (Login / Register / Iranian Phone & OTP) */}
        <AuthModal
          open={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          dark={dark}
          onLoginSuccess={handleLoginSuccess}
        />

        {/* KYC Required Prompt Modal for Unverified Users */}
        <KycPromptModal
          open={kycPromptOpen}
          onClose={() => setKycPromptOpen(false)}
          dark={dark}
          onStartKyc={() => setAuthModalOpen(true)}
        />
      </div>
    </div>
  );
}
