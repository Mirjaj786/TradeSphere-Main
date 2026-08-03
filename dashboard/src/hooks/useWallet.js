import { useState, useEffect, useCallback, useRef } from "react";
import api from "../services/api";
import { useFlash } from "../components/Home";
import { formatMoney } from "../utils/formatMoney";

export const useWallet = () => {
  const { showFlash } = useFlash();

  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchingRef = useRef(false);

  // Fetch Wallet Data
  const fetchWallet = useCallback(async () => {
    if (fetchingRef.current) return;
    fetchingRef.current = true;

    try {
      const res = await api.get("/wallet");
      if (res.data) {
        setBalance(res.data.balance || 0);
        setTransactions(res.data.transactions || []);
      }
    } catch (err) {
      console.error("Failed to fetch wallet:", err);
      showFlash("error", "Unable to load wallet information.");
    } finally {
      setLoading(false);
      fetchingRef.current = false;
    }
  }, [showFlash]);

  useEffect(() => {
    fetchWallet();
  }, [fetchWallet]);

  // Deposit Funds
  const addFunds = async (amount, description = "") => {
    const numAmount = Number(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      showFlash("error", "Please enter a valid amount greater than zero.");
      return false;
    }

    setIsSubmitting(true);

    try {
      const res = await api.post("/wallet/add", {
        amount: numAmount,
        description: description.trim(),
      });

      setBalance(res.data.balance);
      setTransactions(res.data.transactions || []);
      showFlash(
        "success",
        res.data.message || `Successfully added ₹${formatMoney(numAmount)} to wallet!`
      );
      return true;
    } catch (err) {
      console.error("Add funds error:", err);
      showFlash(
        "error",
        err.response?.data?.error || "Failed to add funds. Please try again."
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  // Withdraw Funds
  const withdrawFunds = async (amount, description = "") => {
    const numAmount = Number(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      showFlash("error", "Please enter a valid amount greater than zero.");
      return false;
    }

    if (numAmount > balance) {
      showFlash(
        "error",
        `Insufficient balance. Maximum available: ₹${formatMoney(balance)}`
      );
      return false;
    }

    setIsSubmitting(true);

    try {
      const res = await api.post("/wallet/withdraw", {
        amount: numAmount,
        description: description.trim(),
      });

      setBalance(res.data.balance);
      setTransactions(res.data.transactions || []);
      showFlash(
        "success",
        res.data.message || `Successfully withdrew ₹${formatMoney(numAmount)} from wallet!`
      );
      return true;
    } catch (err) {
      console.error("Withdraw funds error:", err);
      showFlash(
        "error",
        err.response?.data?.error || "Failed to withdraw funds. Please try again."
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    balance,
    transactions,
    loading,
    isSubmitting,
    fetchWallet,
    addFunds,
    withdrawFunds,
  };
};

export default useWallet;
