

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaHome,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-top">

        {/* Left */}
        <div className="footer-left">

          <h1 className="footer-logo">
            Adhishrihaan
          </h1>

          <div className="contact-info">

            <div>
              <h3>Email</h3>
              <p>info@adhishrihaan.com</p>
            </div>

            <div>
              <h3>Phone</h3>
              <p>+970 66 00 00 7</p>
            </div>

          </div>

        </div>

        {/* Center */}
        <div className="footer-center">

          <h3>Follow Us</h3>

          <div className="social-icons">

            <div className="icon-circle">
              <FaFacebookF />
            </div>

            <div className="icon-circle">
              <FaInstagram />
            </div>

            <div className="icon-circle">
              <FaTwitter />
            </div>

            <div className="icon-circle">
              <FaLinkedinIn />
            </div>

            <div className="icon-circle">
              <FaYoutube />
            </div>

          </div>

        </div>

        {/* Right */}
        <div className="footer-right">

          <h2>
            Changing Lives, Building Futures.
          </h2>

          <button className="donate-btn">
            DONATE NOW
          </button>

        </div>

      </div>

      {/* Line */}
      <div className="footer-line"></div>

      {/* Bottom */}
      <div className="footer-bottom">

        <p>
          © 2025 Adhishrihaan | All rights reserved | Designed by Akki Studios
        </p>

        <ul className="footer-links">
          <li>
            <FaHome />
          </li>

          <li>Home</li>
          <li>About Us</li>
          <li>Initiatives</li>
          <li>Our Impact</li>
          <li>Contact Us</li>
        </ul>

      </div>

    </footer>
  );
};

export default Footer;