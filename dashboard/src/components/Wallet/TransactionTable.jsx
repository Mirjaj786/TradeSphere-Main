import React from "react";
import { formatMoney } from "../../utils/formatMoney";

const TransactionTable = ({ transactions }) => {
  return (
    <div className="card border-0 shadow-sm wallet-table-card w-100">
      <div className="card-header bg-white py-3 px-4 d-flex justify-content-between align-items-center border-bottom">
        <div>
          <h2 className="h5 mb-0 fw-bold text-dark">
            Recent Transactions
          </h2>
          <small className="text-muted">
            History of deposits, withdrawals, and stock trades
          </small>
        </div>
        <span className="badge bg-light text-dark border px-3 py-2 rounded-pill">
          Total: {transactions ? transactions.length : 0}
        </span>
      </div>

      <div className="card-body p-0 w-100">
        {!transactions || transactions.length === 0 ? (
          <div className="text-center p-5 text-muted">
            <div style={{ fontSize: "2.5rem" }}>📜</div>
            <p className="mt-2 mb-0 fw-medium">No transactions recorded yet.</p>
            <small className="text-muted">
              Your deposits and trading order history will appear here.
            </small>
          </div>
        ) : (
          <div className="table-responsive w-100">
            <table
              className="table table-hover align-middle mb-0 w-100"
              style={{ minWidth: "550px", width: "100%" }}
            >
              <thead
                style={{
                  backgroundColor: "#f8fafc",
                  color: "#64748b",
                  fontSize: "0.85rem",
                }}
              >
                <tr>
                  <th className="py-3 px-4 fw-semibold">TYPE</th>
                  <th className="py-3 px-4 fw-semibold">DESCRIPTION</th>
                  <th className="py-3 px-4 fw-semibold">DATE & TIME</th>
                  <th className="py-3 px-4 text-end fw-semibold">AMOUNT</th>
                </tr>
              </thead>
              <tbody style={{ fontSize: "0.92rem" }}>
                {transactions.map((tx) => {
                  const isDeposit = tx.type === "deposit";
                  return (
                    <tr
                      key={tx._id}
                      style={{ transition: "background-color 0.15s ease" }}
                    >
                      <td className="py-3 px-4">
                        <span
                          className={`px-2-5 py-1 fw-semibold d-inline-flex align-items-center gap-1 ${
                            isDeposit
                              ? "wallet-badge-deposit"
                              : "wallet-badge-withdraw"
                          }`}
                        >
                          {isDeposit ? "↓ Deposit" : "↑ Withdraw"}
                        </span>
                      </td>
                      <td className="py-3 px-4 fw-medium text-dark">
                        {tx.description ||
                          (isDeposit ? "Deposit to wallet" : "Withdrawal from wallet")}
                      </td>
                      <td className="py-3 px-4 text-muted small">
                        {tx.createdAt
                          ? new Date(tx.createdAt).toLocaleString(undefined, {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })
                          : "N/A"}
                      </td>
                      <td
                        className="py-3 px-4 text-end font-monospace fw-bold"
                        style={{ fontSize: "0.98rem" }}
                      >
                        <span
                          style={{ color: isDeposit ? "#10b981" : "#ef4444" }}
                        >
                          {isDeposit ? "+" : "-"} ₹{formatMoney(tx.amount)}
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
  );
};

export default React.memo(TransactionTable);
