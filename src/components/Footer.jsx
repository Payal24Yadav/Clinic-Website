import { useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
  FaHospitalAlt,
} from "react-icons/fa";
import { HashLink } from "react-router-hash-link";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Footer() {
  const [email, setEmail] = useState(""); // newsletter email

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email!");
      return;
    }

    // Success toast
    toast.success("Subscribed successfully!", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "colored",
    });

    setEmail(""); // reset input
  };

  return (
    <footer className="footer">
      {/* Newsletter Card */}
      <div className="newsletter">
        <div className="newsletter-left">
          <img src="/images/health1.png" alt="Doctor Newsletter" />
        </div>
        <div className="newsletter-right">
          <h2>Subscribe to Our Health Tips</h2>
          <p>
            Get free medical advice, wellness tips, and updates directly to your
            inbox.
          </p>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email} // linked with state
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Subscribe</button>
          </form>
          <small>
            You can unsubscribe anytime.
            
          </small>
        </div>
      </div>

      <div className="footer-card">
        {/* Footer Main Card */}
        <div className="footer-main">
          {/* Branding */}
          <div className="footer-brand">
            <h3>
              <FaHospitalAlt className="clinic-icon" /> Healthy Life Clinic
            </h3>
            <p>
              Your trusted partner for family health, preventive care, and
              compassionate treatment.
            </p>
            <div className="social-icons">
              <NavLink to="#">
                <FaFacebookF />
              </NavLink>
              <NavLink to="#">
                <FaInstagram />
              </NavLink>
              <NavLink to="#">
                <FaLinkedinIn />
              </NavLink>
              <NavLink to="#">
                <FaTwitter />
              </NavLink>
            </div>
          </div>

          {/* Links */}
          <div className="footer-links">
            <div>
              <h4>Clinic</h4>
              <ul>
                <li>
                  <NavLink to="/about">About Us</NavLink>
                </li>
                <li>
                  <NavLink to="/services">Our Services</NavLink>
                </li>
                <li>
                  <HashLink smooth to="/#why-choose">
                    Why Choose Us
                  </HashLink>
                </li>
                <li>
                  <HashLink smooth to="/#about-doctor">
                    About Doctor
                  </HashLink>
                </li>
              </ul>
            </div>

            <div>
              <h4>Support</h4>
              <ul>
                <li>
                  <NavLink to="/appointment">Appointments</NavLink>
                </li>
                <li>
                  <NavLink to="/booking">Book Appointment</NavLink>
                </li>
                <li>
                  <HashLink smooth to="/#testimonials">
                    Patient Stories
                  </HashLink>
                </li>
                <li>
                  <NavLink to="/contact">Contact Support</NavLink>
                </li>
              </ul>
            </div>

            <div>
              <h4>Contact Us</h4>
              <ul>
                <li>
                  <FaPhoneAlt /> +91 98765 43210
                </li>
                <li>
                  <FaMapMarkerAlt /> 123 Health Street, City
                </li>
                <li>
                  <FaEnvelope /> support@healthylife.com
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Healthy Life Clinic. All rights
            reserved.
          </p>
        </div>
      </div>
      <ToastContainer />
    </footer>
  );
}

export default Footer;
