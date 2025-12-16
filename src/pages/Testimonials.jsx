import React from "react";
import "../styles/Testimonials.css";

const testimonials = [
  {
    name: "Dr. Rajesh Sharma",
    designation: "General Physician",
    rating: 4,
    feedback:
      "Dr. Rajesh is very attentive and thorough in his checkups. He explained my condition in detail and gave me a clear treatment plan.",
    image: "/images/doctor1.png",
  },
  {
    name: "Dr. Neha Kapoor",
    designation: "General Physician",
    rating: 5,
    feedback:
      "Dr. Neha is very compassionate and professional. She takes time to listen to her patients and ensures they feel comfortable.",
    image: "/images/doctor2.png",
  },
  {
    name: "Dr. Amit Verma",
    designation: "General Physician",
    rating: 3,
    feedback:
      "Good consultation and advice, but the waiting time was a bit long. Overall, satisfied with the treatment.",
    image: "/images/doctor3.png",
  },
  {
    name: "Dr. Sunita Mehra",
    designation: "General Physician",
    rating: 2,
    feedback:
      "The consultation was okay, but I felt the doctor was a little rushed. Could improve patient interaction.",
    image: "/images/doctor4.png",
  },
];

const Testimonials = () => {
  return (
    <div className="testimonials-section">
      <h2 className="section-title">What Our Patients Say</h2>
      <div className="testimonials-grid">
        {testimonials.map((t, index) => (
          <div key={index} className="testimonial-card">
            {/* Blue Box Left Overlap */}
            <div className="name-designation">
              <h3 className="name">{t.name}</h3>
              <p className="designation">{t.designation}</p>
            </div>

            {/* Circle Image Overlap Top Right */}
            <img src={t.image} alt={t.name} className="profile-pic" />

            {/* Body */}
            <div className="testimonial-body">
              <div className="stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i} className={i < t.rating ? "star filled" : "star"}>
                    ★
                  </span>
                ))}
              </div>
              <p className="feedback">{t.feedback}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
