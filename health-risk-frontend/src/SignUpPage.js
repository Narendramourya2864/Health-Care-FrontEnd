import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./SignUpPage.css";
// Reuse your healthcare illustration for visual continuity
import illustration from "./assets/Researchers-pana.svg";

const SignUpPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError("All fields are required.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }
    // TODO: connect to your API here
    setSubmitted(true);
  };

  return (
    <div className="health-login-bg">
      <div className="health-login-card">
        <div className="health-login-left">
          <h2 className="health-login-title">
            <span className="health-highlight">Healthcare</span>
          </h2>
          <p className="health-login-desc">
            Create your account to access AI-powered risk prediction, secure records, and smarter healthcare collaboration.
          </p>
          <img src={illustration} alt="Healthcare staff" className="health-illustration" />
        </div>
        <div className="health-login-right">
          <h3 className="health-form-title">Sign Up</h3>
          <p className="health-form-desc">
            Please fill in the form to create your account.
          </p>
          {submitted ? (
            <div className="signup-confirmation">
              <p>Registration successful!</p>
              <Link to="/login" className="health-link">Go to Login</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                className="health-input"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="health-input"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="health-input"
                value={form.password}
                onChange={handleChange}
                autoComplete="new-password"
              />
              <input
                type="password"
                name="confirm"
                placeholder="Confirm Password"
                className="health-input"
                value={form.confirm}
                onChange={handleChange}
                autoComplete="new-password"
              />
              {error && <div className="signup-error">{error}</div>}
              <div className="health-btn-row">
                <button type="submit" className="health-btn health-login-btn">Sign Up</button>
              </div>
            </form>
          )}
          <div className="health-contact" style={{ marginTop: 8 }}>
            Already have an account?{" "}
            <Link to="/login" className="health-link">Login here</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
