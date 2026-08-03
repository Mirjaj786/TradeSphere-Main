# 🎨 TradeSphere Frontend Client

[![Netlify Deployment](https://img.shields.io/badge/Netlify-Deployed-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://tradesphare.netlify.app)
[![React](https://img.shields.io/badge/React-v18.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-v5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com)

---

## 📌 Project Overview

The **TradeSphere Frontend** is a marketing landing page and user onboarding web application inspired by Zerodha. It provides marketing landing pages, interactive product showcases, pricing calculators, support ticketing resources, user registration, signin forms, and conditional navigation.

---

## ✨ Features

- 🎨 **Zerodha-Inspired UI**: Clean marketing components layout built with Bootstrap 5 and custom CSS.
- 🔒 **User Authentication & Forms**: Client-side validation for email formats and password requirements with real-time feedback.
- 🧭 **Conditional Navbar Navigation**: The **Dashboard** quick navigation link is dynamically displayed in the top navbar *only* when the user is logged in.
- ⚡ **Auto-Navigation to Dashboard**: Successful signins automatically redirect users to the live Trading Dashboard (`https://tradedashbd.netlify.app`).
- 🔔 **Contextual Flash Messaging**: Global `<Flash />` notification alert system synchronized across page redirects via `localStorage`.
- 🌐 **Netlify SPA Configuration**: Configured with `public/_redirects` (`/* /index.html 200`) and `netlify.toml` for single-page routing.

---

## 🛠️ Tech Stack

- **Library**: React 18
- **Routing**: React Router DOM v6
- **Styling**: Custom CSS3, Bootstrap 5, FontAwesome Icons
- **Deployment**: Netlify

---

## 📁 Directory Structure

```text
frontend/
├── public/               # Static public assets & _redirects (Netlify SPA config)
├── src/
│   ├── landing_page/     # Component pages
│   │   ├── home/         # HomePage components (Hero, Award, Stats, Pricing, Education)
│   │   ├── signin/       # Signin page with auth redirect
│   │   ├── signup/       # Signup page with form validation
│   │   ├── products/     # Product showcase page
│   │   ├── pricing/      # Pricing breakdown page
│   │   ├── suport/       # Support ticket & help page
│   │   ├── about/        # About Us page
│   │   ├── NavBar.jsx    # Conditional top navigation bar
│   │   └── footer.jsx    # Footer component
│   ├── Flash.jsx         # Global flash notification component
│   └── index.jsx         # App router setup
├── netlify.toml          # Netlify build configuration
└── package.json          # Project dependencies & build scripts
```

---

## 🔐 Environment Variables (`frontend/.env`)

```env
REACT_APP_BACKEND_LINK=https://trade-sphere-main.vercel.app
REACT_APP_DASHBOARD_LINK=https://tradedashbd.netlify.app
```

---

## 🚀 Local Setup & Build

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server (Port 3000)
npm start

# Build for production
npm run build
```
