# Lino App — Version & Handover Notes

Living handover doc for any agent/developer picking up this repo. For a
date-stamped history of *what changed and why*, see the `## Changelog` section
in [README.md](README.md) — keep adding an entry there for every future
change, per standing convention.

## Current version

`0.1.0` (from `package.json`) — pre-release mock/prototype, not yet versioned
per feature. No tags/releases cut yet.

## Stack

- Vite 5 + React 18 (JSX, function components + hooks only, no class components)
- No router library — navigation is hand-rolled state (see below)
- No CSS framework/modules — all styling is inline `style={{}}` using CSS
  custom properties (design tokens) for values; the only real CSS files are
  `src/index.css` (global resets + universal scrollbar-hiding) and
  `src/design-system/tokens/*.css` (token definitions) + `base.css`/`fonts.css`
- No state management library — local `useState` in `App.jsx`, prop-drilled down
- No backend — `src/data.js` is 100% static mock data, no API calls anywhere
- No test suite exists yet
- Persian/RTL app (`dir="rtl"`), Vazir webfonts via `src/design-system/fonts/fonts.css`

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

## Architecture

### Navigation model (no router)

`src/App.jsx` owns all top-level navigation state:

- `tab` — which bottom-nav screen is showing (`home | financial | investment |
  international | profile | transfer | transactionCenter | currencyExchange`),
  rendered via a `screens[tab]` lookup object.
- `activeFlow` (`{ key, preset } | null`) — when set, a full-screen purchase/
  transfer flow renders instead of the tab screen, via `FlowRouter`
  (`src/screens/financial/FlowRouter.jsx`), which maps `key` to a flow
  component (Card to Card, Lino2Lino, IBAN/Paya/Satna/Sheba, Internet, Bills,
  Car Services, Insurance, Loans, AI Subscriptions, Gift Cards, Streaming,
  eSIM). Exiting a flow (`onExit`) clears `activeFlow` and returns to `home`.
- `profileSection` (`'main' | 'verification'`) — lets Profile open directly
  into its Verification sub-view (used when the Home header's verification
  badge is tapped) without a separate route/tab.
- `transferSheetOpen` — a `BottomSheet` overlay (see `TransferCenter.jsx`)
  that lists transfer methods and, on selection, closes itself and sets
  `activeFlow`.
- `changeTab(key)` is the only way the bottom nav switches tabs; it always
  clears `activeFlow` first so the nav stays clickable/predictable from
  anywhere in the app.
- `dark` (boolean) is the single global theme switch, toggled from Home's
  header and threaded as a `dark` prop through every screen/component.

**If you add a new screen or flow**, wire it through this same pattern —
don't introduce a router library or parallel navigation mechanism without
discussing it first; every existing screen assumes this shape.

### Shared flow architecture (reused by every purchase/transfer flow)

`src/screens/financial/FlowShell.jsx` provides the common chrome (back
button, title, `ProgressBar`) for every multi-step flow. Each flow composes
shared step components from `src/screens/financial/steps/`:

- `AmountStep` — amount entry
- `ChoiceListStep` — plan/value/package picker + Continue button (added for
  International Services; also reusable elsewhere)
- `ReviewStep` — confirm details before auth
- `AuthStep` — PIN pad
- `ReceiptStep` — success receipt

New flows (financial, transfer, or international) should compose these
existing steps rather than building new ones, unless the roadmap doc calls
for a genuinely new step type.

### Design system

`src/design-system/index.js` re-exports everything; import from there, not
from individual component files. Components are split into `core/`
(Button, Card, Icon, IconButton, BottomSheet), `data-display/` (WalletCard,
TransactionRow, ContactAvatar, ServiceGridItem, SectionHeader, BentoTile),
`feedback/` (StatusBadge, ProgressBar), `navigation/` (BottomNav), and
`marketing/` (PromoBanner).

