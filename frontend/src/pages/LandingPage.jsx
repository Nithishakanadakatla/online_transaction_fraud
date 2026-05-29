import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight, Activity, Eye, Zap, Lock, Database, Award, CheckCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeProvider';

const LandingPage = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-mesh relative overflow-hidden transition-colors duration-500 font-sans select-none">
      {/* Background Aurora Blobs */}
      <div className="aurora-container">
        <div className="aurora-blob aurora-1"></div>
        <div className="aurora-blob aurora-2"></div>
        <div className="aurora-blob aurora-3"></div>
      </div>

      {/* Floating Header */}
      <header className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between relative z-50">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center shadow-lg shadow-primary/5">
            <ShieldCheck className="text-primary flex-shrink-0" size={26} />
          </div>
          <span className="font-bold text-2xl text-text-main tracking-tight font-sans">
Online<span className="text-secondary font-medium">.fraud</span>
          </span>
        </div>

        <div className="flex items-center gap-6">
          {/* Theme Toggle in Header */}
          <button 
            onClick={toggleTheme}
            className="px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-full bg-card hover:bg-primary/5 border border-border text-text-muted hover:text-primary transition-all duration-300 shadow-sm"
          >
{theme === 'dark' ? '🌃 Dark Mode' : '☀️ Light Mode'}
          </button>
          
          <button 
            onClick={() => navigate('/dashboard')}
            className="px-6 py-2.5 text-sm font-bold rounded-full bg-gradient-to-r from-primary to-secondary text-white hover:shadow-[0_0_20px_var(--color-primary)] transition-all duration-300 hover:scale-105 active:scale-95"
            id="btn-nav-dashboard"
          >
