import React from "react";
import "./LearnMore.css";

function LearnMore() {
  // Removed unused navigate variable

  const handleClick = () => {
    // Scroll to detail section smoothly
    const el = document.getElementById("learnmore-details");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="learnmore-page">
      <header className="learnmore-header">
        <h1>Deep Dive into AI Healthcare Solutions</h1>
        <p>
          Explore how AI-driven technology predicts health risks, manages
          records, and personalizes care plans. Learn about the innovative
          features making healthcare smarter and more accessible.
        </p>
        <button className="learnmore-btn" onClick={handleClick}>
          Learn More <span className="arrow">→</span>
        </button>
      </header>

      <section
        id="learnmore-details"
        className="learnmore-details"
        tabIndex="-1"
        aria-label="Detailed AI healthcare features"
      >
        <h2>Our Technology &amp; Features</h2>
        <ul>
          <li>
            <b>Predictive Analytics:</b> Identify risks early with advanced
            machine learning.
          </li>
          <li>
            <b>Secure Cloud Storage:</b> HIPAA-compliant medical record
            management.
          </li>
          <li>
            <b>Medication Tracking:</b> Smart alerts and dosage optimization.
          </li>
          <li>
            <b>Real-Time Insights:</b> Up-to-date health monitoring and reports.
          </li>
          <li>
            <b>Personalized Care:</b> Tailored recommendations and progress
            tracking.
          </li>
        </ul>
        <p>
          By combining AI innovation and intuitive design, our platform
          empowers patients and providers to make smarter healthcare decisions
          effortlessly.
        </p>
      </section>
    </div>
  );
}

export default LearnMore;
