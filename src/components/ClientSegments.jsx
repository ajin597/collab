import React from 'react';
import Reveal from './Reveal';
import './ClientSegments.css';

const ClientSegments = () => {
  const segments = [
    {
      title: "Startups",
      description: "Fast-moving early-stage companies needing zero-to-one product development and initial go-to-market mechanics."
    },
    {
      title: "Scale-ups",
      description: "High-growth entities requiring robust infrastructure, automated workflows, and scalable customer acquisition systems."
    },
    {
      title: "Enterprises",
      description: "Established organizations undergoing digital transformation, legacy system modernization, and large-scale data integrations."
    }
  ];

  return (
    <section className="section client-segments">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <h2>Who We Built For</h2>
            <p className="section-subtitle">Tailored execution for every stage of growth.</p>
          </div>
        </Reveal>

        <div className="segments-grid">
          {segments.map((segment, index) => (
            <Reveal key={index} delay={index * 0.1} className="segment-card">
              <div className="segment-indicator"></div>
              <h3>{segment.title}</h3>
              <p>{segment.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientSegments;
