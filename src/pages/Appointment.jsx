import React from "react";
import {
  FaUser,
  FaUsers,
  FaStethoscope,
  FaCalendarAlt,
  FaHome,
  FaClock,
} from "react-icons/fa";
import "../styles/Appointment.css";
import { useNavigate } from "react-router-dom";

const services = [
  {
    id: 1,
    icon: <FaUser size={32} />,
    title: "Personal Care",
    description:
      "We provide personalized healthcare focusing on individual needs. Our approach ensures tailored treatments. You receive continuous care and support.",
    buttonText: "BOOK NOW",
  },
  {
    id: 2,
    icon: <FaUsers size={32} />,
    title: "Family Care",
    description:
      "Comprehensive healthcare services designed for your family. From preventive checkups to wellness plans. We cover every stage of life with care.",
    buttonText: "BOOK NOW",
  },
  {
    id: 3,
    icon: <FaStethoscope size={32} />,
    title: "Consultation",
    description:
      "Get expert medical advice from trusted professionals. We help diagnose issues quickly and effectively. Your health concerns are addressed with clarity.",
    buttonText: "BOOK NOW",
  },
  {
    id: 4,
    icon: <FaCalendarAlt size={32} />,
    title: "Appointment Scheduling",
    description:
      "Book your appointments with ease using our system. Choose the time that suits your routine best. Stay organized and never miss your consultations.",
    buttonText: "BOOK NOW",
  },
  {
    id: 5,
    icon: <FaHome size={32} />,
    title: "Home Visits",
    description:
      "Receive medical care in the comfort of your home. Our doctors provide safe and effective treatment. Convenient services designed for your lifestyle.",
    buttonText: "BOOK NOW",
  },
  {
    id: 6,
    icon: <FaClock size={32} />,
    title: "Emergency Care",
    description:
      "Quick response for urgent medical situations anytime. Our team ensures immediate attention to your needs. Reliable care during critical emergencies.",
    buttonText: "BOOK NOW",
  },
  {
    id: 7,
    icon: <FaUser size={32} />,
    title: "Special Care",
    description:
      "Focused programs for patients needing extra support. Designed to manage specific health conditions. We ensure comfort, safety, and better recovery.",
    buttonText: "BOOK NOW",
  },
];

const Appointment = () => {
  const navigate=useNavigate();
  return (
    <div className="appointment-section">
      <div className="appointment-container">
        {/* Top Row: Header + Top Cards */}
        <div className="top-row">
          {/* Header Left */}
          <div className="appointment-header">
            <p className="appointment-subtitle">OUR SERVICES</p>
            <h1 className="appointment-title">
              Explore Our <br /> Care Solutions
            </h1>
            <p className="appointment-description">
              Comprehensive healthcare services designed to meet all your
              medical needs.
            </p>
          </div>

          {/* Top Cards Right */}
          <div className="top-cards">
            {services.slice(0, 3).map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-icon-wrapper">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <button className="service-btn"  onClick={() => navigate("/booking")}>{service.buttonText} →</button>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row: Cards under header */}
        <div className="bottom-cards">
          {services.slice(3).map((service) => (
            <div
              key={service.id}
              className="service-card"
              style={{ backgroundColor: service.bgColor }}
            >
              <div className="service-icon-wrapper">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
              <button className="service-btn"  onClick={() => navigate("/booking")}>{service.buttonText} →</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Appointment;
