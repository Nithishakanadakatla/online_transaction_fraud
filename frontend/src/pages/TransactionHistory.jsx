import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ChevronUp, 
  ChevronDown, 
  Eye, 
  Flag, 
  X, 
  Clock, 
  MapPin, 
  CreditCard,
  Sliders,
  ChevronLeft,
  ChevronRight,
  Download,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/ui/PageTransition';

// Generate 60 mock historical records to showcase 25-row pagination, sorting, and details modal
const initialHistory = Array.from({ length: 60 }, (_, idx) => {
  const isOdd = idx % 2 !== 0;
  const isThird = idx % 3 === 0;
  
  const score = isOdd 
    ? Math.floor(Math.random() * 20) + 10 // 10-30 (SAFE)
    : isThird 
      ? Math.floor(Math.random() * 20) + 75 // 75-95 (FRAUD)
      : Math.floor(Math.random() * 25) + 40; // 40-65 (SUSPICIOUS)

  const status = score > 75 
    ? 'FRAUD' 
    : score > 35 
      ? 'SUSPICIOUS' 
      : 'SAFE';

  const categories = ['Retail', 'Food', 'Travel', 'Electronics', 'Finance', 'Gaming', 'Other'];
  const locations = ['Mumbai, India', 'Delhi NCR', 'Kolkata, India', 'Bengaluru, India', 'Hyderabad, India', 'London, UK', 'New York, USA'];
  const merchants = ['Amazon Pay', 'Direct Crypto Exchange', 'Reliance Retail', 'Steam Games London', 'Uber Ride Delhi', 'Paytm Merchant', 'Vercel Inc'];
  const baseAmount = [8500, 12000, 195000, 48000, 1430000, 25000, 780000];

  return {
    index: idx + 1,
    id: `TX-${940000 + idx}`,
    date: `2026-05-${String(Math.max(1, 29 - Math.floor(idx / 3))).padStart(2, '0')} ${String(Math.floor(Math.random() * 12) + 12).padStart(2, '0')}:${String(Math.floor(Math.random() * 59)).padStart(2, '0')}:02`,
    amount: baseAmount[idx % baseAmount.length],
    merchant: merchants[idx % merchants.length],
    category: categories[idx % categories.length],
    location: locations[idx % locations.length],
    score,
    status,
    userId: `USR-${1000 + idx}`,
    ipAddress: `192.168.12.${20 + idx}`,
    device: idx % 2 === 0 ? 'Apple iPhone 15' : 'POS Terminal Verifone',
    reasons: [
      score > 75 ? "Unusual purchase amount exceeding standard account velocity limits" : "Nominal spending transaction",
      score > 50 ? "Device proxy flagged: geographic location deviation from home coordinates" : "Verified network proxy credentials"
    ],
    timeline: [
      { action: "Transaction Initiated", time: "14:52:10", user: "Customer" },
      { action: "Aegis Rule Pipeline Executed", time: "14:52:11", user: "Ensemble Classifier" },
      { action: score > 75 ? "Flagged as Fraud & Blocked" : "Authenticated & Cleared", time: "14:52:12", user: "System" }
    ]
  };
});

