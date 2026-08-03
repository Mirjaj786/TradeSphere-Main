const express = require("express");
const Router = express.Router();

const { OrderModel } = require("../model/Orders.js");
const { isLoggedIn } = require("./user.js");
const Wallet = require("../model/Wallet.js");

Router.post("/newOrder", isLoggedIn, async (req, res, next) => {
  try {
    const { name, qty, price, mode } = req.body;
    if (!name || !qty || !price || !mode) {
      return res.status(400).json({ error: "Please fill all required fields" });
    }

    const numericQty = Number(qty);
    const numericPrice = Number(price);

    if (isNaN(numericQty) || numericQty <= 0 || isNaN(numericPrice) || numericPrice < 0) {
      return res.status(400).json({ error: "Invalid quantity or price" });
    }

    const totalAmount = numericQty * numericPrice;
    const userId = req.user._id;

    let wallet = await Wallet.findOne({ userId });
    if (!wallet) {
      wallet = new Wallet({ userId, balance: 0, transactions: [] });
    }

    const upperMode = String(mode).toUpperCase();

    if (upperMode === "BUY") {
      if (wallet.balance < totalAmount) {
        return res.status(400).json({
          error: `Insufficient wallet balance. Total cost: ₹${totalAmount.toFixed(
            2
          )}, Available: ₹${wallet.balance.toFixed(2)}. Please add funds.`,
        });
      }

      wallet.balance -= totalAmount;
      wallet.transactions.unshift({
        type: "withdraw",
        amount: totalAmount,
        description: `Bought ${numericQty} shares of ${name}`,
        createdAt: new Date(),
      });
      await wallet.save();
    } else if (upperMode === "SELL") {
      wallet.balance += totalAmount;
      wallet.transactions.unshift({
        type: "deposit",
        amount: totalAmount,
        description: `Sold ${numericQty} shares of ${name}`,
        createdAt: new Date(),
      });
      await wallet.save();
    }

    const newOrder = new OrderModel({
      name,
      qty: numericQty,
      price: numericPrice,
      mode: upperMode,
    });
    await newOrder.save();

    res.status(201).json({
      message: `${upperMode} order executed successfully`,
      order: newOrder,
      walletBalance: wallet.balance,
    });
  } catch (err) {
    next(err);
  }
});

Router.get("/", isLoggedIn, async (req, res, next) => {
  try {
    const orders = await OrderModel.find({});
    const total = await OrderModel.countDocuments();
    res.json({ total, orders });
  } catch (error) {
    next(error);
  }
});

module.exports = Router;
