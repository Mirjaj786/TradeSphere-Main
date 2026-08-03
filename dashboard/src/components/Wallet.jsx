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
      showFlash(
        "success",
        res.data.message || `Successfully added ₹${numAmount.toLocaleString()} to wallet!`
      );

      setShowAddModal(false);
      setAmountInput("");
      setDescriptionInput("");
    } catch (err) {
      console.error("Add funds error:", err);
      showFlash(
        "error",
        err.response?.data?.error || "Failed to add funds. Please try again."
      );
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
      showFlash(
        "error",
        `Insufficient balance. Maximum available: ₹${balance.toLocaleString()}`
      );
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
      showFlash(
        "success",
        res.data.message || `Successfully withdrew ₹${numAmount.toLocaleString()} from wallet!`
      );

      setShowWithdrawModal(false);
      setAmountInput("");
      setDescriptionInput("");
    } catch (err) {
      console.error("Withdraw funds error:", err);
      showFlash(
        "error",
        err.response?.data?.error || "Failed to withdraw funds. Please try again."
      );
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
      <div className="orders text-center p-5">
        <div className="spinner-border text-primary me-2" role="status"></div>
        <span className="text-muted fw-semibold">Loading wallet & funds details...</span>
      </div>
    );
  }

  return (
    <div
      className="wallet-page container-fluid py-4 px-2 px-md-4"
      style={{ maxWidth: "960px", margin: "0 auto" }}
    >
      {/* Wallet Balance Header Card */}
      <div
        className="card border-0 shadow-sm mb-4"
        style={{
          borderRadius: "14px",
          background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
          color: "#fff",
        }}
      >
        <div className="card-body p-4 p-md-5">
          <div className="row align-items-center gy-3">
            <div className="col-12 col-md-7">
              <span
                className="text-uppercase tracking-wider fw-bold text-light opacity-75"
                style={{ fontSize: "0.85rem", letterSpacing: "1px" }}
              >
                💰 Total Available Funds
              </span>
              <h1
                className="mt-2 mb-0 fw-extrabold text-white"
                style={{ fontSize: "clamp(2rem, 5vw, 2.75rem)" }}
              >
                ₹
                {balance.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </h1>
              <p className="text-light opacity-75 small mt-1 mb-0">
                Instant simulated UPI & trading margin ledger
              </p>
            </div>
            <div className="col-12 col-md-5 d-flex gap-2 justify-content-md-end flex-wrap">
              <button
                className="btn btn-success flex-fill flex-md-grow-0 px-4 py-2-5 fw-bold shadow-sm"
                onClick={openAddModal}
                disabled={isSubmitting}
                style={{
                  backgroundColor: "#10b981",
                  borderColor: "#10b981",
                  borderRadius: "8px",
                  fontSize: "0.95rem",
                }}
              >
                + Add Funds
              </button>
              <button
                className="btn btn-outline-light flex-fill flex-md-grow-0 px-4 py-2-5 fw-bold"
                onClick={openWithdrawModal}
                disabled={isSubmitting}
                style={{
                  borderRadius: "8px",
                  fontSize: "0.95rem",
                  borderColor: "rgba(255, 255, 255, 0.4)",
                }}
              >
                Withdraw Funds
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions Card & Responsive Table */}
      <div
        className="card border-0 shadow-sm"
        style={{ borderRadius: "14px", overflow: "hidden", border: "1px solid #f1f5f9" }}
      >
        <div className="card-header bg-white py-3 px-4 d-flex justify-content-between align-items-center border-bottom">
          <div>
            <h5 className="mb-0 fw-bold text-dark" style={{ fontSize: "1.1rem" }}>
              Recent Transactions
            </h5>
            <small className="text-muted">History of deposits, withdrawals, and stock trades</small>
          </div>
          <span className="badge bg-light text-dark border px-3 py-2 rounded-pill">
            Total: {transactions ? transactions.length : 0}
          </span>
        </div>

        <div className="card-body p-0">
          {!transactions || transactions.length === 0 ? (
            <div className="text-center p-5 text-muted">
              <div style={{ fontSize: "2.5rem" }}>📜</div>
              <p className="mt-2 mb-0 fw-medium">No transactions recorded yet.</p>
              <small className="text-muted">Your deposits and trading order history will appear here.</small>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0" style={{ minWidth: "550px" }}>
                <thead style={{ backgroundColor: "#f8fafc", color: "#64748b", fontSize: "0.85rem" }}>
                  <tr>
                    <th className="py-3 px-4 fw-semibold">TYPE</th>
                    <th className="py-3 px-4 fw-semibold">DESCRIPTION</th>
                    <th className="py-3 px-4 fw-semibold">DATE & TIME</th>
                    <th className="py-3 px-4 text-end fw-semibold">AMOUNT</th>
                  </tr>
                </thead>
                <tbody style={{ fontSize: "0.92rem" }}>
                  {transactions.map((tx, idx) => {
                    const isDeposit = tx.type === "deposit";
                    return (
                      <tr key={tx._id || idx} style={{ transition: "background-color 0.15s ease" }}>
                        <td className="py-3 px-4">
                          <span
                            className="px-2-5 py-1 fw-semibold d-inline-flex align-items-center gap-1"
                            style={{
                              borderRadius: "20px",
                              fontSize: "0.78rem",
                              backgroundColor: isDeposit ? "#ecfdf5" : "#fef2f2",
                              color: isDeposit ? "#047857" : "#b91c1c",
                              border: `1px solid ${isDeposit ? "#a7f3d0" : "#fecaca"}`,
                            }}
                          >
                            {isDeposit ? "↓ Deposit" : "↑ Withdraw"}
                          </span>
                        </td>
                        <td className="py-3 px-4 fw-medium text-dark">
                          {tx.description || (isDeposit ? "Deposit to wallet" : "Withdrawal from wallet")}
                        </td>
                        <td className="py-3 px-4 text-muted small">
                          {tx.createdAt ? new Date(tx.createdAt).toLocaleString(undefined, {
                            dateStyle: "medium",
                            timeStyle: "short",
                          }) : "N/A"}
                        </td>
                        <td className="py-3 px-4 text-end font-monospace fw-bold" style={{ fontSize: "0.98rem" }}>
                          <span style={{ color: isDeposit ? "#10b981" : "#ef4444" }}>
                            {isDeposit ? "+" : "-"} ₹
                            {Number(tx.amount).toLocaleString(undefined, {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </span>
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
            backgroundColor: "rgba(15, 23, 42, 0.65)",
            backdropFilter: "blur(4px)",
            zIndex: 9999,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "16px",
          }}
        >
          <div
            className="modal-content bg-white p-4 rounded-4 shadow-lg border-0"
            style={{ maxWidth: "480px", width: "100%", animation: "fadeIn 0.2s ease" }}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0 fw-bold text-dark">💳 Add Funds to Wallet</h5>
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
                <label className="form-label text-secondary small fw-semibold">Enter Amount (₹)</label>
                <div className="input-group input-group-lg">
                  <span className="input-group-text bg-light text-muted fw-bold">₹</span>
                  <input
                    type="number"
                    className="form-control fw-semibold"
                    placeholder="e.g. 5000"
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    min="1"
                    step="any"
                    required
                    autoFocus
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* Quick Preset Buttons */}
              <label className="form-label text-secondary small fw-semibold mb-2">Quick Presets</label>
              <div className="d-flex flex-wrap gap-2 mb-3">
                {[1000, 5000, 10000, 50000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className="btn btn-sm btn-outline-secondary flex-fill rounded-3 fw-medium"
                    onClick={() => setAmountInput(preset.toString())}
                    disabled={isSubmitting}
                  >
                    +₹{preset.toLocaleString()}
                  </button>
                ))}
              </div>

              <div className="mb-4">
                <label className="form-label text-secondary small fw-semibold">Description (Optional)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Added via UPI Simulation"
                  value={descriptionInput}
                  onChange={(e) => setDescriptionInput(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-light px-3 fw-semibold"
                  onClick={() => setShowAddModal(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-success px-4 py-2 fw-bold"
                  disabled={isSubmitting}
                  style={{ backgroundColor: "#10b981", borderColor: "#10b981" }}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Adding Funds...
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
            backgroundColor: "rgba(15, 23, 42, 0.65)",
            backdropFilter: "blur(4px)",
            zIndex: 9999,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "16px",
          }}
        >
          <div
            className="modal-content bg-white p-4 rounded-4 shadow-lg border-0"
            style={{ maxWidth: "480px", width: "100%", animation: "fadeIn 0.2s ease" }}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0 fw-bold text-dark">🏦 Withdraw Funds</h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => setShowWithdrawModal(false)}
                disabled={isSubmitting}
                aria-label="Close"
              ></button>
            </div>
            <form onSubmit={handleWithdrawFunds}>
              <div className="alert alert-light border py-2 mb-3 d-flex justify-content-between align-items-center">
                <span className="text-muted small fw-medium">Available Balance:</span>
                <strong className="text-dark">₹{balance.toLocaleString()}</strong>
              </div>

              <div className="mb-3">
                <label className="form-label text-secondary small fw-semibold">Enter Amount (₹)</label>
                <div className="input-group input-group-lg">
                  <span className="input-group-text bg-light text-muted fw-bold">₹</span>
                  <input
                    type="number"
                    className="form-control fw-semibold"
                    placeholder="e.g. 2000"
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    min="1"
                    max={balance}
                    step="any"
                    required
                    autoFocus
                    disabled={isSubmitting}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary small fw-semibold"
                    onClick={() => setAmountInput(balance.toString())}
                    disabled={isSubmitting}
                  >
                    Max
                  </button>
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label text-secondary small fw-semibold">Description (Optional)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Withdrawal to bank account"
                  value={descriptionInput}
                  onChange={(e) => setDescriptionInput(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-light px-3 fw-semibold"
                  onClick={() => setShowWithdrawModal(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary px-4 py-2 fw-bold"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Withdrawing...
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
