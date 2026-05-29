import React from 'react';
import GlassCard from './GlassCard';

const StatCard = ({ title, value, icon, trend, trendValue, color = 'primary' }) => {
  const colorMap = {
    primary: 'text-primary bg-primary/10 shadow-[0_0_15px_rgba(0,240,255,0.3)] border border-primary/40',
    success: 'text-success bg-success/10 shadow-[0_0_15px_rgba(0,255,157,0.3)] border border-success/40',
    warning: 'text-warning bg-warning/10 shadow-[0_0_15px_rgba(255,183,3,0.3)] border border-warning/40',
    danger: 'text-danger bg-danger/10 shadow-[0_0_15px_rgba(255,0,60,0.3)] border border-danger/40',
    accent: 'text-accent bg-accent/10 shadow-[0_0_15px_rgba(138,43,226,0.3)] border border-accent/40'
  };

  const textMap = {
    primary: 'text-primary',
    success: 'text-success',
    warning: 'text-warning',
    danger: 'text-danger',
    accent: 'text-accent'
  };

  return (
    <GlassCard hover useChip className="flex flex-col relative overflow-hidden group">
      {/* Decorative tech lines */}
      <div className="absolute top-0 right-10 w-20 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
      <div className="absolute bottom-0 left-10 w-20 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
      
      <div className="flex justify-between items-start mb-6">
        <div>
          <p className="text-text-muted text-xs font-mono uppercase tracking-widest mb-2 opacity-80 group-hover:text-text-main transition-colors">{title}</p>
          <h3 className={`text-3xl font-bold font-sans tracking-tight text-text-main drop-shadow-[0_0_8px_rgba(0,0,0,0.1)] dark:drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]`}>
            {value}
          </h3>
        </div>
        <div className={`p-3 rounded-xl ${colorMap[color]} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
          {icon}
        </div>
      </div>
      
      {trend && (
        <div className="mt-auto pt-4 flex items-center text-xs font-mono border-t border-border relative">
          {/* Neon accent on border */}
          <div className="absolute top-0 left-0 w-1/4 h-px bg-gradient-to-r from-primary to-transparent"></div>
          
          <span className={`font-bold ${trend === 'up' ? 'text-success drop-shadow-[0_0_5px_var(--color-success)]' : 'text-danger drop-shadow-[0_0_5px_var(--color-danger)]'} flex items-center mr-3`}>
            {trend === 'up' ? '▲' : '▼'} {Math.abs(trendValue)}%
          </span>
          <span className="text-text-muted uppercase tracking-wider">vs cycle</span>
        </div>
      )}
    </GlassCard>
  );
};

export default StatCard;
