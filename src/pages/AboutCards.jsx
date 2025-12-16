import React from "react";
import { FaUserMd, FaClock, FaNotesMedical } from "react-icons/fa";
import "../styles/AboutCards.css";

const aboutCardsData = [
  {
    id: 1,
    title: "Patient-Centered Care",
    description:
      "Our clinic prioritizes every patient's well-being, providing compassionate care and personalized attention for your health journey.",
    icon: <FaUserMd />,
    colorGradient: ["#ff9900ff", "#ff9900ff"], // green gradient
  },
  {
    id: 2,
    title: "Quick & Reliable Consultations",
    description:
      "We ensure timely appointments and expert medical guidance, so you can focus on your health without delays or worries.",
    icon: <FaClock />,
    colorGradient: ["#ff9900ff", "#ff9900ff"], // red gradient
  },
  {
    id: 3,
    title: "Family Health & Wellness",
    description:
      "We provide comprehensive care for your entire family, focusing on preventive health and long-term wellness for all ages.",
    icon: <FaNotesMedical />,
    colorGradient: ["#ff9900ff", "#ff9900ff"], // purple gradient
  },
];

function AboutCards() {
  return (
    <div className="about-cards-container">
      {aboutCardsData.map((card) => (
        <div key={card.id} className={`about-card about-card-${card.id}`}>
          <div className="about-card-content">
            <div className="about-icon-wrapper">
              <div
                className="about-service-icon"
                style={{
                  background: `linear-gradient(135deg, ${card.colorGradient[0]}, ${card.colorGradient[1]})`,
                }}
              >
                {card.icon}
              </div>
              <div
                className="about-icon-border"
                style={{ borderColor: card.colorGradient[0] }}
              ></div>
            </div>
            <div className="about-card-text">
              <h3
                className="about-service-title"
                style={{ color: card.colorGradient[1] }}
              >
                {card.title}
              </h3>
              <p className="about-service-description">{card.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AboutCards;
