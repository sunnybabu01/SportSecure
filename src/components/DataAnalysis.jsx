import React from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';

const DataAnalysis = () => {
  // Mock data for the charts
  const threatHistoryData = [
    { name: 'Mon', threats: 120, resolved: 100 },
    { name: 'Tue', threats: 150, resolved: 140 },
    { name: 'Wed', threats: 280, resolved: 250 },
    { name: 'Thu', threats: 180, resolved: 175 },
    { name: 'Fri', threats: 320, resolved: 300 },
    { name: 'Sat', threats: 450, resolved: 420 },
    { name: 'Sun', threats: 300, resolved: 290 },
  ];

  const platformData = [
    { name: 'YouTube', value: 400 },
    { name: 'TikTok', value: 300 },
    { name: 'Twitter', value: 200 },
    { name: 'Twitch', value: 150 },
    { name: 'Telegram', value: 80 },
  ];
  
  const COLORS = ['#00f0ff', '#ff3366', '#00cc66', '#ffaa00', '#8a9bb2'];

  const riskLevelData = [
    { name: 'Critical', count: 85 },
    { name: 'High', count: 140 },
    { name: 'Medium', count: 320 },
    { name: 'Low', count: 512 }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '30px' }}>
      <motion.div 
        className="glass-panel" 
        style={{ padding: '24px' }}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="panel-title" style={{ marginBottom: '24px' }}>Threat Propagation Over Time</h2>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <AreaChart data={threatHistoryData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff3366" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#ff3366" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="name" stroke="var(--text-muted)" tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-muted)" tickLine={false} axisLine={false} />
              <RechartsTooltip 
                contentStyle={{ backgroundColor: 'rgba(10, 14, 23, 0.9)', borderColor: 'var(--border-light)', borderRadius: '8px', color: '#fff' }}
              />
              <Area type="monotone" dataKey="threats" stroke="#ff3366" fillOpacity={1} fill="url(#colorThreats)" activeDot={{ r: 8 }} />
              <Area type="monotone" dataKey="resolved" stroke="#00f0ff" fillOpacity={1} fill="url(#colorResolved)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        <motion.div 
          className="glass-panel" 
          style={{ padding: '24px' }}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="panel-title" style={{ marginBottom: '24px' }}>Infringements by Platform</h2>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={platformData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                  stroke="none"
                >
                  {platformData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'rgba(10, 14, 23, 0.9)', borderColor: 'var(--border-light)', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          className="glass-panel" 
          style={{ padding: '24px' }}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="panel-title" style={{ marginBottom: '24px' }}>Threats by Risk Level</h2>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <BarChart data={riskLevelData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-muted)" tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: 'rgba(10, 14, 23, 0.9)', borderColor: 'var(--border-light)', borderRadius: '8px', color: '#fff' }}
                />
                <Bar dataKey="count" fill="var(--primary-cyan)" radius={[4, 4, 0, 0]}>
                  {riskLevelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.name === 'Critical' ? 'var(--accent-red)' : entry.name === 'High' ? '#ffaa00' : 'var(--primary-cyan)'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DataAnalysis;
