import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Activity, 
  ShieldAlert, 
  AlertTriangle, 
  Cpu, 
  ArrowUpRight, 
  ArrowDownRight,
  TrendingUp,
  Sliders,
  Terminal,
  MapPin,
  ExternalLink
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart,
  Area,
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  PieChart, 
  Pie, 
  Cell
} from 'recharts';
import { motion } from 'framer-motion';
import PageTransition from '../components/ui/PageTransition';

// Count-up helper component
const CountUp = ({ value, duration = 1000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const cleanStr = String(value).replace(/[^0-9.]/g, '');
    const end = parseFloat(cleanStr) || 0;
    if (end === 0) {
      setCount(value);
      return;
    }
    
    let startTime = null;
    const run = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const ratio = Math.min(progress / duration, 1);
      const current = start + ratio * (end - start);
      setCount(current);
      if (progress < duration) {
        requestAnimationFrame(run);
      }
    };
    requestAnimationFrame(run);
  }, [value]);

  const format = () => {
    const str = String(value);
    if (str.includes('%')) {
      return count.toFixed(1) + '%';
    }
    if (str.includes('.')) {
      return count.toFixed(1);
    }
    return Math.floor(count).toLocaleString('en-IN');
  };

  return <span>{format()}</span>;
};

// Recharts Custom Tooltip
const CustomChartTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div 
        style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
        className="p-3 shadow-xl rounded-xl font-sans text-xs border"
      >
        <p className="font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }} className="font-mono font-bold">
            {entry.name}: {entry.value.toLocaleString('en-IN')}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// 30-Day Line/Area Chart Data
const last30DaysData = [
  { name: 'May 01', total: 18000, fraud: 45 },
  { name: 'May 05', total: 20000, fraud: 55 },
  { name: 'May 10', total: 24000, fraud: 90 },
  { name: 'May 15', total: 22000, fraud: 65 },
  { name: 'May 20', total: 26000, fraud: 110 },
  { name: 'May 25', total: 25000, fraud: 120 },
  { name: 'May 29', total: 24891, fraud: 143 },
];

// Fraud categories
const fraudCategories = [
  { name: 'Phishing', value: 34, color: '#FF3B5C' },
  { name: 'Card Skimming', value: 22, color: '#FFB800' },
  { name: 'Account Takeover', value: 18, color: '#00D4FF' },
  { name: 'Identity Theft', value: 14, color: '#00FFC8' },
  { name: 'Other', value: 12, color: '#8B99B5' },
];

// Live transactions dataset
const initialLiveFeed = [
  { id: 'TX-942851', amount: 85000, merchant: 'Reliance Retail', location: 'Mumbai', time: 'Just Now', score: 12.5, status: 'SAFE' },
  { id: 'TX-942852', amount: 195000, merchant: 'Unknown Gaming', location: 'Kolkata', time: '1m ago', score: 94.2, status: 'FRAUD' },
  { id: 'TX-942853', amount: 48000, merchant: 'Amazon Pay', location: 'Delhi', time: '3m ago', score: 48.7, status: 'SUSPICIOUS' },
  { id: 'TX-942854', amount: 12000, merchant: 'Uber India', location: 'Bengaluru', time: '5m ago', score: 8.4, status: 'SAFE' },
  { id: 'TX-942855', amount: 1430000, merchant: 'Global Crypto', location: 'Hyderabad', time: '12m ago', score: 97.6, status: 'FRAUD' },
];

