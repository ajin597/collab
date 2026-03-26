import React from 'react';
import { Network, Cloud, Database, Cpu, Users, Megaphone, Heart, FileText, Globe } from 'lucide-react';
import Reveal from './Reveal';
import './ServicesGrid.css';

const ServicesGrid = () => {
  const technologyServices = [
    { icon: <Cpu size={24} />, title: "AI & Agentic Systems", desc: "Intelligent automation models for complex workflows." },
    { icon: <Cloud size={24} />, title: "Cloud", desc: "Scalable infrastructure for modern applications." },
    { icon: <Database size={24} />, title: "Data", desc: "Pipelines and analytics for actionable insights." },
    { icon: <Network size={24} />, title: "Consulting", desc: "Strategic technology roadmaps for enterprise." },
    { icon: <Users size={24} />, title: "Talent", desc: "Elite engineering teams deployed on-demand." }
  ];

  const marketingServices = [
    { icon: <Megaphone size={24} />, title: "Campaigns", desc: "Data-driven performance marketing." },
    { icon: <Heart size={24} />, title: "Influencers", desc: "Strategic partnerships and brand ambassadorship." },
    { icon: <FileText size={24} />, title: "Content", desc: "High-conversion copy and media production." },
    { icon: <Globe size={24} />, title: "Websites", desc: "Premium conversion-focused digital experiences." }
  ];

  const ServiceCard = ({ icon, title, desc }) => (
    <div className="service-card">
      <div className="card-icon">{icon}</div>
      <div className="card-content">
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </div>
  );

  return (
    <section id="services" className="section services">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-label">WHAT WE DO</span>
            <h2>Services</h2>
            <p className="section-subtitle">End-to-end capabilities across technology and marketing.</p>
          </div>
        </Reveal>

        <div className="services-layers">
          
          <Reveal delay={0.1} className="service-category" style={{ marginBottom: '60px' }}>
            <h5 className="category-title">TECHNOLOGY</h5>
            <div className="category-cards-grid">
              {technologyServices.map((service, idx) => (
                <ServiceCard key={idx} {...service} />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} className="service-category">
            <h5 className="category-title">MARKETING</h5>
            <div className="category-cards-grid">
              {marketingServices.map((service, idx) => (
                <ServiceCard key={idx} {...service} />
              ))}
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
