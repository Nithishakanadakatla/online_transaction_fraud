import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, Download, Calendar, ArrowUpRight, Search, Filter, 
  ChevronLeft, ChevronRight, CheckCircle, AlertCircle, Loader2, Sparkles
} from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';
import GlassCard from '../components/ui/GlassCard';
import { mockTransactions, downloadCSV, downloadPDFReport } from '../services/mockData';

// Format currency
const formatINR = (value) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};

// Initial reports compiled
const initialReports = [
  { id: 'RPT-2026-05A', name: 'May_Online_Payment_Fraud_Summary', date: '2026-05-26', type: 'PDF', size: '2.4 MB', status: 'COMPLETED' },
  { id: 'RPT-2026-04B', name: 'April_Anomalous_Velocity_Audit', date: '2026-04-30', type: 'CSV', size: '15.2 MB', status: 'COMPLETED' },
  { id: 'RPT-2026-04A', name: 'Q2_Random_Forest_Parameters_Ledger', date: '2026-04-15', type: 'PDF', size: '4.1 MB', status: 'COMPLETED' },
  { id: 'RPT-2026-03C', name: 'March_Cleared_Transactions_Audit', date: '2026-03-31', type: 'CSV', size: '12.8 MB', status: 'COMPLETED' },
  { id: 'RPT-2026-03B', name: 'Decision_Ensemble_Splits_Variance', date: '2026-03-12', type: 'PDF', size: '1.8 MB', status: 'COMPLETED' },
  { id: 'RPT-2026-03A', name: 'First_Quarter_Anomaly_Audit', date: '2026-03-01', type: 'PDF', size: '6.7 MB', status: 'COMPLETED' },
  { id: 'RPT-2026-02B', name: 'February_External_Proxy_Vectors', date: '2026-02-28', type: 'CSV', size: '8.4 MB', status: 'COMPLETED' },
];

