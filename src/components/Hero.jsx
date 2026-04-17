import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    // Trigger entrance animations after mount
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const navLinks = ['Start', 'Story', 'Rates', 'Benefits', 'FAQ'];

  // Stagger animation variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.4,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.9,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const headingVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.1,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.2,
      },
    },
  };

  return (
    <section className="jet-hero">
      {/* Video Background */}
      <div className="jet-hero__video-wrap">
        <video
          ref={videoRef}
          className="jet-hero__video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_091828_e240eb17-6edc-4129-ad9d-98678e3fd238.mp4"
            type="video/mp4"
          />
        </video>
        {/* Gradient overlay for readability */}
        <div className="jet-hero__overlay" />
      </div>

      {/* Content wrapper */}
      <div className="jet-hero__content-wrap">
        {/* Navigation */}
        <motion.nav
          className="jet-nav"
          variants={navVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="jet-nav__inner">
            <a href="#" className="jet-nav__brand">SkyElite</a>

            {/* Desktop links */}
            <div className="jet-nav__links">
              {navLinks.map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} className="jet-nav__link">
                  {link}
                </a>
              ))}
            </div>

            {/* Mobile toggle */}
            <button
              className="jet-nav__toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile dropdown */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                className="jet-nav__mobile"
                initial={{ opacity: 0, height: 0, y: -10 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="jet-nav__mobile-link"
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.3 }}
                  >
                    {link}
                  </motion.a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>

        {/* Hero Content */}
        <motion.div
          className="jet-hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Label */}
          <motion.span className="jet-hero__label" variants={itemVariants}>
            PRIVATE JETS
          </motion.span>

          {/* Heading */}
          <motion.div className="jet-hero__heading" variants={headingVariants}>
            <h1 className="jet-hero__title-line1">Premium.</h1>
            <h1 className="jet-hero__title-line2">Accessible.</h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p className="jet-hero__subtitle" variants={itemVariants}>
            Your dedication deserves recognition.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div className="jet-hero__cta" variants={buttonVariants}>
            <a href="#rates" className="jet-hero__btn jet-hero__btn--discover">
              Discover
            </a>
            <a href="#book" className="jet-hero__btn jet-hero__btn--book">
              Book Now
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="jet-hero__bottom-fade" />
    </section>
  );
};

export default Hero;
