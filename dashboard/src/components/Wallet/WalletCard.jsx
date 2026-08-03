import React from "react";
import { formatMoney } from "../../utils/formatMoney";

const WalletCard = ({ balance, onOpenAddModal, onOpenWithdrawModal, isSubmitting }) => {
  return (
    <div className="card border-0 shadow-sm mb-4 wallet-header-card">
      <div className="card-body p-4 p-md-5">
        <div className="row align-items-center gy-3">
          <div className="col-12 col-md-7">
            <span
              className="text-uppercase tracking-wider fw-bold text-light opacity-75 wallet-balance-title"
            >
              💰 Total Available Funds
            </span>
            <h1 className="mt-2 mb-0 fw-extrabold text-white wallet-balance-amount">
              ₹{formatMoney(balance)}
            </h1>
            <p className="text-light opacity-75 small mt-1 mb-0">
              Instant simulated UPI & trading margin ledger
            </p>
          </div>
          <div className="col-12 col-md-5 d-flex gap-2 justify-content-md-end flex-wrap">
            <button
              className="btn btn-success flex-fill flex-md-grow-0 px-4 py-2-5 fw-bold shadow-sm"
              onClick={onOpenAddModal}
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
              onClick={onOpenWithdrawModal}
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
  );
};

export default React.memo(WalletCard);
