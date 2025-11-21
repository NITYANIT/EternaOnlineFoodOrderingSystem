// src/components/Navbar.js
import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">🍽️ ETERNA</div>
      <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/restaurant-login">Restaurant Login</a></li>
        <li><a href="/customer-login">Customer Login</a></li>
        <li><a href="/contact">Contact Us</a></li>
        <li><a href="/feedback">Feedback</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
