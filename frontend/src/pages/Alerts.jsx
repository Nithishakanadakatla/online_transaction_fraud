import React, { useState, useMemo } from 'react';
import { 
  ShieldAlert, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Check, 
  Clock, 
  MapPin, 
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Download,
  AlertOctagon,
  HelpCircle,
  TrendingUp,
  Monitor
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/ui/PageTransition';

// Generate 45 mock alerts to demonstrate full pagination, search, and filtering
const initialAlerts = Array.from({ length: 45 }, (_, idx) => {
  const isEven = idx % 2 === 0;
  const isThird = idx % 3 === 0;
  const isFifth = idx % 5 === 0;
  
  const score = isEven 
    ? Math.floor(Math.random() * 19) + 81  // 81-100 (FRAUD)
    : isThird 
      ? Math.floor(Math.random() * 20) + 50 // 50-70 (SUSPICIOUS)
      : Math.floor(Math.random() * 25) + 10; // 10-35 (RESOLVED / SAFE)

  const status = score > 80 
    ? 'FRAUD' 
    : score > 45 
      ? 'SUSPICIOUS' 
      : 'RESOLVED';

  const amounts = [124500, 482000, 15000, 95000, 2400000, 9800, 45000, 1150000];
  const merchants = ['Amazon Pay', 'Direct Crypto Exchange', 'Reliance Retail', 'Steam Games London', 'Uber Ride Delhi', 'Paytm Merchant', 'Vercel Inc'];
  const locations = ['Mumbai, India', 'Delhi NCR', 'Kolkata, India', 'Bengaluru, India', 'Hyderabad, India', 'London, UK', 'New York, USA'];
  const times = ['2 min ago', '15 min ago', '42 min ago', '1 hour ago', '3 hours ago', '1 day ago', '3 days ago'];

  return {
    id: `TX-${940000 + idx}`,
    amount: amounts[idx % amounts.length],
    merchant: merchants[idx % merchants.length],
    location: locations[idx % locations.length],
    time: times[idx % times.length],
    score,
    status,
    userId: `USR-${1000 + idx}`,
    device: idx % 2 === 0 ? 'Apple iPhone 15' : idx % 3 === 0 ? 'Chrome Desktop (Windows)' : 'POS Terminal Verifone',
    ip: `192.168.12.${10 + idx}`,
    reasons: [
      score > 80 ? "• Transaction volume exceeds standard deviation parameters" : "• New merchant location verification mismatch",
      score > 60 ? "• Action performed during atypical hour window (2:47 AM)" : "• Device proxy fingerprint mismatch flagged by Aegis classifier",
      "• Balance delta ratio inconsistencies identified between sender and receiver"
    ],
    isUnread: idx < 3, // first 3 alerts pulse
    isExpanded: false
  };
});

const Alerts = () => {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [filter, setFilter] = useState('ALL'); // 'ALL' | 'HIGH RISK' | 'SUSPICIOUS' | 'RESOLVED'
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Toggle Alert Expansion
  const toggleExpand = (id) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, isExpanded: !a.isExpanded } : a));
  };

  // Mark resolved
  const resolveAlert = (id) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'RESOLVED', isUnread: false } : a));
  };

  // Filter & Search computation
  const filteredAlerts = useMemo(() => {
    return alerts.filter(a => {
      const matchesFilter = 
        filter === 'ALL' ||
        (filter === 'HIGH RISK' && a.status === 'FRAUD') ||
        (filter === 'SUSPICIOUS' && a.status === 'SUSPICIOUS') ||
        (filter === 'RESOLVED' && a.status === 'RESOLVED');

      const matchesSearch = 
        a.id.toLowerCase().includes(search.toLowerCase()) ||
        a.merchant.toLowerCase().includes(search.toLowerCase()) ||
        a.location.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [alerts, filter, search]);

  // Pagination
  const totalPages = Math.ceil(filteredAlerts.length / itemsPerPage) || 1;
  const paginatedAlerts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredAlerts.slice(start, start + itemsPerPage);
  }, [filteredAlerts, currentPage]);

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + ["Alert ID,User ID,Amount,Merchant,Location,Score,Status,Device,IP"].join(",") + "\n"
      + filteredAlerts.map(a => `${a.id},${a.userId},${a.amount},${a.merchant},${a.location},${a.score},${a.status},${a.device},${a.ip}`).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `fraudguard_alerts_${filter.toLowerCase()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <PageTransition>
      {/* Top Header Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 font-sans">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Fraud Alerts
            </h1>
            <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-red-500 text-white animate-pulse-ring select-none">
              {alerts.filter(a => a.status === 'FRAUD').length} active
            </span>
          </div>
          <p className="text-xs text-text-muted mt-1 font-medium">
            Monitor and resolve active threat warnings evaluated by the ensemble classifier.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Export Button */}
          <button
            onClick={handleExportCSV}
            className="btn-secondary py-2 px-4 text-xs font-bold flex items-center gap-1.5"
          >
            <Download size={14} /> Export CSV
          </button>
        </div>
      </div>

      {/* Filters & Search Row */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-6 font-sans">
        {/* Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          {['ALL', 'HIGH RISK', 'SUSPICIOUS', 'RESOLVED'].map((opt) => (
            <button
              key={opt}
              onClick={() => { setFilter(opt); setCurrentPage(1); }}
              className="px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer select-none whitespace-nowrap"
              style={{
                borderColor: filter === opt ? 'var(--accent-primary)' : 'var(--border)',
                backgroundColor: filter === opt ? 'var(--accent-glow)' : 'transparent',
                color: filter === opt ? 'var(--accent-primary)' : 'var(--text-secondary)'
              }}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative max-w-xs w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={14} />
          <input
            type="text"
            placeholder="Filter ID, merchant..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            className="w-full premium-input pl-9 py-1.5 text-xs placeholder:text-text-muted font-sans"
          />
        </div>
      </div>

      {/* Alert Feed List */}
      <div className="space-y-4 font-sans">
        <AnimatePresence mode="wait">
          {paginatedAlerts.length > 0 ? (
            paginatedAlerts.map((alert) => {
              const isResolved = alert.status === 'RESOLVED';
              const isHigh = alert.status === 'FRAUD';
              const isSuspicious = alert.status === 'SUSPICIOUS';

              return (
                <motion.div
                  key={alert.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`premium-card p-5 border-l-4 transition-all relative ${
                    alert.isUnread ? 'ring-1 ring-red-500 animate-pulse' : ''
                  }`}
                  style={{
                    borderColor: isResolved ? 'var(--success)' : isHigh ? 'var(--danger)' : 'var(--warning)',
                    opacity: isResolved ? 0.65 : 1
                  }}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {/* ID, Merchant Details */}
                    <div className="flex-1 flex flex-col md:flex-row gap-4 items-start md:items-center">
                      <div className="font-mono text-sm font-bold tracking-wide">
                        {isResolved ? (
                          <span className="line-through text-text-muted">{alert.id}</span>
                        ) : (
                          <span style={{ color: 'var(--text-primary)' }}>{alert.id}</span>
                        )}
                        <span className="text-[10px] text-text-muted font-normal block mt-0.5">{alert.time}</span>
                      </div>

                      <div>
                        <h4 className="text-sm font-bold flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                          ₹{alert.amount.toLocaleString('en-IN')}
                          <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>at {alert.merchant}</span>
                        </h4>
                        <p className="text-[10px] text-text-muted flex items-center gap-1 mt-0.5 font-medium">
                          <MapPin size={10} /> {alert.location}
                        </p>
                      </div>
                    </div>

                    {/* Status badges, risk score */}
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-bold text-[10px] px-2.5 py-0.5 rounded-full border"
                        style={{
                          backgroundColor: isHigh ? 'rgba(255, 59, 92, 0.1)' : isSuspicious ? 'rgba(255, 184, 0, 0.1)' : 'rgba(0, 230, 118, 0.1)',
                          color: isHigh ? 'var(--danger)' : isSuspicious ? 'var(--warning)' : 'var(--success)',
                          borderColor: isHigh ? 'rgba(255, 59, 92, 0.2)' : isSuspicious ? 'rgba(255, 184, 0, 0.2)' : 'rgba(0, 230, 118, 0.2)'
                        }}
                      >
                        {alert.status}
                      </span>

                      <span className="font-mono text-xs font-black p-1.5 rounded-lg border text-center min-w-10"
                        style={{
                          color: isHigh ? 'var(--danger)' : isSuspicious ? 'var(--warning)' : 'var(--success)',
                          borderColor: 'var(--border)',
                          backgroundColor: 'var(--bg-elevated)'
                        }}
                      >
                        {alert.score}
                      </span>

                      {/* Resolving action buttons */}
                      {!isResolved && (
                        <button
                          onClick={() => resolveAlert(alert.id)}
                          className="p-2 rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white transition-all cursor-pointer"
                          title="Mark Resolved"
                        >
                          <Check size={14} />
                        </button>
                      )}

                      {/* Accordion Expand Button */}
                      <button
                        onClick={() => toggleExpand(alert.id)}
                        className="p-2 rounded-lg hover:bg-border text-text-muted hover:text-text-primary transition-all cursor-pointer"
                        title={alert.isExpanded ? "Collapse Details" : "Expand Details"}
                      >
                        {alert.isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>
                    </div>
                  </div>

                  {/* Expandable Panel */}
                  {alert.isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-4 pt-4 border-t overflow-hidden text-xs text-text-secondary"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <p className="font-bold text-[10px] text-text-muted uppercase tracking-wider">Demographic Vectors</p>
                          <p><strong>User ID:</strong> {alert.userId}</p>
                          <p><strong>IP Address:</strong> {alert.ip}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="font-bold text-[10px] text-text-muted uppercase tracking-wider">Device Vector</p>
                          <p className="flex items-center gap-1">
                            <Monitor size={12} /> {alert.device}
                          </p>
                        </div>
                        <div className="space-y-1 md:col-span-3">
                          <p className="font-bold text-[10px] text-text-muted uppercase tracking-wider mb-1">Trigger Classification Rules</p>
                          <div className="p-3 rounded-lg border bg-black/5 dark:bg-white/5 space-y-1" style={{ borderColor: 'var(--border)' }}>
                            {alert.reasons.map((r, i) => (
                              <p key={i} className="font-mono text-[11px] text-red-500/80">{r}</p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })
          ) : (
            <div className="premium-card p-12 text-center flex flex-col items-center justify-center">
              <AlertOctagon size={48} className="text-text-muted mb-4 animate-bounce" />
              <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>No active fraud alerts</h3>
              <p className="text-xs text-text-muted mt-1 max-w-sm">All transaction streams are healthy and within normal parameters.</p>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-8 pt-4 border-t border-border/40 text-xs font-bold text-text-muted uppercase tracking-widest font-mono" style={{ borderColor: 'var(--border)' }}>
          <span>Page {currentPage} of {totalPages}</span>
          <div className="flex gap-2">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              className="p-2 rounded-lg bg-bg-surface border border-border hover:bg-primary/5 text-text-muted hover:text-accent-primary disabled:opacity-50 transition-all cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              className="p-2 rounded-lg bg-bg-surface border border-border hover:bg-primary/5 text-text-muted hover:text-accent-primary disabled:opacity-50 transition-all cursor-pointer"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </PageTransition>
  );
};

export default Alerts;
