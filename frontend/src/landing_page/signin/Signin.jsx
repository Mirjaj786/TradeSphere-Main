import React, { useState } from "react";
import Flash from "../../Flash";
import "./Signin.css";
import { Link, useNavigate } from "react-router-dom";

const APIBASE_URL = process.env.REACT_APP_BACKEND_LINK;

export default function Signin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }

    if (errors.global) {
      setErrors((prev) => ({
        ...prev,
        global: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const res = await fetch(`${APIBASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data?.message || data?.error || "Invalid email or password.",
        );
      }

      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      if (data.message) {
        localStorage.setItem("flash_success", data.message);
      }

      const dashboardUrl =
        process.env.REACT_APP_DASHBOARD_LINK || "https://tradedashbd.netlify.app";
      window.location.href = dashboardUrl;
    } catch (error) {
      console.error("Login Error:", error);

      setErrors({
        global: error.message || "Unable to sign in. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="signin-container">
      <Flash error={errors.global} />
      <div className="signin-hero">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6">
              <div className="signin-content">
                <h1 className="signin-title">Welcome back to Zerodha</h1>
                <p className="signin-subtitle">
                  Access your trading account, manage investments, and stay
                  updated with market insights.
                </p>

                <div className="signin-features">
                  <div className="feature-item">
                    <i className="fas fa-chart-line"></i>
                    <span>Real-time market data</span>
                  </div>

                  <div className="feature-item">
                    <i className="fas fa-mobile-alt"></i>
                    <span>Trade on the go</span>
                  </div>

                  <div className="feature-item">
                    <i className="fas fa-shield-alt"></i>
                    <span>Secure & encrypted</span>
                  </div>

                  <div className="feature-item">
                    <i className="fas fa-headset"></i>
                    <span>24/7 support</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="signin-form-container">
                <div className="signin-form-header">
                  <h2>Sign in to your account</h2>
                  <p>Access your trading dashboard</p>
                </div>

                {errors.global && (
                  <div className="alert alert-danger">{errors.global}</div>
                )}

                <form onSubmit={handleSubmit} className="signin-form">
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>

                    <input
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className={`form-control ${
                        errors.email ? "is-invalid" : ""
                      }`}
                    />

                    {errors.email && (
                      <div className="invalid-feedback">{errors.email}</div>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="password">Password *</label>

                    <div className="password-input-container">
                      <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        name="password"
                        autoComplete="current-password"
                        required
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        className={`form-control ${
                          errors.password ? "is-invalid" : ""
                        }`}
                      />

                      <button
                        type="button"
                        className="password-toggle-btn"
                        onClick={togglePasswordVisibility}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        <i
                          className={`fas ${
                            showPassword ? "fa-eye-slash" : "fa-eye"
                          }`}
                        ></i>
                      </button>
                    </div>

                    {errors.password && (
                      <div className="invalid-feedback">{errors.password}</div>
                    )}
                  </div>

                  <div className="form-options">
                    <div className="form-check">
                      <input
                        type="checkbox"
                        id="rememberMe"
                        name="rememberMe"
                        checked={formData.rememberMe}
                        onChange={handleChange}
                        className="form-check-input"
                      />

                      <label className="form-check-label" htmlFor="rememberMe">
                        Remember me
                      </label>
                    </div>

                    <Link to="/forget" className="forgot-password-link">
                      Forgot password?
                    </Link>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-primary signin-submit-btn"
                  >
                    {isSubmitting ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          aria-hidden="true"
                        />
                        Signing in...
                      </>
                    ) : (
                      "Sign In"
                    )}
                  </button>
                </form>

                <div className="signin-footer">
                  <p>
                    Don't have an account?{" "}
                    <Link to="/signup" className="signup-link">
                      Register
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
