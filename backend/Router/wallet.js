const express = require("express");
const router = express.Router();
const { isLoggedIn } = require("./user.js");
const {
  getWallet,
  addFunds,
  withdrawFunds,
} = require("../controllers/walletController.js");

// All wallet routes require authenticated user session
router.get("/", isLoggedIn, getWallet);
router.post("/add", isLoggedIn, addFunds);
router.post("/withdraw", isLoggedIn, withdrawFunds);

module.exports = router;
