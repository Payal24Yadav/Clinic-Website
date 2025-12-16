import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/Header.css";
import { FaClinicMedical } from "react-icons/fa";

const Header = () => {
  return (
    <div className="navbar-wrapper">
      <header className="navbar">
        {/* Left: Logo */}
        <div className="logo-toggle">
          <div className="logo">
            <FaClinicMedical className="logo-icon" />
            <h2>HealthCare Clinic</h2>
          </div>
        </div>

        {/* Navigation */}
        <nav>
          <ul className="nav-links">
            <li>
              <NavLink to="/" className={({ isActive }) => (isActive ? "active-link" : "")}>Home</NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => (isActive ? "active-link" : "")}>About</NavLink>
            </li>
            <li>
              <NavLink to="/services" className={({ isActive }) => (isActive ? "active-link" : "")}>Services</NavLink>
            </li>
            <li>
              <NavLink to="/appointment" className={({ isActive }) => (isActive ? "active-link" : "")}>Appointments</NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => (isActive ? "active-link" : "")}>Contact</NavLink>
            </li>
            <li>
              <NavLink to="/booking" className={({ isActive }) => (isActive ? "active-link" : "")}>
                <button className="btn-primary">Book Now</button>
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>
    </div>
  );
};

export default Header;
