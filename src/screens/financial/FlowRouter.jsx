import React from 'react';
import { InternetPackages } from './InternetPackages.jsx';
import { MobileRecharge } from './MobileRecharge.jsx';
import { BillsFlow } from './BillsFlow.jsx';
import { CarServicesFlow } from './CarServicesFlow.jsx';
import { InsuranceFlow } from './InsuranceFlow.jsx';
import { LoansFlow } from './LoansFlow.jsx';
import { CardToCardFlow } from './CardToCardFlow.jsx';
import { Lino2LinoFlow } from './Lino2LinoFlow.jsx';
import { IbanTransferFlow } from './IbanTransferFlow.jsx';
import { AISubscriptionsFlow } from '../international/AISubscriptionsFlow.jsx';
import { GiftCardsFlow } from '../international/GiftCardsFlow.jsx';
import { StreamingFlow } from '../international/StreamingFlow.jsx';
import { ESIMFlow } from '../international/ESIMFlow.jsx';
import { CurrencyTransferFlow } from '../international/CurrencyTransferFlow.jsx';

const FLOWS = {
  internet: InternetPackages,
  recharge: MobileRecharge,
  bills: BillsFlow,
  car: CarServicesFlow,
  insurance: InsuranceFlow,
  loans: LoansFlow,
  cardToCard: CardToCardFlow,
  lino2lino: Lino2LinoFlow,
  paya: (props) => <IbanTransferFlow {...props} variant="paya" />,
  satna: (props) => <IbanTransferFlow {...props} variant="satna" />,
  sheba: (props) => <IbanTransferFlow {...props} variant="sheba" />,
  aiSubscriptions: AISubscriptionsFlow,
  giftCards: GiftCardsFlow,
  streaming: StreamingFlow,
  esim: ESIMFlow,
  currencyTransfer: CurrencyTransferFlow,
};

/** Dispatches to the Financial Services flow matching `flow.key`, per the roadmap's per-service navigation. */
export function FlowRouter({ flow, dark, onExit, onPurchase }) {
  const Component = FLOWS[flow.key];
  if (!Component) return null;
  return <Component dark={dark} preset={flow.preset} onExit={onExit} onPurchase={onPurchase} />;
}
