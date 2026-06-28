# 🎨 FinPilot AI — Frontend

> **React 19 + Vite 6 + Material UI 9 — Premium Liquid Glass UI for Personal Finance**

The frontend of FinPilot AI is a modern single-page application with a premium glassmorphism design, interactive charts, AI-powered advisory interface, and responsive layouts. Built for desktop, tablet, and mobile with smooth animations and production-quality UX.

---

## ✨ Features

- **Landing Page** — Premium hero section, features grid, how-it-works, testimonials, pricing (dummy), FAQ, footer
- **Authentication** — Login, Register, Forgot/Reset Password with JWT token management
- **Dashboard** — Real-time financial snapshot with animated counters, charts, recent transactions, budget tracking
- **Income Management** — Full CRUD with search, sort, pagination, monthly filters, summary cards & charts
- **Expense Management** — Full CRUD with category breakdown, payment methods, search, filters, trends
- **Categories** — Customizable with name, color, icon, description; auto-populates expense forms
- **Budget Management** — Per-category monthly budgets with progress bars (green/yellow/red warnings)
- **Reports** — Date-range reports with PDF & CSV download, print support
- **Analytics** — Deep insights: weekly/monthly/yearly trends, cash flow, savings, top categories, best/worst months
- **AI Advisor** — Chat-style interface for personalized financial advice via OpenRouter; stores history
- **Profile & Settings** — Account management, goals, theme toggle, currency preferences
- **Global Search** — Search across income, expenses, and categories

---

