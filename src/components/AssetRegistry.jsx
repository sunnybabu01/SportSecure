import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Video, FileImage, FileAudio } from 'lucide-react';

const AssetRegistry = () => {
  const [assets, setAssets] = useState([
    { id: 'AST-A1', name: 'NFL Super Bowl Highlights', type: 'Video', date: '2026-02-10', registered: true },
    { id: 'AST-A2', name: 'Official F1 Track Maps', type: 'Image', date: '2026-03-01', registered: true },
    { id: 'AST-A3', name: 'UFC 300 Promo Audio', type: 'Audio', date: '2026-03-15', registered: true },
    { id: 'AST-A4', name: 'Wimbledon Final Match', type: 'Video', date: '2026-04-05', registered: true },
    { id: 'AST-A5', name: 'NBA All-Star Press Conference', type: 'Video', date: '2026-02-25', registered: true },
    { id: 'AST-A6', name: 'Champions League Final Images', type: 'Image', date: '2026-05-30', registered: true },
  ]);

  const [isRegistering, setIsRegistering] = useState(false);

  const getIcon = (type) => {
    switch(type) {
      case 'Video': return <Video size={18} />;
      case 'Image': return <FileImage size={18} />;
      case 'Audio': return <FileAudio size={18} />;
      default: return <Video size={18} />;
    }
  };

  const handleRegister = () => {
    setIsRegistering(true);
    
    setTimeout(() => {
      const types = ['Video', 'Image', 'Audio'];
      const newType = types[Math.floor(Math.random() * types.length)];
      const names = {
        'Video': 'New Broadcast Feed',
        'Image': 'Exclusive Press Photos',
        'Audio': 'Live Commentary Track'
      };
      
      const newAsset = {
        id: `AST-N${Math.floor(Math.random() * 1000)}`,
        name: names[newType],
        type: newType,
        date: new Date().toISOString().split('T')[0],
        registered: true
      };
      
      setAssets([newAsset, ...assets]);
      setIsRegistering(false);
    }, 800);
  };

  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', height: '100%', minHeight: '80vh' }}>
      <div className="panel-header" style={{ marginBottom: '32px' }}>
        <h2 className="panel-title">Authenticated Asset Registry</h2>
        <button 
          className="btn-action" 
          onClick={handleRegister}
          disabled={isRegistering}
          style={{ 
            background: 'var(--primary-cyan)', 
            color: '#000', 
            fontWeight: 'bold',
            opacity: isRegistering ? 0.7 : 1,
            cursor: isRegistering ? 'wait' : 'pointer'
          }}
        >
          {isRegistering ? 'Registering...' : '+ Register New Asset'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
        <AnimatePresence>
          {assets.map((asset, idx) => (
            <motion.div 
              key={asset.id}
              style={{ 
                background: 'rgba(255, 255, 255, 0.03)', 
                border: '1px solid var(--border-light)', 
                borderRadius: '8px', 
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                position: 'relative'
              }}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: idx === 0 && isRegistering ? 0 : 0.1 * Math.min(idx, 5) }}
              whileHover={{ y: -5, borderColor: 'var(--primary-cyan)' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ background: 'rgba(0, 240, 255, 0.1)', padding: '10px', borderRadius: '8px', color: 'var(--primary-cyan)' }}>
                  {getIcon(asset.type)}
                </div>
                <ShieldCheck size={20} style={{ color: '#00cc66' }} />
              </div>
              
              <div>
                <div style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '4px' }}>{asset.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ID: {asset.id}</div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{asset.type}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{asset.date}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AssetRegistry;
