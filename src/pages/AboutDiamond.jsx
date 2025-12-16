import React from "react";
import {
  FaCheckCircle,
  FaClock,
  FaUserMd,
  FaNotesMedical,
} from "react-icons/fa";
import "../styles/about-diamond.css";

function AboutDiamond() {
  return (
    <div id="about-doctor" className="gp-about-container">
      {/* LEFT SIDE CONTENT */}
      <div className="gp-about-left">
        <h2 className="gp-about-title">
          About Our <span>General Physician</span>
        </h2>
        <p className="gp-about-subtext">
          We provide trusted medical care for families and individuals with a
          patient-first approach. From preventive health checkups to managing
          long-term conditions, our clinic ensures your well-being with
          compassion and expertise.
        </p>

        <ul className="gp-about-list">
          <li>
            <FaClock className="gp-icon" /> Extended Opening Hours
          </li>
          <li>
            <FaUserMd className="gp-icon" /> Dedicated Support Team
          </li>
          <li>
            <FaNotesMedical className="gp-icon" /> Quick Consultations &
            Appointments
          </li>
          <li>
            <FaCheckCircle className="gp-icon" /> Access to Preventive Health
            Care
          </li>
        </ul>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="gp-about-right">
        <div className="gp-diamond-border">
          {/* Image Diamond */}
          <div className="gp-image-wrapper">
            <img
              src="./images/report-checkup.png"
              alt="General Physician"
              className="gp-doctor-img"
            />
          </div>

          {/* Diamond Badge */}
          <div className="gp-badge">
            <span>24/7 Care</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutDiamond;
