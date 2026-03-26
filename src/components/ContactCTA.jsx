import React from 'react';
import Reveal from './Reveal';
import { Mail } from 'lucide-react';
import './ContactCTA.css';

const ContactCTA = () => {
  return (
    <section id="contact" className="section contact-cta">
      <div className="container contact-container">
        <div className="contact-left">
          <Reveal>
            <span className="section-label">GET STARTED</span>
            <h2>Let's Build Something That <span className="text-accent">Works.</span></h2>
            <div className="response-time">
              <span className="bullet-dot"></span>
              <p>Typically respond within a few hours</p>
            </div>
          </Reveal>
        </div>

        <div className="contact-right">
          <Reveal delay={0.2} className="form-wrapper">
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="row-group">
                <div className="form-group">
                  <label>Name <span className="text-accent">*</span></label>
                  <input type="text" placeholder="John Doe" required />
                </div>
                <div className="form-group">
                  <label>Email <span className="text-accent">*</span></label>
                  <input type="email" placeholder="john@company.com" required />
                </div>
              </div>
              <div className="form-group">
                <label>Company</label>
                <input type="text" placeholder="Acme Inc." />
              </div>
              <div className="form-group">
                <label>Message <span className="text-accent">*</span></label>
                <textarea rows="4" placeholder="How can we help?" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary submit-btn">
                Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
