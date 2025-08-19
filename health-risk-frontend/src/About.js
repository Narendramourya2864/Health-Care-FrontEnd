import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-bg">
      <div className="about-main">
        <h1 className="about-title">About Healthcare Prediction &amp; Management System</h1>
        <p className="about-desc">
          Our platform leverages cutting-edge artificial intelligence to help individuals and providers:
        </p>
        <ul className="about-list">
          <li>
            <b>Predict Health Risks:</b> Instantly analyze personal and clinical data for early risk detection.
          </li>
          <li>
            <b>Access Smart Insights:</b> Get actionable recommendations and track progress in real time.
          </li>
          <li>
            <b>Manage Records Securely:</b> Store, access, and share medical data with full privacy compliance.
          </li>
        </ul>
        <div className="about-highlight">
          <span role="img" aria-label="team">🤝</span> 
          Built by a passionate team of healthcare experts and AI engineers, our goal is to empower healthier lives through smart, accessible technology.
        </div>
        <div className="about-contact">
          <b>Contact us:</b> support@healthai.example.com
        </div>
      </div>
    </div>
  );
}

export default About;
