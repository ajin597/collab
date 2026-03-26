import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="hero-label"
          >
            DIGITAL TRANSFORMATION AGENCY
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          >
            We Build <br/> What <span className="text-accent">Wins.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="hero-subtext"
          >
            Strategic technology and marketing systems designed for scale.
          </motion.p>
          
          <motion.div 
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <a href="#contact" className="btn btn-primary">
              Start a Project <ArrowRight size={18} className="btn-icon" />
            </a>
            <a href="#services" className="btn btn-secondary">
              Our Services
            </a>
          </motion.div>
        </div>

        <div className="hero-visual">
          <motion.div 
            className="visual-core"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <div className="grid-sphere"></div>
            <div className="glow-ring"></div>
            <div className="glow-ring delay-1"></div>
            <div className="particles">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className={`particle p${i+1}`}></div>
              ))}
            </div>
          </motion.div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;
