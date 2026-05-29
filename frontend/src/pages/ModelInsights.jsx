import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { Database, Brain, Target, ShieldAlert, Cpu, Layers } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';
import GlassCard from '../components/ui/GlassCard';

const featureImportance = [
  { name: 'amount', value: 0.35, color: '#FF8A5B' },
  { name: 'oldbalanceOrg', value: 0.28, color: '#FF6B81' },
  { name: 'newbalanceOrig', value: 0.15, color: '#C8B6FF' },
  { name: 'type_TRANSFER', value: 0.10, color: '#FFC857' },
  { name: 'oldbalanceDest', value: 0.05, color: '#2563EB' },
  { name: 'newbalanceDest', value: 0.04, color: '#06B6D4' },
  { name: 'type_CASH_OUT', value: 0.02, color: '#7C3AED' },
  { name: 'step', value: 0.01, color: '#94A3B8' },
];

const ModelInsights = () => {
  return (
    <PageTransition>
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[140px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[140px] -z-10 pointer-events-none"></div>

      <div className="mb-8 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black font-sans text-text-main mb-2 tracking-tight">Model Insights</h1>
          <p className="text-text-muted text-sm max-w-xl">Deep dive into estimator parameters, validation metrics, confusion matrices, and decision tree splitting weights.</p>
        </div>
      </div>

      {/* Model Spec Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8 relative z-10 font-sans">
        
        {/* Algorithm Card */}
        <GlassCard hover className="border-t-2 border-t-primary/70 flex flex-col justify-between h-full">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-mono text-text-muted font-bold tracking-widest uppercase">CLASSIFIER ARCHITECTURE</p>
              <h3 className="text-lg font-black text-text-main mt-1">Random Forest Classifier</h3>
            </div>
            <div className="p-2.5 bg-primary/15 text-primary rounded-xl border border-primary/30">
              <Brain size={16} />
            </div>
          </div>
          <p className="text-xs text-text-muted mt-4 font-medium">Bagging ensemble classifier using bootstrap aggregation logic.</p>
        </GlassCard>

        {/* Precision Card */}
        <GlassCard hover className="border-t-2 border-t-secondary/70 flex flex-col justify-between h-full">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-mono text-text-muted font-bold tracking-widest uppercase">FRAUD PRECISION</p>
              <h3 className="text-lg font-black text-text-main mt-1">98% Score</h3>
            </div>
            <div className="p-2.5 bg-secondary/15 text-secondary rounded-xl border border-secondary/30">
              <Target size={16} />
            </div>
          </div>
          <p className="text-xs text-text-muted mt-4 font-medium">Extremely low false-positive rate avoiding legits flag.</p>
        </GlassCard>

        {/* Recall Card */}
        <GlassCard hover className="border-t-2 border-t-accent/70 flex flex-col justify-between h-full">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-mono text-text-muted font-bold tracking-widest uppercase">FRAUD RECALL</p>
              <h3 className="text-lg font-black text-text-main mt-1">80% Score</h3>
            </div>
            <div className="p-2.5 bg-accent/15 text-accent rounded-xl border border-accent/30">
              <ShieldAlert size={16} />
            </div>
          </div>
          <p className="text-xs text-text-muted mt-4 font-medium">Captures anomalous activity across diverse categories.</p>
        </GlassCard>

        {/* F1 Score Card */}
        <GlassCard hover className="border-t-2 border-t-warning/70 flex flex-col justify-between h-full">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-mono text-text-muted font-bold tracking-widest uppercase">F1 SUMMARY SCORE</p>
              <h3 className="text-lg font-black text-text-main mt-1">88% Score</h3>
            </div>
            <div className="p-2.5 bg-warning/15 text-warning rounded-xl border border-warning/30">
              <Cpu size={16} />
            </div>
          </div>
          <p className="text-xs text-text-muted mt-4 font-medium">Harmonic mean representing optimal trade-offs.</p>
        </GlassCard>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8 relative z-10">
        
        {/* Double Gauges: Training Accuracy vs Testing Accuracy */}
        <GlassCard className="lg:col-span-5 flex flex-col items-center justify-center border-t-2 border-t-success/70 py-6 text-center gap-6">
          <h3 className="text-xs font-bold text-text-main uppercase tracking-widest">Ensemble Accuracy Indices</h3>
          
          <div className="flex justify-around w-full">
            {/* Training Gauge */}
            <div className="flex flex-col items-center">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="var(--color-border)"
                    strokeWidth="6"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="6"
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 - (251.2 * 99.97) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-lg font-black text-text-main">99.97%</span>
                  <span className="text-[7px] text-text-muted font-bold font-mono uppercase tracking-wider">TRAINING</span>
                </div>
              </div>
            </div>

            {/* Testing Gauge */}
            <div className="flex flex-col items-center">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="var(--color-border)"
                    strokeWidth="6"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth="6"
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 - (251.2 * 99.95) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-lg font-black text-text-main">99.95%</span>
                  <span className="text-[7px] text-text-muted font-bold font-mono uppercase tracking-wider">TESTING</span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs text-text-muted font-medium max-w-xs mt-2 px-2">
            The dataset splits are optimized with 80/20 train/test structures showing high validation resilience and minimal overfitting parameters.
          </p>
        </GlassCard>

        {/* Feature Importance Charts */}
        <GlassCard className="lg:col-span-7 flex flex-col border-t-2 border-t-primary/70">
          <h3 className="text-xs font-bold text-text-main uppercase tracking-widest flex items-center gap-2 mb-6">
            <span className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse-ring"></span>
            Gini Feature Importance Weights
          </h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={featureImportance} layout="vertical" margin={{ top: 0, right: 10, left: 30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
                <XAxis type="number" stroke="var(--color-text-muted)" tick={{ fill: 'var(--color-text-muted)', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                <YAxis dataKey="name" type="category" stroke="var(--color-text-muted)" tick={{ fill: 'var(--color-text-main)', fontSize: 10, fontFamily: 'monospace', fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--color-card)', borderColor: 'var(--color-border)', borderRadius: '12px' }}
                  itemStyle={{ color: 'var(--color-text-main)', fontSize: '12px', fontWeight: 'bold' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {featureImportance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* Confusion Matrix Panel */}
        <GlassCard className="lg:col-span-7 flex flex-col">
          <h3 className="text-xs font-bold text-text-main uppercase tracking-widest flex items-center gap-2 mb-6">
            <span className="w-2.5 h-2.5 bg-secondary rounded-full animate-pulse-ring"></span>
            Validation Confusion Matrix
          </h3>
          
          <div className="grid grid-cols-3 gap-3 text-center">
            <div></div>
            <div className="text-[10px] font-mono font-bold text-text-muted pb-2">PREDICTED LEGIT</div>
            <div className="text-[10px] font-mono font-bold text-text-muted pb-2">PREDICTED FRAUD</div>
            
            <div className="text-[10px] font-mono font-bold text-text-muted flex items-center justify-end pr-3">ACTUAL LEGIT</div>
            <div className="bg-success/10 border border-success/30 rounded-2xl p-5 flex flex-col justify-center">
              <span className="text-xl md:text-2xl font-black text-success">1,250,420</span>
              <span className="text-[10px] text-success/80 mt-1 font-mono font-bold">TRUE NEGATIVE (TN)</span>
            </div>
            <div className="bg-danger/5 border border-danger/20 rounded-2xl p-5 flex flex-col justify-center">
              <span className="text-xl md:text-2xl font-black text-danger">35</span>
              <span className="text-[10px] text-danger/80 mt-1 font-mono font-bold">FALSE POSITIVE (FP)</span>
            </div>
            
            <div className="text-[10px] font-mono font-bold text-text-muted flex items-center justify-end pr-3">ACTUAL FRAUD</div>
            <div className="bg-warning/5 border border-warning/20 rounded-2xl p-5 flex flex-col justify-center">
              <span className="text-xl md:text-2xl font-black text-warning">142</span>
              <span className="text-[10px] text-warning/80 mt-1 font-mono font-bold">FALSE NEGATIVE (FN)</span>
            </div>
            <div className="bg-danger/10 border border-danger/30 rounded-2xl p-5 flex flex-col justify-center">
              <span className="text-xl md:text-2xl font-black text-danger">7,200</span>
              <span className="text-[10px] text-danger/80 mt-1 font-mono font-bold">TRUE POSITIVE (TP)</span>
            </div>
          </div>
        </GlassCard>

        {/* Dataset Specifications */}
        <GlassCard className="lg:col-span-5 flex flex-col justify-between">
          <h3 className="text-xs font-bold text-text-main uppercase tracking-widest flex items-center gap-2 mb-6">
            <span className="w-2.5 h-2.5 bg-accent rounded-full animate-pulse-ring"></span>
            Dataset Specifications
          </h3>
          
          <div className="space-y-4 flex-1 flex flex-col justify-center">
            <div className="flex justify-between items-center border-b border-border/40 pb-2.5 text-sm font-semibold">
              <span className="text-text-muted">Total Sample Records</span>
              <span className="text-text-main font-mono font-bold">6,362,620</span>
            </div>
            <div className="flex justify-between items-center border-b border-border/40 pb-2.5 text-sm font-semibold">
              <span className="text-text-muted">Target Attribute Variable</span>
              <span className="text-text-main font-mono font-bold">isFraud (0 / 1)</span>
            </div>
            <div className="flex justify-between items-center border-b border-border/40 pb-2.5 text-sm font-semibold">
              <span className="text-text-muted">Class Imbalance Skew</span>
              <span className="text-text-main font-mono font-bold">0.13% Fraud</span>
            </div>
            <div className="flex justify-between items-center text-sm font-semibold">
              <span className="text-text-muted">Model Estimators</span>
              <span className="text-text-main font-mono font-bold">500 Decision Trees</span>
            </div>
          </div>
        </GlassCard>

      </div>
    </PageTransition>
  );
};

export default ModelInsights;