Tokens live in `src/design-system/tokens/colors.css` (also spacing.css,
typography.css). Key brand tokens: `--lino-blue` (#064789), `--lino-blue-2`
(#043057, darker end used for card gradients/dark surfaces), `--lino-green`
(#B7DD00, primary accent/CTA color — also used in dark mode wherever
`--lino-blue` text would have poor contrast), plus light/dark neutral pairs
(`--surface-*` / `--dark-surface-*`, `--text-*` / dark equivalents) and
semantic status tokens (`--status-success/-bg`, `--status-pending/-bg`,
`--status-error/-bg/-dark`).

**Dark mode convention**: components take a `dark` boolean prop and choose
colors manually per-instance (no CSS `prefers-color-scheme` / class-based
theming) — e.g. `dark ? '#F8FAFC' : 'var(--text-primary)'`. When adding a new
component or screen, every text/background color must branch on `dark`; this
was the source of a real contrast bug fixed in the 2026-07-25 patch
(`TransactionRow`/`ContactAvatar` had no `dark` prop at all).

### `data-name` attributes

Every `<div>` across `src/` carries a `data-name="kebab-case"` attribute
(e.g. `data-name="wallet-hero-card"`) purely for DevTools/inspection —
no styling or behavioral role. **Keep this up when adding new divs**: name
every new `<div>` you introduce, kebab-case, descriptive of its role in that
component (see any existing screen for the pattern).

### Scrollbars

Native scrollbars are hidden globally via `src/index.css` (`scrollbar-width:
none` + `::-webkit-scrollbar { display: none }` on `*`), while scroll
behavior (wheel/touch/keyboard, `overflow: auto`) is preserved everywhere.
Do not reintroduce visible scrollbars; if a list needs a scroll-position
affordance, use a dot/pagination indicator pattern like the wallet carousel
(see `Home.jsx`) rather than a native scrollbar.

### Wallet carousel (Home screen)

`src/screens/Home.jsx`'s wallet card is a horizontally snap-scrolling
carousel (`scrollSnapType: 'x mandatory'`) across `wallets` (IRR/USD/TRY from
`src/data.js`), synced with an external 3-dot indicator (tap-to-navigate,
swipe-updates-active-dot via `onScroll` + nearest-card math). The Quick
Actions row (Transfer / Exchange / Transactions) and the dot indicator now
live *inside* the same rounded card block as the `WalletCard`, sharing its
`--lino-blue-2` background, so the whole thing reads as one seamless credit
card with action buttons beneath it — not three stacked pieces. If you touch
this again: keep the wrapper, dots, and quick-actions row on the same
background color, or the seam will reappear.

## Screens inventory

| Screen | File | Notes |
|---|---|---|
| Home | `screens/Home.jsx` | Wallet carousel + quick actions + recent transactions |
| Financial Services | `screens/Financial.jsx` | Category grid → flows in `screens/financial/` |
| Investment | `screens/Investment.jsx` | Static mock content, no flows yet |
| International Services | `screens/International.jsx` | Bento grid → flows in `screens/international/` |
| Profile | `screens/Profile.jsx` | Hosts `Verification.jsx` as an internal section |
| Verification | `screens/Verification.jsx` | KYC levels, benefits, doc upload toggle |
| Transfer (tab) | `screens/Transfer.jsx` | "انتقال جدید" → opens Transfer Center sheet |
| Transfer Center | `screens/TransferCenter.jsx` | Bottom-sheet method picker → `activeFlow` |
| Transaction Center | `screens/TransactionCenter.jsx` | Full transaction history + date filter |
| Currency Exchange | `screens/CurrencyExchange.jsx` | Wallet-to-wallet exchange |

## Known gaps / things a follow-up agent should know

- No automated tests exist; verification so far has been manual (dev server +
  headless Chrome screenshots via CDP during development, not committed
  anywhere).
- No backend/API integration — all data is mock (`src/data.js`); wiring a
  real backend is unstarted.
- Investment screen has no working flows yet (static promo content only) —
  only Financial, Transfer, and International Services have full purchase/
  transfer flows implemented per their respective roadmap docs
  (`Lino_Money_Transfer_Roadmap.md`, `Lino_International_Services_Roadmap.md`
  — check repo root/docs for these if present).
- No route persistence (no URL sync) — refreshing the page always returns to
  the Home tab; this is a mock/prototype, not a production nav stack.
- **Standing convention**: every future design/feature change should get a
  dated entry appended to `README.md`'s `## Changelog` section describing
  what changed and why — this has been followed consistently and should
  continue.
