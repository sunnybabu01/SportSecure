import React, { useState, useEffect } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import HeroStats from './components/HeroStats';
import LiveThreatMap from './components/LiveThreatMap';
import AlertsTable from './components/AlertsTable';
import AssetRegistry from './components/AssetRegistry';
import AIAssistant from './components/AIAssistant';
import DataAnalysis from './components/DataAnalysis';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [stats, setStats] = useState({
    tracked: 1459023,
    activeThreats: 4,
    takedowns: 89,
    resolved: 12405,
  });

  const generateInitialAlerts = () => [
    { id: 'INF-001', asset: 'Premier League Match HL', platform: 'YouTube', status: 'Critical', time: Date.now() - 120000 },
    { id: 'INF-002', asset: 'UFC 299 Main Event', platform: 'Twitter', status: 'Warning', time: Date.now() - 840000 },
    { id: 'INF-003', asset: 'F1 Season Highlights', platform: 'TikTok', status: 'Critical', time: Date.now() - 3600000 },
    { id: 'INF-004', asset: 'NBA Finals Qt 4', platform: 'Kick', status: 'Warning', time: Date.now() - 7200000 },
  ];

  const [alerts, setAlerts] = useState(generateInitialAlerts());
  const [isTracking, setIsTracking] = useState(true);

  // Simulation: Increase tracked assets and occasionally add a threat
  useEffect(() => {
    let interval;
    if (isTracking) {
      interval = setInterval(() => {
        setStats(prev => ({ ...prev, tracked: prev.tracked + Math.floor(Math.random() * 5) + 1 }));

        // 10% chance to generate a new alert every 2 seconds
        if (Math.random() > 0.9) {
          const platforms = ['YouTube', 'Twitter', 'TikTok', 'Kick', 'Twitch', 'Telegram'];
          const assets = ['NFL Sunday Night', 'Champions League Final', 'Olympics 100m Dash', 'Wimbledon Final', 'La Liga El Clasico'];
          
          const newAlert = {
            id: `INF-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
            asset: assets[Math.floor(Math.random() * assets.length)],
            platform: platforms[Math.floor(Math.random() * platforms.length)],
            status: Math.random() > 0.5 ? 'Critical' : 'Warning',
            time: Date.now(),
          };

          setAlerts(prev => [newAlert, ...prev].slice(0, 8)); // keep max 8 alerts
          setStats(prev => ({ ...prev, activeThreats: prev.activeThreats + 1 }));
        }
      }, 2000);
    }

    return () => clearInterval(interval);
  }, [isTracking]);

  const handleTakedown = (id) => {
    // Mark as resolving, then remove
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'Resolving...' } : a));
    
    setTimeout(() => {
      setAlerts(prev => prev.filter(a => a.id !== id));
      setStats(prev => ({
        ...prev,
        activeThreats: Math.max(0, prev.activeThreats - 1),
        takedowns: prev.takedowns + 1,
        resolved: prev.resolved + 1
      }));
    }, 1500);
  };

  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <>
            <HeroStats stats={stats} />
            <div className="content-grid">
              <LiveThreatMap />
              <AlertsTable alerts={alerts} onTakedown={handleTakedown} />
            </div>
          </>
        );
      case 'tracking':
        return (
          <div style={{ height: 'calc(100vh - 160px)', display: 'flex', flexDirection: 'column' }}>
            <LiveThreatMap />
          </div>
        );
      case 'infringements':
        return (
          <div style={{ paddingBottom: '40px' }}>
             <AlertsTable alerts={alerts} onTakedown={handleTakedown} />
          </div>
        );
      case 'analysis':
        return (
          <div style={{ paddingBottom: '40px' }}>
             <DataAnalysis />
          </div>
        );
      case 'registry':
        return (
          <div style={{ paddingBottom: '40px' }}>
             <AssetRegistry />
          </div>
        );
      default:
        return (
          <div className="flex-center glass-panel" style={{ height: '400px' }}>
            <h2 className="text-muted">Settings Module in Development</h2>
          </div>
        );
    }
  };

  const [cursorPosition, setCursorPosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="app-layout" style={{ position: 'relative' }}>
      {/* Dynamic Background Glow following the cursor */}
      <motion.div 
        animate={{ 
          x: cursorPosition.x - 400, 
          y: cursorPosition.y - 400 
        }}
        transition={{ type: "spring", stiffness: 50, damping: 20, mass: 0.5 }}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: '800px', height: '800px',
          background: 'radial-gradient(circle, rgba(0, 240, 255, 0.05) 0%, rgba(255, 51, 102, 0.02) 40%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="main-content" style={{ zIndex: 1 }}>
        <Header isTracking={isTracking} setIsTracking={setIsTracking} alerts={alerts} />
        
        <AnimatePresence mode="wait">
          <motion.div 
            className="dashboard-container"
            key={activeTab} 
            initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
            transition={{ duration: 0.4, type: 'spring', damping: 20 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <AIAssistant stats={stats} alerts={alerts} />
    </div>
  );
}

export default App;
