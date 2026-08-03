<div align="center">
  <img src="frontend/public/Media/Images/logo.svg" alt="TradeSphere Logo" width="240" />
  <h1>📈 TradeSphere</h1>
  <p><strong>Enterprise-Grade, Full-Stack Stock Trading & Portfolio Analytics Ecosystem</strong></p>

  [![Vercel API](https://img.shields.io/badge/Vercel-Backend_API-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://trade-sphere-main.vercel.app)
  [![Netlify Frontend](https://img.shields.io/badge/Netlify-Frontend-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://tradesphare.netlify.app)
  [![Netlify Dashboard](https://img.shields.io/badge/Netlify-Dashboard-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://tradedashbd.netlify.app)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

  <br />

  <a href="https://tradesphare.netlify.app"><strong>Explore Frontend Site »</strong></a> ·
  <a href="https://tradedashbd.netlify.app"><strong>Open Trading Dashboard »</strong></a> ·
  <a href="https://trade-sphere-main.vercel.app"><strong>View API Status »</strong></a>
</div>

<br />

---

## 📖 Overview

**TradeSphere** is an enterprise-grade online stock trading and portfolio tracking web application inspired by Zerodha's platform. Built with a modern monorepo architecture, TradeSphere seamlessly integrates a marketing landing frontend, an interactive real-time trading dashboard, and a secure serverless backend powered by Express, Passport.js, and MongoDB Atlas.

---

## 🌐 Live Production Deployments

| Component | Platform | Live URL | Function |
| :--- | :--- | :--- | :--- |
| **Backend REST API** | ![Vercel](https://img.shields.io/badge/-Vercel-000000?logo=vercel&logoColor=white) | [`https://trade-sphere-main.vercel.app`](https://trade-sphere-main.vercel.app) | Serverless Express API & Database Connection Pooling |
| **Marketing Frontend** | ![Netlify](https://img.shields.io/badge/-Netlify-00C7B7?logo=netlify&logoColor=white) | [`https://tradesphare.netlify.app`](https://tradesphare.netlify.app) | Marketing pages, pricing, auth, & conditional navbar |
| **Trading Dashboard** | ![Netlify](https://img.shields.io/badge/-Netlify-00C7B7?logo=netlify&logoColor=white) | [`https://tradedashbd.netlify.app`](https://tradedashbd.netlify.app) | Real-time watchlist, BUY/SELL orders, Wallet, & analytics |

---

## 🏛️ System Architecture

```mermaid
graph TD
    ClientFrontend[🎨 Frontend Landing App<br/>tradesphare.netlify.app]
    ClientDashboard[📊 Trading Dashboard App<br/>tradedashbd.netlify.app]
    VercelAPI[⚡ Serverless Express Backend<br/>trade-sphere-main.vercel.app]
    MongoDB[(MongoDb Atlas Database)]

    ClientFrontend -->|Auth Requests & Session Check| VercelAPI
    ClientDashboard -->|Wallet & Order API Calls| VercelAPI
    ClientFrontend -->|Redirect on Login| ClientDashboard
    ClientDashboard -->|Redirect if Unauthenticated| ClientFrontend
    VercelAPI -->|Mongoose ODM| MongoDB
```

---

## 📂 Project Directory Structure

```text
TradeSphere
├── backend                   # Node.js / Express Serverless API
│   ├── controllers           # Business logic (User & Wallet controllers)
│   ├── model                 # Mongoose models (User, Wallet, Orders, Holdings, Positions)
│   ├── Router                # Router definitions
│   │   ├── user.js           # Auth routes (/register, /login, /logout, /me)
│   │   ├── wallet.js         # Wallet routes (/wallet, /wallet/add, /wallet/withdraw)
│   │   ├── holding.js        # Portfolio holdings routes
│   │   ├── position.js       # Trading positions routes
│   │   └── order.js          # Order execution routes (BUY & SELL with wallet sync)
│   ├── schema                # Mongoose schemas
│   ├── vercel.json           # Vercel serverless deployment rewrite configuration
│   └── index.js              # Express app initialization & serverless export
│
├── frontend                  # React Marketing Landing & Auth Client
│   ├── public                # Static assets & _redirects (Netlify SPA config)
│   ├── src
│   │   ├── landing_page      # Component pages (Home, Signin, Signup, Products, Pricing, Support, About)
│   │   ├── Flash.jsx         # Global auto-dismissing flash message component
│   │   └── index.jsx         # App router setup
│   └── netlify.toml          # Netlify build settings
│
└── dashboard                 # React Trading & Portfolio Management Client
    ├── public                # Assets & _redirects (Netlify SPA config)
    ├── src
    │   ├── components        # WatchList, Summary, Holdings, Positions, Orders, Funds, Wallet, BuyActionWindow
    │   ├── Flash.jsx         # Contextual flash notification component
    │   └── index.js          # App entry point
    └── netlify.toml          # Netlify build settings
```

---

## ✨ Key Features & Highlights

### 🛡️ Authentication & Route Protection
- **Secure Sessions**: Express Session & Passport Local Mongoose using HTTP-only cookies and bcrypt hashing.
- **Route Guard**: Unauthenticated access to `https://tradedashbd.netlify.app` automatically redirects users to `https://tradesphare.netlify.app/signin` with clean flash notifications.
- **Conditional Frontend Navbar**: The **Dashboard** link is dynamically displayed in the landing page navigation bar *only* when the user is logged in.

### 💰 Simulated Wallet & Funds Management
- **Instant Ledger Operations**: Add or withdraw funds with preset shortcuts (`+₹1,000`, `+₹5,000`, `+₹10,000`, `+₹50,000`).
- **Responsive Transaction Ledger**: Clean, responsive table and card UI with green `↓ Deposit` and red `↑ Withdraw` pills and timestamp formatting.
- **Double-Click & Loading Safeguards**: Action buttons display inline spinner loading states (`isSubmitting` / `isLoggingOut`) and disable click interactions to prevent duplicate form submissions.

### 📈 Stock Buy & Sell Order Execution
- **Order Engine**: Supports both **BUY** and **SELL** stock order execution.
- **Wallet Ledger Synchronization**: BUY orders check available wallet balance and deduct total cost (`qty * price`); SELL orders credit total proceeds directly into the wallet.

---

## 📡 Backend API Reference Matrix

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/auth/register` | Register new user with username, email, & password | No |
| `POST` | `/auth/login` | Authenticate user with Passport local strategy & session cookie | No |
| `POST` | `/auth/logout` | Terminate session & clear cookies | Yes |
| `GET` | `/auth/me` | Retrieve currently authenticated user profile | Yes |
| `GET` | `/wallet` | Fetch current user wallet balance & transaction history | Yes |
| `POST` | `/wallet/add` | Deposit funds into wallet ledger | Yes |
| `POST` | `/wallet/withdraw` | Withdraw funds from wallet ledger | Yes |
| `GET` | `/allholdings` | Retrieve user portfolio holdings | Yes |
| `GET` | `/allpositions` | Retrieve active trading positions | Yes |
| `GET` | `/orders` | Fetch user order history | Yes |
| `POST` | `/orders/newOrder` | Execute a new Buy/Sell order with wallet ledger sync | Yes |

---

## 🔐 Environment Variables Matrix

| Component | Variable Name | Description | Example / Fallback Value |
| :--- | :--- | :--- | :--- |
| **backend** | `MONGO_URL` | MongoDB Atlas Connection String | `mongodb+srv://...` |
| **backend** | `SESSION_SECRET` | Secret key for express-session | `your_secret_key` |
| **backend** | `FRONTEND_LINK` | Deployed frontend URL | `https://tradesphare.netlify.app` |
| **backend** | `DASHBOARD_LINK` | Deployed dashboard URL | `https://tradedashbd.netlify.app` |
| **backend** | `NODE_ENV` | Environment mode (`development` / `production`) | `production` |
| **frontend** | `REACT_APP_BACKEND_LINK` | Backend API URL | `https://trade-sphere-main.vercel.app` |
| **frontend** | `REACT_APP_DASHBOARD_LINK` | Trading dashboard URL | `https://tradedashbd.netlify.app` |
| **dashboard** | `REACT_APP_BACKEND_LINK` | Backend API URL | `https://trade-sphere-main.vercel.app` |
| **dashboard** | `REACT_APP_FRONTEND_LINK` | Marketing frontend URL | `https://tradesphare.netlify.app` |

---

## 🚀 Local Development Setup

### 1. Clone the Repository
```bash
git clone https://github.com/Mirjaj786/TradeSphere-Main.git
cd TradeSphere
```

### 2. Start Services Locally

```bash
# Terminal 1: Backend API (Port 3002)
cd backend
npm install
npm run dev

# Terminal 2: Frontend Client (Port 3000)
cd frontend
npm install
npm start

# Terminal 3: Dashboard Client (Port 3001)
cd dashboard
npm install
npm start
```

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">
  <sub>Built with ❤️ by Mirjaj Ajij Milon</sub>
</div>
