const Wallet = require("../model/Wallet.js");

// Get or auto-initialize user wallet
const getWallet = async (req, res) => {
  try {
    const userId = req.user._id;
    let wallet = await Wallet.findOne({ userId });

    if (!wallet) {
      wallet = new Wallet({
        userId,
        balance: 0,
        transactions: [],
      });
      await wallet.save();
    }

    return res.status(200).json({
      balance: wallet.balance,
      transactions: wallet.transactions,
    });
  } catch (error) {
    console.error("Error fetching wallet:", error);
    return res.status(500).json({ error: "Failed to fetch wallet information" });
  }
};

// Add funds to wallet (Deposit)
const addFunds = async (req, res) => {
  try {
    const userId = req.user._id;
    const { amount, description } = req.body;

    const numericAmount = Number(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({ error: "Please enter a valid amount greater than 0" });
    }

    let wallet = await Wallet.findOne({ userId });
    if (!wallet) {
      wallet = new Wallet({ userId, balance: 0, transactions: [] });
    }

    wallet.balance += numericAmount;
    wallet.transactions.unshift({
      type: "deposit",
      amount: numericAmount,
      description: description || `Added ₹${numericAmount.toLocaleString()} to wallet`,
      createdAt: new Date(),
    });

    await wallet.save();

    return res.status(200).json({
      message: "Funds added successfully",
      balance: wallet.balance,
      transactions: wallet.transactions,
    });
  } catch (error) {
    console.error("Error adding funds:", error);
    return res.status(500).json({ error: "Failed to add funds to wallet" });
  }
};

// Withdraw funds from wallet
const withdrawFunds = async (req, res) => {
  try {
    const userId = req.user._id;
    const { amount, description } = req.body;

    const numericAmount = Number(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({ error: "Please enter a valid amount greater than 0" });
    }

    let wallet = await Wallet.findOne({ userId });
    if (!wallet) {
      wallet = new Wallet({ userId, balance: 0, transactions: [] });
      await wallet.save();
    }

    if (wallet.balance < numericAmount) {
      return res.status(400).json({
        error: `Insufficient wallet balance. Available: ₹${wallet.balance.toFixed(2)}, Requested: ₹${numericAmount.toFixed(2)}`,
      });
    }

    wallet.balance -= numericAmount;
    wallet.transactions.unshift({
      type: "withdraw",
      amount: numericAmount,
      description: description || `Withdrew ₹${numericAmount.toLocaleString()} from wallet`,
      createdAt: new Date(),
    });

    await wallet.save();

    return res.status(200).json({
      message: "Funds withdrawn successfully",
      balance: wallet.balance,
      transactions: wallet.transactions,
    });
  } catch (error) {
    console.error("Error withdrawing funds:", error);
    return res.status(500).json({ error: "Failed to withdraw funds from wallet" });
  }
};

module.exports = {
  getWallet,
  addFunds,
  withdrawFunds,
};
