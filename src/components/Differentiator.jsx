import React from 'react';
import Reveal from './Reveal';
import './Differentiator.css';

const Differentiator = () => {
  return (
    <section className="section differentiator">
      <div className="container diff-container">
        
        <div className="diff-content">
          <Reveal>
            <span className="section-label">OUR EDGE</span>
            <h2 className="diff-headline">
              Where Technology Meets <span className="text-accent">Execution.</span>
            </h2>
            <p className="diff-subtext">
              We don't just write code — we build, launch, and scale.<br/>
              Our integrated approach bridges the gap<br/>
              between vision and measurable results.
            </p>
          </Reveal>
        </div>

        <div className="diff-visual">
          <Reveal delay={0.2} className="visual-wrapper" style={{ width: '100%', height: '100%', position: 'relative' }}>
            <div className="orbital-ring size-lg"></div>
            <div className="orbital-ring size-md"></div>
            <div className="orbital-ring size-sm"></div>
            <div className="pulse-core"></div>
            
            <div className="floating-node node-1"></div>
            <div className="floating-node node-2"></div>
            <div className="floating-node node-3"></div>
          </Reveal>
        </div>

      </div>
    </section>
  );
};

export default Differentiator;
