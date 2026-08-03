import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const APIBASE_URL =
  process.env.REACT_APP_BACKEND_LINK || "https://trade-sphere-main.vercel.app";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    try {
      return Boolean(localStorage.getItem("user"));
    } catch {
      return false;
    }
  });

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch(`${APIBASE_URL}/auth/me`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.user) {
            setIsLoggedIn(true);
            try {
              localStorage.setItem("user", JSON.stringify(data.user));
            } catch (e) {
              // Silent fail
            }
            return;
          }
        }
        setIsLoggedIn(false);
        try {
          localStorage.removeItem("user");
        } catch (e) {
          // Silent fail
        }
      } catch (err) {
        setIsLoggedIn(false);
        try {
          localStorage.removeItem("user");
        } catch (e) {
          // Silent fail
        }
      }
    };
    checkAuth();
  }, []);

  return (
    <nav className="navbar navbar-expand-lg border-bottom" style={{ backgroundColor: "#fff" }}>
      <div className="container p-2">
        <Link className="navbar-brand" to="/">
          <img src="Media/Images/logo.svg" alt="Logo" style={{ width: "120px" }} />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleMenu}
          aria-controls="navbarNav"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <i className="fa fa-bars"></i>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`} id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link text-muted" to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-muted" to="/product">Product</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-muted" to="/pricing">Pricing</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-muted" to="/support">Support</Link>
            </li>
          </ul>

          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
            {isLoggedIn ? (
              <li className="nav-item">
                <a
                  href={process.env.REACT_APP_DASHBOARD_LINK || "https://tradedashbd.netlify.app"}
                  className="btn btn-outline-success fw-bold px-3 me-2"
                >
                  Dashboard ↗
                </a>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link text-primary fw-semibold" to="/signup">
                    Signup
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-primary px-3 ms-2" to="/signin">
                    Login
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
