import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend,
  Cell
} from 'recharts';
import { Calendar, Download, TrendingUp, HelpCircle, ArrowUpRight } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';

// Daily Grouped Bar Chart Data
const dailyTrendData = [
  { name: 'Mon', legitimate: 18400, fraud: 45 },
  { name: 'Tue', legitimate: 20100, fraud: 55 },
  { name: 'Wed', legitimate: 19800, fraud: 82 },
  { name: 'Thu', legitimate: 22000, fraud: 65 },
  { name: 'Fri', legitimate: 25400, fraud: 110 },
  { name: 'Sat', legitimate: 16500, fraud: 95 },
  { name: 'Sun', legitimate: 14200, fraud: 50 },
];

// Fraud by Transaction Type Data
const typeData = [
  { name: 'Online', value: 74, color: '#00D4FF' },
  { name: 'ATM', value: 45, color: '#FF3B5C' },
  { name: 'In-Store', value: 28, color: '#FFB800' },
  { name: 'Mobile', value: 35, color: '#00FFC8' },
  { name: 'POS', value: 12, color: '#8B99B5' },
];

// Fraud by Hour of Day Data (24 hours histogram)
const hourlyData = Array.from({ length: 24 }, (_, idx) => {
  // Peak fraud around 1 AM - 4 AM
  let value = 5;
  if (idx >= 1 && idx <= 4) value = Math.floor(Math.random() * 20) + 30; // 30-50 cases
  else if (idx >= 12 && idx <= 15) value = Math.floor(Math.random() * 15) + 12; // 12-27 cases
  else value = Math.floor(Math.random() * 8) + 2;

  return {
    hour: `${String(idx).padStart(2, '0')}:00`,
    cases: value
  };
});

// Top 10 Flagged Merchants Ranked
const topMerchants = [
  { name: 'Direct Wallet Inc', value: 92, color: 'var(--danger)' },
  { name: 'Apex Gaming Ltd', value: 78, color: 'var(--danger)' },
  { name: 'Global Wire Transfer', value: 65, color: 'var(--danger)' },
  { name: 'Reliance Retail (POS)', value: 48, color: 'var(--warning)' },
  { name: 'Starbucks Cyberabad', value: 35, color: 'var(--warning)' },
  { name: 'Uber Trips Kolkata', value: 22, color: 'var(--text-secondary)' },
  { name: 'Amazon Prime IN', value: 19, color: 'var(--text-secondary)' },
  { name: 'Flipkart Online Retail', value: 14, color: 'var(--text-secondary)' },
  { name: 'Vercel Deploy Node', value: 10, color: 'var(--text-secondary)' },
  { name: 'Zomato Food Delivery', value: 8, color: 'var(--text-secondary)' },
].sort((a, b) => b.value - a.value);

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

// Animated Radial Gauge Component
const RadialProgressRing = ({ value, label, color, subtitle }) => {
  const cleanVal = parseFloat(value) || 0;
  const radius = 40;
  const strokeWidth = 6;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (circumference * cleanVal) / 100;

  return (
    <div className="premium-card p-6 flex flex-col items-center justify-center text-center">
      <h4 className="text-[11px] font-bold uppercase tracking-wider mb-4" style={{ color: 'var(--text-muted)' }}>
        {label}
      </h4>
      <div className="relative w-28 h-28 flex items-center justify-center mb-3">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="var(--border)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-xl font-extrabold font-mono" style={{ color: 'var(--text-primary)' }}>
            {value}%
          </span>
          <span className="text-[8px] uppercase tracking-wider text-text-muted font-bold mt-0.5">score</span>
        </div>
      </div>
      <p className="text-xs text-text-muted font-medium">{subtitle}</p>
    </div>
  );
};

