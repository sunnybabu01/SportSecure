import React from 'react';
import { motion } from 'framer-motion';
import { Activity, ShieldAlert, CheckCircle, Video } from 'lucide-react';

const HeroStats = ({ stats }) => {
  const statCards = [
    { title: 'Assets Tracked', value: stats?.tracked?.toLocaleString() || '0', icon: <Video />, alert: false },
    { title: 'Active Threats', value: stats?.activeThreats?.toLocaleString() || '0', icon: <Activity />, alert: true },
    { title: 'Takedowns Issued', value: stats?.takedowns?.toLocaleString() || '0', icon: <ShieldAlert />, alert: true },
    { title: 'Resolved Cases', value: stats?.resolved?.toLocaleString() || '0', icon: <CheckCircle />, alert: false },
  ];

  return (
    <div className="stats-grid">
      {statCards.map((stat, idx) => (
        <motion.div
           key={stat.title}
          className={`glass-panel stat-card ${stat.alert ? 'alert' : ''}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 + idx * 0.1, duration: 0.5 }}
          whileHover={{ y: -5 }}
        >
          <div className="stat-icon">{stat.icon}</div>
          <div className="stat-title">{stat.title}</div>
          <motion.div 
            key={`${stat.title}-${stat.value}`} // Re-animate when value changes
            className={`stat-value ${stat.alert ? 'text-red' : ''}`}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {stat.value}
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

export default HeroStats;
