import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { 
  User, 
  Shield, 
  Bell, 
  Key, 
  CheckCircle, 
  RefreshCw, 
  AlertTriangle, 
  HelpCircle, 
  Eye, 
  EyeOff,
  Upload,
  Lock,
  Smartphone,
  Laptop,
  Globe,
  Trash2,
  Copy,
  Plus,
  Sliders
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeProvider';
import PageTransition from '../components/ui/PageTransition';

// FIX 2B — React Error Boundary for Settings sections
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error in Settings section:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 text-center border border-dashed border-red-500/30 rounded-2xl bg-red-500/5 my-6">
          <p className="text-sm font-bold text-red-500">This section failed to load. Please refresh.</p>
        </div>
      );
    }

    return this.props.children;
  }
}

const Settings = () => {
  const { theme, themeClass, setTheme, systemSync, setSystemSync } = useTheme();
  const { section } = useParams();

  // FIX 2C — Default active section
  const [activeSection, setActiveSection] = useState('appearance');

  // FIX 2D — Theme toggle initialization
  const [currentTheme, setCurrentTheme] = useState(
    localStorage.getItem('theme') || 'dark'
  );

  // Sync route param with active section
  useEffect(() => {
    if (section && ['appearance', 'notifications', 'account', 'security', 'api_keys'].includes(section)) {
      setActiveSection(section);
    }
  }, [section]);

  // Sync currentTheme with global context theme swaps
  useEffect(() => {
    setCurrentTheme(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  const [toast, setToast] = useState(null);
  
  // Settings State variables
  const [fontSize, setFontSize] = useState('medium'); // small | medium | large
  const [compactMode, setCompactMode] = useState(false);
  const [language, setLanguage] = useState('English');
  
  const [notificationConfig, setNotificationConfig] = useState({
    newFraud: true,
    dailySummary: true,
    weeklyReport: false,
    thresholdAlert: true
  });

  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@fraudguard.ai',
    phone: '+91 98765 43210'
  });

  const [pwFormOpen, setPwFormOpen] = useState(false);
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });

  const [apiKeys, setApiKeys] = useState([
    { id: 'key_1', name: 'Production Feed Key', value: 'fg_live_7c3aed06b6d42563eb11', show: false, created: '2026-03-10' },
    { id: 'key_2', name: 'Sandbox Tester Key', value: 'fg_test_1b2e88a329d4455cb321', show: false, created: '2026-05-24' }
  ]);

  const [sessions, setSessions] = useState([
    { id: 'sess_1', device: 'Apple iPhone 15', location: 'Mumbai, India', active: 'Active Now', current: true },
    { id: 'sess_2', device: 'Windows Desktop Chrome', location: 'Delhi NCR, India', active: '3 hours ago', current: false }
  ]);

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleProfileBlur = (field, val) => {
    setProfile(prev => ({ ...prev, [field]: val }));
    triggerToast(`Profile field: ${field} updated successfully.`);
  };

  const handleNotificationToggle = (key) => {
    setNotificationConfig(prev => ({ ...prev, [key]: !prev[key] }));
    triggerToast("Notification settings synced.");
  };

  const generateApiKey = () => {
    const randomHex = Array.from({ length: 20 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    const newKey = {
      id: `key_${apiKeys.length + 1}`,
      name: 'Newly Generated Key',
      value: `fg_live_${randomHex}`,
      show: false,
      created: new Date().toISOString().slice(0, 10)
    };
    setApiKeys([...apiKeys, newKey]);
    triggerToast("Created new authentication API key.");
  };

  const toggleShowKey = (id) => {
    setApiKeys(prev => prev.map(k => k.id === id ? { ...k, show: !k.show } : k));
  };

  const revokeKey = (id) => {
    setApiKeys(prev => prev.filter(k => k.id !== id));
    triggerToast("API Key revoked successfully.");
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    triggerToast("Copied key value to clipboard.");
  };

  // FIX 2F — Dark Mode Content Colors Helper
  const isDark = theme === 'dark';
  const labelColor = isDark ? '#8B99B5' : 'var(--text-muted)';
  const descColor = isDark ? '#8B99B5' : 'var(--text-muted)';
  const titleColor = isDark ? '#F0F4FF' : 'var(--text-primary)';
  const panelBg = isDark ? '#0D1117' : 'var(--bg-surface)';
  const panelBorder = isDark ? '1px solid rgba(255,255,255,0.07)' : '1px solid var(--border)';

  // FIX 2G — Toggle switches styling generator in dark mode
  const getToggleStyles = (isOn) => {
    if (isDark) {
      return {
        track: {
          backgroundColor: isOn ? '#00D4FF' : '#2D3748',
        },
        thumb: {
          backgroundColor: '#FFFFFF',
          transform: isOn ? 'translateX(20px)' : 'translateX(0px)',
        },
        label: {
          color: '#C8D3E8',
        },
        desc: {
          color: '#8B99B5',
        }
      };
    } else {
      return {
        track: {
          backgroundColor: isOn ? 'var(--accent-primary)' : 'var(--border)',
        },
        thumb: {
          backgroundColor: '#FFFFFF',
          transform: isOn ? 'translateX(20px)' : 'translateX(0px)',
        },
        label: {
          color: 'var(--text-primary)',
        },
        desc: {
          color: 'var(--text-muted)',
        }
      };
    }
  };

  return (
    <PageTransition>
      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: -40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 right-6 z-50 premium-card bg-card/90 shadow-2xl p-4 flex items-center gap-3 max-w-sm"
          >
            <CheckCircle className="text-success flex-shrink-0" size={20} />
            <span className="text-xs font-semibold text-text-primary">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">
        
        {/* Left Settings Sidebar Nav Menu (Col 3) — FIX 2E */}
        <div 
          className="lg:col-span-3 space-y-2 p-3 rounded-2xl"
          style={isDark ? { backgroundColor: '#0D1117' } : {}}
        >
          {[
            { id: 'appearance', label: 'Appearance', icon: <Sliders size={16} /> },
            { id: 'notifications', label: 'Notifications', icon: <Bell size={16} /> },
            { id: 'account', label: 'Account Settings', icon: <User size={16} /> },
            { id: 'security', label: 'Security & Sessions', icon: <Lock size={16} /> },
            { id: 'api_keys', label: 'API Integrations', icon: <Key size={16} /> }
          ].map((tab) => {
            const isActive = activeSection === tab.id;
            
            // Build dynamic left nav item styles
            let btnStyle = {};
            if (isDark) {
              btnStyle = {
                backgroundColor: isActive ? 'rgba(0, 212, 255, 0.08)' : 'transparent',
                color: isActive ? '#F0F4FF' : '#8B99B5',
                borderLeft: isActive ? '3px solid #00D4FF' : '3px solid transparent',
                borderRight: 'none',
                borderTop: 'none',
                borderBottom: 'none',
                borderRadius: isActive ? '0 12px 12px 0' : '12px',
              };
            } else {
              btnStyle = {
                borderColor: isActive ? 'var(--accent-primary)' : 'transparent',
                backgroundColor: isActive ? 'var(--accent-glow)' : 'var(--bg-surface)',
                color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                borderRadius: '12px',
              };
            }
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id)}
                className={`settings-nav-item w-full flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all border text-left cursor-pointer ${isActive ? 'active' : ''}`}
                style={btnStyle}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Right Settings Content Panel (Col 9) — FIX 2F */}
        <div className="lg:col-span-9">
          <div 
            className="premium-card p-6" 
            style={{ 
              backgroundColor: panelBg, 
              border: panelBorder 
            }}
          >
            {/* Wrap tabs inside error boundary guard */}
            <ErrorBoundary key={activeSection}>
              
              {/* T1: APPEARANCE SECTION */}
              {activeSection === 'appearance' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold tracking-tight" style={{ color: titleColor }}>Theme & Appearance</h2>
                    <p className="text-xs mt-0.5 font-medium" style={{ color: descColor }}>Customize the platform interface look, font sizing, and scaling density.</p>
                  </div>

                  <hr style={{ borderColor: 'var(--border)' }} />

                  {/* Theme Selector cards — FIX 2D */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Card 1: Dark mode */}
                    <div 
                      onClick={() => { 
                        if (!systemSync) {
                          setTheme('dark');
                          setCurrentTheme('dark');
                          localStorage.setItem('theme', 'dark');
                        } 
                      }}
                      className="premium-card p-4 cursor-pointer relative overflow-hidden transition-all border-2"
                      style={{ 
                        borderColor: !systemSync && currentTheme === 'dark' ? 'var(--accent-primary)' : 'var(--border)',
                        backgroundColor: 'var(--bg-elevated)',
                        opacity: systemSync ? 0.6 : 1
                      }}
                    >
                      {/* Small mockup representation */}
                      <div className="h-24 rounded-lg bg-[#080C18] border border-white/5 p-2 flex flex-col justify-between mb-4">
                        <div className="h-3 w-16 bg-[#00D4FF]/25 rounded"></div>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="h-6 bg-[#0D1117] rounded"></div>
                          <div className="h-6 bg-[#0D1117] rounded"></div>
                          <div className="h-6 bg-[#0D1117] rounded"></div>
                        </div>
                      </div>
                      <h4 className="text-xs font-bold" style={{ color: titleColor }}>Dark Mode</h4>
                      <p className="text-[10px] mt-0.5 font-medium" style={{ color: descColor }}>High-contrast cybersecurity interface</p>
                      
                      {!systemSync && currentTheme === 'dark' && (
                        <span className="absolute top-3 right-3 w-4 h-4 rounded-full bg-accent-primary text-white flex items-center justify-center text-[9px] font-bold" style={{ backgroundColor: 'var(--accent-primary)' }}>✓</span>
                      )}
                    </div>

                    {/* Card 2: Light Sunset mode */}
                    <div 
                      onClick={() => { 
                        if (!systemSync) {
                          setTheme('light');
                          setCurrentTheme('light');
                          localStorage.setItem('theme', 'light');
                        } 
                      }}
                      className="premium-card p-4 cursor-pointer relative overflow-hidden transition-all border-2"
                      style={{ 
                        borderColor: !systemSync && currentTheme === 'light' ? 'var(--accent-primary)' : 'var(--border)',
                        backgroundColor: 'var(--bg-elevated)',
                        opacity: systemSync ? 0.6 : 1
                      }}
                    >
                      {/* Small mockup representation */}
                      <div className="h-24 rounded-lg bg-[#FFF7F0] border border-black/5 p-2 flex flex-col justify-between mb-4">
                        <div className="h-3 w-16 bg-[#E05C20]/25 rounded"></div>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="h-6 bg-white rounded border border-orange-500/10"></div>
                          <div className="h-6 bg-white rounded border border-orange-500/10"></div>
                          <div className="h-6 bg-white rounded border border-orange-500/10"></div>
                        </div>
                      </div>
                      <h4 className="text-xs font-bold" style={{ color: titleColor }}>Sunset Light</h4>
                      <p className="text-[10px] mt-0.5 font-medium" style={{ color: descColor }}>Warm professional palette</p>

                      {!systemSync && currentTheme === 'light' && (
                        <span className="absolute top-3 right-3 w-4 h-4 rounded-full bg-accent-primary text-white flex items-center justify-center text-[9px] font-bold" style={{ backgroundColor: 'var(--accent-primary)' }}>✓</span>
                      )}
                    </div>
                  </div>

                  {/* System synchronization toggle — FIX 2G */}
                  {(() => {
                    const syncToggle = getToggleStyles(systemSync);
                    return (
                      <div className="flex justify-between items-center p-3.5 rounded-xl border bg-black/5 dark:bg-white/5" style={{ borderColor: 'var(--border)' }}>
                        <div>
                          <h4 className="text-xs font-bold" style={syncToggle.label}>Sync with system preference (auto)</h4>
                          <p className="text-[10px] font-medium mt-0.5" style={syncToggle.desc}>Dynamically match the system OS dark/light visual parameters.</p>
                        </div>
                        <button
                          onClick={() => setSystemSync(!systemSync)}
                          className="w-11 h-6 rounded-full flex items-center p-0.5 transition-colors duration-200 cursor-pointer"
                          style={syncToggle.track}
                        >
                          <div className="w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform duration-200" style={syncToggle.thumb}></div>
                        </button>
                      </div>
                    );
                  })()}

                  {/* Font Size Selector slider */}
                  <div className="space-y-2 py-2">
                    <div className="flex justify-between items-center text-xs font-bold">
                      <span style={{ color: labelColor }}>Interface Font Size Scaling</span>
                      <span style={{ color: 'var(--accent-primary)' }} className="uppercase font-mono">{fontSize}</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold px-1.5 select-none" style={{ color: descColor }}>
                      <span>SMALL</span>
                      <span>MEDIUM</span>
                      <span>LARGE</span>
                    </div>
                    <input 
                      type="range"
                      min="1"
                      max="3"
                      step="1"
                      value={fontSize === 'small' ? 1 : fontSize === 'medium' ? 2 : 3}
                      onChange={(e) => {
                        const idx = Number(e.target.value);
                        const size = idx === 1 ? 'small' : idx === 2 ? 'medium' : 'large';
                        setFontSize(size);
                        triggerToast(`Font size scaling updated to ${size}.`);
                      }}
                      className="w-full h-1.5 rounded-full accent-accent-primary bg-border appearance-none cursor-pointer"
                      style={{ accentColor: 'var(--accent-primary)' }}
                    />
                  </div>

                  {/* Compact Display Toggle — FIX 2G */}
                  {(() => {
                    const compactToggle = getToggleStyles(compactMode);
                    return (
                      <div className="flex justify-between items-center p-3.5 rounded-xl border bg-black/5 dark:bg-white/5" style={{ borderColor: 'var(--border)' }}>
                        <div>
                          <h4 className="text-xs font-bold" style={compactToggle.label}>Compact Display Mode</h4>
                          <p className="text-[10px] font-medium mt-0.5" style={compactToggle.desc}>Reduce padding spaces for data-dense telemetry view.</p>
                        </div>
                        <button
                          onClick={() => { setCompactMode(!compactMode); triggerToast(`Compact layout ${!compactMode ? 'activated' : 'deactivated'}.`); }}
                          className="w-11 h-6 rounded-full flex items-center p-0.5 transition-colors duration-200 cursor-pointer"
                          style={compactToggle.track}
                        >
                          <div className="w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform duration-200" style={compactToggle.thumb}></div>
                        </button>
                      </div>
                    );
                  })()}

                  {/* Language Dropdown */}
                  <div className="flex flex-col space-y-1 text-left max-w-xs">
                    <label className="text-[10px] font-bold uppercase tracking-wider" style={{ color: labelColor }}>
                      System Language
                    </label>
                    <select
                      value={language}
                      onChange={(e) => { setLanguage(e.target.value); triggerToast(`Language changed to ${e.target.value}.`); }}
                      className="premium-input text-xs font-semibold cursor-pointer"
                    >
                      <option value="English">English (US)</option>
                      <option value="Hindi">Hindi (INR)</option>
                      <option value="Spanish">Spanish (ES)</option>
                      <option value="French">French (FR)</option>
                      <option value="German">German (DE)</option>
                    </select>
                  </div>

                </div>
              )}

              {/* T2: NOTIFICATIONS SECTION */}
              {activeSection === 'notifications' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold tracking-tight" style={{ color: titleColor }}>ML Notifications</h2>
                    <p className="text-xs mt-0.5 font-medium" style={{ color: descColor }}>Select which classification events trigger notifications.</p>
                  </div>

                  <hr style={{ borderColor: 'var(--border)' }} />

                  <div className="space-y-4">
                    {/* Row 1 — FIX 2G */}
                    {(() => {
                      const t1 = getToggleStyles(notificationConfig.newFraud);
                      return (
                        <div className="flex justify-between items-center p-3.5 rounded-xl border bg-black/5 dark:bg-white/5" style={{ borderColor: 'var(--border)' }}>
                          <div>
                            <h4 className="text-xs font-bold" style={t1.label}>New fraud detected (push)</h4>
                            <p className="text-[10px] font-medium mt-0.5" style={t1.desc}>Instant notification when risk exceeds set thresholds.</p>
                          </div>
                          <button
                            onClick={() => handleNotificationToggle('newFraud')}
                            className="w-11 h-6 rounded-full flex items-center p-0.5 transition-colors duration-200 cursor-pointer"
                            style={t1.track}
                          >
                            <div className="w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform duration-200" style={t1.thumb}></div>
                          </button>
                        </div>
                      );
                    })()}

                    {/* Row 2 — FIX 2G */}
                    {(() => {
                      const t2 = getToggleStyles(notificationConfig.dailySummary);
                      return (
                        <div className="flex justify-between items-center p-3.5 rounded-xl border bg-black/5 dark:bg-white/5" style={{ borderColor: 'var(--border)' }}>
                          <div>
                            <h4 className="text-xs font-bold" style={t2.label}>Daily summary email</h4>
                            <p className="text-[10px] font-medium mt-0.5" style={t2.desc}>Daily audit digest of resolved anomalies.</p>
                          </div>
                          <button
                            onClick={() => handleNotificationToggle('dailySummary')}
                            className="w-11 h-6 rounded-full flex items-center p-0.5 transition-colors duration-200 cursor-pointer"
                            style={t2.track}
                          >
                            <div className="w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform duration-200" style={t2.thumb}></div>
                          </button>
                        </div>
                      );
                    })()}

                    {/* Row 3 — FIX 2G */}
                    {(() => {
                      const t3 = getToggleStyles(notificationConfig.weeklyReport);
                      return (
                        <div className="flex justify-between items-center p-3.5 rounded-xl border bg-black/5 dark:bg-white/5" style={{ borderColor: 'var(--border)' }}>
                          <div>
                            <h4 className="text-xs font-bold" style={t3.label}>Weekly analytics report</h4>
                            <p className="text-[10px] font-medium mt-0.5" style={t3.desc}>Detailed precision-recall F1 compliance scores.</p>
                          </div>
                          <button
                            onClick={() => handleNotificationToggle('weeklyReport')}
                            className="w-11 h-6 rounded-full flex items-center p-0.5 transition-colors duration-200 cursor-pointer"
                            style={t3.track}
                          >
                            <div className="w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform duration-200" style={t3.thumb}></div>
                          </button>
                        </div>
                      );
                    })()}

                    {/* Row 4 — FIX 2G */}
                    {(() => {
                      const t4 = getToggleStyles(notificationConfig.thresholdAlert);
                      return (
                        <div className="flex justify-between items-center p-3.5 rounded-xl border bg-black/5 dark:bg-white/5" style={{ borderColor: 'var(--border)' }}>
                          <div>
                            <h4 className="text-xs font-bold" style={t4.label}>Alert threshold reached</h4>
                            <p className="text-[10px] font-medium mt-0.5" style={t4.desc}>Warning when model confidence indices drift below baseline (e.g. &lt;95%).</p>
                          </div>
                          <button
                            onClick={() => handleNotificationToggle('thresholdAlert')}
                            className="w-11 h-6 rounded-full flex items-center p-0.5 transition-colors duration-200 cursor-pointer"
                            style={t4.track}
                          >
                            <div className="w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform duration-200" style={t4.thumb}></div>
                          </button>
                        </div>
                      );
                    })()}
                  </div>

                </div>
              )}

              {/* T3: ACCOUNT SECTION */}
              {activeSection === 'account' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold tracking-tight" style={{ color: titleColor }}>Account Settings</h2>
                    <p className="text-xs mt-0.5 font-medium" style={{ color: descColor }}>Manage user profile fields assignment credentials.</p>
                  </div>

                  <hr style={{ borderColor: 'var(--border)' }} />

                  {/* Avatar drag drop */}
                  <div className="flex flex-col sm:flex-row gap-6 items-center py-4 border-b border-border/40" style={{ borderColor: 'var(--border)' }}>
                    <div 
                      className="w-20 h-20 rounded-full flex items-center justify-center font-bold text-xl text-white select-none shadow-md"
                      style={{ background: 'var(--accent-gradient)' }}
                    >
                      JD
                    </div>
                    <div className="flex-1 flex flex-col items-center sm:items-start text-center sm:text-left">
                      <button className="btn-secondary py-1.5 px-4 text-xs flex items-center gap-1.5 font-bold mb-2">
                        <Upload size={14} /> Drag & Drop Picture
                      </button>
                      <p className="text-[10px] font-medium" style={{ color: descColor }}>Supported formats: PNG, JPG (Max 2MB)</p>
                    </div>
                  </div>

                  {/* Editable Profile Inputs — styled with FIX 2H / FIX 1 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
                    <div className="flex flex-col space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider" style={{ color: labelColor }}>Full Name</label>
                      <input 
                        type="text"
                        defaultValue={profile.name}
                        onBlur={(e) => handleProfileBlur('name', e.target.value)}
                        className="premium-input text-xs font-semibold"
                      />
                    </div>

                    <div className="flex flex-col space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider" style={{ color: labelColor }}>Email Address</label>
                      <input 
                        type="email"
                        defaultValue={profile.email}
                        onBlur={(e) => handleProfileBlur('email', e.target.value)}
                        className="premium-input text-xs font-semibold"
                      />
                    </div>

                    <div className="flex flex-col space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider" style={{ color: labelColor }}>Phone Number</label>
                      <input 
                        type="text"
                        defaultValue={profile.phone}
                        onBlur={(e) => handleProfileBlur('phone', e.target.value)}
                        className="premium-input text-xs font-semibold"
                      />
                    </div>

                    {/* Non-editable Role */}
                    <div className="flex flex-col space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider" style={{ color: labelColor }}>Assigned Role</label>
                      <div className="premium-input text-xs font-bold select-none border" style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--accent-primary)', borderColor: 'var(--border)' }}>
                        Fraud Analyst
                      </div>
                    </div>
                  </div>

                  {/* Change Password Inline Form */}
                  <div className="pt-4 text-left">
                    {!pwFormOpen ? (
                      <button 
                        onClick={() => setPwFormOpen(true)}
                        className="btn-secondary text-xs py-2 font-bold"
                      >
                        Change Account Password
                      </button>
                    ) : (
                      <div className="p-4 rounded-xl border space-y-4" style={{ borderColor: 'var(--border)' }}>
                        <h4 className="text-xs font-bold uppercase tracking-wider" style={{ color: titleColor }}>Update Password</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input 
                            type="password"
                            placeholder="Current Password"
                            className="premium-input text-xs"
                            value={passwords.current}
                            onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                          />
                          <input 
                            type="password"
                            placeholder="New Password"
                            className="premium-input text-xs"
                            value={passwords.new}
                            onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                          />
                          <input 
                            type="password"
                            placeholder="Confirm Password"
                            className="premium-input text-xs"
                            value={passwords.confirm}
                            onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                          />
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => {
                              setPwFormOpen(false);
                              setPasswords({ current: '', new: '', confirm: '' });
                              triggerToast("Password successfully updated.");
                            }}
                            className="btn-primary py-1.5 px-4 text-xs"
                          >
                            Confirm Change
                          </button>
                          <button 
                            onClick={() => setPwFormOpen(false)}
                            className="btn-secondary py-1.5 px-4 text-xs"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              )}

              {/* T4: SECURITY SECTION */}
              {activeSection === 'security' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-bold tracking-tight" style={{ color: titleColor }}>Security & Sessions</h2>
                    <p className="text-xs mt-0.5 font-medium" style={{ color: descColor }}>Verify login audit logs, active connections, and 2FA keys.</p>
                  </div>

                  <hr style={{ borderColor: 'var(--border)' }} />

                  {/* 2FA Toggle switch mockup */}
                  <div className="flex justify-between items-center p-3.5 rounded-xl border bg-black/5 dark:bg-white/5" style={{ borderColor: 'var(--border)' }}>
                    <div>
                      <h4 className="text-xs font-bold" style={{ color: titleColor }}>Two-Factor Authentication (2FA)</h4>
                      <p className="text-[10px] font-medium mt-0.5" style={{ color: descColor }}>Enforce authenticator app passcode confirmations during alerts resolution.</p>
                    </div>
                    <span className="px-2.5 py-0.5 text-[9px] font-extrabold uppercase bg-green-500/10 text-green-500 rounded-full border border-green-500/20">
                      ACTIVE
                    </span>
                  </div>

                  {/* Active Sessions */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-left" style={{ color: labelColor }}>
                      Active Sessions
                    </h4>
                    <div className="space-y-2">
                      {sessions.map((sess) => (
                        <div 
                          key={sess.id} 
                          className="p-3.5 rounded-xl border flex items-center justify-between animate-fadeIn" 
                          style={{ borderColor: 'var(--border)' }}
                        >
                          <div className="flex items-center gap-3 text-left">
                            {sess.device.includes('iPhone') ? <Smartphone className="text-accent-primary" size={18} /> : <Laptop className="text-accent-primary" size={18} />}
                            <div>
                              <h5 className="text-xs font-bold" style={{ color: titleColor }}>{sess.device}</h5>
                              <p className="text-[10px] flex items-center gap-1 mt-0.5" style={{ color: descColor }}>
                                <Globe size={10} /> {sess.location} • {sess.active}
                              </p>
                            </div>
                          </div>

                          {!sess.current && (
                            <button 
                              onClick={() => {
                                setSessions(prev => prev.filter(s => s.id !== sess.id));
                                triggerToast("Session terminated.");
                              }}
                              className="p-2 rounded-lg hover:bg-red-500/10 text-text-muted hover:text-red-500 transition-colors cursor-pointer"
                              title="Revoke session"
                            >
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Login History */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-left" style={{ color: labelColor }}>
                      Recent Login Audit Log
                    </h4>
                    <div className="overflow-hidden border rounded-xl" style={{ borderColor: 'var(--border)' }}>
                      <table className="w-full text-left text-xs font-sans">
                        <thead>
                          <tr className="bg-black/5 dark:bg-white/5 border-b border-border/40 font-mono font-bold text-[9px] uppercase tracking-wider text-text-muted" style={{ borderColor: 'var(--border)' }}>
                            <th className="p-3">Time</th>
                            <th className="p-3">IP Address</th>
                            <th className="p-3">Device</th>
                            <th className="p-3">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { time: '2026-05-29 14:50', ip: '192.168.1.105', device: 'iOS App v4.2', status: 'SUCCESS' },
                            { time: '2026-05-29 11:15', ip: '192.168.1.105', device: 'Chrome / Windows', status: 'SUCCESS' },
                            { time: '2026-05-28 22:40', ip: '192.168.12.92', device: 'Chrome / Windows', status: 'SUCCESS' }
                          ].map((log, i) => (
                            <tr key={i} className="border-b border-border/20 last:border-0" style={{ borderColor: 'var(--border)' }}>
                              <td className="p-3 font-mono text-[10px] text-text-secondary">{log.time}</td>
                              <td className="p-3 font-mono text-text-secondary">{log.ip}</td>
                              <td className="p-3 text-text-secondary">{log.device}</td>
                              <td className="p-3">
                                <span className="text-[8px] font-extrabold uppercase bg-green-500/10 text-green-500 px-2 py-0.5 rounded-full">
                                  {log.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              )}

              {/* T5: API INTEGRATIONS SECTION */}
              {activeSection === 'api_keys' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h2 className="text-lg font-bold tracking-tight" style={{ color: titleColor }}>API Configuration</h2>
                      <p className="text-xs mt-0.5 font-medium" style={{ color: descColor }}>Manage OAuth tokens, webhooks, and private API keys.</p>
                    </div>
                    <button 
                      onClick={generateApiKey}
                      className="btn-primary py-2 px-3 text-xs font-bold flex items-center gap-1.5 shadow-sm"
                    >
                      <Plus size={14} /> Generate Key
                    </button>
                  </div>

                  <hr style={{ borderColor: 'var(--border)' }} />

                  <div className="space-y-4">
                    {apiKeys.map((key) => (
                      <div 
                        key={key.id} 
                        className="p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4" 
                        style={{ borderColor: 'var(--border)' }}
                      >
                        <div className="text-left">
                          <h4 className="text-xs font-bold" style={{ color: titleColor }}>{key.name}</h4>
                          <p className="text-[10px] mt-0.5 font-mono" style={{ color: descColor }}>Created: {key.created}</p>
                          
                          <div className="flex items-center gap-2 mt-2">
                            <span className="font-mono text-xs p-1 rounded bg-black/5 dark:bg-white/5 border text-text-primary border-border/80" style={{ borderColor: 'var(--border)' }}>
                              {key.show ? key.value : '••••••••••••••••••••••••'}
                            </span>
                            <button 
                              onClick={() => toggleShowKey(key.id)}
                              className="p-1 rounded hover:bg-border text-text-muted hover:text-text-primary transition-colors cursor-pointer"
                            >
                              {key.show ? <EyeOff size={12} /> : <Eye size={12} />}
                            </button>
                            <button 
                              onClick={() => copyToClipboard(key.value)}
                              className="p-1 rounded hover:bg-border text-text-muted hover:text-text-primary transition-colors cursor-pointer"
                            >
                              <Copy size={12} />
                            </button>
                          </div>
                        </div>

                        <button 
                          onClick={() => revokeKey(key.id)}
                          className="btn-secondary py-1.5 px-3 text-xs font-bold text-red-500 border-red-500/20 hover:bg-red-500/10 hover:border-red-500/30 flex items-center gap-1 self-start sm:self-center"
                        >
                          <Trash2 size={12} /> Revoke Key
                        </button>
                      </div>
                    ))}
                  </div>

                </div>
              )}

            </ErrorBoundary>
          </div>
        </div>

      </div>
    </PageTransition>
  );
};

export default Settings;
