import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import rhynologo from '../assets/rhynologo.jpg'; // Ensure this path is correct
import { FaInstagram, FaLinkedin } from 'react-icons/fa';

const Navbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isProductsMenuOpen, setProductsMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleProductsMenu = () => {
    setProductsMenuOpen(!isProductsMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">
          <img src={rhynologo} alt="Rhyno EV Logo" />
        </Link>
      </div>
      <div className={`nav-links ${isMobileMenuOpen ? 'mobile-menu' : ''}`}>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li className="dropdown" onClick={toggleProductsMenu}>
            <span>Products</span>
            <div className={`dropdown-content ${isProductsMenuOpen ? 'show' : ''}`}>
              <Link to="/se03lite">SE03 Lite</Link>
              <Link to="/se03">SE03</Link>
              <Link to="/se03max">SE03 Max</Link>
              <Link to="/compare">Compare All</Link>
            </div>
          </li>
          <li><Link to="/pre-book">Pre-book now</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
          <li className="social-icons">
            <a href="https://www.instagram.com/rhyno.in" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
            <a href="https://www.linkedin.com/company/rhyno-wheels" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
          </li>
        </ul>
      </div>
      <div className="hamburger" onClick={toggleMobileMenu}>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
      </div>
    </nav>
  );
};

export default Navbar;
