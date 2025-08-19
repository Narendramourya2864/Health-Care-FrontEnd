// LoginPage.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";
import illustration from "./assets/Doctors-bro.svg";

const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // TODO: Add your login logic here
    console.log("Login clicked");
  };

  const handleSignup = () => {
    navigate("/register"); // Redirect to signup page
  };

  return (
    <div className="health-login-bg">
      <div className="health-login-card">
        <div className="health-login-left">
          <h2 className="health-login-title">
            <span className="health-highlight">Healthcare</span>
          </h2>
          <p className="health-login-desc">
            AI-powered platform for risk prediction, electronic records, and seamless care— empowering smarter healthcare decisions.
          </p>
          <img
            src={illustration}
            alt="Healthcare staff"
            className="health-illustration"
          />
        </div>
        <div className="health-login-right">
          <h3 className="health-form-title">Healthcare</h3>
          <p className="health-form-desc">
            Welcome back! Please login to your account.
          </p>
          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username"
              className="health-input"
              autoComplete="username"
            />
            <input
              type="password"
              placeholder="Password"
              className="health-input"
              autoComplete="current-password"
            />
            <div className="health-row health-remember-row">
              <label className="health-remember-label">
                <input type="checkbox" className="health-checkbox" />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => navigate("/forgot-password")}
                className="health-link"
                style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
              >
                Forgot Password
              </button>
            </div>
            <div className="health-row health-btn-row">
              <button type="submit" className="health-btn">
                Login
              </button>
              <button
                type="button"
                onClick={handleSignup}
                className="health-btn"
              >
                Sign up
              </button>
            </div>
          </form>
          <div className="health-contact"></div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
