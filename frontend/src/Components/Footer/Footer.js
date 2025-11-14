import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import instagram from "../Assests/instagram.png";
import twitter from "../Assests/twitter.png";
import facebook from "../Assests/facebook.png";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-section">
        <div className="footer-section-one">
          <p className="footer-section-one-heading">PathFinder</p>
          <p>Your personal guide to a successful and fulfilling career.</p>
        </div>
        <div className="footer-section-two">
          <p className="footer-section-two-heading">Quick Links</p>
          <ul>
            <Link to="/about">
              <li>About</li>
            </Link>
            <Link to="/features">
              <li>Features</li>
            </Link>
            <Link to="/contact">
              <li>Contact Us</li>
            </Link>
            <Link to="/form">
              <li>Get Started</li>
            </Link>
          </ul>
        </div>
        <div className="footer-section-three">
          <p className="footer-section-three-heading">Contact Us</p>
          <ul>
            <a href="mailto:pathfinder@gmail.com">
              <li>Email: pathfinder@gmail.com</li>
            </a>
            <li>Phone: +91 1234567890</li>
          </ul>
        </div>
        <div className="footer-section-four">
          <p className="footer-section-four-heading">Follow Us</p>
          <div className="footer-section-four-images">
            <a href="https://www.instagram.com">
              <img src={instagram} alt="instagram" />
            </a>
            <a href="https://www.x.com">
              <img src={twitter} alt="twitter" />
            </a>
            <a href="https://www.facebook.com">
              <img src={facebook} alt="facebook" />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-trademark">
        <hr />
        <p>© 2025 PathFinder. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
