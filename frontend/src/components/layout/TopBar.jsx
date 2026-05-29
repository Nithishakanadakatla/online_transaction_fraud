import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bell, Search, User, Settings, Menu, Sun, Moon, LogOut } from 'lucide-react';
import { useTheme } from '../../context/ThemeProvider';

const TopBar = ({ toggleSidebar }) => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  // Dynamic Page Title
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/dashboard') return 'Dashboard';
    if (path === '/dashboard/predict') return 'Analyze Transaction';
    if (path === '/dashboard/alerts') return 'Fraud Alerts';
    if (path === '/dashboard/analytics') return 'Analytics';
    if (path === '/dashboard/history') return 'Transaction History';
    if (path === '/dashboard/map') return 'Risk Map';
    if (path.startsWith('/settings')) return 'Settings';
    return 'Overview';
  };

  // Keyboard shortcut Ctrl+K focus
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header 
      className="h-[60px] flex items-center justify-between px-6 sticky top-0 z-30 transition-all duration-300 w-full"
      style={{ 
        backgroundColor: 'var(--bg-base)', 
        borderBottom: '1px solid var(--border)',
        backdropFilter: 'blur(12px)'
      }}
    >
      {/* Left title and menu */}
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={toggleSidebar}
          className="p-1.5 rounded-lg hover:bg-border text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
        >
          <Menu size={20} />
        </button>
        <span className="font-bold text-lg select-none tracking-tight font-sans" style={{ color: 'var(--text-primary)' }}>
          {getPageTitle()}
        </span>
      </div>

      {/* Center Search Bar */}
      <div className="flex-1 max-w-md mx-4 hidden md:block">
        <div className="relative flex items-center w-full">
          <Search className="absolute left-3 text-text-muted" size={16} />
          <input 
            ref={searchInputRef}
            type="text" 
            placeholder="Search transactions, alerts, reports..." 
            className="w-full premium-input pl-9 pr-12 py-1.5 text-xs font-sans placeholder:text-text-muted"
          />
          <div className="absolute right-3 px-1.5 py-0.5 rounded text-[9px] font-bold text-text-muted font-mono border border-border/80 bg-bg-surface select-none">
            Ctrl+K
          </div>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Theme toggle pill */}
        <button 
          onClick={toggleTheme}
          className="relative w-12 h-6 rounded-full flex items-center p-0.5 transition-colors cursor-pointer"
          style={{ backgroundColor: 'var(--border)', border: '1px solid var(--border)' }}
          title="Toggle Theme"
        >
          <div 
            className="w-4 h-4 rounded-full flex items-center justify-center transition-transform duration-300 ease-in-out bg-white shadow-sm"
            style={{ 
              transform: theme === 'dark' ? 'translateX(24px)' : 'translateX(0px)',
              background: 'var(--bg-surface)'
            }}
          >
            {theme === 'dark' ? (
              <Moon size={10} style={{ color: 'var(--accent-primary)' }} />
            ) : (
              <Sun size={10} style={{ color: 'var(--accent-primary)' }} />
            )}
          </div>
        </button>

        {/* Notification bell with badge count */}
        <button 
          className="relative p-1.5 rounded-lg hover:bg-border text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
          title="Notifications"
        >
          <Bell size={18} />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white select-none animate-pulse"></span>
        </button>

        {/* User avatar with dropdown */}
        <div className="relative" ref={dropdownRef}>
          <div 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white cursor-pointer select-none ring-2 ring-transparent hover:ring-accent-primary transition-all"
            style={{ background: 'var(--accent-gradient)' }}
          >
            JD
          </div>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div 
              style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
              className="absolute right-0 mt-2 w-48 rounded-xl shadow-xl py-1 z-50 overflow-hidden font-sans border"
            >
              <div 
                className="px-4 py-2 border-b border-border/40 text-xs font-semibold text-text-muted uppercase tracking-wider"
                style={{ borderColor: 'var(--border)' }}
              >
                John Doe
              </div>
              <button 
                onClick={() => { setDropdownOpen(false); navigate('/settings'); }}
                className="w-full text-left px-4 py-2 text-xs flex items-center gap-2 hover:bg-black/10 transition-colors"
                style={{ color: 'var(--text-primary)' }}
              >
                <User size={14} /> Profile
              </button>
              <button 
                onClick={() => { setDropdownOpen(false); navigate('/settings'); }}
                className="w-full text-left px-4 py-2 text-xs flex items-center gap-2 hover:bg-black/10 transition-colors"
                style={{ color: 'var(--text-primary)' }}
              >
                <Settings size={14} /> Settings
              </button>
              <button 
                onClick={() => { setDropdownOpen(false); navigate('/'); }}
                className="w-full text-left px-4 py-2 text-xs flex items-center gap-2 text-red-500 hover:bg-red-500/10 transition-colors border-t border-border/40"
                style={{ borderColor: 'var(--border)' }}
              >
                <LogOut size={14} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopBar;
