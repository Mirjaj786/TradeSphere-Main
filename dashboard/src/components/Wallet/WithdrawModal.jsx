import React, { useState } from "react";
import { formatMoney } from "../../utils/formatMoney";

const WithdrawModal = ({ balance, onClose, onSubmit, isSubmitting }) => {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await onSubmit(amount, description);
    if (success) {
      onClose();
    }
  };

  return (
    <div
      className="wallet-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="withdraw-funds-modal-title"
    >
      <div className="modal-content bg-white p-4 rounded-4 shadow-lg border-0 wallet-modal-content">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 id="withdraw-funds-modal-title" className="h5 mb-0 fw-bold text-dark">
            🏦 Withdraw Funds
          </h2>
          <button
            type="button"
            className="wallet-modal-close-btn"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close dialog"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="alert alert-light border py-2 mb-3 d-flex justify-content-between align-items-center">
            <span className="text-muted small fw-medium">Available Balance:</span>
            <strong className="text-dark">₹{formatMoney(balance)}</strong>
          </div>

          <div className="mb-3">
            <label
              htmlFor="withdraw-fund-amount"
              className="form-label text-secondary small fw-semibold"
            >
              Enter Amount (₹)
            </label>
            <div className="input-group input-group-lg">
              <span className="input-group-text bg-light text-muted fw-bold">
                ₹
              </span>
              <input
                id="withdraw-fund-amount"
                type="number"
                className="form-control fw-semibold"
                placeholder="e.g. 2000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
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
                onClick={() => setAmount(balance.toString())}
                disabled={isSubmitting}
              >
                Max
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label
              htmlFor="withdraw-fund-description"
              className="form-label text-secondary small fw-semibold"
            >
              Description (Optional)
            </label>
            <input
              id="withdraw-fund-description"
              type="text"
              className="form-control"
              placeholder="e.g. Withdrawal to bank account"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          <div className="d-flex justify-content-end gap-2">
            <button
              type="button"
              className="btn btn-light px-3 fw-semibold"
              onClick={onClose}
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
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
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
  );
};

export default React.memo(WithdrawModal);
