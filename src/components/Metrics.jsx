import React from 'react';
import Reveal from './Reveal';
import './Metrics.css';

const Metrics = () => {
  const metrics = [
    { value: "40%", label: "Efficiency Gain" },
    { value: "3x", label: "Campaign Performance" },
    { value: "60%", label: "Faster Time to Market" },
    { value: "200+", label: "Projects Delivered"}
  ];

  return (
    <section className="section outcomes">
      <div className="container">
        <Reveal>
          <div className="section-header" style={{ marginBottom: '60px' }}>
            <span className="section-label">RESULTS</span>
            <h2>Outcomes That Matter</h2>
          </div>
          <div className="outcomes-grid">
            {metrics.map((metric, index) => (
              <div className="outcome-item" key={index}>
                <div className="outcome-value">{metric.value}</div>
                <div className="outcome-label">{metric.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Metrics;
