import React from 'react';
import { motion } from 'framer-motion';
import './PositioningStrip.css';

const PositioningStrip = () => {
  const items = [
    "AI-Driven",
    "Data-Led",
    "Execution Focused",
    "Scale Ready"
  ];

  return (
    <div className="positioning-strip">
      <div className="container strip-container">
        {items.map((item, index) => (
          <React.Fragment key={index}>
            <motion.div 
              className="strip-item"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="strip-dot"></div>
              <span>{item}</span>
            </motion.div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default PositioningStrip;
