const isProd = process.env.NODE_ENV === "production";

const express = require("express");
const router = express.Router();
const User = require("../model/usersModel.js");
const passport = require("passport");

// Middleware to protect routes
const isLoggedIn = (req, res, next) => {
  if (req.isAuthenticated && req.isAuthenticated()) {
    return next();
  }
  return res.status(401).json({ error: "Unauthorized. Please log in." });
};

// Register
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: "Username, email, and password are required" });
    }

    const trimmedUsername = username.trim().toLowerCase();
    const trimmedEmail = email.trim().toLowerCase();

    // Basic email format check
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return res.status(400).json({ error: "Please enter a valid email address" });
    }

    // Password length check
    if (password.length < 8) {
      return res.status(400).json({ error: "Password must be at least 8 characters long" });
    }

    // Check if email or username is already taken
    const existingEmail = await User.findOne({ email: trimmedEmail });
    if (existingEmail) {
      return res.status(400).json({ error: "Email is already registered" });
    }

    const existingUsername = await User.findOne({ username: trimmedUsername });
    if (existingUsername) {
      return res.status(400).json({ error: "Username is already taken" });
    }

    const newUser = new User({ username: trimmedUsername, email: trimmedEmail });
    const reguser = await User.register(newUser, password);

    const safeUser = {
      id: reguser._id,
      username: reguser.username,
      email: reguser.email,
    };

    return res
      .status(200)
      .json({ message: "User registered successfully", user: safeUser });
  } catch (err) {
    console.error("Register Error:", err);
    if (err.name === "UserExistsError" || err.code === 11000) {
      return res.status(400).json({ error: "Email or username is already registered" });
    }
    return res.status(400).json({ error: err.message || "Registration failed" });
  }
});

// Login
router.post("/login", (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  passport.authenticate("local", (err, user, info) => {
    if (err) {
      return res.status(500).json({ error: "Server error during login" });
    }
    if (!user) {
      return res
        .status(401)
        .json({ error: info?.message || "Invalid email or password" });
    }
    req.logIn(user, (err) => {
      if (err) {
        return res.status(500).json({ error: "Login failed" });
      }
      return res.json({
        message: "Login successful",
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
        },
      });
    });
  })(req, res, next);
});

// Logout
router.post("/logout", (req, res, next) => {
  req.logout(function (err) {
    if (err) return next(err);
    req.session.destroy((err) => {
      if (err) return next(err);

      res.clearCookie("sessionId", {
        path: "/",
        sameSite: isProd ? "none" : "lax",
        secure: isProd,
      });

      res.clearCookie("connect.sid", {
        path: "/",
        sameSite: isProd ? "none" : "lax",
        secure: isProd,
      });

      return res.json({ message: "Logged out" });
    });
  });
});

// Current user
router.get("/me", async (req, res) => {
  try {
    if (req.isAuthenticated && req.isAuthenticated()) {
      return res.json({
        user: {
          id: req.user._id,
          username: req.user.username,
          email: req.user.email,
        },
      });
    } else {
      return res.status(401).json({ error: "Not authenticated" });
    }
  } catch (err) {
    console.error("Error in /auth/me:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
module.exports.isLoggedIn = isLoggedIn;
