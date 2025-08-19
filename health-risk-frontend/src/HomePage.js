// HomePage.js
import React from "react";
import "./HomePage.css";
import dashboardImage from "./assets/3585182_66139.svg"; // Use your actual image filename here
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="hpms-bg">
      {/* Hero Section */}
      <section className="hpms-hero">
        <div className="hpms-hero-content">
          <h1>
            AI-Powered Healthcare <br />
            <span className="gradient-text">Predictions &amp; Management</span>
          </h1>
          <p className="hpms-hero-desc">
            Predict health risks, manage medical records, and access smart insights anytime. Your complete healthcare companion powered by advanced AI technology.
          </p>
          <div className="hpms-feature-badges">
            <span className="hpms-feature-badge"><span role="img" aria-label="AI">🤖</span> AI Predictions</span>
            <span className="hpms-feature-badge"><span role="img" aria-label="Secure">🔒</span> Secure & Private</span>
            <span className="hpms-feature-badge"><span role="img" aria-label="Realtime">⚡</span> Real-time Monitoring</span>
          </div>
          <div className="hpms-hero-btns">
            <Link to="/login" className="hpms-btn-primary">Get Started</Link>
            <Link to="/learn-more" className="hpms-btn-secondary">Learn More</Link>
          </div>
        </div>
        <div className="hpms-hero-image-wrap">
          <img src={dashboardImage} alt="Health Dashboard" className="hpms-hero-image" />
        </div>
      </section>

      {/* How It Works */}
      <section className="hpms-hiw-section">
        <h2 className="hpms-hiw-heading">How It Works</h2>
        <p className="hpms-hiw-desc">
          Our simple 3-step process transforms your health data into actionable insights using cutting-edge AI technology.
        </p>
        <div className="hpms-hiw-steps">
          {/* STEP 1 */}
          <div className="hpms-hiw-card">
            <div className="step-number">01</div>
            <div className="hiw-icon hiw-icon-blue">
              <svg width="32" height="32" fill="none">
                <path d="M8 12h16M16 24V8" stroke="#4f8cff" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
            <h3>Input Data</h3>
            <p>
              Enter your health details, upload medical records, or connect wearable devices for comprehensive data collection.
            </p>
            <ul>
              <li>✔ Manual health data entry</li>
              <li>✔ Medical record uploads</li>
              <li>✔ Wearable device integration</li>
              <li>✔ Lab result imports</li>
            </ul>
          </div>
          {/* STEP 2 */}
          <div className="hpms-hiw-card">
            <div className="step-number">02</div>
            <div className="hiw-icon hiw-icon-purple">
              <svg width="32" height="32" fill="none">
                <path d="M16 28c7-7-7-7 0-14M16 4c0 7 14 7 0 14" stroke="#8d5dfb" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
            <h3>AI Analysis</h3>
            <p>
              Our advanced AI algorithms analyze your data patterns to identify risks and predict potential health outcomes.
            </p>
            <ul>
              <li>✔ Machine learning analysis</li>
              <li>✔ Pattern recognition</li>
              <li>✔ Risk factor identification</li>
              <li>✔ Predictive modeling</li>
            </ul>
          </div>
          {/* STEP 3 */}
          <div className="hpms-hiw-card">
            <div className="step-number">03</div>
            <div className="hiw-icon hiw-icon-green">
              <svg width="32" height="32" fill="none">
                <circle cx="16" cy="16" r="12" stroke="#16c472" strokeWidth="3" />
                <path d="M16 10v6l4 4" stroke="#16c472" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
            <h3>Personalized Insights</h3>
            <p>
              Receive tailored recommendations, alerts, and actionable insights to improve your health outcomes.
            </p>
            <ul>
              <li>✔ Personalized recommendations</li>
              <li>✔ Real-time alerts</li>
              <li>✔ Care plan optimization</li>
              <li>✔ Progress tracking</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
