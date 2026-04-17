import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AlertsTable = ({ alerts, onTakedown }) => {
  const getRelativeTime = (timeMs) => {
    const diff = Math.floor((Date.now() - timeMs) / 1000);
    if (diff < 60) return `${diff} sec ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
    return `${Math.floor(diff / 3600)} hr ago`;
  };

  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
      <div className="panel-header">
        <h2 className="panel-title">Recent Unauthorized Instances</h2>
      </div>
      
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Asset Name</th>
              <th>Platform</th>
              <th>Risk Level</th>
              <th>Detected</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody style={{ position: 'relative' }}>
            <AnimatePresence>
              {alerts.map((alert) => (
                <motion.tr 
                  key={alert.id}
                  initial={{ opacity: 0, x: -20, backgroundColor: 'rgba(255, 51, 102, 0.1)' }}
                  animate={{ opacity: 1, x: 0, backgroundColor: 'transparent' }}
                  exit={{ opacity: 0, x: 20, backgroundColor: 'rgba(0, 240, 255, 0.1)' }}
                  transition={{ duration: 0.4 }}
                >
                  <td style={{ fontWeight: 500 }}>{alert.asset}</td>
                  <td className="text-muted">{alert.platform}</td>
                  <td>
                    <span className={`badge ${alert.status === 'Critical' ? 'critical' : alert.status === 'Resolving...' ? 'warning' : 'warning'}`}>
                      {alert.status}
                    </span>
                  </td>
                  <td className="text-muted">{getRelativeTime(alert.time)}</td>
                  <td>
                    <button 
                      className="btn-action" 
                      onClick={() => onTakedown(alert.id)}
                      disabled={alert.status === 'Resolving...'}
                      style={{ opacity: alert.status === 'Resolving...' ? 0.5 : 1 }}
                    >
                      {alert.status === 'Resolving...' ? 'Processing...' : 'Issue Takedown'}
                    </button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AlertsTable;