// Hotspot Locations (India Hotspots SVG)
const hotspotCities = [
  { name: 'Mumbai', x: 80, y: 220, count: 480, size: 14, severity: 'red' },
  { name: 'Delhi NCR', x: 110, y: 90, count: 320, size: 11, severity: 'red' },
  { name: 'Bengaluru', x: 120, y: 290, count: 280, size: 10, severity: 'amber' },
  { name: 'Hyderabad', x: 130, y: 230, count: 190, size: 8, severity: 'amber' },
  { name: 'Chennai', x: 150, y: 290, count: 150, size: 7, severity: 'amber' },
  { name: 'Kolkata', x: 220, y: 170, count: 210, size: 8, severity: 'red' },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [liveFeed, setLiveFeed] = useState(initialLiveFeed);
  const [activeCityTooltip, setActiveCityTooltip] = useState(null);

  // Simulate new transactions coming in
  useEffect(() => {
    const timer = setInterval(() => {
      const randomScore = Math.random() * 100;
      const randomAmount = Math.floor(Math.random() * 190000) + 1000;
      const locations = ['Mumbai', 'Delhi', 'Bengaluru', 'Chennai', 'Kolkata', 'Pune', 'Jaipur'];
      const merchants = ['Zomato', 'Reliance', 'Starbucks', 'Unknown POS', 'Global Wire', 'Steam Games'];
      const status = randomScore > 75 ? 'FRAUD' : randomScore > 40 ? 'SUSPICIOUS' : 'SAFE';
      
      const newTx = {
        id: `TX-${Math.floor(Math.random() * 899999) + 100000}`,
        amount: randomAmount,
        merchant: merchants[Math.floor(Math.random() * merchants.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        time: 'Just Now',
        score: parseFloat(randomScore.toFixed(1)),
        status
      };

      setLiveFeed(prev => [
        newTx,
        ...prev.map(item => ({
          ...item,
          time: item.time === 'Just Now' ? '1m ago' : item.time.includes('m') ? (parseInt(item.time) + 1) + 'm ago' : item.time
        })).slice(0, 4)
      ]);
    }, 9000);

    return () => clearInterval(timer);
  }, []);

  return (
    <PageTransition>
      {/* Grid KPI Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 font-sans">
        {/* KPI 1 */}
        <div className="premium-card premium-card-hover p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider select-none" style={{ color: 'var(--text-muted)' }}>
                Total Transactions Today
              </p>
              <h3 className="text-3xl font-extrabold tracking-tight mt-1" style={{ color: 'var(--text-primary)' }}>
                <CountUp value={24891} />
              </h3>
            </div>
            <div className="p-2.5 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--accent-glow)', color: 'var(--accent-primary)' }}>
              <Activity size={20} />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-4 text-xs font-semibold text-green-500">
            <ArrowUpRight size={16} />
            <span>▲ 2.3% vs yesterday</span>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="premium-card premium-card-hover p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider select-none" style={{ color: 'var(--text-muted)' }}>
                Fraud Detected
              </p>
              <h3 className="text-3xl font-extrabold tracking-tight mt-1" style={{ color: 'var(--danger)' }}>
                <CountUp value={143} />
              </h3>
            </div>
            <div className="p-2.5 rounded-xl flex items-center justify-center bg-red-500/10 text-red-500">
              <ShieldAlert size={20} />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-4 text-xs font-semibold text-red-500">
            <ArrowUpRight size={16} />
            <span>▲ 4.1% vs yesterday</span>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="premium-card premium-card-hover p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider select-none" style={{ color: 'var(--text-muted)' }}>
                Flagged / Suspicious
              </p>
              <h3 className="text-3xl font-extrabold tracking-tight mt-1" style={{ color: 'var(--warning)' }}>
                <CountUp value={67} />
              </h3>
            </div>
            <div className="p-2.5 rounded-xl flex items-center justify-center bg-amber-500/10 text-amber-500">
              <AlertTriangle size={20} />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-4 text-xs font-semibold text-green-500">
            <ArrowDownRight size={16} />
            <span>▼ 1.8% vs yesterday</span>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="premium-card premium-card-hover p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider select-none" style={{ color: 'var(--text-muted)' }}>
                Model Accuracy
              </p>
              <h3 className="text-3xl font-extrabold tracking-tight mt-1" style={{ color: 'var(--success)' }}>
                <CountUp value="98.7%" />
              </h3>
            </div>
            <div className="p-2.5 rounded-xl flex items-center justify-center bg-green-500/10 text-green-500">
              <Cpu size={20} />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-4 text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
            <span>Testing score stable</span>
          </div>
        </div>
      </div>

      {/* Row 2 - Line/Area Chart & Donut Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        {/* Line/Area Chart */}
        <div className="premium-card p-6 lg:col-span-8 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--text-primary)' }}>
                Fraud Activity — Last 30 Days
              </h3>
              <p className="text-[11px] font-mono mt-1" style={{ color: 'var(--text-muted)' }}>
                Global transaction volume comparison
              </p>
            </div>
            <button 
              onClick={() => navigate('/dashboard/analytics')}
              className="text-xs font-bold flex items-center gap-1 cursor-pointer transition-all hover:underline"
              style={{ color: 'var(--accent-primary)' }}
            >
              View Report <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={last30DaysData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="fraudGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--danger)" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="var(--danger)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                <YAxis stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomChartTooltip />} />
                <Line type="monotone" dataKey="total" name="Total Volume" stroke="var(--accent-primary)" strokeWidth={3} activeDot={{ r: 6 }} />
                <Area type="monotone" dataKey="fraud" name="Fraud Cases" stroke="var(--danger)" strokeWidth={2.5} fillOpacity={1} fill="url(#fraudGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut Chart */}
        <div className="premium-card p-6 lg:col-span-4 flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--text-primary)' }}>
              Fraud by Category
            </h3>
            <p className="text-[11px] font-mono mt-1" style={{ color: 'var(--text-muted)' }}>
              Distribution of flagging reasons
            </p>
          </div>

          <div className="h-[180px] relative flex items-center justify-center">
            {/* Center label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-10">
              <span className="text-2xl font-extrabold" style={{ color: 'var(--text-primary)' }}>143</span>
              <span className="text-[9px] uppercase font-bold tracking-wider" style={{ color: 'var(--text-muted)' }}>cases</span>
            </div>
            
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={fraudCategories}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {fraudCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-4 text-[10px] font-mono font-bold" style={{ color: 'var(--text-secondary)' }}>
            {fraudCategories.map((item, idx) => (
              <div key={idx} className="flex items-center gap-1.5 truncate">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }}></span>
                <span className="truncate">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3 - Table & Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Table */}
        <div className="premium-card p-6 lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--text-primary)' }}>
                  Live Transaction Feed
                </h3>
                <p className="text-[11px] font-mono mt-1" style={{ color: 'var(--text-muted)' }}>
                  Real-time stream of parsed transactions
                </p>
              </div>
              <button 
                onClick={() => navigate('/dashboard/history')}
                className="text-xs font-bold flex items-center gap-1 cursor-pointer transition-all hover:underline"
                style={{ color: 'var(--accent-primary)' }}
              >
                View All <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="border-b border-border/40 pb-2.5 uppercase tracking-widest text-[9px] font-mono font-bold" style={{ color: 'var(--text-muted)', borderColor: 'var(--border)' }}>
                    <th className="pb-3 pr-2">TX_ID</th>
                    <th className="pb-3 pr-2">Merchant</th>
                    <th className="pb-3 pr-2">Location</th>
                    <th className="pb-3 pr-2">Amount (₹)</th>
                    <th className="pb-3 pr-2">Risk Score</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {liveFeed.map((tx) => (
                    <motion.tr 
                      key={tx.id} 
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="border-b border-border/20 last:border-0 hover:bg-black/5 dark:hover:bg-white/5 transition-colors group"
                    >
                      <td className="py-2.5 font-mono font-bold" style={{ color: 'var(--text-primary)' }}>{tx.id}</td>
                      <td className="py-2.5" style={{ color: 'var(--text-secondary)' }}>{tx.merchant}</td>
                      <td className="py-2.5" style={{ color: 'var(--text-secondary)' }}>{tx.location}</td>
                      <td className="py-2.5 font-bold" style={{ color: 'var(--text-primary)' }}>₹{tx.amount.toLocaleString('en-IN')}</td>
                      
                      {/* Risk Score bar */}
                      <td className="py-2.5">
                        <div className="flex items-center gap-2">
                          <div className="w-12 bg-border h-1.5 rounded-full overflow-hidden">
                            <div 
                              className="h-full rounded-full" 
                              style={{ 
                                width: `${tx.score}%`,
                                background: `linear-gradient(90deg, var(--success), var(--warning), var(--danger))`
                              }}
                            ></div>
                          </div>
                          <span className="font-mono font-bold text-[10px]" style={{ color: tx.score > 75 ? 'var(--danger)' : tx.score > 40 ? 'var(--warning)' : 'var(--success)' }}>
                            {tx.score}%
                          </span>
                        </div>
                      </td>

                      {/* Status Badges */}
                      <td className="py-2.5">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${
                          tx.status === 'SAFE' ? 'bg-green-500/10 text-green-500' :
                          tx.status === 'SUSPICIOUS' ? 'bg-amber-500/10 text-amber-500' :
                          'bg-red-500/10 text-red-500'
                        }`}>
                          {tx.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Vector SVG Hotspot Map */}
        <div className="premium-card p-6 lg:col-span-5 flex flex-col justify-between relative overflow-hidden">
          <div className="mb-4">
            <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--text-primary)' }}>
              Top Risk Locations
            </h3>
            <p className="text-[11px] font-mono mt-1" style={{ color: 'var(--text-muted)' }}>
              Interactive geographic hotspots (India region)
            </p>
          </div>

          {/* Map canvas */}
          <div className="relative w-full h-[240px] rounded-xl flex items-center justify-center bg-black/5 dark:bg-white/5 border border-border/30 overflow-hidden">
            {/* Pulsing Grid Mesh background */}
            <div className="absolute inset-0 bg-mesh opacity-30"></div>
            
            {/* Simple India Outline Vector Shape (styled mockup) */}
            <svg viewBox="0 0 300 350" className="w-full h-full p-2 max-w-[260px] opacity-80 select-none pointer-events-none">
              <path 
                d="M 120 40 C 130 50, 150 40, 160 50 C 170 60, 190 70, 200 90 C 210 110, 220 120, 240 130 C 260 140, 240 180, 230 190 C 220 200, 240 210, 250 230 C 260 250, 230 260, 210 250 C 200 240, 190 260, 180 270 C 170 280, 160 300, 150 310 C 140 320, 130 310, 120 290 C 110 270, 120 250, 110 240 C 100 230, 90 240, 80 220 C 70 200, 90 190, 80 170 C 70 150, 60 140, 70 120 C 80 100, 90 80, 100 60 Z" 
                fill="none" 
                stroke="var(--border-hover)" 
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            </svg>

            {/* Pulsing Dots */}
            {hotspotCities.map((city, idx) => (
              <div 
                key={idx}
                className="absolute cursor-pointer transition-all hover:scale-125 z-10"
                style={{ left: `${city.x}px`, top: `${city.y}px` }}
                onMouseEnter={() => setActiveCityTooltip(city)}
                onMouseLeave={() => setActiveCityTooltip(null)}
              >
                <div 
                  className={`w-3.5 h-3.5 rounded-full flex items-center justify-center animate-ping absolute -inset-1 opacity-75 ${
                    city.severity === 'red' ? 'bg-red-500' : 'bg-amber-500'
                  }`}
                  style={{ animationDuration: '2.5s' }}
                ></div>
                <div 
                  className={`w-2.5 h-2.5 rounded-full border border-white shadow ${
                    city.severity === 'red' ? 'bg-red-500' : 'bg-amber-500'
                  }`}
                ></div>
              </div>
            ))}

            {/* Custom SVG Tooltip Overlay */}
            {activeCityTooltip && (
              <div 
                style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
                className="absolute z-20 p-2.5 shadow-xl rounded-xl text-[10px] font-sans border pointer-events-none"
                style={{ 
                  left: `${activeCityTooltip.x - 45}px`, 
                  top: `${activeCityTooltip.y - 65}px`, 
                  backgroundColor: 'var(--bg-elevated)', 
                  border: '1px solid var(--border)',
                  color: 'var(--text-primary)'
                }}
              >
                <p className="font-bold flex items-center gap-1">
                  <MapPin size={10} className="text-red-500" />
                  {activeCityTooltip.name}
                </p>
                <p className="font-mono mt-1 font-semibold text-text-secondary">
                  Fraud Events: <span className="text-red-500">{activeCityTooltip.count}</span>
                </p>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center text-[10px] font-mono font-bold mt-4 pt-3 border-t border-border/40" style={{ color: 'var(--text-muted)' }}>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span> High Severity
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Medium Severity
            </span>
            <button 
              onClick={() => navigate('/dashboard/map')}
              className="text-[10px] font-bold text-accent-primary hover:underline flex items-center gap-1 cursor-pointer"
              style={{ color: 'var(--accent-primary)' }}
            >
              Full Screen Map <ExternalLink size={10} />
            </button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Dashboard;
