import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useFlash } from "./Home";

const APIBASE_URL =
  process.env.REACT_APP_BACKEND_LINK || "https://trade-sphere-main.vercel.app";

const Menu = () => {
  const { showFlash } = useFlash();

  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("user");
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  });
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const menuItems = useMemo(
    () => [
      { label: "Dashboard", to: "/" },
      { label: "Orders", to: "/orders" },
      { label: "Holdings", to: "/holdings" },
      { label: "Positions", to: "/positions" },
      { label: "Funds", to: "/funds" },
      { label: "Apps", to: "/apps" },
    ],
    []
  );

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen((prev) => !prev);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const fetchUser = useCallback(async () => {
    try {
      const { data } = await axios.get(`${APIBASE_URL}/auth/me`, {
        withCredentials: true,
      });
      if (data?.user) {
        setUser(data.user);
        try {
          localStorage.setItem("user", JSON.stringify(data.user));
        } catch (e) {
          // Silent fail
        }
      } else {
        setUser(null);
        try {
          localStorage.removeItem("user");
        } catch (e) {
          // Silent fail
        }
      }
    } catch (err) {
      console.error("Failed to fetch user in Menu", err);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);

    try {
      await axios.post(
        `${APIBASE_URL}/auth/logout`,
        {},
        { withCredentials: true }
      );
      setUser(null);
      try {
        localStorage.removeItem("user");
      } catch (e) {
        // Silent fail for localStorage
      }
      const frontendUrl =
        process.env.REACT_APP_FRONTEND_LINK || "https://tradesphare.netlify.app";
      showFlash("success", "Logged out successfully");
      setTimeout(() => {
        window.location.href = `${frontendUrl}/signin`;
      }, 800);
    } catch (err) {
      console.error("Logout failed", err);
      showFlash("error", "Logout failed. Please try again.");
      setIsLoggingOut(false);
    }
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  const userInitials = user?.username
    ? user.username.slice(0, 2).toUpperCase()
    : "ZU";

  return (
    <div className="menu-container">
      <img src="logo.png" alt="Logo" style={{ width: "50px" }} />

      <div className="menus">
        <ul>
          {menuItems.map((item, idx) => (
            <li key={item.label}>
              <Link
                style={{ textDecoration: "none" }}
                to={item.to}
                onClick={() => setSelectedMenu(idx)}
              >
                <p
                  className={selectedMenu === idx ? activeMenuClass : menuClass}
                >
                  {item.label}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <button
          className={`hamburger ${isMobileMenuOpen ? "open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          onClick={toggleMobileMenu}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        <hr />

        {/* Profile */}
        <div className="profile" onClick={toggleProfileDropdown}>
          <div className="avatar small">{userInitials}</div>
          <p className="username">{user?.username || "USERID"}</p>

          {isProfileDropdownOpen && (
            <div className="profile-card">
              <div className="profile-card-header">
                <div className="avatar large">{userInitials}</div>
                <div className="profile-card-info">
                  <div className="name">{user?.username || "Guest"}</div>
                  <div className="email">{user?.email || ""}</div>
                </div>
              </div>
              <div className="profile-card-footer">
                <button
                  className="logout-btn"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                >
                  {isLoggingOut ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      Logging out...
                    </>
                  ) : (
                    "Logout"
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mobile-menu">
            {menuItems.map((item, idx) => (
              <Link
                key={`m-${item.label}`}
                to={item.to}
                className="mobile-menu-item"
                onClick={() => {
                  setSelectedMenu(idx);
                  setIsMobileMenuOpen(false);
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(Menu);
