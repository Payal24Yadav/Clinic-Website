import React from "react";
import {
  FaUserMd, // 👨‍⚕️ General Consultation
  FaPills, // 💊 Medication
  FaStethoscope, // 🩺 Preventive checkups
  FaHeartbeat, // 👩‍⚕️ Chronic Care
  FaChild, // 🧒 Pediatric Care
  FaVideo, // 📞 Telemedicine
  FaClock, // ⏰ Flexible Hours
  FaBullseye, // 🎯 Personalized Care
  FaAward, // 🏆 Experienced Doctor
  FaLaptopMedical, // 💻 Modern Tech
  FaPhoneAlt, // 📞 Call button
  FaEnvelope, // 📧 Email button
  FaMapMarkerAlt, // 📍 Location
} from "react-icons/fa";
import "../styles/services.css";
import { useNavigate } from "react-router-dom";

function Services() {
  const navigate=useNavigate();
  const schedule = [
    {
      img: "/images/consultation.png",
      date: "Mon, 09 Sep 2025",
      time: "09:00 AM - 12:00 PM",
      title: "General Consultation",
      location: "City Health Clinic, New York",
    },
    {
      img: "/images/routine-check.png",
      date: "Tue, 10 Sep 2025",
      time: "02:00 PM - 06:00 PM",
      title: "Follow-up & Routine Check-ups",
      location: "Downtown Medical Center, New York",
    },
    {
      img: "/images/chronic-d.png",
      date: "Wed, 11 Sep 2025",
      time: "10:00 AM - 01:00 PM",
      title: "Chronic Disease Management",
      location: "Family Health Hub, New York",
    },
  ];

  const services = [
    {
      icon: <FaUserMd />,
      title: "General Consultation",
      description:
        "Personalized consultations to address your health concerns and provide expert medical advice.",
      features: [
        "Routine check-ups",
        "Blood pressure monitoring",
        "Personalized health plans",
      ],
    },
    {
      icon: <FaPills />,
      title: "Medication Management",
      description:
        "Safe prescription services and guidance to ensure correct use of medicines.",
      features: [
        "Prescription refills",
        "Medication review",
        "Side effect monitoring",
      ],
    },
    {
      icon: <FaStethoscope />,
      title: "Preventive Health Check-ups",
      description:
        "Comprehensive screenings to detect early signs of illness and maintain wellness.",
      features: [
        "Diabetes screening",
        "Cholesterol test",
        "Heart health evaluation",
      ],
    },
    {
      icon: <FaHeartbeat />,
      title: "Chronic Disease Care",
      description:
        "Ongoing management and care for long-term conditions to improve quality of life.",
      features: [
        "Diabetes care",
        "Hypertension management",
        "Asthma & allergy care",
      ],
    },
    {
      icon: <FaChild />,
      title: "Family & Pediatric Care",
      description:
        "Trusted medical care for all age groups including children and elderly patients.",
      features: [
        "Childhood vaccinations",
        "Elderly care support",
        "Nutritional guidance",
      ],
    },
    {
      icon: <FaVideo />,
      title: "Telemedicine Services",
      description:
        "Get medical advice and follow-ups from the comfort of your home via online consultation.",
      features: [
        "Video consultations",
        "Digital prescriptions",
        "24/7 availability",
      ],
    },
  ];

  const whyChooseUs = [
    {
      icon: <FaClock />,
      title: "Flexible Hours",
      description:
        "Extended clinic hours to accommodate your busy schedule with evening and weekend appointments",
    },
    {
      icon: <FaBullseye />,
      title: "Personalized Care",
      description:
        "Tailored treatment plans based on individual health needs and comprehensive patient assessment",
    },
    {
      icon: <FaAward />,
      title: "Experienced Doctor",
      description:
        "Board-certified physician with 15+ years of experience in family medicine and patient care",
    },
    {
      icon: <FaLaptopMedical />,
      title: "Modern Technology",
      description:
        "State-of-the-art medical equipment and digital health records for accurate diagnosis and treatment",
    },
  ];

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            {/* Left Side Images */}
            <div className="hero-image">
              <div className="hexagon-grid">
                <div className="hexagon hex-top">
                  <img
                    src="/images/healthcare.png"
                    alt="General Checkup"
                    className="hex-image"
                  />
                </div>
                <div className="hexagon hex-bottom-left">
                  <img
                    src="/images/medicine.png"
                    alt="Consultation"
                    className="hex-image"
                  />
                </div>
                <div className="hexagon hex-bottom-right">
                  <img
                    src="/images/cope.png"
                    alt="Medicine Support"
                    className="hex-image"
                  />
                </div>
              </div>
            </div>

            {/* Right Side Text */}
            <div className="hero-text">
              <h1 className="hero__title">
                Comprehensive General Physician Services
              </h1>
              <p className="hero__subtitle">
                From routine health checkups to personalized treatment plans,
                our general physician services ensure your overall well-being.
              </p>
              <button
                className="btn btn--hero"
                onClick={() => {
                  const element = document.getElementById("doc-schedule");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Doctor's Availability
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <h2 className="services-section-section__title">Our Medical Services</h2>
            <p className="section__subtitle">
              Holistic healthcare solutions designed to support you and your
              family.
            </p>
          </div>

          <div className="services__grid">
            {services.map((service, index) => (
              <div key={index} className="service__box">
                <div className="service__icon">{service.icon}</div>
                <h3 className="service__title">{service.title}</h3>
                <p className="service__description">{service.description}</p>
                <ul className="service__features">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="service__feature">
                      <span>✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor's Schedule */}
      <section id="doc-schedule" className="doc-schedule-section">
        <div className="doc-container">
          <div className="doc-section-header">
            <h2 className="doc-section__title">Doctor's Availability</h2>
            <p className="doc-section__subtitle">
              Check out the upcoming clinic hours and book your appointment for
              personalized medical care
            </p>
          </div>

          <div className="doc-schedule__grid">
            {schedule.map((slot, i) => (
              <div key={i} className="doc-schedule__item">
                <div className="doc-schedule__image-wrapper">
                  <img
                    src={slot.img}
                    alt={slot.title}
                    className="doc-schedule__img"
                  />
                </div>
                <div className="doc-schedule__content">
                  <div className="doc-schedule__info">
                    <div className="doc-schedule__datetime">
                      <span className="doc-schedule__date">{slot.date}</span>
                      <span className="doc-schedule__time">{slot.time}</span>
                    </div>
                    <h3 className="doc-schedule__heading">{slot.title}</h3>
                    <div className="doc-schedule__location">
                      <FaMapMarkerAlt className="doc-location__icon" />
                      <span className="doc-location__text">
                        {slot.location}
                      </span>
                    </div>
                  </div>
                  <div className="doc-schedule__action">
                    <button className="btn btn--doc-schedule" onClick={() => navigate("/booking")}>Book Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section__title">Why Choose Our Practice?</h2>
            <p className="section__subtitle">
              Committed to providing exceptional healthcare with a personal
              touch and professional excellence
            </p>
          </div>

          <div className="why-choose__grid">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="why-choose__card">
                <div className="why-choose__header">
                  <div className="why-choose__icon">{item.icon}</div>
                  <h3 className="why-choose__title">{item.title}</h3>
                </div>
                <div className="why-choose__body">
                  <p className="why-choose__description">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="health-cta-section">
        <div className="health-cta-container">
          <div className="health-cta-content">
            <h2 className="health-cta__title">
              Ready to Take Care of Your Health?
            </h2>
            <p className="health-cta__subtitle">
              Schedule your appointment today and take the first step towards
              better health and wellness.
            </p>

            <div className="health-cta__buttons">
              <button className="health-btn health-btn--primary">
                <FaPhoneAlt className="health-btn__icon" />
                <span className="health-btn__text">Call (555) 123-4567</span>
              </button>
              <button className="health-btn health-btn--secondary">
                <FaEnvelope className="health-btn__icon" />
                <span className="health-btn__text">Send Message</span>
              </button>
            </div>

            <div className="health-cta__info">
              <p className="health-cta__hours">
                <strong>Office Hours:</strong> Mon-Fri: 8:00 AM - 6:00 PM | Sat:
                9:00 AM - 2:00 PM
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;
