import React from 'react'
import './Footer.css'
import instagram from '../Assests/instagram.png'
import twitter from '../Assests/twitter.png'
import facebook from '../Assests/facebook.png'

const Footer = () => {  return (
  <div className="footer">
    <div className="footer-section">
      <div className="footer-section-one">
        <p className="footer-section-one-heading">PathFinder</p>
        <p>Your personal guide to a successful and fulfilling career.</p>
      </div>
      <div className="footer-section-two">
        <p className="footer-section-two-heading">Quick Links</p>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Features</li>
          <li>Get Started</li>
        </ul>
      </div>
      <div className="footer-section-three">
        <p className="footer-section-three-heading">Contact Us</p>
        <ul>
          <li>Email</li>
          <li>Phone</li>
        </ul>
      </div>
      <div className="footer-section-four">
        <p className="footer-section-four-heading">Follow Us</p>
        <div className="footer-section-four-images">
          <img src={instagram} alt="instagram" />
          <img src={twitter} alt="twitter" />
          <img src={facebook} alt="facebook" />
        </div>
      </div>
    </div>
    <div className="footer-trademark">
      <hr />
      <p>© 2025 PathFinder. All rights reserved.</p>
    </div>
  </div>
);
}

export default Footer
