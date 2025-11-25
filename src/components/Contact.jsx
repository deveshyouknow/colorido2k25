import React from "react";
import "./Contact.css";
import { FaUser, FaPhone, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="contact-background">
      <h2 className="contact-title">Contact Us</h2>

      <div className="contact-wrapper">
        <p className="contact-subtitle">
          Have questions? Reach out to our coordinators for assistance.
        </p>

        <div className="contact-grid">

          {/* Technical Events */}
          <div className="contact-card border-purple">
            <h3 className="card-title">
              <FaUser className="icon" /> Technical Events
            </h3>
            <p><b>Coordinator:</b> Rajesh Kumar</p>
            <p><FaPhone className="icon" /> +91 98765 43210</p>
            <p><FaEnvelope className="icon" /> technical@coloridofest.com</p>
          </div>

          {/* Cultural Events */}
          <div className="contact-card border-pink">
            <h3 className="card-title">
              <FaUser className="icon" /> Cultural Events
            </h3>
            <p><b>Coordinator:</b> Priya Sharma</p>
            <p><FaPhone className="icon" /> +91 98765 43211</p>
            <p><FaEnvelope className="icon" /> cultural@coloridofest.com</p>
          </div>

          {/* Sports Events */}
          <div className="contact-card border-blue">
            <h3 className="card-title">
              <FaUser className="icon" /> Sports Events
            </h3>
            <p><b>Coordinator:</b> Arjun Reddy</p>
            <p><FaPhone className="icon" /> +91 98765 43212</p>
            <p><FaEnvelope className="icon" /> sports@coloridofest.com</p>
          </div>

          {/* General Inquiries */}
          <div className="contact-card border-gray">
            <h3 className="card-title">
              <FaPhone className="icon" /> General Inquiries
            </h3>
            <p><FaPhone className="icon" /> +91 98765 43213</p>
            <p><FaEnvelope className="icon" /> info@coloridofest.com</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
