// Services.js
import React from "react";
import { Link } from "react-router-dom";
import "./Services.css";

function Services() {
  return (
    <div className="features-bg">
      <div className="features-main">
        <h1 className="features-title">
          Powerful Features for Better Healthcare
        </h1>
        <div className="features-subtitle">
          Our comprehensive platform combines AI technology with intuitive design to transform how you manage and understand your health.
        </div>
        <div className="features-card-row">
          {/* Card 1 */}
          <div className="features-card">
            <div className="features-icon features-icon-blue">
              <svg width="38" height="38" fill="none">
                <circle cx="19" cy="19" r="17" fill="#f4f8ff" />
                <path
                  d="M19 11v8l5 5"
                  stroke="#92b5fa"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="features-card-title">Health Prediction</div>
            <div className="features-card-desc">
              Get AI-driven disease risk analysis with advanced machine
              learning algorithms that analyze your health data patterns.
            </div>
            <ul className="features-bullets features-bullets-blue">
              <li>Early disease detection</li>
              <li>Risk factor analysis</li>
              <li>Personalized recommendations</li>
            </ul>
            <Link to="/services/health-prediction" className="features-learn">
              Learn more <span>&rarr;</span>
            </Link>
          </div>
          {/* Card 2 */}
          <div className="features-card">
            <div className="features-icon features-icon-green">
              <svg width="38" height="38" fill="none">
                <circle cx="19" cy="19" r="17" fill="#f7fcf6" />
                <rect
                  x="13"
                  y="15"
                  width="12"
                  height="8"
                  rx="2"
                  stroke="#4cd381"
                  strokeWidth="2.2"
                />
              </svg>
            </div>
            <div className="features-card-title">Patient Data Management</div>
            <div className="features-card-desc">
              Securely store &amp; manage medical records with HIPAA-compliant
              cloud storage and easy access controls.
            </div>
            <ul className="features-bullets features-bullets-green">
              <li>Secure cloud storage</li>
              <li>Easy record access</li>
              <li>Integration with EHR</li>
            </ul>
            <Link
              to="/services/patient-data-management"
              className="features-learn"
            >
              Learn more <span>&rarr;</span>
            </Link>
          </div>
          {/* Card 3 */}
          <div className="features-card">
            <div className="features-icon features-icon-purple">
              <svg width="38" height="38" fill="none">
                <circle cx="19" cy="19" r="17" fill="#faf6fe" />
                <rect
                  x="15"
                  y="13"
                  width="8"
                  height="12"
                  rx="4"
                  stroke="#d296ff"
                  strokeWidth="2.2"
                />
              </svg>
            </div>
            <div className="features-card-title">Medication Tracking</div>
            <div className="features-card-desc">
              Smart reminders &amp; suggestions for medication adherence with
              drug interaction warnings and dosage optimization.
            </div>
            <ul className="features-bullets features-bullets-purple">
              <li>Smart reminders</li>
              <li>Drug interactions</li>
              <li>Dosage tracking</li>
            </ul>
            <Link to="/services/medication-tracking" className="features-learn">
              Learn more <span>&rarr;</span>
            </Link>
          </div>
          {/* Card 4 */}
          <div className="features-card">
            <div className="features-icon features-icon-orange">
              <svg width="38" height="38" fill="none">
                <circle cx="19" cy="19" r="17" fill="#fff8f4" />
                <path
                  d="M13 25c6-12 6 12 12 0"
                  stroke="#ffb477"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="features-card-title">Analytics Dashboard</div>
            <div className="features-card-desc">
              Real-time insights for patients &amp; doctors with comprehensive
              health metrics and trend analysis.
            </div>
            <ul className="features-bullets features-bullets-orange">
              <li>Real-time monitoring</li>
              <li>Trend analysis</li>
              <li>Custom reports</li>
            </ul>
            <Link
              to="/services/analytics-dashboard"
              className="features-learn"
            >
              Learn more <span>&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
