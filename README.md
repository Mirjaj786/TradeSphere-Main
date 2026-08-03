<div align="center">
  <img src="frontend/public/Media/Images/logo.svg" alt="TradeSphere Logo" width="240" />
  <h1>📈 TradeSphere</h1>
  <p><strong>A Modern, Full-Stack Stock Trading & Portfolio Management Ecosystem</strong></p>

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

**TradeSphere** is an end-to-end, enterprise-grade online stock trading and portfolio tracking platform inspired by Zerodha. Built with a decoupled monorepo architecture, TradeSphere provides a seamless bridge between a high-converting marketing frontend, a feature-packed real-time trading dashboard, and a secure serverless backend powered by Express and MongoDB Atlas.

---

## 🌐 Live Production Deployments

| Component | Platform | Live URL | Function |
| :--- | :--- | :--- | :--- |
| **Backend REST API** | ![Vercel](https://img.shields.io/badge/-Vercel-000000?logo=vercel&logoColor=white) | [`https://trade-sphere-main.vercel.app`](https://trade-sphere-main.vercel.app) | Serverless Express API & Database Connection |
| **Marketing Frontend** | ![Netlify](https://img.shields.io/badge/-Netlify-00C7B7?logo=netlify&logoColor=white) | [`https://tradesphare.netlify.app`](https://tradesphare.netlify.app) | Marketing pages, pricing, user registration & login |
| **Trading Dashboard** | ![Netlify](https://img.shields.io/badge/-Netlify-00C7B7?logo=netlify&logoColor=white) | [`https://tradedashbd.netlify.app`](https://tradedashbd.netlify.app) | Real-time watchlist, order execution, portfolio analytics |

---

## 🏛️ System Architecture

```mermaid
graph TD
    ClientFrontend[🎨 Frontend Landing App<br/>tradesphare.netlify.app]
    ClientDashboard[📊 Trading Dashboard App<br/>tradedashbd.netlify.app]
    VercelAPI[⚡ Serverless Express Backend<br/>trade-sphere-main.vercel.app]
    MongoDB[(MongoDb Atlas Database)]

    ClientFrontend -->|Auth Requests & CORS| VercelAPI
    ClientDashboard -->|Session & Order API Calls| VercelAPI
    ClientFrontend -->|Redirect on Login| ClientDashboard
    ClientDashboard -->|Redirect if Unauthenticated| ClientFrontend
    VercelAPI -->|Mongoose ODM| MongoDB
```

---

## 📂 Project Directory Structure

```text
TradeSphere
├── backend                   # Node.js / Express Serverless API
│   ├── controllers           # Controller implementations
│   ├── model                 # Mongoose models (User, Orders, Holdings, Positions)
│   ├── Router                # Router definitions
│   │   ├── user.js           # Auth routes (/register, /login, /logout, /me)
│   │   ├── holding.js        # Portfolio holdings routes
│   │   ├── position.js       # Trading positions routes
│   │   └── order.js          # Order execution routes
│   ├── schema                # Mongoose schemas
│   ├── vercel.json           # Vercel deployment configuration
│   └── index.js              # Express app initialization & serverless export
│
├── frontend                  # React Marketing Landing & Auth Client
│   ├── public                # Assets & _redirects (Netlify SPA config)
│   ├── src
│   │   ├── landing_page      # Page components (Home, Signin, Signup, Products, Pricing, Support, About)
│   │   ├── Flash.jsx         # Global auto-dismissing flash message component
│   │   └── index.jsx         # App router setup
│   └── netlify.toml          # Netlify build settings
│
└── dashboard                 # React Trading & Portfolio Management Client
    ├── public                # Assets & _redirects (Netlify SPA config)
    ├── src
    │   ├── components        # WatchList, Summary, Holdings, Positions, Orders, Funds, BuyActionWindow
    │   ├── Flash.jsx         # Contextual flash notification component
    │   └── index.js          # App entry point
    └── netlify.toml          # Netlify build settings
```

---

## 🔬 Deep Dive: Sub-Applications

### 1. ⚡ Backend API (`backend/`)
Built with **Express.js**, **Passport.js**, and **Mongoose**, the backend provides secure serverless API endpoints deployed on Vercel.

#### Key Endpoints:
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/auth/register` | Register new user with username, email, & password | No |
| `POST` | `/auth/login` | Authenticate user with Passport local strategy & session cookie | No |
| `POST` | `/auth/logout` | Terminate session & clear session cookies | Yes |
| `GET` | `/auth/me` | Retrieve currently authenticated user profile | Yes |
| `GET` | `/wallet` | Fetch current user wallet balance & transaction history | Yes |
| `POST` | `/wallet/add` | Deposit funds into wallet ledger | Yes |
| `POST` | `/wallet/withdraw` | Withdraw funds from wallet ledger | Yes |
| `GET` | `/allholdings` | Retrieve user portfolio holdings | Yes |
| `GET` | `/allpositions` | Retrieve active trading positions | Yes |
| `GET` | `/orders` | Fetch user order history | Yes |
| `POST` | `/orders/newOrder` | Execute a new Buy/Sell order with wallet ledger sync | Yes |

---

### 2. 🎨 Marketing Frontend (`frontend/`)
Built with **React 18** and **Bootstrap 5**, providing a landing platform and authentication interface.

#### Highlights:
- **Form Validation & UX**: Real-time email formatting checks, password strength enforcement (`>= 8` characters), and field error messages.
- **Smart Auth Navigation**: Successful signins immediately navigate to the live Dashboard (`https://tradedashbd.netlify.app`).
- **Flash Message System**: Automatically persists and displays success/error notifications across page transitions using `localStorage` synchronization.

---

### 3. 📊 Trading Dashboard (`dashboard/`)
Built with **React 18**, **Axios**, and **Chart.js**, offering an interface for stock monitoring and execution.

#### Highlights:
- **Route Guard Protection**: Unauthenticated visits to `https://tradedashbd.netlify.app` trigger an automated auth check via `/auth/me` and redirect unauthorized users to `https://tradesphare.netlify.app/signin`.
- **💰 Simulated Wallet & Funds Management**: Dedicated wallet card with instant Add/Withdraw fund modals, quick preset buttons (`+₹1,000`, `+₹5,000`, `+₹10,000`), button spinner loading states, double-click protection (`disabled={isSubmitting}`), and transaction history.
- **📈 Stock Buy & Sell Order Engine**: Complete support for both BUY and SELL stock orders with real-time wallet deduction/credit and balance sufficiency checks.
- **Live Stock WatchList**: Interactive stock search, real-time prices, and one-click Buy/Sell modal triggers.
- **Portfolio Analytics**: Automated calculation of total investment value, current holdings value, overall P&L, and return percentages with Chart.js visualization.

---

## 🔐 Environment Variables Matrix

| Component | Variable Name | Description | Example / Fallback Value |
| :--- | :--- | :--- | :--- |
| **backend** | `MONGO_URL` | MongoDB Atlas Connection String | `mongodb+srv://...` |
| **backend** | `SESSION_SECRET` | Secret key for express-session | `your_secret_key` |
| **backend** | `FRONTEND_LINK` | URL of deployed frontend | `https://tradesphare.netlify.app` |
| **backend** | `DASHBOARD_LINK` | URL of deployed dashboard | `https://tradedashbd.netlify.app` |
| **backend** | `NODE_ENV` | Environment mode (`development` / `production`) | `production` |
| **frontend** | `REACT_APP_BACKEND_LINK` | URL of backend API | `https://trade-sphere-main.vercel.app` |
| **frontend** | `REACT_APP_DASHBOARD_LINK` | URL of trading dashboard | `https://tradedashbd.netlify.app` |
| **dashboard** | `REACT_APP_BACKEND_LINK` | URL of backend API | `https://trade-sphere-main.vercel.app` |
| **dashboard** | `REACT_APP_FRONTEND_LINK` | URL of marketing frontend | `https://tradesphare.netlify.app` |

---

## 🛠️ Local Development & Quick Start

### 1. Prerequisites
- Node.js (`>= v16.0.0`)
- npm (`>= 8.0.0`)
- MongoDB Instance / MongoDB Atlas Account

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/Mirjaj786/TradeSphere-Main.git
cd TradeSphere
```

### 3. Start Local Servers

```bash
# Terminal 1: Start Backend API (Port 3002)
cd backend
npm install
npm run dev

# Terminal 2: Start Frontend App (Port 3000)
cd frontend
npm install
npm start

# Terminal 3: Start Dashboard App (Port 3001)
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
