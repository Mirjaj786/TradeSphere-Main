# 📊 TradeSphere Trading Dashboard

[![Netlify Deployment](https://img.shields.io/badge/Netlify-Deployed-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://tradedashbd.netlify.app)
[![React](https://img.shields.io/badge/React-v18.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org)
[![Chart.js](https://img.shields.io/badge/Chart.js-Analytics-FF6384?style=for-the-badge&logo=chart.js&logoColor=white)](https://www.chartjs.org)

---

## 📌 Project Overview

The **TradeSphere Dashboard** is a trading and portfolio management application inspired by Zerodha's Kite platform. It provides real-time stock watchlists, order execution dialogs, holdings overview, position tracking, and financial analytics.

---

## ✨ Features

- 🛡️ **Route Protection Guard**: Automatically verifies user authentication on load (`/auth/me`). Unauthenticated visitors are safely redirected to `https://tradesphare.netlify.app/signin`.
- 🔎 **Real-Time Stock WatchList**: Search, filter, and track live stock prices with one-click Buy action triggers.
- 🛒 **Buy Action Modal**: Interactive modal for submitting stock orders with quantity and target price parameters.
- 💰 **Holdings & Portfolio Analytics**: Automated calculation of total investment, current portfolio value, overall profit & loss, and day changes.
- 📈 **Interactive Charts**: Visual breakdown of stock prices and portfolio distribution powered by Chart.js.
- ⚡ **Netlify SPA Ready**: Configured with `public/_redirects` (`/* /index.html 200`) and `netlify.toml`.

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
│   │   ├── BuyActionWindow.jsx # Order execution modal
│   │   ├── Summary.jsx   # Equity & holdings summary
│   │   ├── Holdings.jsx  # Portfolio holdings table & analytics
│   │   ├── Positions.jsx # Active trading positions table
│   │   ├── Orders.jsx    # User order execution history
│   │   ├── Funds.jsx     # Account margins & UPI fund overview
│   │   ├── Menu.jsx      # Navigation bar & user profile dropdown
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
