# Lino App

Vite + React frontend generated from the **Lino Design System** (Claude Design). A Persian (RTL) fintech super-app: Home/Dashboard, Transfer, Financial Services, Investment, International Services, and Profile screens, wrapped in a phone-shell shell with light/dark mode and multi-currency wallet switching.

## Structure

- `src/design-system/` — tokens (colors, spacing, typography), Vazir webfonts, and the component library (Icon, Button, Card, IconButton, StatusBadge, ProgressBar, BottomNav, WalletCard, TransactionRow, ServiceGridItem, ContactAvatar, BentoTile, SectionHeader, PromoBanner)
- `src/screens/` — the six app screens
- `src/App.jsx` — phone-shell shell + tab navigation
- `src/data.js` — mock data (contacts, transactions, wallets, service categories)

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
