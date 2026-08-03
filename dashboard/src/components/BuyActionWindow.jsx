import React, { useState } from "react";
import { useGeneralContext } from "./GeneralContext";
import axios from "axios";
import "./BuyActionWindow.css";

const APIBASE_URL =
  process.env.REACT_APP_BACKEND_LINK || "https://trade-sphere-main.vercel.app";

const BuyActionWindow = ({ uid, initialMode = "BUY" }) => {
  const { closeBuyWindow } = useGeneralContext();
  const [mode, setMode] = useState(initialMode);
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(500.0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalCost = (Number(quantity) || 0) * (Number(price) || 0);

  const handleOrderSubmit = async (e) => {
    e.preventDefault();

    if (quantity <= 0 || price <= 0) {
      alert("Quantity and price must be greater than zero.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await axios.post(
        `${APIBASE_URL}/orders/newOrder`,
        {
          name: uid,
          qty: quantity,
          price: price,
          mode: mode,
        },
        { withCredentials: true }
      );

      localStorage.setItem(
        "flash_success",
        res.data.message || `${mode} order for ${uid} executed successfully!`
      );
      closeBuyWindow();
      window.location.reload(); // Refresh portfolio/orders data
    } catch (err) {
      console.error("Order Execution Error:", err);
      const errorMsg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        `Failed to execute ${mode} order. Please try again.`;
      localStorage.setItem("flash_error", errorMsg);
      alert(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="buy-window-overlay">
      <div className="buy-window">
        {/* Header Tabs: BUY / SELL */}
        <div className="buy-window-header d-flex justify-content-between align-items-center">
          <div className="d-flex gap-2">
            <button
              type="button"
              className={`btn btn-sm ${
                mode === "BUY" ? "btn-success" : "btn-outline-success"
              } fw-bold`}
              onClick={() => setMode("BUY")}
              disabled={isSubmitting}
            >
              BUY {uid}
            </button>
            <button
              type="button"
              className={`btn btn-sm ${
                mode === "SELL" ? "btn-warning" : "btn-outline-warning"
              } fw-bold`}
              onClick={() => setMode("SELL")}
              disabled={isSubmitting}
            >
              SELL {uid}
            </button>
          </div>
          <button
            onClick={closeBuyWindow}
            className="close-btn"
            disabled={isSubmitting}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleOrderSubmit} className="mt-3">
          <div className="form-group mb-3">
            <label className="form-label text-muted small fw-bold">Quantity:</label>
            <input
              type="number"
              className="form-control"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value, 10) || 0)}
              min="1"
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group mb-3">
            <label className="form-label text-muted small fw-bold">Price (₹):</label>
            <input
              type="number"
              className="form-control"
              value={price}
              onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
              step="0.05"
              min="0.05"
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="alert alert-light border py-2 mb-3 d-flex justify-content-between align-items-center">
            <span className="text-muted small">Total {mode === "BUY" ? "Cost" : "Proceeds"}:</span>
            <strong className={mode === "BUY" ? "text-danger" : "text-success"}>
              ₹{totalCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </strong>
          </div>

          <div className="form-actions d-flex justify-content-end gap-2">
            <button
              type="button"
              onClick={closeBuyWindow}
              className="btn btn-light"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`btn ${mode === "BUY" ? "btn-success" : "btn-warning"} px-4 fw-bold`}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  Executing...
                </>
              ) : mode === "BUY" ? (
                "Execute Buy"
              ) : (
                "Execute Sell"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BuyActionWindow;
