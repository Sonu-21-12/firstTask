import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  FaChevronDown,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <div className="navbar-container">

        {/* LOGO */}
        <div className="logo">
          Adhishrihaan
        </div>

        {/* MENU ICON */}
        <div
          className="menu-icon"
          onClick={() => setMenuOpen(true)}
        >
          <FaBars />
        </div>

        {/* NAV LINKS */}

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

          {/* CLOSE ICON */}
          <div
            className="close-icon"
            onClick={() => setMenuOpen(false)}
          >
            <FaTimes />
          </div>

          <li>
            <Link to="/" onClick={() => setMenuOpen(false)}>
              HOME
            </Link>
          </li>

          <li>
            <Link to="/about" onClick={() => setMenuOpen(false)}>
              ABOUT
            </Link>
          </li>

          <li>
            <Link
              to="/the-shrihaan-sahyog-grant"
              onClick={() => setMenuOpen(false)}
            >
              THE SHRIHAAN SAHYOG GRANT
            </Link>
          </li>

          <li>
            <Link
              to="/initiative"
              onClick={() => setMenuOpen(false)}
            >
              INITIATIVES
            </Link>
          </li>

          <li>
            <Link
              to="/our-impact"
              onClick={() => setMenuOpen(false)}
            >
              OUR IMPACT
            </Link>
          </li>

          <li className="dropdown">
            <Link
              to="/events"
              onClick={() => setMenuOpen(false)}
            >
              EVENTS
            </Link>

            <FaChevronDown className="icons" />
          </li>

          <li>
            <Link
              to="/news-media"
              onClick={() => setMenuOpen(false)}
            >
              NEWS & MEDIA
            </Link>
          </li>

          <li className="dropdown">
            <Link
              to="/get-involved"
              onClick={() => setMenuOpen(false)}
            >
              GET INVOLVED
            </Link>

            <FaChevronDown className="icons" />
          </li>

        </ul>

      </div>

    </nav>
  );
};

export default Navbar;