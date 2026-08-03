import React, { useEffect, useState, createContext, useContext, useCallback, useMemo } from "react";
import axios from "axios";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import Flash from "./Flash";

const APIBASE_URL =
  process.env.REACT_APP_BACKEND_LINK || "https://trade-sphere-main.vercel.app";
const FRONTEND_URL =
  process.env.REACT_APP_FRONTEND_LINK || "https://tradesphare.netlify.app";

// Create Flash Context
export const FlashContext = createContext();

export const useFlash = () => {
  const context = useContext(FlashContext);
  if (!context) {
    throw new Error("useFlash must be used within a FlashProvider");
  }
  return context;
};

const Home = () => {
  const [flashSuccess, setFlashSuccess] = useState("");
  const [flashError, setFlashError] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isVerifying, setIsVerifying] = useState(true);

  const showFlash = useCallback((type, message, duration = 3000) => {
    if (type === "success") {
      setFlashSuccess(message);
      const timer = setTimeout(() => setFlashSuccess(""), duration);
      return () => clearTimeout(timer);
    } else if (type === "error") {
      setFlashError(message);
      const timer = setTimeout(() => setFlashError(""), duration);
      return () => clearTimeout(timer);
    }
  }, []);

  const clearFlash = useCallback((type) => {
    if (type === "success") setFlashSuccess("");
    else if (type === "error") setFlashError("");
  }, []);

  // Verify authentication state on mount to protect dashboard routes
  useEffect(() => {
    let isMounted = true;
    const verifyAuth = async () => {
      try {
        const res = await axios.get(`${APIBASE_URL}/auth/me`, {
          withCredentials: true,
          timeout: 5000,
        });

        if (isMounted) {
          if (res.data && res.data.user) {
            setIsAuthenticated(true);
            localStorage.setItem("user", JSON.stringify(res.data.user));
          } else {
            setIsAuthenticated(false);
            localStorage.setItem("flash_error", "Please log in to access the trading dashboard.");
            window.location.href = `${FRONTEND_URL}/signin`;
          }
        }
      } catch (err) {
        if (isMounted) {
          setIsAuthenticated(false);
          localStorage.setItem("flash_error", "Please log in to access the trading dashboard.");
          window.location.href = `${FRONTEND_URL}/signin`;
        }
      } finally {
        if (isMounted) {
          setIsVerifying(false);
        }
      }
    };

    verifyAuth();

    return () => {
      isMounted = false;
    };
  }, []);

  // Load flash messages from localStorage once on mount
  useEffect(() => {
    const msgSuccess = localStorage.getItem("flash_success");
    const msgError = localStorage.getItem("flash_error");

    if (msgSuccess) {
      setFlashSuccess(msgSuccess);
      localStorage.removeItem("flash_success");
    }
    if (msgError) {
      setFlashError(msgError);
      localStorage.removeItem("flash_error");
    }
  }, []);

  const providerValue = useMemo(() => ({ showFlash, clearFlash }), [showFlash, clearFlash]);

  if (isVerifying) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", fontFamily: "sans-serif" }}>
        <h3>Verifying authentication...</h3>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <FlashContext.Provider value={providerValue}>
      {flashSuccess && <Flash success={flashSuccess} />}
      {flashError && <Flash error={flashError} />}
      <TopBar />
      <Dashboard />
    </FlashContext.Provider>
  );
};

export default Home;
