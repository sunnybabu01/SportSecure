import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Search, User } from 'lucide-react';

const Header = ({ isTracking, setIsTracking, alerts }) => {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <motion.header 
      className="header"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{ position: 'relative' }}
    >
      <div className="header-title">
        Command Center
      </div>

      <div className="header-actions">
        <div 
          className="pulse-indicator" 
          onClick={() => setIsTracking(!isTracking)}
          style={{ 
            cursor: 'pointer', 
            background: isTracking ? 'rgba(0, 240, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)',
            borderColor: isTracking ? 'rgba(0, 240, 255, 0.2)' : 'var(--border-light)'
          }}
        >
          <div className="pulse-dot" style={{ 
            backgroundColor: isTracking ? 'var(--primary-cyan)' : 'var(--text-muted)',
            boxShadow: isTracking ? '0 0 8px var(--primary-cyan)' : 'none',
            animation: isTracking ? 'pulse 2s infinite' : 'none'
          }}></div>
          <span className={isTracking ? "text-cyan" : "text-muted"} style={{ fontSize: '0.875rem', fontWeight: 500 }}>
            {isTracking ? 'Live Tracking Active' : 'Tracking Paused'}
          </span>
        </div>
        
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => setShowNotifications(!showNotifications)}>
            <Bell size={20} className="text-muted" />
            {alerts && alerts.length > 0 && isTracking && (
              <span style={{
                position: 'absolute', top: -4, right: -4, width: 8, height: 8, 
                backgroundColor: 'var(--accent-red)', borderRadius: '50%'
              }} />
            )}
          </div>

          <AnimatePresence>
            {showNotifications && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="glass-panel"
                style={{
                  position: 'absolute', top: '40px', right: '-10px', width: '320px', 
                  padding: '16px', zIndex: 50, display: 'flex', flexDirection: 'column', gap: '12px'
                }}
              >
                <div style={{ fontWeight: 600, borderBottom: '1px solid var(--border-light)', paddingBottom: '8px' }}>
                  Notifications
                </div>
                {alerts && alerts.length > 0 ? (
                  alerts.slice(0, 3).map(alert => (
                    <div key={`notif-${alert.id}`} style={{ fontSize: '0.85rem' }}>
                      <span className="text-red" style={{ fontWeight: 'bold' }}>Threat:</span> {alert.asset} on {alert.platform}
                    </div>
                  ))
                ) : (
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No new alerts.</div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <User size={20} className="text-muted cursor-pointer" style={{ cursor: 'pointer' }} />
      </div>
    </motion.header>
  );
};

export default Header;
