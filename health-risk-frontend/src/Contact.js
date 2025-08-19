import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, just simulate submission
    setSubmitted(true);
    // Here you can add your form submission handler/backend API call
  };

  return (
    <div className="contact-bg">
      <div className="contact-main">
        <h1 className="contact-title">Contact Us</h1>
        <p className="contact-desc">
          Have questions or need assistance? Our team is here to help you
          manage and understand your health better.
        </p>

        {submitted ? (
          <div className="contact-thanks">
            Thank you for reaching out! We will get back to you shortly.
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
            />

            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />

            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              rows="5"
            />

            <button type="submit" className="contact-btn">
              Send Message
            </button>
          </form>
        )}

        <div className="contact-info">
          <h3>Our Contact Information</h3>
          <p>Email: support.com</p>
          <p>Phone: +91 9949293636</p>
          <p>Address: AI Health St, MedCity, INDIA</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;
