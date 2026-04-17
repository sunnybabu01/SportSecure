import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, X, CornerDownRight, Loader, Zap } from 'lucide-react';

const AIAssistant = ({ stats, alerts }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hello! I am your SportSecure AI Guardian. I am currently monitoring your network. How can I assist you with threat intelligence today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsTyping(true);

    // AI Logic Simulation
    setTimeout(() => {
      let aiResponse = "";
      const lowerInput = userMessage.toLowerCase();

      // Advanced phrase matching matching
      if (lowerInput.includes('status') || lowerInput.includes('summary')) {
        aiResponse = `System Status: We are actively tracking ${stats.tracked.toLocaleString()} assets. There are currently ${stats.activeThreats} active threats that require your attention. We have successfully issued ${stats.takedowns} takedowns today.`;
      } else if (lowerInput.includes('threat') || lowerInput.includes('alert')) {
        if (alerts.length > 0) {
          aiResponse = `The highest priority threat right now is "${alerts[0].asset}" detected on ${alerts[0].platform}. I recommend issuing an immediate takedown from the dashboard.`;
        } else {
          aiResponse = "There are no active threats in the queue right now. Your digital assets are currently secure.";
        }
      } else if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('hey')) {
        aiResponse = "Greetings! I'm your SportSecure AI. How can I help you protect your digital assets today?";
      } else if (lowerInput.includes('analyze') || lowerInput.includes('scan')) {
        aiResponse = "Initiating deep neural scan across social networks... I found patterns of high-risk IP clustering. I will flag any anomalies directly to your dashboard.";
      } else if (lowerInput.includes('ai kya hai') || lowerInput.includes('what is ai') || lowerInput.includes('who are you')) {
        aiResponse = "I am the SportSecure AI Guardian! I am an advanced artificial intelligence built specifically to identify, track, and flag unauthorized use of official sports media across the internet in real-time.";
      } else if (lowerInput.includes('support') || lowerInput.includes('help') || lowerInput.includes('kaise')) {
        aiResponse = "I can help you monitor your digital sports media. Try asking me:\n- 'Give me a status summary'\n- 'Are there any threats?'\n- 'Analyze the network'";
      } else {
        // Better fallback instead of broken repetition
        aiResponse = "I am highly specialized in Digital Media Security. I might not know the answer to that specific question, but I can give you a 'security status' or check for 'active threats' if you'd like!";
      }

      setMessages(prev => [...prev, { role: 'assistant', text: aiResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        className="glass-panel"
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          width: '60px',
          height: '60px',
          borderRadius: '30px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          cursor: 'pointer',
          border: '1px solid var(--primary-cyan)',
          zIndex: 100,
          background: 'rgba(0, 240, 255, 0.1)',
          boxShadow: '0 0 15px rgba(0, 240, 255, 0.4)'
        }}
        whileHover={{ scale: 1.1, boxShadow: '0 0 25px rgba(0, 240, 255, 0.6)' }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
      >
        <Bot size={28} className="text-cyan" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="glass-panel"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            style={{
              position: 'fixed',
              bottom: '100px',
              right: '30px',
              width: '380px',
              height: '500px',
              zIndex: 100,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
              border: '1px solid rgba(0, 240, 255, 0.3)'
            }}
          >
            {/* Header */}
            <div style={{
              padding: '16px',
              background: 'rgba(0, 240, 255, 0.15)',
              borderBottom: '1px solid rgba(0, 240, 255, 0.2)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Zap size={20} className="text-cyan" />
                <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#fff' }}>SportSecure AI</h3>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div style={{
              flex: 1,
              padding: '16px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}>
              {messages.map((msg, idx) => (
                <div key={idx} style={{
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '80%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px'
                }}>
                  <div style={{
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start'
                  }}>
                    {msg.role === 'user' ? 'You' : 'AI Agent'}
                  </div>
                  <div style={{
                    padding: '12px 16px',
                    borderRadius: '12px',
                    background: msg.role === 'user' ? 'var(--primary-cyan)' : 'rgba(255, 255, 255, 0.05)',
                    color: msg.role === 'user' ? '#000' : '#fff',
                    border: msg.role === 'user' ? 'none' : '1px solid var(--border-light)',
                    fontSize: '0.9rem',
                    lineHeight: '1.4'
                  }}>
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div style={{ alignSelf: 'flex-start', display: 'flex', gap: '8px', alignItems: 'center', color: 'var(--primary-cyan)' }}>
                  <Loader size={16} className="spin" style={{ animation: 'spin 2s linear infinite' }} />
                  <span style={{ fontSize: '0.8rem' }}>AI is analyzing...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div style={{
              padding: '16px',
              borderTop: '1px solid var(--border-light)',
              display: 'flex',
              gap: '8px',
              background: 'rgba(10, 14, 23, 0.8)'
            }}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask AI to analyze threats..."
                style={{
                  flex: 1,
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-light)',
                  padding: '10px 14px',
                  borderRadius: '20px',
                  color: '#fff',
                  outline: 'none',
                  fontFamily: 'inherit'
                }}
              />
              <button
                onClick={handleSend}
                style={{
                  background: 'var(--primary-cyan)',
                  border: 'none',
                  width: '40px',
                  height: '40px',
                  borderRadius: '20px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  cursor: 'pointer',
                  color: '#000'
                }}
              >
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;
