require("dotenv").config();
const isProd = process.env.NODE_ENV === "production";

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const User = require("./model/usersModel.js");
const passport = require("passport");
const LocalStragy = require("passport-local");

const userRoute = require("./Router/user.js");
const holdingRoute = require("./Router/holding.js");
const PositionRoute = require("./Router/position.js");
const orderRoute = require("./Router/order.js");
const walletRoute = require("./Router/wallet.js");

const PORT = process.env.PORT || 3002;
const MONGO_URI = process.env.MONGO_URL;

const app = express();

if (isProd) {
  app.set("trust proxy", 1);
}

// CORS
const allowedOrigins = [
  process.env.FRONTEND_LINK,
  process.env.DASHBOARD_LINK,
  "http://localhost:3000",
  "http://localhost:3001",
  "http://localhost:3002",
]
  .filter(Boolean)
  .map((url) => url.replace(/\/$/, ""));

const corsOptions = {
  origin: function (origin, callback) {
    if (
      !origin ||
      allowedOrigins.includes(origin.replace(/\/$/, "")) ||
      origin.endsWith(".netlify.app") ||
      origin.endsWith(".vercel.app")
    ) {
      callback(null, true);
    } else {
      callback(new Error("CORS policy violation: origin not allowed"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials: true,
};

app.use(cors(corsOptions));

// Express JSON parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serverless DB Connection Caching
let isConnected = false;
async function connectDB() {
  if (isConnected && mongoose.connection.readyState === 1) {
    return;
  }
  try {
    await mongoose.connect(MONGO_URI);
    isConnected = true;
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
}

app.use(async (req, res, next) => {
  await connectDB();
  next();
});

// Session store
const store = MongoStore.create({
  mongoUrl: MONGO_URI,
  collectionName: "sessions",
  touchAfter: 24 * 3600,
});

app.use(
  session({
    secret: process.env.SESSION_SECRET || "default_secret_key",
    resave: false,
    saveUninitialized: false,
    store,
    cookie: {
      httpOnly: true,
      maxAge: 3 * 24 * 60 * 60 * 1000, // 3 days
      sameSite: isProd ? "none" : "lax",
      secure: isProd,
    },
    name: "sessionId",
  }),
);

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStragy({ usernameField: "email" }, User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use("/auth/", userRoute);
app.use("/allholdings", holdingRoute);
app.use("/allpositions", PositionRoute);
app.use("/orders", orderRoute);
app.use("/wallet", walletRoute);

// Root health check endpoint
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "TradeSphere Backend API is running" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || "Internal Server Error" });
});

// Connect DB and start server locally
if (require.main === module || !process.env.VERCEL) {
  connectDB().then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  });
}

module.exports = app;
