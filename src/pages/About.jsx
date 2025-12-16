import React from "react";
import { FaPills, FaUsers, FaClinicMedical, FaPhoneAlt } from "react-icons/fa";
import "../styles/physician-about.css";
import AboutDiamond from "./AboutDiamond.jsx";
import AboutCards from "./AboutCards.jsx";
import { useNavigate } from "react-router-dom";

function About() {
  const navigate = useNavigate();
  return (
    <>
      <div className="ed-container">
        {/* LEFT IMAGE SECTION */}
        <div className="ed-left">
          <div className="ed-top">
            {/* Main big image */}
            <img
              src="./images/healthcare-vision.png"
              alt="Main"
              className="ed-main-image"
            />

            {/* Circle image */}
            <img
              src="./images/nutrition-health.png"
              alt="Circle"
              className="ed-circle"
            />
          </div>

          <div className="ed-bottom">
            {/* Info box */}
            <div className="ed-info-box">
              <FaClinicMedical className="ed-info-icon" />
              15+ Years Of Trusted Healthcare
            </div>

            {/* Small image */}
            <img
              src="./images/test.png"
              alt="Small"
              className="ed-small-image"
            />
          </div>
        </div>

        {/* RIGHT CONTENT SECTION */}
        <div className="ed-right">
          {/* Top Text */}
          <p className="ed-label">About Us</p>
          <h2 className="ed-heading">
            Our General Physician <span className="ed-highlight">Inspires</span>{" "}
            You More.
          </h2>
          <p className="ed-description">
            We provide complete medical care for families, individuals, and
            communities. From regular health checkups to managing long-term
            conditions, our focus is on ensuring your well-being with trusted
            experience and compassionate care.
          </p>

          {/* Features + Card */}
          <div className="ed-features">
            <div className="ed-feature-items">
              {/* Feature 1 */}
              <div className="ed-feature-item">
                <div className="ed-icon-circle">
                  <FaPills />
                </div>
                <div>
                  <h4 className="ed-feature-title">Comprehensive Care</h4>
                  <p className="ed-feature-desc">
                    Regular check-ups, preventive care, and treatment for common
                    illnesses with a patient-first approach.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="ed-feature-item">
                <div className="ed-icon-circle">
                  <FaUsers />
                </div>
                <div>
                  <h4 className="ed-feature-title">Family Medicine</h4>
                  <p className="ed-feature-desc">
                    Personalized healthcare for every age group — from children
                    to senior citizens — ensuring complete family wellness.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Card */}
            <div className="ed-card">
              <p>
                Our clinic is designed to give you the right care at the right
                time. Whether it’s a routine visit or urgent consultation, we
                ensure quality service at every step.
              </p>
            </div>
          </div>

          {/* Bottom Contact */}
          <div className="ed-contact">
            <button className="ed-btn" onClick={() => navigate("/booking")}>
              Book Appointment
            </button>
            <div className="ed-phone">
              <FaPhoneAlt className="ed-phone-icon" /> +91 123 654 7898
            </div>
          </div>
        </div>
      </div>
      <AboutDiamond />
      <AboutCards />
    </>
  );
}

export default About;
