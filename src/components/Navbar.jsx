import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';
import logo from '../assets/logo.png';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className={`navbar ${scrolled ? 'solid' : 'transparent'}`}>
      <div className="navbar-container">
        <a href="#" className="navbar-logo">
          <img src={logo} alt="Collabupp Logo" className="logo-img" />
        </a>
        
        <div className={`navbar-links ${isOpen ? 'active' : ''}`}>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <div className="mobile-cta d-block d-md-none">
            <a href="#contact" className="btn btn-primary" onClick={closeMenu}>Get Started</a>
          </div>
        </div>
        
        <div className="navbar-cta d-none d-md-block">
          <a href="#contact" className="btn btn-primary btn-sm">Get Started</a>
        </div>

        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
