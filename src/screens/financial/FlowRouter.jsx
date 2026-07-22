import React from 'react';
import { InternetPackages } from './InternetPackages.jsx';
import { MobileRecharge } from './MobileRecharge.jsx';
import { BillsFlow } from './BillsFlow.jsx';
import { CarServicesFlow } from './CarServicesFlow.jsx';
import { InsuranceFlow } from './InsuranceFlow.jsx';
import { LoansFlow } from './LoansFlow.jsx';

const FLOWS = {
  internet: InternetPackages,
  recharge: MobileRecharge,
  bills: BillsFlow,
  car: CarServicesFlow,
  insurance: InsuranceFlow,
  loans: LoansFlow,
};

/** Dispatches to the Financial Services flow matching `flow.key`, per the roadmap's per-service navigation. */
export function FlowRouter({ flow, dark, onExit }) {
  const Component = FLOWS[flow.key];
  if (!Component) return null;
  return <Component dark={dark} preset={flow.preset} onExit={onExit} />;
}