const Analytics = () => {
  const [selectedCycle, setSelectedCycle] = useState('30D');

  return (
    <PageTransition>
      {/* Top Header Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 font-sans">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Advanced Analytics
          </h1>
          <p className="text-xs text-text-muted mt-1 font-medium">
            Analyze historical threat ratios, transaction vectors, classifier performance, and merchant risks.
          </p>
        </div>

        {/* Cycle pills + Download button */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-card border border-border" style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border)' }}>
            {['7D', '30D', '90D'].map((cycle) => (
              <button
                key={cycle}
                onClick={() => setSelectedCycle(cycle)}
                className="px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer select-none"
                style={{
                  backgroundColor: selectedCycle === cycle ? 'var(--bg-surface)' : 'transparent',
                  color: selectedCycle === cycle ? 'var(--accent-primary)' : 'var(--text-secondary)'
                }}
              >
                {cycle}
              </button>
            ))}
          </div>

          <button className="btn-primary py-2 px-4 text-xs font-bold flex items-center gap-1.5 shadow-sm">
            <Download size={14} /> Export Report (PDF)
          </button>
        </div>
      </div>

      {/* Row 1 — Full width grouped daily bar chart */}
      <div className="premium-card p-6 mb-8 font-sans">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--text-primary)' }}>
              Fraud vs. Legitimate Transactions Over Time
            </h3>
            <p className="text-[11px] font-mono mt-1" style={{ color: 'var(--text-muted)' }}>
              Daily comparisons of authentic transactions and flagged anomalies
            </p>
          </div>
        </div>

        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dailyTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="name" stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
              <YAxis stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomChartTooltip />} />
              <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '11px', fontFamily: 'sans-serif', fontWeight: 'bold' }} />
              
              {/* Dark mode: blue + red. Light mode: orange + crimson */}
              <Bar dataKey="legitimate" name="Legitimate Transactions" fill="var(--accent-primary)" radius={[4, 4, 0, 0]} maxBarSize={30} />
              <Bar dataKey="fraud" name="Fraud Cases" fill="var(--danger)" radius={[4, 4, 0, 0]} maxBarSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 2 — Left transaction types bar + Right Peak hours histogram */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 font-sans">
        {/* Transaction Types */}
        <div className="premium-card p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--text-primary)' }}>
              Fraud by Transaction Type
            </h3>
            <p className="text-[11px] font-mono mb-6" style={{ color: 'var(--text-muted)' }}>
              Flagged anomalies across channel formats
            </p>
          </div>

          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={typeData} layout="vertical" margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis type="number" stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                <YAxis dataKey="name" type="category" stroke="var(--text-muted)" tick={{ fill: 'var(--text-primary)', fontSize: 10, fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomChartTooltip />} />
                <Bar dataKey="value" name="Cases Flagged" radius={[0, 4, 4, 0]} maxBarSize={18}>
                  {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Hourly Peak Histogram */}
        <div className="premium-card p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--text-primary)' }}>
              Fraud by Hour of Day
            </h3>
            <p className="text-[11px] font-mono mb-6" style={{ color: 'var(--text-muted)' }}>
              24-hour timeline distribution of fraud occurrences
            </p>
          </div>

          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlyData} margin={{ top: 0, right: 5, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="hour" stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)', fontSize: 9, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                <YAxis stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomChartTooltip />} />
                <Bar dataKey="cases" name="Cases Flagged" fill="var(--danger)" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 3 — Three columns of circular gauges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 font-sans">
        <RadialProgressRing value="97.3" label="Precision" color="var(--success)" subtitle="High accuracy rate, minimizing false alarm flags" />
        <RadialProgressRing value="96.8" label="Recall" color="var(--accent-primary)" subtitle="Deep audit coverage capturing anomalous activities" />
        <RadialProgressRing value="97.0" label="F1 Score" color="var(--accent-secondary)" subtitle="Optimal harmonic classification performance index" />
      </div>

      {/* Row 4 — Full width ranked merchants chart */}
      <div className="premium-card p-6 font-sans">
        <div className="mb-6">
          <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--text-primary)' }}>
            Top 10 Flagged Merchants
          </h3>
          <p className="text-[11px] font-mono mt-1" style={{ color: 'var(--text-muted)' }}>
            Highest incident rates recorded within selected cycles
          </p>
        </div>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topMerchants} layout="vertical" margin={{ top: 0, right: 10, left: 50, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
              <XAxis type="number" stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" stroke="var(--text-muted)" tick={{ fill: 'var(--text-primary)', fontSize: 10, fontWeight: 'bold' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomChartTooltip />} />
              <Bar dataKey="value" name="Anomalies Flagged" radius={[0, 4, 4, 0]} maxBarSize={15}>
                {topMerchants.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </PageTransition>
  );
};

export default Analytics;
