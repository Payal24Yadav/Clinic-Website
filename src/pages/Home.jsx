import "../styles/Home.css";
import "../styles/About.css";
import { useState } from "react";
import { FaUserMd, FaHeartbeat } from "react-icons/fa";
import {
  MdOutlineHealthAndSafety,
  MdAccessTime,
  MdCheckCircle,
} from "react-icons/md";
import { GiStethoscope } from "react-icons/gi";
import { useNavigate } from "react-router-dom";
import Testimonials from "./Testimonials";

function Home() {
  const navigate = useNavigate();
  const services = [
    {
      img: "/images/checkup.png",
      title: "General Checkups",
      desc: "Stay healthy with routine health checkups, early diagnosis, and preventive care for long-term wellness.",
    },
    {
      img: "/images/chronic.png",
      title: "Chronic Disease Care",
      desc: "Expert treatment and management for diabetes, hypertension, thyroid, and other chronic conditions.",
    },
    {
      img: "/images/family.png",
      title: "Child & Family Care",
      desc: "Comprehensive healthcare for all age groups, from children to elders, with personalized treatment plans.",
    },
    {
      img: "/images/emergency.png",
      title: "Emergency Consultation",
      desc: "Quick and reliable medical consultation for fever, infections, injuries, and other urgent conditions.",
    },
    {
      img: "/images/nutrition.png",
      title: "Diet & Nutrition",
      desc: "Personalized diet plans and lifestyle guidance for better health and immunity.",
    },
    {
      img: "/images/mental.png",
      title: "Mental Health Support",
      desc: "Counseling and support for stress, anxiety, and overall emotional wellbeing.",
    },
    {
      img: "/images/skin.png",
      title: "Skin & Hair Care",
      desc: "Effective treatment for skin problems, hair fall, and overall dermatological health.",
    },
    {
      img: "/images/women.png",
      title: "Women’s Health",
      desc: "Specialized care for women’s health, including gynecological and hormonal treatments.",
    },
  ];

  const [startIndex, setStartIndex] = useState(0);
  const visibleCards = 4;

  // Right arrow → ek card shift right
  const handleNext = () => {
    setStartIndex((prevIndex) => (prevIndex + 1) % services.length);
  };

  // Left arrow → ek card shift left
  const handlePrev = () => {
    setStartIndex(
      (prevIndex) => (prevIndex - 1 + services.length) % services.length
    );
  };

  // Visible cards calculation (wrap ke sath)
  const getVisibleCards = () => {
    let cards = [];
    for (let i = 0; i < visibleCards; i++) {
      cards.push(services[(startIndex + i) % services.length]);
    }
    return cards;
  };

  return (
    <>
      <div className="gp-hero-section">
        {/* Left Content */}
        <div className="gp-hero-content">
          <p className="gp-welcome-text">
            <FaUserMd className="header-icon" />
            Welcome to Our Clinic
          </p>
          <h1 className="gp-hero-title">
            Trusted <span>General Physician</span> for Your Health
          </h1>
          <p className="gp-hero-subtitle">
            We provide complete medical care including routine checkups,
            treatment for fever, diabetes, blood pressure, and infections. Our
            goal is to ensure your good health with care and compassion.
          </p>

          <div className="gp-hero-buttons">
            <button className="gp-btn-primary"  onClick={() => navigate("/booking")}>Book Appointment</button>
            <button
              className="gp-btn-outline"
              onClick={() => {
                const element = document.getElementById("clinic-services");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              View Services
            </button>
          </div>

          <div className="gp-hero-stats">
            <div className="gp-stat-box">
              <h2>5,000+</h2>
              <p>Happy Patients</p>
            </div>
            <div className="gp-stat-box">
              <h2>3,000+</h2>
              <p>Treatments Done</p>
            </div>
            <div className="gp-stat-box">
              <h2>10+ Years</h2>
              <p>Experience</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="gp-hero-image">
          <img src="/images/doctor.png" alt="General Physician" />
        </div>
      </div>

      {/* About */}
      <section className="about-section">
        <div className="about-container">
          {/* Left Side: Images Grid */}
          <div className="about-images">
            <img
              src="/images/physician.png"
              alt="General Physician Consultation"
            />
            <img src="/images/patient.png" alt="Doctor with Patient" />
            <img src="/images/services.png" alt="Healthcare Services" />
            <img src="/images/report.png" alt="Medical Checkup" />
          </div>

          {/* Right Side: Content */}
          <div className="about-content">
            <p className="about-tag">
              <FaUserMd className="header-icon" /> About Us
            </p>
            <h2 className="about-title">
              Caring for Your Health with Trusted General Physician Services
            </h2>
            <p className="about-text">
              Welcome to our clinic, where your health and well-being are our
              top priority. Our experienced general physicians provide complete
              care, including routine checkups, preventive healthcare, treatment
              for common illnesses, and guidance for a healthier lifestyle.
            </p>

            <button className="btn-primary" onClick={() => navigate("/about")}>Learn more</button>

            {/* Vision Box with Right Image */}
            <div className="vision-container">
              <div className="vision-box">
                <h3>
                  <MdOutlineHealthAndSafety className="header-icon" /> Our
                  Vision
                </h3>
                <p>
                  We believe healthcare should be accessible, reliable, and
                  patient-centered. Our mission is to provide medical care that
                  not only treats illness but also promotes long-term health and
                  well-being.
                </p>
              </div>
              <div className="vision-image">
                <img src="/images/vision.png" alt="Healthcare Vision" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services  */}
      <section id="clinic-services" className="clinic-srv-section">
        <div className="clinic-srv-header">
          <h2>Comprehensive Healthcare Services for Your Wellbeing</h2>
          <p>
            At HealthCare Clinic, we provide trusted, affordable, and holistic
            medical care tailored to your health needs. From preventive checkups
            to chronic disease management, our focus is your good health and
            wellness.
          </p>
        </div>

        <div className="clinic-srv-wrapper">
          {/* Left Arrow (always visible) */}
          <button
            className="clinic-srv-arrow clinic-srv-left"
            onClick={handlePrev}
          >
            ❮
          </button>

          {/* Services Grid */}
          <div className="clinic-srv-grid">
            {getVisibleCards().map((service, index) => (
              <div className="clinic-srv-card" key={index}>
                <img src={service.img} alt={service.title} />
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>

          {/* Right Arrow (always visible) */}
          <button
            className="clinic-srv-arrow clinic-srv-right"
            onClick={handleNext}
          >
            ❯
          </button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-choose" className="choose-section">
        <div className="choose-left">
          <h5 className="choose-subtitle">Why Choose Us?</h5>
          <h2 className="choose-title">
            Why We Are the Right <span>General Physician</span> for You
          </h2>
          <p className="choose-text">
            At our clinic, we are committed to providing trusted, affordable,
            and personalized healthcare that keeps your family healthy. From
            routine checkups to chronic disease care, we focus on your wellbeing
            at every stage of life.
          </p>

          <div className="choose-points">
            <div className="point-card">
              <h3>
                <FaUserMd className="header-icon" /> Experienced Doctor
              </h3>
              <p>Providing years of expertise with compassion and care.</p>
            </div>

            <div className="point-card">
              <h3>
                <MdAccessTime className="header-icon" /> Reliable 24/7 Support
              </h3>
              <p>Available anytime for urgent medical consultation.</p>
            </div>

            <div className="point-card">
              <h3>
                <FaHeartbeat className="header-icon" /> Comprehensive Care
              </h3>
              <p>From preventive checkups to chronic illness management.</p>
            </div>
          </div>
        </div>

        <div className="choose-right">
          <img src="/images/choose-us.png" alt="General Physician" />
        </div>
      </section>
      <section id="testimonials">
  <Testimonials />
</section>
    </>
  );
}

export default Home;
