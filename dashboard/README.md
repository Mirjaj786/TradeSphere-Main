# 📊 TradeSphere Trading Dashboard

[![Netlify Deployment](https://img.shields.io/badge/Netlify-Deployed-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://tradedashbd.netlify.app)
[![React](https://img.shields.io/badge/React-v18.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org)
[![Chart.js](https://img.shields.io/badge/Chart.js-Analytics-FF6384?style=for-the-badge&logo=chart.js&logoColor=white)](https://www.chartjs.org)

---

## 📌 Project Overview

The **TradeSphere Dashboard** is an enterprise trading and portfolio management application inspired by Zerodha's Kite platform. It provides stock watchlists, BUY/SELL order execution dialogs, a simulated Wallet & Funds ledger with Add/Withdraw modals, holdings overview, position tracking, and financial analytics.

---

## ✨ Features

- 🛡️ **Route Protection Guard**: Automatically verifies user authentication on load (`/auth/me`). Unauthenticated visitors are safely redirected to `https://tradesphare.netlify.app/signin`.
- 💰 **Simulated Wallet & Funds System**: Consolidated Funds & Wallet interface featuring an instant balance display, Add & Withdraw money modal dialogs with quick presets (`+₹1,000`, `+₹5,000`, `+₹10,000`), backdrop blur, and a responsive transaction ledger.
- 📈 **BUY & SELL Order Execution Engine**: Order modal window supporting both BUY and SELL transactions with real-time total order cost calculation and balance sufficiency checks.
- ⏳ **Double-Click & Loading Safeguards**: Action buttons and the Logout button feature inline spinner loading states (`isSubmitting` / `isLoggingOut`) and `disabled` states to prevent accidental duplicate submissions.
- 🔎 **Real-Time Stock WatchList**: Search, filter, and track live stock prices with one-click Buy/Sell action triggers.
- 📊 **Holdings & Portfolio Analytics**: Automated calculation of total investment, current portfolio value, overall profit & loss, and day changes with Chart.js charts.
- ⚡ **Netlify SPA Configuration**: Configured with `public/_redirects` (`/* /index.html 200`) and `netlify.toml`.

---

## 🛠️ Tech Stack

- **Library**: React 18
- **Routing**: React Router DOM v6
- **API Client**: Axios (with credentials)
- **Data Visualization**: Chart.js, React-Chartjs-2
- **Deployment**: Netlify

---

## 📁 Directory Structure

```text
dashboard/
├── public/               # Public assets & _redirects (Netlify SPA config)
├── src/
│   ├── components/       # Dashboard components
│   │   ├── Home.jsx      # Root component with Route Guard & Flash Context
│   │   ├── Dashboard.jsx # Layout & nested router configuration
│   │   ├── WatchList.jsx # Live stock watchlist & search bar
│   │   ├── BuyActionWindow.jsx # BUY/SELL Order execution modal
│   │   ├── Summary.jsx   # Equity & live wallet margin summary
│   │   ├── Holdings.jsx  # Portfolio holdings table & analytics
│   │   ├── Positions.jsx # Active trading positions table
│   │   ├── Orders.jsx    # User order execution history
│   │   ├── Funds.jsx     # Consolidated Funds & Wallet view
│   │   ├── Wallet.jsx    # Wallet cards, Add/Withdraw modals, & transaction ledger
│   │   ├── Menu.jsx      # Top navigation & user profile dropdown with logout loading
│   │   └── Flash.jsx     # Contextual notification alert
│   └── index.js          # App entry point
├── netlify.toml          # Netlify build configuration
└── package.json          # Project dependencies & scripts
```

---

## 🔐 Environment Variables (`dashboard/.env`)

```env
REACT_APP_BACKEND_LINK=https://trade-sphere-main.vercel.app
REACT_APP_FRONTEND_LINK=https://tradesphare.netlify.app
```

---

## 🚀 Local Setup & Build

```bash
# Navigate to dashboard directory
cd dashboard

# Install dependencies
npm install

# Start development server (Port 3001)
npm start

# Build for production
npm run build
```
