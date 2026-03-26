import React from 'react';
import { FaLinkedin, FaTwitter, FaGithub } from 'react-icons/fa';
import logo from '../assets/logo.png';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        
        <div className="footer-col footer-brand">
          <a href="#" className="navbar-logo">
            <img src={logo} alt="Collabupp Logo" className="logo-img" />
          </a>
          <p>Strategic technology and marketing systems designed for scale.</p>
        </div>
        
        <div className="footer-col">
          <h5>SERVICES</h5>
          <a href="#">AI & Agentic Systems</a>
          <a href="#">Cloud Infrastructure</a>
          <a href="#">Tech Consulting</a>
          <a href="#">Web Experiences</a>
        </div>

        <div className="footer-col">
          <h5>COMPANY</h5>
          <a href="#about">About</a>
          <a href="#">Careers</a>
          <a href="#">Blog</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-col social-col">
          <h5>CONNECT</h5>
          <div className="social-links">
            <a href="#"><FaLinkedin size={20} /> LinkedIn</a>
            <a href="#"><FaTwitter size={20} /> Twitter</a>
            <a href="#"><FaGithub size={20} /> GitHub</a>
          </div>
        </div>
        
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <div className="bottom-content">
            <span>&copy; {new Date().getFullYear()} Collabupp. All rights reserved.</span>
            <div className="legal-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
