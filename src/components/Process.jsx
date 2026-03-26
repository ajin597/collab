import React from 'react';
import Reveal from './Reveal';
import './Process.css';

const Process = () => {
  const steps = [
    { title: "01 Discover", desc: "Aligning on goals and architecture." },
    { title: "02 Design", desc: "Prototyping UX and system diagrams." },
    { title: "03 Build", desc: "Agile engineering and implementation." },
    { title: "04 Scale", desc: "Growth marketing and infrastructure." }
  ];

  return (
    <section className="section process">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-label">HOW IT WORKS</span>
            <h2>Our Process</h2>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="process-flow">
          <div className="process-line"></div>
          <div className="process-grid">
            {steps.map((step, index) => (
              <div key={index} className="process-step">
                <div className="step-dot"></div>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Process;