ONLINE FRAUD DETECTION SYSTEM
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pt-12 pb-24 relative z-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6"
            >
              <Zap size={14} className="animate-pulse" />
              Machine Learning Ensemble Random Forest v4.2
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-5xl md:text-7xl font-black tracking-tight text-text-main leading-[1.08] mb-6 font-sans"
            >
              Detect Fraud <br />
              <span className="text-gradient">Before It Happens</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-text-muted text-lg md:text-xl font-medium max-w-xl mb-10 leading-relaxed"
            >
              Online Payment Fraud Detection System. Identify suspicious behaviors, reduce false positives, and secure your financial ledger instantly.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <button 
                onClick={() => navigate('/dashboard')}
                className="px-8 py-4 font-bold text-white rounded-2xl bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] hover:bg-right hover:shadow-[0_0_30px_var(--color-primary)] transition-all duration-300 flex items-center justify-center gap-3 text-base shadow-lg group hover:scale-105 active:scale-95 cursor-pointer"
                id="btn-get-started"
              >
                Get Started
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => navigate('/dashboard/analytics')}
                className="px-8 py-4 font-bold text-text-main rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 flex items-center justify-center gap-3 text-base hover:bg-primary/5 hover:scale-105 active:scale-95 cursor-pointer"
                id="btn-view-analytics"
              >
                <Eye size={20} className="text-secondary" />
                View Analytics
              </button>
            </motion.div>
          </div>

          {/* Interactive Graphic / Holographic elements */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[480px]">
            {/* Visual glow backdrop */}
            <div className="absolute w-[360px] h-[360px] bg-secondary/15 rounded-full blur-[100px] pointer-events-none animate-pulse-ring"></div>
            
            {/* Main Holographic visual card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1, type: "spring", stiffness: 70 }}
              className="w-full max-w-[400px] glass-card p-6 border-t-2 border-t-primary/60 shadow-2xl relative z-10 scan-overlay"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-[10px] font-mono font-bold tracking-widest text-primary uppercase">AEGIS SHIELD LIVEFEED</span>
                <span className="w-2.5 h-2.5 rounded-full bg-success animate-ping shadow-[0_0_8px_var(--color-success)]"></span>
              </div>

              {/* Floating Holographic Cards */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-background/50 border border-border flex items-center justify-between hover:bg-primary/5 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-success/15 text-success flex items-center justify-center border border-success/30">
                      <Lock size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-text-main">Transfer Approved</h4>
                      <p className="text-[11px] text-text-muted font-mono">0x2A...9F • ₹4,25,000</p>
                    </div>
                  </div>
                  <span className="text-xs font-black text-success">+99.9% Safe</span>
                </div>

                <div className="p-4 rounded-xl bg-background/50 border border-border/80 flex items-center justify-between hover:bg-danger/5 transition-all relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-danger/5 to-transparent pointer-events-none"></div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-danger/15 text-danger flex items-center justify-center border border-danger/30 animate-pulse">
                      <Activity size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-text-main">Anomaly Flagged</h4>
                      <p className="text-[11px] text-text-muted font-mono">0x7B...1A • ₹18,40,000</p>
                    </div>
                  </div>
<span className="text-xs font-black text-danger">96.8% Fraud</span>
                </div>

                <div className="p-4 rounded-xl bg-background/50 border border-border flex items-center justify-between hover:bg-accent/5 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent/15 text-accent flex items-center justify-center border border-accent/30">
                      <Database size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-text-main">Decision Forests Sync</h4>
                      <p className="text-[11px] text-text-muted font-mono">Trees: 500 • Split: Gini</p>
                    </div>
                  </div>
                  <span className="text-xs font-black text-accent">Active</span>
                </div>
              </div>

              {/* Sparkline visualization */}
              <div className="mt-8 pt-6 border-t border-border flex flex-col justify-between items-center gap-3">
                <div className="flex justify-between w-full text-xs font-bold text-text-muted">
FRAUD DETECTION RATE
                  <span className="text-primary font-mono font-bold">144 anomalies/sec</span>
                </div>
                <div className="w-full h-8 flex items-end gap-1.5 px-2">
                  {[40, 25, 45, 60, 30, 80, 95, 35, 55, 75, 40, 60, 85, 20, 50, 90].map((h, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ height: 0 }} 
                      animate={{ height: `${h}%` }} 
                      transition={{ delay: i * 0.03, duration: 0.5 }} 
                      className={`flex-1 rounded-sm ${h > 75 ? 'bg-danger/80' : h > 50 ? 'bg-primary/80' : 'bg-success/80'}`}
                    ></motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Small floating widgets around cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 p-4 rounded-xl glass-card border border-border shadow-xl z-20 flex items-center gap-3"
            >
              <div className="p-2 rounded-lg bg-primary/20 text-primary">
                <Award size={18} />
              </div>
              <div>
                <p className="text-[10px] text-text-muted font-bold font-mono">ACCURACY</p>
                <p className="text-sm font-black text-text-main">99.97% Score</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -right-6 p-4 rounded-xl glass-card border border-border shadow-xl z-20 flex items-center gap-3"
            >
              <div className="p-2 rounded-lg bg-success/20 text-success">
                <CheckCircle size={18} />
              </div>
              <div>
                <p className="text-[10px] text-text-muted font-bold font-mono">BLOCKED VALUE</p>
                <p className="text-sm font-black text-text-main">₹48.2 Lakhs</p>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Statistics Section */}
      <section className="border-t border-border relative z-40 bg-card/10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-4">
            <h3 className="text-4xl md:text-5xl font-black text-primary font-mono mb-2">₹1.2Cr+</h3>
            <p className="text-xs text-text-muted font-bold uppercase tracking-wider mb-2">Fraud Blocked Value</p>
            <p className="text-sm text-text-muted max-w-xs font-medium">Secured transactions that otherwise could have resulted in chargebacks.</p>
          </div>

          <div className="flex flex-col items-center text-center p-4 border-y md:border-y-0 md:border-x border-border">
            <h3 className="text-4xl md:text-5xl font-black text-secondary font-mono mb-2">6.3 Million</h3>
            <p className="text-xs text-text-muted font-bold uppercase tracking-wider mb-2">Transactions Analyzed</p>
            <p className="text-sm text-text-muted max-w-xs font-medium">Real-time inference running with milliseconds of latency at scale.</p>
          </div>

          <div className="flex flex-col items-center text-center p-4">
            <h3 className="text-4xl md:text-5xl font-black text-success font-mono mb-2">99.97%</h3>
            <p className="text-xs text-text-muted font-bold uppercase tracking-wider mb-2">Detection Accuracy</p>
            <p className="text-sm text-text-muted max-w-xs font-medium">Low false-positive rate optimized via bagging ensemble logic.</p>
          </div>
        </div>
      </section>

      {/* Tech Spec Badges */}
      <footer className="py-8 text-center text-xs text-text-muted font-mono tracking-wider border-t border-border/50 relative z-40">
© 2026 Online Fraud Detection System. Powered by React, Vite, Tailwind CSS, & Random Forest ML architectures.
      </footer>
    </div>
  );
};

export default LandingPage;
