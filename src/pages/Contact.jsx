import "../styles/Contact.css";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaClock,
  FaPhoneAlt,
} from "react-icons/fa";
import { useState } from "react"; // ✅ added
import { toast } from "react-toastify";
function Contact() {
  // ✅ useState for form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now just log the values
    console.log({ name, email, phone, message });
    // Toast show
    toast.success("Your message has been sent successfully!", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "colored",
    });
    // Reset form if needed
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  return (
    <section className="contact-section">
      <div className="contact-header">
        <h2>
          <FaPhoneAlt className="header-icon" /> Get in Touch With Us
        </h2>
        <p>
          Have questions about your health or need support? We’re here to assist
          you anytime.
        </p>
      </div>

      <div className="contact-wrapper">
        {/* Left Side - Form */}
        <div className="contact-form-box">
          <h3>Send Us a Message</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <FaUser className="icon" />
              <input
                type="text"
                placeholder="Your Full Name"
                value={name} // ✅ linked with state
                onChange={(e) => setName(e.target.value)} // ✅ update state
                required
              />
            </div>

            <div className="form-group">
              <FaEnvelope className="icon" />
              <input
                type="email"
                placeholder="Your Email Address"
                value={email} // ✅ linked with state
                onChange={(e) => setEmail(e.target.value)} // ✅ update state
                required
              />
            </div>

            <div className="form-group">
              <FaPhone className="icon" />
              <input
                type="tel"
                placeholder="Your Phone Number"
                value={phone} // ✅ linked with state
                onChange={(e) => setPhone(e.target.value)} // ✅ update state
                required
              />
            </div>

            <div className="form-group textarea-box">
              <textarea
                rows="5"
                placeholder="Write your message..."
                value={message} // ✅ linked with state
                onChange={(e) => setMessage(e.target.value)} // ✅ update state
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </form>
        </div>

        {/* Right Side - Info */}
        <div className="contact-info-box">
          <h3>Our Clinic Information</h3>
          <ul>
            <li>
              <FaMapMarkerAlt className="info-icon" />
              <strong>Address:</strong> 123 Health Street, Wellness City, India
            </li>
            <li>
              <FaPhone className="info-icon" />
              <strong>Phone:</strong> +91 98765 43210
            </li>
            <li>
              <FaEnvelope className="info-icon" />
              <strong>Email:</strong> clinic@example.com
            </li>
            <li>
              <FaClock className="info-icon" />
              <strong>Working Hours:</strong> Mon - Sat: 9:00 AM - 8:00 PM{" "}
              <br />
              Sunday: Closed
            </li>
          </ul>

          {/* Google Map */}
          <div className="map-container">
            <iframe
              title="Clinic Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.1741170499064!2d80.9461653150449!3d26.84669398315632!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfdf35a16d1f5%3A0x4a22dbf5a6c4b9bb!2sHealth%20Clinic!5e0!3m2!1sen!2sin!4v1692780383711!5m2!1sen!2sin"
              width="100%"
              height="250"
              style={{ border: "0" }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
