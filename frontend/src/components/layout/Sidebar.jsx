import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Search, 
  ShieldAlert, 
  BarChart3, 
  History, 
  Map, 
  Settings, 
  LogOut,
  Shield
} from 'lucide-react';
import { useTheme } from '../../context/ThemeProvider';

const Sidebar = ({ isCollapsed, toggleSidebar }) => {
  const navigate = useNavigate();
  const { theme } = useTheme();

  // Mock badge count for active fraud alerts
  const alertCount = 143;

  const navItems = [
    { path: '/dashboard', name: 'Dashboard', icon: <LayoutDashboard size={20} />, end: true },
    { path: '/dashboard/predict', name: 'Analyze Transaction', icon: <Search size={20} /> },
    { path: '/dashboard/alerts', name: 'Fraud Alerts', icon: <ShieldAlert size={20} />, badge: alertCount },
    { path: '/dashboard/analytics', name: 'Analytics', icon: <BarChart3 size={20} /> },
    { path: '/dashboard/history', name: 'Transaction History', icon: <History size={20} /> },
    { path: '/dashboard/map', name: 'Risk Map', icon: <Map size={20} /> },
    { path: '/settings', name: 'Settings', icon: <Settings size={20} /> },
  ];

  return (
    <motion.div 
      animate={{ 
        width: isCollapsed ? '64px' : '240px',
      }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      style={{ backgroundColor: 'var(--bg-sidebar)', borderRight: '1px solid var(--border)' }}
      className="h-screen flex flex-col justify-between flex-shrink-0 z-40 transition-colors duration-300 relative"
    >
      {/* Sidebar Header / Brand */}
      <div>
        <div 
          onClick={() => navigate('/dashboard')}
          className="flex items-center h-[60px] px-4 border-b border-border/40 cursor-pointer overflow-hidden transition-all"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="flex items-center gap-3">
            <Shield 
              size={24} 
              className="flex-shrink-0 transition-colors duration-300"
              style={{ color: 'var(--accent-primary)' }}
            />
            {!isCollapsed && (
              <span 
                className="font-bold text-lg tracking-tight select-none font-sans"
                style={{ color: 'var(--text-primary)' }}
              >
                Fraud<span style={{ color: 'var(--accent-primary)' }}>Guard</span>
              </span>
            )}
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-3 space-y-1 mt-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) => 
                `group flex items-center justify-between p-2.5 rounded-xl transition-all duration-200 relative overflow-hidden select-none ${
                  isActive 
                    ? 'font-bold' 
                    : 'text-text-secondary hover:text-text-primary'
                }`
              }
              style={({ isActive }) => ({
                color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                background: isActive ? 'var(--accent-glow)' : 'transparent',
                borderLeft: isActive ? '3px solid var(--accent-primary)' : '3px solid transparent',
                borderRadius: isActive ? '0 10px 10px 0' : '10px'
              })}
              title={isCollapsed ? item.name : ""}
            >
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
                  {item.icon}
                </div>
                {!isCollapsed && (
                  <span className="whitespace-nowrap tracking-wide text-[14px] font-medium font-sans">
                    {item.name}
                  </span>
                )}
              </div>

              {/* Badges */}
              {item.badge && !isCollapsed && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-600 text-white animate-pulse">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom Profile Section */}
      <div 
        className="p-3 border-t overflow-hidden transition-colors"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 overflow-hidden">
            {/* Avatar circle */}
            <div 
              className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white flex-shrink-0 select-none"
              style={{ background: 'var(--accent-gradient)' }}
            >
              JD
            </div>
            {!isCollapsed && (
              <div className="flex flex-col overflow-hidden min-w-0">
                <span className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                  John Doe
                </span>
                <span className="text-[10px] font-medium tracking-wide uppercase" style={{ color: 'var(--text-muted)' }}>
                  Fraud Analyst
                </span>
              </div>
            )}
          </div>
          
          {!isCollapsed && (
            <button 
              onClick={() => navigate('/')}
              className="p-1.5 rounded-lg hover:bg-red-500/10 text-text-muted hover:text-red-500 transition-colors"
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;
