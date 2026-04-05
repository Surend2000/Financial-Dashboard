# FinTrack — Financial Dashboard

A sleek financial dashboard built with **React + Vite**, **MUI**, and **Redux Toolkit**.

---

## Quick Start

```bash
npm install
npm run dev
# Open http://localhost:5173
```

## Production Build

```bash
npm run build && npm run preview
```

---

## Project Structure

```
src/
├── store/
│   ├── index.js
│   └── slices/
│       ├── transactionsSlice.js   # CRUD + localStorage sync
│       ├── filtersSlice.js        # Search, filter, sort state
│       └── uiSlice.js             # Role, theme, sidebar
├── theme/theme.js                 # MUI dark + light themes
├── data/mockData.js               # 6-month generated transactions
├── components/
│   ├── Layout/                    # Sidebar, Header
│   ├── Dashboard/                 # Summary cards, charts
│   ├── Transactions/              # Table, filters, dialog
│   └── Insights/                  # KPIs, bar chart, observations
└── pages/                         # Dashboard, Transactions, Insights
```

---

## Features

### Dashboard
- 4 KPI summary cards (Balance, Income, Expenses, Savings Rate) with month-over-month trends
- 6-month area chart (income / expense / net)
- Spending breakdown pie chart + progress bars
- Recent transactions feed

### Transactions
- Paginated table (10/25/50 rows)
- Filter by: search, type, category, date range (7d/30d/3m/6m/all)
- Sort by date or amount
- Admin: Add / Edit / Delete transactions

### Role-Based UI (toggle in header)
| Feature | Viewer | Admin |
|---|---|---|
| View all pages | ✅ | ✅ |
| Add transaction | ❌ | ✅ |
| Edit / Delete | ❌ | ✅ |

### Insights
- Top spending category, savings rate, expense vs last month, avg daily spend
- Monthly income vs expense comparison bar chart
- 6 category breakdown bars
- 4 auto-generated financial observations

---

## State Management (Redux Toolkit)

| Slice | Responsibility |
|---|---|
| `transactions` | All transaction data, CRUD, localStorage |
| `filters` | Search, type, category, date, sort |
| `ui` | Role, theme mode, sidebar open state |

---

## Tech Stack

| | |
|---|---|
| React 18 + Vite | Framework + bundler |
| MUI v5 | Components + theming |
| Redux Toolkit + React Redux | State management |
| Recharts | Charts (area, pie, bar) |
| React Router v6 | Client-side routing |
| date-fns | Date utilities |
| @fontsource/dm-sans | DM Sans font |

---

## Data & Persistence

- **Mock data**: Auto-generated 6 months of transactions on first load
- **localStorage**: Transactions, role, and theme all persist across sessions
- To reset: clear `fintrack_transactions`, `fintrack_role`, `fintrack_theme` from localStorage

---

## Design Decisions

- **Slice-per-concern** Redux structure — isolated, testable state slices
- **Derived data** (totals, chart data, insights) via `useMemo` — store stays minimal
- **Role simulation** is pure UI state — no backend required for demo
- Dark-first design with mint green (`#4FFFB0`) primary accent
- Fully responsive — sidebar collapses to drawer on mobile
