import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import HomePage from "./HomePage";
import Services from "./Services";
import About from "./About";
import Contact from "./Contact";
import LearnMore from "./LearnMore";
import LoginPage from './LoginPage';
import ForgotPasswordPage from './ForgotPasswordPage';
import SignUpPage from './SignUpPage';  // Import SignUpPage

function AppContent() {
  const location = useLocation();

  return (
    <>
      {location.pathname === '/' && (
        <nav className="hpms-navbar">
          <div className="hpms-nav-brand">
            <img
              src="https://img.icons8.com/ios-filled/36/4f8cff/heart-monitor.png"
              alt="AI Healthcare"
            />
            <span className="brand-healthcare">Healthcare</span>
          </div>
          <div className="hpms-nav-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </nav>
      )}

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/learn-more" element={<LearnMore />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/register" element={<SignUpPage />} />  {/* Added SignUpPage route */}
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
