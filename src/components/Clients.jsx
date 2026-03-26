import React from 'react';
import Reveal from './Reveal';
import './Clients.css';

const Clients = () => {
  const logos = [
    { name: "Acme Corp", font: "Space Grotesk" },
    { name: "Globex", font: "Inter" },
    { name: "Soylent", font: "Space Grotesk" },
    { name: "Initech", font: "Inter" },
    { name: "Umbrella", font: "Space Grotesk" },
    { name: "Massive", font: "Inter" }
  ];

  return (
    <section id="work" className="section clients">
      <div className="container">
        <Reveal>
          <div className="clients-header">
            <h4>Trusted by forward-thinking companies</h4>
          </div>
          
          <div className="logo-grid">
            {logos.map((logo, index) => (
              <div key={index} className="client-logo">
                <span style={{ fontFamily: logo.font }}>{logo.name}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Clients;
