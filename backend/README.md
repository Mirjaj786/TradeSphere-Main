# ⚡ TradeSphere Backend API Server

[![Vercel Deployment](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://trade-sphere-main.vercel.app)
[![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-v5.0-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com)

---

## 📌 Project Overview

The **TradeSphere Backend** is an Express.js serverless RESTful API engine hosted on Vercel. It powers user authentication, session security, stock order execution, simulated wallet balance & transaction ledger management, portfolio holdings tracking, and trading position state management for the TradeSphere platform.

---

## ✨ Features

- 🔐 **Secure Authentication**: Express Session & Passport Local Mongoose with HTTP-only cookies and bcrypt hashing.
- 💰 **Simulated Wallet Engine**: Ledger management with deposit (`/wallet/add`), withdrawal (`/wallet/withdraw`), and auto balance checking.
- 📈 **BUY & SELL Order Integration**: Automatically checks balance sufficiency for BUY orders, deducts total order cost (`qty * price`), and credits proceeds for SELL orders.
- ⚡ **Vercel Serverless Function Ready**: Configured with `vercel.json` and cached connection pooling to reuse Mongoose database connections across cold starts.
- 🌐 **Dynamic CORS Control**: Allows credentialed cross-origin requests from production Netlify clients (`https://tradesphare.netlify.app` and `https://tradedashbd.netlify.app`).

---

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database & ORM**: MongoDB Atlas, Mongoose
- **Authentication**: Passport.js, Passport-Local-Mongoose, Express-Session, Connect-Mongo
- **Deployment**: Vercel Serverless Functions (`@vercel/node`)

---

## 📁 Directory Structure

```text
backend/
├── controllers/          # Business logic handlers (User & Wallet controllers)
├── model/                # Mongoose models (User, Wallet, Orders, Holdings, Positions)
├── Router/               # API Express routers
│   ├── user.js           # Auth endpoints (/register, /login, /logout, /me)
│   ├── wallet.js         # Wallet endpoints (/wallet, /wallet/add, /wallet/withdraw)
│   ├── holding.js        # Portfolio holdings endpoints (/allholdings)
│   ├── position.js       # Trading positions endpoints (/allpositions)
│   └── order.js          # Order management endpoints (/orders, /orders/newOrder)
├── schema/               # Database schemas
├── vercel.json           # Vercel serverless deployment rewrite configuration
├── index.js              # Application entrypoint & DB connection pooling
└── package.json          # Dependencies & npm scripts
```

---

## 📡 API Reference Matrix

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `GET` | `/` | Health check endpoint | No |
| `POST` | `/auth/register` | Register new user account | No |
| `POST` | `/auth/login` | Authenticate user & establish session | No |
| `POST` | `/auth/logout` | Terminate session & clear cookies | Yes |
| `GET` | `/auth/me` | Fetch authenticated user profile | Yes |
| `GET` | `/wallet` | Retrieve current wallet balance & transaction ledger | Yes |
| `POST` | `/wallet/add` | Deposit funds into wallet ledger | Yes |
| `POST` | `/wallet/withdraw` | Withdraw funds from wallet ledger | Yes |
| `GET` | `/allholdings` | Retrieve portfolio stock holdings | Yes |
| `GET` | `/allpositions` | Retrieve open trading positions | Yes |
| `GET` | `/orders` | Fetch user order history | Yes |
| `POST` | `/orders/newOrder` | Submit a new stock Buy/Sell order with wallet sync | Yes |

---

## 🔐 Environment Variables (`backend/.env`)

```env
MONGO_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/TradeSphere
SESSION_SECRET=your_secure_session_secret_key
FRONTEND_LINK=https://tradesphare.netlify.app
DASHBOARD_LINK=https://tradedashbd.netlify.app
NODE_ENV=production
```

---

## 🚀 Local Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start development server (Port 3002)
npm run dev
```