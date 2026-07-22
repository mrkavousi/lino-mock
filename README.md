# Lino App

Vite + React frontend generated from the **Lino Design System** (Claude Design). A Persian (RTL) fintech super-app: Home/Dashboard, Transfer, Financial Services, Investment, International Services, and Profile screens, with light/dark mode and multi-currency wallet switching.

## Structure

- `src/design-system/` — tokens (colors, spacing, typography), Vazir webfonts, and the component library (Icon, Button, Card, IconButton, StatusBadge, ProgressBar, BottomNav, WalletCard, TransactionRow, ServiceGridItem, ContactAvatar, BentoTile, SectionHeader, PromoBanner)
- `src/screens/` — the app screens (Home, Transfer, Financial, Investment, International, Profile, TransferCenter, TransactionCenter, CurrencyExchange)
- `src/screens/financial/` — Financial Services flows (Internet, Recharge, Bills, Car Services, Insurance, Loans) plus the Money Transfer flows (Card to Card, Lino to Lino, Paya, Satna, Sheba) and their shared `FlowShell` + `steps/` (Amount, Choice List, Review, Auth, Receipt) — reused by every purchase/transfer flow in the app
- `src/screens/international/` — International Services flows (AI Subscriptions, Gift Cards, Streaming, eSIM), built on the same shared `FlowShell` + `steps/`
- `src/App.jsx` — responsive app shell (full-width on mobile, centered mobile-width column on desktop) + tab navigation
- `src/data.js` — mock data (contacts, transactions, wallets, service categories, recent card recipients)

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Changelog

- **2026-07-22 — International Services flows.** Implemented the International Services flows (`Lino_International_Services_Roadmap.md`): AI Subscriptions (plan → account type → billing period → review → auth → receipt), Gift Cards (value → review → auth → receipt), Streaming (plan → plan details → review → auth → receipt), and eSIM (data package → validity → review → auth → receipt). Each Bento tile on the International Services screen now opens its flow with the tapped service/country preset, via a new shared `ChoiceListStep` (plan/value/package picker + Continue button) alongside the existing Review/Auth/Receipt steps.
- **2026-07-22 — Money Transfer flows.** Implemented the Card to Card and Transfer Center flows (`Lino_Money_Transfer_Roadmap.md`): Card to Card (recent recipients or new transfer → card number → bank detection + card inquiry → amount → review → auth → receipt), Lino to Lino (contact search → amount → review → auth → receipt), and a shared `IbanTransferFlow` covering Paya (IBAN → amount → description → dynamic settlement cycle → review → auth → receipt), Satna (same, with a business-hours check instead of settlement cycles), and Sheba (IBAN → validation → amount → description → review → auth → receipt). The Transfer Center sheet and the Transfer tab's "انتقال جدید" button now route into these flows instead of only closing the sheet.
- **2026-07-22 — Responsive layout.** Removed the decorative phone-mockup frame (fixed 393×852 box, fake status bar, shadow/border) from `App.jsx`. The app now scrolls naturally as a real page and uses a responsive column (full width on mobile, centered at a 480px max-width on larger screens) instead of a fixed device frame.