const Reports = () => {
  const [reportsList, setReportsList] = useState(initialReports);
  const [searchQuery, setSearchQuery] = useState('');
  const [formatFilter, setFormatFilter] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingAction, setLoadingAction] = useState(null); // 'PDF' | 'CSV' | 'GEN'
  const [toastMessage, setToastMessage] = useState(null);

  const itemsPerPage = 5;

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleDownloadPDF = async () => {
    setLoadingAction('PDF');
    await new Promise(r => setTimeout(r, 1200));
    downloadPDFReport(mockTransactions, 'Online_Payment_Fraud_Detection_Summary_PDF');
    setLoadingAction(null);
    showToast("Downloaded PDF transaction summary successfully.");
  };

  const handleExportCSV = async () => {
    setLoadingAction('CSV');
    await new Promise(r => setTimeout(r, 1000));
    downloadCSV(mockTransactions, 'online_payment_fraud_ledger.csv');
    setLoadingAction(null);
    showToast("Exported transaction CSV ledger successfully.");
  };

  const handleGenerateReport = async () => {
    setLoadingAction('GEN');
    await new Promise(r => setTimeout(r, 2200));
    
    const rptId = `RPT-2026-${Math.random().toString(36).substr(2, 3).toUpperCase()}`;
    const rptName = `Online_Payment_Fraud_Audit_${new Date().toISOString().slice(0, 10).replace(/-/g, '_')}`;
    const newRpt = {
      id: rptId,
      name: rptName,
      date: new Date().toISOString().slice(0, 10),
      type: Math.random() > 0.5 ? 'PDF' : 'CSV',
      size: `${(Math.random() * 8 + 1).toFixed(1)} MB`,
      status: 'COMPLETED'
    };

    setReportsList([newRpt, ...reportsList]);
    setLoadingAction(null);
    showToast(`Compiled and added ${newRpt.type} report: ${newRpt.name}`);
    
    // Auto trigger actual browser download for premium UX
    if (newRpt.type === 'PDF') {
      downloadPDFReport(mockTransactions, newRpt.name);
    } else {
      downloadCSV(mockTransactions, `${newRpt.name}.csv`);
    }
  };

  // Filtered list
  const filteredList = useMemo(() => {
    return reportsList.filter(r => {
      const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || r.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = formatFilter === 'ALL' || r.type === formatFilter;
      return matchesSearch && matchesType;
    });
  }, [reportsList, searchQuery, formatFilter]);

  // Paginated list (showing 20+ transactions list below if needed, but here we paginate the reports list)
  const paginatedList = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredList.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredList, currentPage]);

  const totalPages = Math.ceil(filteredList.length / itemsPerPage) || 1;

  return (
    <PageTransition>
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[140px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-[140px] -z-10 pointer-events-none"></div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -45, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 right-6 z-50 glass-card border-success/40 bg-card/90 shadow-2xl p-4 flex items-center gap-3 max-w-sm"
          >
            <CheckCircle className="text-success flex-shrink-0 animate-bounce" size={20} />
            <span className="text-xs font-semibold text-text-main leading-normal">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mb-8 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black font-sans text-text-main mb-2 tracking-tight">Reports & Exports</h1>
          <p className="text-text-muted text-sm max-w-xl">Compile analytical summaries, export transaction logs, and generate historical audits.</p>
        </div>
      </div>

      {/* Generate Report Quick Actions (Download PDF, Export CSV, Generate Report Buttons) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 relative z-10">
        
        {/* Download PDF Card */}
        <GlassCard hover className="flex flex-col items-center text-center group relative overflow-hidden h-full justify-between">
          <div className="w-12 h-12 bg-primary/15 text-primary rounded-2xl flex items-center justify-center mb-4 mt-2 border border-primary/20 shadow-lg">
            <FileText size={22} />
          </div>
          <div>
            <h3 className="text-base font-bold text-text-main mb-2">Download PDF Report</h3>
            <p className="text-xs text-text-muted mb-6 leading-relaxed max-w-xs px-2">
              Compiles total transactions, incident counts, fraud rates (0.129%), monthly spikes, and recall F1 score logs into a print-friendly document.
            </p>
          </div>
          <button 
            disabled={loadingAction !== null}
            onClick={handleDownloadPDF}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-secondary text-white py-2.5 rounded-xl transition-all shadow-md hover:shadow-[0_0_15px_var(--color-primary)] font-bold text-xs uppercase tracking-wider cursor-pointer disabled:opacity-50"
            id="btn-download-pdf"
          >
            {loadingAction === 'PDF' ? (
              <>
                <Loader2 className="animate-spin" size={14} />
                Compiling PDF...
              </>
            ) : (
              <>
                <Download size={14} />
                Download PDF Summary
              </>
            )}
          </button>
        </GlassCard>

        {/* Export CSV Card */}
        <GlassCard hover className="flex flex-col items-center text-center group border-primary/30 relative h-full justify-between">
          <div className="w-12 h-12 bg-secondary/15 text-secondary rounded-2xl flex items-center justify-center mb-4 mt-2 border border-secondary/20 shadow-lg">
            <ArrowUpRight size={22} />
          </div>
          <div>
            <h3 className="text-base font-bold text-text-main mb-2">Export CSV Ledger</h3>
            <p className="text-xs text-text-muted mb-6 leading-relaxed max-w-xs px-2">
              Exports all 25 mock transactions (amount values, old/new balance details, risk indices, and block status codes) into a standard spreadsheet document.
            </p>
          </div>
          <button 
            disabled={loadingAction !== null}
            onClick={handleExportCSV}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-secondary to-accent text-white py-2.5 rounded-xl transition-all shadow-md hover:shadow-[0_0_15px_var(--color-secondary)] font-bold text-xs uppercase tracking-wider cursor-pointer disabled:opacity-50"
            id="btn-export-csv"
          >
            {loadingAction === 'CSV' ? (
              <>
                <Loader2 className="animate-spin" size={14} />
                Exporting CSV...
              </>
            ) : (
              <>
                <Download size={14} />
                Export CSV Ledger
              </>
            )}
          </button>
        </GlassCard>

        {/* Generate Report Card */}
        <GlassCard hover className="flex flex-col items-center text-center group h-full justify-between">
          <div className="w-12 h-12 bg-accent/15 text-accent rounded-2xl flex items-center justify-center mb-4 mt-2 border border-accent/20 shadow-lg">
            <Sparkles size={22} className="text-accent" />
          </div>
          <div>
            <h3 className="text-base font-bold text-text-main mb-2">Generate Custom Audit</h3>
            <p className="text-xs text-text-muted mb-6 leading-relaxed max-w-xs px-2">
              Triggers a dynamic bagging verification calculation on current logs and compiles a newly registered verification report.
            </p>
          </div>
          <button 
            disabled={loadingAction !== null}
            onClick={handleGenerateReport}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-accent to-primary text-white py-2.5 rounded-xl transition-all shadow-md hover:shadow-[0_0_15px_var(--color-accent)] font-bold text-xs uppercase tracking-wider cursor-pointer disabled:opacity-50"
            id="btn-generate-report"
          >
            {loadingAction === 'GEN' ? (
              <>
                <Loader2 className="animate-spin" size={14} />
                Running Audit Forests...
              </>
            ) : (
              <>
                <Sparkles size={14} />
                Generate New Report
              </>
            )}
          </button>
        </GlassCard>

      </div>

      {/* Reports Directory ledger */}
      <GlassCard className="relative z-10 shadow-xl border-t-2 border-t-primary/70">
        <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 mb-6 border-b border-border/40 pb-4">
          <div>
            <h3 className="text-xs font-bold text-text-main uppercase tracking-widest flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse-ring"></span>
              Reports Directory ledger
            </h3>
            <p className="text-[9px] text-text-muted mt-1 font-mono">Filter and lookup compiled system audits</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex items-center max-w-xs">
              <Search className="absolute left-3 text-text-muted" size={16} />
              <input 
                type="text" 
                placeholder="Search audit name..." 
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                className="input-field rounded-xl pl-9 pr-4 py-2 text-xs transition-all w-full placeholder:text-text-muted"
                id="search-reports"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <Filter className="text-text-muted" size={14} />
              <select 
                value={formatFilter}
                onChange={(e) => { setFormatFilter(e.target.value); setCurrentPage(1); }}
                className="bg-card border border-border text-text-main rounded-xl px-3 py-2 text-xs font-bold focus:outline-none focus:border-primary transition-all cursor-pointer"
              >
                <option value="ALL">All Formats</option>
                <option value="PDF">PDF Reports</option>
                <option value="CSV">CSV Logs</option>
              </select>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-text-muted border-b border-border/40 bg-background/20 uppercase tracking-widest text-[10px] font-mono font-bold">
                <th className="p-4">Report Identifier</th>
                <th className="p-4">Report Filename</th>
                <th className="p-4">Generation Date</th>
                <th className="p-4">Format</th>
                <th className="p-4">Disk Volume</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedList.length > 0 ? (
                paginatedList.map((report) => (
                  <tr key={report.id} className="border-b border-border/30 last:border-0 hover:bg-primary/5 transition-colors group">
                    <td className="p-4 font-mono text-xs font-bold text-text-main group-hover:text-primary transition-colors">{report.id}</td>
                    <td className="p-4 text-xs font-semibold text-text-main flex items-center gap-2.5">
                      <FileText size={16} className={report.type === 'PDF' ? 'text-danger' : 'text-success'} />
                      {report.name}
                    </td>
                    <td className="p-4 text-xs text-text-muted font-medium">{report.date}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold border ${
                        report.type === 'PDF' ? 'bg-danger/10 text-danger border-danger/20' : 'bg-success/10 text-success border-success/20'
                      }`}>{report.type}</span>
                    </td>
                    <td className="p-4 text-xs text-text-muted font-mono">{report.size}</td>
                    <td className="p-4">
                      <button 
                        onClick={() => {
                          if (report.type === 'PDF') {
                            downloadPDFReport(mockTransactions, report.name);
                          } else {
                            downloadCSV(mockTransactions, `${report.name}.csv`);
                          }
                          showToast(`Downloading file: ${report.name}.${report.type.toLowerCase()}`);
                        }}
                        className="text-xs font-bold text-primary hover:text-secondary hover:underline transition-all cursor-pointer bg-transparent border-0"
                      >
                        Download
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-xs text-text-muted font-semibold font-mono">
                    No reports match specified criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-between items-center mt-6 pt-4 border-t border-border/40 text-xs font-bold text-text-muted uppercase tracking-widest font-mono">
          <span>Page {currentPage} of {totalPages}</span>
          
          <div className="flex gap-2">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              className="p-2 rounded-lg bg-card border border-border hover:bg-primary/5 text-text-muted hover:text-primary disabled:opacity-50 transition-all cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              className="p-2 rounded-lg bg-card border border-border hover:bg-primary/5 text-text-muted hover:text-primary disabled:opacity-50 transition-all cursor-pointer"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </GlassCard>
    </PageTransition>
  );
};

export default Reports;
