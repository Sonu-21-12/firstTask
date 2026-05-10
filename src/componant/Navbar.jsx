import React from "react";
import { Link } from "react-router-dom";
import { FaChevronDown } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <div className="logo">
          Adhishrihaan
        </div>

        {/* Nav Links */}
        <ul className="nav-links">

          <li>
            <Link to="/">HOME</Link>
          </li>

          <li>
            <Link to="/about">ABOUT</Link>
          </li>

          <li>
            <Link to="/the-shrihaan-sahyog-grant">
              THE SHRIHAAN SAHYOG GRANT
            </Link>
          </li>

          <li>
            <Link to="/initiative">INITIATIVES</Link>
          </li>

          <li>
            <Link to="/our-impact">OUR IMPACT</Link>
          </li>

          <li className="dropdown">
            <Link to="/events">
              EVENTS
            </Link>

            <FaChevronDown className="icons" />
          </li>

          <li>
            <Link to="/news-media">
              NEWS & MEDIA
            </Link>
          </li>

          <li className="dropdown">
            <Link to="/get-involved">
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