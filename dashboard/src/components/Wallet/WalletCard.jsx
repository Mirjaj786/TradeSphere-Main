import React from "react";
import { formatMoney } from "../../utils/formatMoney";

const WalletCard = ({ balance, onOpenAddModal, onOpenWithdrawModal, isSubmitting }) => {
  return (
    <div className="card border-0 shadow-sm mb-4 wallet-header-card">
      <div className="card-body p-4 p-md-5">
        <div className="row align-items-center gy-3">
          <div className="col-12 col-md-7">
            <span
              className="text-uppercase tracking-wider fw-semibold text-white d-block mb-1 wallet-balance-title"
              style={{ fontSize: "0.95rem", letterSpacing: "0.5px" }}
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
              className="btn btn-emerald flex-fill flex-md-grow-0 px-4 py-2-5 shadow-sm"
              onClick={onOpenAddModal}
              disabled={isSubmitting}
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