## 🧰 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [React](https://react.dev/) | 19.2.7 | UI Library |
| [Vite](https://vitejs.dev/) | 6.4.3 | Build Tool & Dev Server |
| [Material UI (MUI)](https://mui.com/) | 9.1.2 | Component Library |
| [MUI Icons](https://mui.com/material-ui/material-icons/) | 9.1.1 | Icon Set |
| [Emotion](https://emotion.sh/) | 11.x | CSS-in-JS Engine (MUI requirement) |
| [React Router DOM](https://reactrouter.com/) | 7.18.0 | Client-Side Routing |
| [Axios](https://axios-http.com/) | 1.18.1 | HTTP Client |
| [React Hook Form](https://react-hook-form.com/) | 7.80.0 | Form State Management |
| [Zod](https://zod.dev/) | 4.4.3 | Schema Validation |
| [Recharts](https://recharts.org/) | 3.9.0 | Charts (Line, Bar, Pie, Donut, Area) |
| [Framer Motion](https://www.framer.com/motion/) | 12.42.0 | Animation Library |
| [dayjs](https://day.js.org/) | 1.11.21 | Date Formatting |
| [React Icons](https://react-icons.github.io/react-icons/) | 5.6.0 | Feather Icons |
| [Oxlint](https://oxc.rs/) | 1.69.0 | Rust-based Linter |

---

## 📁 Project Structure

```
frontend/
├── vite.config.js                     # Vite configuration
├── package.json
├── .gitignore
├── .oxlintrc.json                     # Oxlint linting rules
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── dist/                              # Production build output
└── src/
    ├── main.jsx                       # Application entry point
    ├── App.jsx                        # Root component (providers tree)
    ├── index.css                      # Global styles (Inter font, scrollbar, animations)
    ├── theme.js                       # MUI custom theme (colors, typography, glassmorphism)
    │
    ├── context/
    │   ├── AuthContext.jsx            # Auth state: user, login, register, logout
    │   └── SnackbarContext.jsx        # Toast notifications: success, error, warning, info
    │
    ├── hooks/
    │   └── useApi.js                  # Generic data fetching hook (loading, error, data states)
    │
    ├── services/
    │   └── api.js                     # Axios instance: base URL, JWT interceptor, 401 redirect
    │
    ├── routes/
    │   └── AppRoutes.jsx              # Public & protected route definitions
    │
    ├── layouts/
    │   └── AppLayout.jsx              # Authenticated layout (sidebar + topbar + content)
    │
    ├── components/
    │   ├── charts/
    │   │   ├── BarChartCard.jsx       # Bar chart wrapper
    │   │   ├── DonutChartCard.jsx     # Donut chart wrapper
    │   │   ├── LineChartCard.jsx      # Line chart wrapper
    │   │   └── PieChartCard.jsx       # Pie chart wrapper
    │   └── common/
    │       ├── AnimatedNumber.jsx     # Animated counter component
    │       ├── ConfirmDialog.jsx      # Confirmation dialog
    │       ├── CountUp.jsx            # Count-up animation wrapper
    │       ├── EmptyState.jsx         # Empty state placeholder
    │       ├── GlassCard.jsx          # Glassmorphism card wrapper
    │       ├── GlassTable.jsx         # Glassmorphism-styled table
    │       ├── LoadingSkeleton.jsx    # Skeleton loading states
    │       ├── PageHeader.jsx         # Page title/header with breadcrumbs
    │       ├── ProtectedRoute.jsx     # Auth guard component
    │       └── StatCard.jsx           # Statistics display card
    │
    ├── pages/
    │   ├── landing/
    │   │   └── Landing.jsx            # Public marketing page
    │   ├── auth/
    │   │   ├── Login.jsx              # Login form
    │   │   ├── Register.jsx           # Registration form
    │   │   └── ForgotPassword.jsx     # Password reset form
    │   ├── dashboard/
    │   │   └── Dashboard.jsx          # Main dashboard
    │   ├── income/
    │   │   ├── Income.jsx             # Income list page
    │   │   └── IncomeForm.jsx         # Income add/edit dialog
    │   ├── expense/
    │   │   ├── Expenses.jsx           # Expense list page
    │   │   └── ExpenseForm.jsx        # Expense add/edit dialog
    │   ├── categories/
    │   │   ├── Categories.jsx         # Category list page
    │   │   └── CategoryForm.jsx       # Category add/edit dialog
    │   ├── budget/
    │   │   ├── Budget.jsx             # Budget list page
    │   │   └── BudgetForm.jsx         # Budget add/edit dialog
    │   ├── reports/
    │   │   └── Reports.jsx            # Reports page with export
    │   ├── analytics/
    │   │   └── Analytics.jsx          # Analytics dashboard
    │   ├── ai/
    │   │   └── AiAdvisor.jsx          # AI financial advisor chat
    │   └── profile/
    │       └── Profile.jsx            # User profile & settings
    │
    └── assets/
        ├── fp.jpg                     # Logo image
        └── hero.png                   # Landing page hero image
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- Backend API running at `http://localhost:5000` (see [backend README](../backend/README.md))

### Installation

```bash
cd frontend
npm install
```

### Environment

The frontend connects to the backend API via Axios. The base URL defaults to:

```
http://localhost:5000/api
```

This is configured in `src/services/api.js`. Update the `baseURL` if your backend runs on a different host/port.

### Development

```bash
npm run dev
```

Runs on **http://localhost:3000** with hot module replacement.

### Production Build

```bash
npm run build
```

Generates optimized output in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

Uses **Oxlint** — a blazing-fast Rust-based linter (ESLint alternative).

---

## 🎨 UI Architecture

### Theme System (`theme.js`)

- **Primary Color:** `#2563EB` (Blue)
- **Secondary:** White
- **Accent:** `#60A5FA` (Light Blue)
- **Background:** `#F4F8FF` (Light Blue-Gray)
- **Glassmorphism:** backdrop-filter blur, transparent cards, glowing borders, smooth shadows, rounded corners
- **Font:** Inter (Google Fonts)

### Component Patterns

- **GlassCard** — Reusable glassmorphism wrapper for all card surfaces
- **StatCard** — Metrics display (balance, income, expense, savings)
- **Charts** — All charts are wrapped as reusable card components (BarChartCard, PieChartCard, etc.)
- **Forms** — Dialog-based with react-hook-form + Zod validation
- **Data Fetching** — Custom `useApi` hook for loading/error/success states
- **Reusable Dialogs** — ConfirmDialog for all destructive actions
- **Empty States** — Illustration + message for zero-data scenarios

### Route Structure

| Path | Component | Auth Required |
|---|---|---|
| `/` | Landing | No |
| `/login` | Login | No |
| `/register` | Register | No |
| `/forgot-password` | ForgotPassword | No |
| `/dashboard` | Dashboard | Yes |
| `/income` | Income | Yes |
| `/expenses` | Expenses | Yes |
| `/categories` | Categories | Yes |
| `/budget` | Budget | Yes |
| `/reports` | Reports | Yes |
| `/analytics` | Analytics | Yes |
| `/ai-advisor` | AiAdvisor | Yes |
| `/profile` | Profile | Yes |

---

## 🔌 API Integration

All API requests are centralized through `src/services/api.js`:

- **Axios instance** with base URL `http://localhost:5000/api`
- **JWT Interceptor** — Automatically attaches Bearer token from localStorage
- **401 Handler** — Redirects to login on token expiry
- **Error Response** — Consistent error format from backend

---

## 🧩 Key Design Decisions

- **No TypeScript** — Pure JSX for simplicity; types installed only for IDE intellisense
- **Context API** over Redux — Auth and Snackbar state only; no complex state management needed
- **Dialog-based forms** — Add/Edit operations open modals instead of separate pages
- **Glassmorphism** — Consistent visual identity using CSS backdrop filters and semi-transparent layers
- **Framer Motion** — Page transitions, animated numbers, hover effects, and layout animations
- **Recharts** — Lightweight charting with responsive containers and animations

---

## 📄 License

For demonstration and portfolio purposes.
