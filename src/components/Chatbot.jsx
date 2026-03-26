import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi there 👋 How can we help you today?", sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [showOptions, setShowOptions] = useState(true);
  const messagesEndRef = useRef(null);

  const quickOptions = [
    "Start a Project",
    "Explore Services",
    "Pricing",
    "Talk to an Expert"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleOptionClick = (option) => {
    addMessage(option, 'user');
    setShowOptions(false);
    
    // Simulate bot response based on option
    setTimeout(() => {
      let botResponse = "";
      if (option === "Start a Project") {
        botResponse = "Great! What is your Name, Email, and the type of project you have in mind?";
      } else if (option === "Explore Services") {
        botResponse = "We build end-to-end systems across Technology (AI, Cloud, Data) and Marketing (Campaigns, Content, Web). What are you interested in?";
      } else if (option === "Pricing") {
        botResponse = "Pricing depends on your project scope. Let’s discuss your requirements.";
      } else if (option === "Talk to an Expert") {
        botResponse = "Please provide your contact details and an expert will reach out within a few hours.";
      }
      addMessage(botResponse, 'bot');
    }, 600);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    
    addMessage(inputValue, 'user');
    setInputValue("");
    
    // Generic bot response
    setTimeout(() => {
      addMessage("Thanks for sharing. Our team will get back to you shortly.", 'bot');
    }, 1000);
  };

  const addMessage = (text, sender) => {
    setMessages(prev => [...prev, { id: Date.now(), text, sender }]);
  };

  return (
    <div className="chatbot-wrapper">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="chat-window"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div className="chat-header">
              <div className="header-info">
                <div className="online-indicator"></div>
                <div>
                  <h4>Let's Talk</h4>
                  <p>We typically reply within a few hours</p>
                </div>
              </div>
              <button className="close-btn" onClick={() => setIsOpen(false)}>
                <ChevronDown size={20} />
              </button>
            </div>

            <div className="chat-body">
              {messages.map((msg) => (
                <div key={msg.id} className={`message-bubble ${msg.sender === 'user' ? 'user-msg' : 'bot-msg'}`}>
                  {msg.text}
                </div>
              ))}
              
              {showOptions && (
                <div className="quick-options">
                  {quickOptions.map((opt, idx) => (
                    <button key={idx} className="option-btn" onClick={() => handleOptionClick(opt)}>
                      {opt}
                    </button>
                  ))}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form className="chat-footer" onSubmit={handleSendMessage}>
              <input 
                type="text" 
                placeholder="Type your message..." 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button type="submit" className="send-btn" disabled={!inputValue.trim()}>
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button 
        className="chat-trigger"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>
    </div>
  );
};

export default Chatbot;
