import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ForgotPasswordPage.css';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="forgot-bg">
      <div className="forgot-container">
        {/* Optional: Put an illustration/icon above the title for extra appeal */}
        {/* <div className="forgot-illustration">
          <img src="https://undraw.co/api/illustrations/6e6e7ff4-2ff2-44f6-8ae0-2d66980933a2" alt="Reset" />
        </div> */}
        <h2 className="forgot-heading">
          <span className="gradient-title">Forgot Password</span>
        </h2>
        {submitted ? (
          <p className="forgot-confirmation">
            If an account with <strong>{email}</strong> exists, you will receive an email with password reset instructions.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="forgot-form">
            <label htmlFor="email" className="forgot-label">
              Enter your email address
            </label>
            <input
              type="email"
              id="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              className="forgot-input"
            />
            <button type="submit" className="forgot-submit-btn">
              Send Reset Email
            </button>
          </form>
        )}
        <p className="forgot-back-to-login">
          <Link to="/login" className="login-link">Back to Login</Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
