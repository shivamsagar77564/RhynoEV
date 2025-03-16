import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';
import rhynofooter from '../assets/rhynofooter.jpg';
import insta from '../assets/instagram.jpg';
import linkdin from '../assets/linkedin.jpg';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <Link to="/" className="footer-logo">
          <img src={rhynofooter} alt="Rhyno Logo" />
        </Link>
        <div className="footer-links">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/refund-policy">Refund Policy</Link>
          <Link to="/website-policy">Website Policy</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/products">Products</Link>
          <a href="https://www.linkedin.com/company/rhyno-wheels" target="_blank" rel="noopener noreferrer">Career</a>
          <Link to="/rentals">Rentals</Link>
        </div>
        <div className="footer-social">
          <a href="https://www.instagram.com/rhyno.in" target="_blank" rel="noopener noreferrer">
            <img src={insta} alt="Instagram" />
            <span>Instagram</span>
          </a>
          <a href="https://www.linkedin.com/company/rhyno-wheels" target="_blank" rel="noopener noreferrer">
            <img src={linkdin} alt="LinkedIn" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
      <p className='para'>&copy; 2023 Rhyno EV. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
