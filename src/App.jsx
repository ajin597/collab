import React, { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PositioningStrip from './components/PositioningStrip';
import './App.css';

// Lazy load below-the-fold components for performance
const ServicesGrid = lazy(() => import('./components/ServicesGrid'));
const Differentiator = lazy(() => import('./components/Differentiator'));
const Metrics = lazy(() => import('./components/Metrics'));
const Process = lazy(() => import('./components/Process'));
const Clients = lazy(() => import('./components/Clients'));
const ContactCTA = lazy(() => import('./components/ContactCTA'));
const Footer = lazy(() => import('./components/Footer'));
const Chatbot = lazy(() => import('./components/Chatbot'));

// Simple fallback for Suspense
const SectionLoader = () => (
  <div style={{ padding: '100px 0', textAlign: 'center', color: 'transparent' }}>
    <div style={{ width: '40px', height: '40px', border: '3px solid #1A1A1A', borderTopColor: '#FF6A3D', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }}></div>
  </div>
);

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Hero />
      <PositioningStrip />
      
      <Suspense fallback={<SectionLoader />}>
        <ServicesGrid />
        <Differentiator />
        <Metrics />
        <Process />
        <Clients />
        <ContactCTA />
        <Footer />
        <Chatbot />
      </Suspense>
    </div>
  );
}

export default App;
