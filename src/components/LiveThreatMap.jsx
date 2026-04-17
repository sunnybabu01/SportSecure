import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LiveThreatMap = () => {
  const [nodes, setNodes] = useState([]);

  // Simulate incoming threats
  useEffect(() => {
    const interval = setInterval(() => {
      const newNode = {
        id: Date.now(),
        x: Math.random() * 80 + 10, // 10% to 90%
        y: Math.random() * 80 + 10,
        isThreat: Math.random() > 0.5,
      };

      setNodes(prev => [...prev.slice(-15), newNode]); // keep last 15
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
      <div className="panel-header">
        <h2 className="panel-title">Global Propagation Radar</h2>
      </div>
      <div className="map-container">
        <div className="map-grid-lines"></div>
        
        <AnimatePresence>
          {nodes.map(node => (
            <motion.div
              key={node.id}
              className={`node ${node.isThreat ? 'threat' : ''}`}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {node.isThreat && (
                <motion.div
                  className="ripple"
                  initial={{ width: 12, height: 12, opacity: 1 }}
                  animate={{ width: 60, height: 60, opacity: 0 }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LiveThreatMap;
