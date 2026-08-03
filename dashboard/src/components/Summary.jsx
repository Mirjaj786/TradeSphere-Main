import React, { useState, useEffect, useRef, useCallback } from "react";
import axios from "axios";
import { useFlash } from "./Home";

const APIBASE_URL =
  process.env.REACT_APP_BACKEND_LINK || "https://trade-sphere-main.vercel.app";

const Summary = () => {
  const { showFlash } = useFlash();

  const [user, setUser] = useState(() => {
    try {
      const cached = localStorage.getItem("user");
      return cached ? JSON.parse(cached) : null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(true);
  const [connectionError, setConnectionError] = useState(false);
  const [walletBalance, setWalletBalance] = useState(0);

  const fetchingRef = useRef(false);

  const fetchUser = useCallback(async () => {
    if (fetchingRef.current) return;

    fetchingRef.current = true;

    try {
      setConnectionError(false);

      const { data } = await axios.get(`${APIBASE_URL}/auth/me`, {
        withCredentials: true,
        timeout: 5000,
      });

      if (data?.user) {
        setUser(data.user);
        localStorage.setItem("user", JSON.stringify(data.user));

        // Fetch wallet balance
        try {
          const walletRes = await axios.get(`${APIBASE_URL}/wallet`, {
            withCredentials: true,
          });
          if (walletRes.data && typeof walletRes.data.balance === "number") {
            setWalletBalance(walletRes.data.balance);
          }
        } catch (wErr) {
          console.error("Failed to fetch wallet in Summary:", wErr);
        }
      } else {
        setUser(null);
        localStorage.removeItem("user");
      }
    } catch (error) {
      console.error(error);

      if (error.response?.status === 401) {
        setUser(null);
        localStorage.removeItem("user");
      } else if (
        error.code === "ECONNABORTED" ||
        error.message.includes("Network")
      ) {
        setConnectionError(true);
      } else {
        showFlash("error", "Unable to fetch user information.");
      }
    } finally {
      setLoading(false);
      fetchingRef.current = false;
    }
  }, [showFlash]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  if (loading) {
    return (
      <div className="username">
        <h6>Loading...</h6>
        <hr className="divider" />
      </div>
    );
  }

  if (connectionError) {
    return (
      <div className="username">
        <h6>Connection Error</h6>
        <p>Cannot connect to server.</p>

        <button className="btn btn-primary" onClick={fetchUser}>
          Retry
        </button>

        <hr className="divider" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="username">
        <h6>You are not logged in</h6>

        <button
          className="btn btn-primary"
          onClick={() => {
            const frontendUrl =
              process.env.REACT_APP_FRONTEND_LINK || "https://tradesphare.netlify.app";
            window.location.href = `${frontendUrl}/signin`;
          }}
        >
          Login
        </button>

        <hr className="divider" />
      </div>
    );
  }

  return (
    <>
      <div className="username">
        <h6>Hi, {user.username}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>₹{walletBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
            <p>Margin available</p>
          </div>

          <hr />

          <div className="second">
            <p>
              Margins used <span>0</span>
            </p>

            <p>
              Opening balance <span>3.74k</span>
            </p>
          </div>
        </div>

        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings (13)</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className="profit">
              1.55k <small>+5.20%</small>
            </h3>

            <p>P&amp;L</p>
          </div>

          <hr />

          <div className="second">
            <p>
              Current Value <span>31.43k</span>
            </p>

            <p>
              Investment <span>29.88k</span>
            </p>
          </div>
        </div>

        <hr className="divider" />
      </div>
    </>
  );
};

export default React.memo(Summary);
