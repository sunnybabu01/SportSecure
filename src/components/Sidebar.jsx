import React from 'react';
import { motion } from 'framer-motion';
import { Shield, LayoutDashboard, Globe, AlertTriangle, Database, Settings, BarChart2 } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', id: 'dashboard' },
    { icon: <Globe size={20} />, label: 'Live Tracking', id: 'tracking' },
    { icon: <AlertTriangle size={20} />, label: 'Infringements', id: 'infringements' },
    { icon: <BarChart2 size={20} />, label: 'Data Analysis', id: 'analysis' },
    { icon: <Database size={20} />, label: 'Asset Registry', id: 'registry' },
    { icon: <Settings size={20} />, label: 'Settings', id: 'settings' },
  ];

  return (
    <motion.div 
      className="sidebar"
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="sidebar-logo">
        <Shield size={28} className="text-cyan" />
        <span>SportSecure</span>
      </div>

      <div className="sidebar-nav">
        {navItems.map((item, idx) => (
          <motion.div
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + idx * 0.1 }}
            whileHover={{ scale: 1.02, x: 5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab(item.id)}
          >
            {item.icon}
            <span>{item.label}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Sidebar;
