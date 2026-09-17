import React, { useState } from "react";

const AddFundsModal = ({ onClose, onSubmit, isSubmitting }) => {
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
      aria-labelledby="add-funds-modal-title"
    >
      <div className="modal-content bg-white p-4 rounded-4 shadow-lg border-0 wallet-modal-content">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 id="add-funds-modal-title" className="h5 mb-0 fw-bold text-dark">
            💳 Add Funds to Wallet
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
          <div className="mb-3">
            <label
              htmlFor="add-fund-amount"
              className="form-label text-secondary small fw-semibold"
            >
              Enter Amount (₹)
            </label>
            <div className="input-group input-group-lg">
              <span className="input-group-text bg-light text-muted fw-bold">
                ₹
              </span>
              <input
                id="add-fund-amount"
                type="number"
                className="form-control fw-semibold"
                placeholder="e.g. 5000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="1"
                step="any"
                required
                autoFocus
                disabled={isSubmitting}
              />
            </div>
          </div>

          {/* Quick Presets Enclosure Box */}
          <div className="p-3 bg-light rounded-3 border border-light-subtle mb-3">
            <label
              id="preset-label"
              className="form-label text-secondary small fw-semibold mb-2 d-block"
            >
              Quick Presets
            </label>
            <div
              className="d-flex flex-wrap gap-2"
              role="group"
              aria-labelledby="preset-label"
            >
              {[1000, 5000, 10000, 50000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className="btn btn-sm btn-outline-secondary flex-fill rounded-3 fw-medium"
                  onClick={() => setAmount(preset.toString())}
                  disabled={isSubmitting}
                >
                  +₹{preset.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label
              htmlFor="add-fund-description"
              className="form-label text-secondary small fw-semibold"
            >
              Description (Optional)
            </label>
            <input
              id="add-fund-description"
              type="text"
              className="form-control"
              placeholder="e.g. Added via UPI Simulation"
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
              className="btn btn-emerald px-4 py-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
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
  );
};

export default React.memo(AddFundsModal);
