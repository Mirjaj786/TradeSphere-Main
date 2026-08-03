import React, { useState, useEffect, useCallback, useRef } from "react";
import axios from "axios";
import { useFlash } from "./Home";

const APIBASE_URL =
  process.env.REACT_APP_BACKEND_LINK || "https://trade-sphere-main.vercel.app";

const Wallet = () => {
  const { showFlash } = useFlash();

  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal States
  const [showAddModal, setShowAddModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [amountInput, setAmountInput] = useState("");
  const [descriptionInput, setDescriptionInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchingRef = useRef(false);

  const fetchWallet = useCallback(async () => {
    if (fetchingRef.current) return;
    fetchingRef.current = true;

    try {
      const res = await axios.get(`${APIBASE_URL}/wallet`, {
        withCredentials: true,
      });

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

  // Handle Adding Funds
  const handleAddFunds = async (e) => {
    e.preventDefault();
    const numAmount = Number(amountInput);

    if (isNaN(numAmount) || numAmount <= 0) {
      showFlash("error", "Please enter a valid amount greater than zero.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await axios.post(
        `${APIBASE_URL}/wallet/add`,
        { amount: numAmount, description: descriptionInput.trim() },
        { withCredentials: true }
      );

      setBalance(res.data.balance);
      setTransactions(res.data.transactions || []);
      showFlash("success", res.data.message || `Successfully added ₹${numAmount.toLocaleString()} to wallet!`);
      
      setShowAddModal(false);
      setAmountInput("");
      setDescriptionInput("");
    } catch (err) {
      console.error("Add funds error:", err);
      showFlash("error", err.response?.data?.error || "Failed to add funds. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Withdrawing Funds
  const handleWithdrawFunds = async (e) => {
    e.preventDefault();
    const numAmount = Number(amountInput);

    if (isNaN(numAmount) || numAmount <= 0) {
      showFlash("error", "Please enter a valid amount greater than zero.");
      return;
    }

    if (numAmount > balance) {
      showFlash("error", `Insufficient balance. Maximum available: ₹${balance.toLocaleString()}`);
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await axios.post(
        `${APIBASE_URL}/wallet/withdraw`,
        { amount: numAmount, description: descriptionInput.trim() },
        { withCredentials: true }
      );

      setBalance(res.data.balance);
      setTransactions(res.data.transactions || []);
      showFlash("success", res.data.message || `Successfully withdrew ₹${numAmount.toLocaleString()} from wallet!`);

      setShowWithdrawModal(false);
      setAmountInput("");
      setDescriptionInput("");
    } catch (err) {
      console.error("Withdraw funds error:", err);
      showFlash("error", err.response?.data?.error || "Failed to withdraw funds. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const openAddModal = () => {
    setAmountInput("");
    setDescriptionInput("");
    setShowAddModal(true);
    setShowWithdrawModal(false);
  };

  const openWithdrawModal = () => {
    setAmountInput("");
    setDescriptionInput("");
    setShowWithdrawModal(true);
    setShowAddModal(false);
  };

  if (loading) {
    return (
      <div className="orders">
        <p>Loading wallet & funds details...</p>
      </div>
    );
  }

  return (
    <div className="wallet-page" style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      {/* Wallet Balance Card */}
      <div className="card shadow-sm mb-4" style={{ borderRadius: "10px", border: "1px solid #e0e0e0" }}>
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
            <div>
              <span className="text-muted fw-semibold fs-6">💰 Available Funds</span>
              <h2 className="mt-2 mb-0 fw-bold text-dark" style={{ fontSize: "2.2rem" }}>
                ₹{balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h2>
            </div>
            <div className="d-flex gap-3">
              <button
                className="btn btn-success px-4 py-2 fw-semibold"
                onClick={openAddModal}
                disabled={isSubmitting}
                style={{ backgroundColor: "#16a34a", borderColor: "#16a34a" }}
              >
                + Add Funds
              </button>
              <button
                className="btn btn-outline-primary px-4 py-2 fw-semibold"
                onClick={openWithdrawModal}
                disabled={isSubmitting}
              >
                Withdraw Funds
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions List */}
      <div className="card shadow-sm" style={{ borderRadius: "10px", border: "1px solid #e0e0e0" }}>
        <div className="card-header bg-white py-3 border-bottom">
          <h5 className="mb-0 fw-bold text-secondary">Recent Transactions</h5>
        </div>
        <div className="card-body p-0">
          {!transactions || transactions.length === 0 ? (
            <div className="text-center p-4 text-muted">
              <p className="mb-0">No transactions recorded yet.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Type</th>
                    <th>Description</th>
                    <th>Date</th>
                    <th className="text-end">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx, idx) => {
                    const isDeposit = tx.type === "deposit";
                    return (
                      <tr key={tx._id || idx}>
                        <td>
                          <span
                            className={`badge ${
                              isDeposit ? "bg-success" : "bg-danger"
                            } px-2 py-1`}
                          >
                            {isDeposit ? "+ Added" : "- Used"}
                          </span>
                        </td>
                        <td>{tx.description || (isDeposit ? "Deposit" : "Withdrawal")}</td>
                        <td className="text-muted small">
                          {tx.createdAt ? new Date(tx.createdAt).toLocaleString() : "N/A"}
                        </td>
                        <td className={`text-end fw-bold ${isDeposit ? "text-success" : "text-danger"}`}>
                          {isDeposit ? "+" : "-"} ₹{Number(tx.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Add Funds Modal */}
      {showAddModal && (
        <div
          className="modal-overlay"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 9999,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            className="modal-content bg-white p-4 rounded shadow-lg"
            style={{ maxWidth: "450px", width: "90%" }}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0 fw-bold">Add Funds to Wallet</h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => setShowAddModal(false)}
                disabled={isSubmitting}
                aria-label="Close"
              ></button>
            </div>
            <form onSubmit={handleAddFunds}>
              <div className="mb-3">
                <label className="form-label text-muted small fw-bold">Enter Amount (₹)</label>
                <input
                  type="number"
                  className="form-control form-control-lg"
                  placeholder="e.g. 5000"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  min="1"
                  step="any"
                  required
                  autoFocus
                />
              </div>

              {/* Quick Preset Buttons */}
              <div className="d-flex gap-2 mb-3">
                {[1000, 5000, 10000, 50000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className="btn btn-sm btn-outline-secondary flex-fill"
                    onClick={() => setAmountInput(preset.toString())}
                  >
                    +₹{preset.toLocaleString()}
                  </button>
                ))}
              </div>

              <div className="mb-3">
                <label className="form-label text-muted small">Description (Optional)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Added via UPI Simulation"
                  value={descriptionInput}
                  onChange={(e) => setDescriptionInput(e.target.value)}
                />
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => setShowAddModal(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-success px-4"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Processing...
                    </>
                  ) : (
                    "Add Money"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Withdraw Funds Modal */}
      {showWithdrawModal && (
        <div
          className="modal-overlay"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 9999,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            className="modal-content bg-white p-4 rounded shadow-lg"
            style={{ maxWidth: "450px", width: "90%" }}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0 fw-bold">Withdraw Funds from Wallet</h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => setShowWithdrawModal(false)}
                disabled={isSubmitting}
                aria-label="Close"
              ></button>
            </div>
            <form onSubmit={handleWithdrawFunds}>
              <div className="mb-3">
                <label className="form-label text-muted small fw-bold">Available Balance: ₹{balance.toLocaleString()}</label>
                <input
                  type="number"
                  className="form-control form-control-lg"
                  placeholder="e.g. 2000"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  min="1"
                  max={balance}
                  step="any"
                  required
                  autoFocus
                />
              </div>

              <div className="mb-3">
                <label className="form-label text-muted small">Description (Optional)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Withdrawal to bank account"
                  value={descriptionInput}
                  onChange={(e) => setDescriptionInput(e.target.value)}
                />
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => setShowWithdrawModal(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary px-4"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Processing...
                    </>
                  ) : (
                    "Withdraw Money"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Wallet;