const TransactionHistory = () => {
  const [history, setHistory] = useState(initialHistory);
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTx, setSelectedTx] = useState(null);
  
  const itemsPerPage = 25;

  // Sorting Handler
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
    setCurrentPage(1);
  };

  // Sort & Search computation
  const sortedAndFiltered = useMemo(() => {
    let result = history.filter(tx => {
      return (
        tx.id.toLowerCase().includes(search.toLowerCase()) ||
        tx.merchant.toLowerCase().includes(search.toLowerCase()) ||
        String(tx.amount).includes(search)
      );
    });

    result.sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (sortField === 'date') {
        aVal = new Date(a.date).getTime();
        bVal = new Date(b.date).getTime();
      }

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [history, search, sortField, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(sortedAndFiltered.length / itemsPerPage) || 1;
  const paginatedList = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedAndFiltered.slice(start, start + itemsPerPage);
  }, [sortedAndFiltered, currentPage]);

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + ["Transaction ID,Date,Amount,Merchant,Category,Location,Risk Score,Status"].join(",") + "\n"
      + sortedAndFiltered.map(t => `${t.id},${t.date},${t.amount},${t.merchant},${t.category},${t.location},${t.score},${t.status}`).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "fraudguard_transaction_history.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <PageTransition>
      {/* Header controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 font-sans">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Transaction History
          </h1>
          <p className="text-xs text-text-muted mt-1 font-medium">
            Search, sort, filter, and inspect the complete catalog of payment classifications.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button onClick={handleExportCSV} className="btn-secondary py-2 px-4 text-xs font-bold flex items-center gap-1.5 shadow-sm">
            <Download size={14} /> Export CSV
          </button>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="mb-6 max-w-sm font-sans">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={14} />
          <input
            type="text"
            placeholder="Search ID, merchant, amount..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            className="w-full premium-input pl-9 py-1.5 text-xs placeholder:text-text-muted"
          />
        </div>
      </div>

      {/* Data Table */}
      <div className="premium-card overflow-hidden font-sans border">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr 
                className="border-b border-border/40 bg-black/5 dark:bg-white/5 uppercase tracking-widest text-[9px] font-mono font-bold select-none"
                style={{ color: 'var(--text-muted)', borderColor: 'var(--border)' }}
              >
                <th className="p-4">#</th>
                <th className="p-4 cursor-pointer hover:text-accent-primary" onClick={() => handleSort('id')}>
                  Transaction ID {sortField === 'id' && (sortDirection === 'asc' ? <ChevronUp size={10} className="inline ml-1" /> : <ChevronDown size={10} className="inline ml-1" />)}
                </th>
                <th className="p-4 cursor-pointer hover:text-accent-primary" onClick={() => handleSort('date')}>
                  Date & Time {sortField === 'date' && (sortDirection === 'asc' ? <ChevronUp size={10} className="inline ml-1" /> : <ChevronDown size={10} className="inline ml-1" />)}
                </th>
                <th className="p-4 cursor-pointer hover:text-accent-primary" onClick={() => handleSort('amount')}>
                  Amount {sortField === 'amount' && (sortDirection === 'asc' ? <ChevronUp size={10} className="inline ml-1" /> : <ChevronDown size={10} className="inline ml-1" />)}
                </th>
                <th className="p-4 cursor-pointer hover:text-accent-primary" onClick={() => handleSort('merchant')}>
                  Merchant {sortField === 'merchant' && (sortDirection === 'asc' ? <ChevronUp size={10} className="inline ml-1" /> : <ChevronDown size={10} className="inline ml-1" />)}
                </th>
                <th className="p-4 cursor-pointer hover:text-accent-primary" onClick={() => handleSort('category')}>
                  Category {sortField === 'category' && (sortDirection === 'asc' ? <ChevronUp size={10} className="inline ml-1" /> : <ChevronDown size={10} className="inline ml-1" />)}
                </th>
                <th className="p-4 cursor-pointer hover:text-accent-primary" onClick={() => handleSort('location')}>
                  Location {sortField === 'location' && (sortDirection === 'asc' ? <ChevronUp size={10} className="inline ml-1" /> : <ChevronDown size={10} className="inline ml-1" />)}
                </th>
                <th className="p-4 cursor-pointer hover:text-accent-primary" onClick={() => handleSort('score')}>
                  Risk Score {sortField === 'score' && (sortDirection === 'asc' ? <ChevronUp size={10} className="inline ml-1" /> : <ChevronDown size={10} className="inline ml-1" />)}
                </th>
                <th className="p-4 cursor-pointer hover:text-accent-primary" onClick={() => handleSort('status')}>
                  Status {sortField === 'status' && (sortDirection === 'asc' ? <ChevronUp size={10} className="inline ml-1" /> : <ChevronDown size={10} className="inline ml-1" />)}
                </th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedList.length > 0 ? (
                paginatedList.map((tx) => {
                  const isFraud = tx.status === 'FRAUD';
                  return (
                    <tr 
                      key={tx.id} 
                      className="border-b border-border/20 last:border-0 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                      style={{ 
                        backgroundColor: isFraud ? 'rgba(255, 59, 92, 0.02)' : 'transparent',
                        borderColor: 'var(--border)' 
                      }}
                    >
                      <td className="p-4 font-mono text-[10px] text-text-muted">{tx.index}</td>
                      <td className="p-4 font-mono font-bold" style={{ color: 'var(--text-primary)' }}>{tx.id}</td>
                      <td className="p-4 text-text-secondary">{tx.date}</td>
                      <td className="p-4 font-bold" style={{ color: 'var(--text-primary)' }}>₹{tx.amount.toLocaleString('en-IN')}</td>
                      <td className="p-4 font-medium" style={{ color: 'var(--text-primary)' }}>{tx.merchant}</td>
                      <td className="p-4 text-text-secondary">{tx.category}</td>
                      <td className="p-4 text-text-secondary">{tx.location}</td>
                      <td className="p-4 font-mono font-black" style={{ color: isFraud ? 'var(--danger)' : tx.status === 'SUSPICIOUS' ? 'var(--warning)' : 'var(--success)' }}>
                        {tx.score}%
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${
                          isFraud ? 'bg-red-500/10 text-red-500' :
                          tx.status === 'SUSPICIOUS' ? 'bg-amber-500/10 text-amber-500' :
                          'bg-green-500/10 text-green-500'
                        }`}>
                          {tx.status}
                        </span>
                      </td>
                      <td className="p-4 text-center flex items-center justify-center gap-2">
                        <button 
                          onClick={() => setSelectedTx(tx)}
                          className="p-1.5 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 text-text-muted hover:text-accent-primary transition-all cursor-pointer"
                          title="View Details"
                        >
                          <Eye size={14} />
                        </button>
                        <button 
                          className="p-1.5 rounded-lg hover:bg-red-500/10 text-text-muted hover:text-red-500 transition-all cursor-pointer"
                          title="Report Anomaly"
                        >
                          <Flag size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="10" className="p-8 text-center text-xs text-text-muted font-semibold font-mono">
                    No transactions match your search query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-6 pt-4 border-t border-border/40 text-xs font-bold text-text-muted uppercase tracking-widest font-mono" style={{ borderColor: 'var(--border)' }}>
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

      {/* FULL-SCREEN OVERLAY DETAIL MODAL */}
      <AnimatePresence>
        {selectedTx && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
              className="w-full max-w-2xl rounded-2xl shadow-2xl p-6 relative overflow-hidden font-sans border"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedTx(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 text-text-muted hover:text-text-primary transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              {/* Title */}
              <div className="flex items-center gap-2.5 mb-6">
                <CreditCard className="text-accent-primary" size={22} />
                <div>
                  <h3 className="text-base font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                    Transaction Audit details
                  </h3>
                  <p className="text-[10px] text-text-muted font-mono">{selectedTx.id} • {selectedTx.date}</p>
                </div>
              </div>

              {/* Split details layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Details list */}
                <div className="space-y-3.5 text-xs">
                  <div className="flex justify-between border-b border-border/40 pb-1.5" style={{ borderColor: 'var(--border)' }}>
                    <span className="text-text-muted">Transaction ID</span>
                    <strong className="font-mono text-text-primary">{selectedTx.id}</strong>
                  </div>
                  <div className="flex justify-between border-b border-border/40 pb-1.5" style={{ borderColor: 'var(--border)' }}>
                    <span className="text-text-muted">Amount Volume</span>
                    <strong style={{ color: 'var(--text-primary)' }}>₹{selectedTx.amount.toLocaleString('en-IN')}</strong>
                  </div>
                  <div className="flex justify-between border-b border-border/40 pb-1.5" style={{ borderColor: 'var(--border)' }}>
                    <span className="text-text-muted">Merchant</span>
                    <strong style={{ color: 'var(--text-primary)' }}>{selectedTx.merchant}</strong>
                  </div>
                  <div className="flex justify-between border-b border-border/40 pb-1.5" style={{ borderColor: 'var(--border)' }}>
                    <span className="text-text-muted">Merchant Category</span>
                    <strong style={{ color: 'var(--text-primary)' }}>{selectedTx.category}</strong>
                  </div>
                  <div className="flex justify-between border-b border-border/40 pb-1.5" style={{ borderColor: 'var(--border)' }}>
                    <span className="text-text-muted">Location</span>
                    <strong className="flex items-center gap-1 text-text-primary">
                      <MapPin size={12} /> {selectedTx.location}
                    </strong>
                  </div>
                </div>

                {/* Risk Gauge */}
                <div className="premium-card p-4 flex flex-col items-center justify-center text-center">
                  <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider">Aegis Risk Index</span>
                  <span className="text-3xl font-extrabold font-mono mt-1.5" style={{ color: selectedTx.status === 'FRAUD' ? 'var(--danger)' : selectedTx.status === 'SUSPICIOUS' ? 'var(--warning)' : 'var(--success)' }}>
                    {selectedTx.score}%
                  </span>
                  <div className="w-full bg-border h-1.5 rounded-full mt-3 overflow-hidden" style={{ backgroundColor: 'var(--border)' }}>
                    <div 
                      className="h-full rounded-full" 
                      style={{ 
                        width: `${selectedTx.score}%`,
                        backgroundColor: selectedTx.status === 'FRAUD' ? 'var(--danger)' : selectedTx.status === 'SUSPICIOUS' ? 'var(--warning)' : 'var(--success)'
                      }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Flagged reasons */}
              <div className="p-4 rounded-xl border mb-6 text-xs" style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--border)' }}>
                <span className="font-bold text-[10px] text-text-muted uppercase tracking-wider mb-2 block">System Flags Identified</span>
                <div className="space-y-1.5 text-text-secondary">
                  {selectedTx.reasons.map((r, i) => (
                    <p key={i} className="flex items-start gap-1.5 font-medium">
                      <AlertTriangle size={12} className="text-red-500 shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </p>
                  ))}
                </div>
              </div>

              {/* Timeline list */}
              <div>
                <span className="font-bold text-[10px] text-text-muted uppercase tracking-wider mb-3 block">Real-time Audit Trail Timeline</span>
                <div className="space-y-3 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-border/60" style={{ before: { backgroundColor: 'var(--border)' } }}>
                  {selectedTx.timeline.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4 text-xs pl-1.5">
                      <div className="w-3.5 h-3.5 rounded-full flex items-center justify-center bg-accent-glow border border-accent-primary z-10">
                        <Clock size={8} className="text-accent-primary" />
                      </div>
                      <div className="flex-1 flex justify-between items-center">
                        <div>
                          <p className="font-bold text-text-primary">{item.action}</p>
                          <p className="text-[10px] text-text-muted font-semibold mt-0.5">Actor: {item.user}</p>
                        </div>
                        <span className="font-mono text-[10px] text-text-muted">{item.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
};

export default TransactionHistory;
