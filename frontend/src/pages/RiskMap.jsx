import React, { useState, useMemo, useRef } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { MapPin, ShieldAlert, Filter, Calendar, Map as MapIcon, Sliders } from 'lucide-react';
import { useTheme } from '../context/ThemeProvider';
import PageTransition from '../components/ui/PageTransition';
import 'leaflet/dist/leaflet.css';

// Hotspot Mock Data (top 10 Indian cities)
const hotspotCities = [
  { name: 'Mumbai', lat: 19.0760, lng: 72.8777, count: 480, risk: 94.8, volume: '₹1.2 Cr', type: 'Online' },
  { name: 'Delhi NCR', lat: 28.7041, lng: 77.1025, count: 320, risk: 92.5, volume: '₹84 Lakhs', type: 'ATM' },
  { name: 'Bengaluru', lat: 12.9716, lng: 77.5946, count: 280, risk: 85.0, volume: '₹75 Lakhs', type: 'Online' },
  { name: 'Kolkata', lat: 22.5726, lng: 88.3639, count: 210, risk: 88.2, volume: '₹55 Lakhs', type: 'POS' },
  { name: 'Hyderabad', lat: 17.3850, lng: 78.4867, count: 190, risk: 78.4, volume: '₹48 Lakhs', type: 'In-Store' },
  { name: 'Chennai', lat: 13.0827, lng: 80.2707, count: 150, risk: 75.1, volume: '₹32 Lakhs', type: 'Online' },
  { name: 'Pune', lat: 18.5204, lng: 73.8567, count: 120, risk: 71.3, volume: '₹28 Lakhs', type: 'ATM' },
  { name: 'Ahmedabad', lat: 23.0225, lng: 72.5714, count: 95, risk: 65.5, volume: '₹21 Lakhs', type: 'POS' },
  { name: 'Jaipur', lat: 26.9124, lng: 75.7873, count: 75, risk: 58.2, volume: '₹16 Lakhs', type: 'In-Store' },
  { name: 'Surat', lat: 21.1702, lng: 72.8311, count: 60, risk: 50.4, volume: '₹12 Lakhs', type: 'Online' },
];

// Helper component to center map on city click
const RecenterMap = ({ center }) => {
  const map = useMap();
  if (center) {
    map.setView(center, 9, { animate: true, duration: 1.5 });
  }
  return null;
};

const RiskMap = () => {
  const { theme } = useTheme();
  const [selectedCity, setSelectedCity] = useState(null);
  const [mapCenter, setMapCenter] = useState([20.5937, 78.9629]); // Central India coordinate
  const [mapZoom, setMapZoom] = useState(5);
  
  // Filters
  const [dateRange, setDateRange] = useState('30D');
  const [fraudType, setFraudType] = useState('ALL');

  // Dynamic tile URL based on active theme
  const tileUrl = theme === 'dark'
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';

  // Filter cities based on selections
  const filteredCities = useMemo(() => {
    return hotspotCities.filter(c => {
      return fraudType === 'ALL' || c.type === fraudType;
    });
  }, [fraudType]);

  const handleCityClick = (city) => {
    setSelectedCity(city);
    setMapCenter([city.lat, city.lng]);
    setMapZoom(9);
  };

  return (
    <PageTransition>
      {/* Top filter bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 font-sans">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Geographic Risk Map
          </h1>
          <p className="text-xs text-text-muted mt-1 font-medium">
            Real-time tracking of fraud coordinates and localized hotspots.
          </p>
        </div>

        {/* Filter selectors */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Date Selector */}
          <div className="relative">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="premium-input text-xs font-bold py-2 pr-8 pl-3 cursor-pointer"
            >
              <option value="24H">Last 24 Hours</option>
              <option value="7D">Last 7 Days</option>
              <option value="30D">Last 30 Days</option>
            </select>
          </div>

          {/* Type Selector */}
          <div className="relative">
            <select
              value={fraudType}
              onChange={(e) => setFraudType(e.target.value)}
              className="premium-input text-xs font-bold py-2 pr-8 pl-3 cursor-pointer"
            >
              <option value="ALL">All Channels</option>
              <option value="Online">Online Transfers</option>
              <option value="ATM">ATM Withdrawals</option>
              <option value="In-Store">In-Store Payments</option>
              <option value="POS">POS Terminals</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-sans">
        
        {/* Interactive Map (Col 8) */}
        <div className="lg:col-span-8 premium-card overflow-hidden h-[540px] relative border z-10">
          <MapContainer 
            center={mapCenter} 
            zoom={mapZoom} 
            scrollWheelZoom={true}
            className="w-full h-full"
            style={{ background: theme === 'dark' ? '#080C18' : '#FFF7F0' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://carto.com/">CARTO</a>'
              url={tileUrl}
            />

            {filteredCities.map((city, idx) => {
              const radius = Math.max(8, Math.min(22, city.count / 20 + 6));
              const fillColor = city.risk > 85 ? 'var(--danger)' : 'var(--warning)';

              return (
                <CircleMarker
                  key={idx}
                  center={[city.lat, city.lng]}
                  radius={radius}
                  fillColor={fillColor}
                  color="#ffffff"
                  weight={1.5}
                  fillOpacity={0.6}
                  eventHandlers={{
                    click: () => handleCityClick(city),
                  }}
                >
                  <Popup>
                    <div className="p-1 font-sans text-xs">
                      <strong className="text-sm block border-b border-border/40 pb-1 mb-1" style={{ color: 'var(--text-primary)' }}>
                        {city.name}
                      </strong>
                      <p><strong>Incidents:</strong> {city.count}</p>
                      <p><strong>Average Risk:</strong> {city.risk}%</p>
                      <p><strong>Value Blocked:</strong> {city.volume}</p>
                      <p><strong>Primary Vector:</strong> {city.type}</p>
                    </div>
                  </Popup>
                </CircleMarker>
              );
            })}

            {/* Centering map helper */}
            <RecenterMap center={selectedCity ? [selectedCity.lat, selectedCity.lng] : null} />
          </MapContainer>
        </div>

        {/* High Risk Sidebar Panel (Col 4) */}
        <div 
          style={{ backgroundColor: 'var(--bg-surface)' }}
          className="lg:col-span-4 premium-card p-5 flex flex-col justify-between h-[540px]"
        >
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2 mb-4" style={{ color: 'var(--text-primary)' }}>
              <ShieldAlert className="text-red-500 animate-pulse" size={18} />
              High Risk Hotspots
            </h3>
            <p className="text-[11px] text-text-muted mb-4 font-medium">
              Ranked list of locations by incident severity logs. Click any city to locate.
            </p>
            
            <div className="space-y-2 overflow-y-auto max-h-[380px] pr-1.5 scrollbar-thin">
              {filteredCities.map((city, idx) => (
                <div
                  key={idx}
                  onClick={() => handleCityClick(city)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between group ${
                    selectedCity?.name === city.name 
                      ? 'bg-accent-glow border-accent-primary' 
                      : 'bg-background/45 border-transparent hover:border-border/60 hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                  style={{ borderColor: selectedCity?.name === city.name ? 'var(--accent-primary)' : 'var(--border)' }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono font-bold text-[10px] text-text-muted">
                      #{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold truncate group-hover:text-accent-primary transition-colors" style={{ color: 'var(--text-primary)' }}>
                        {city.name}
                      </h4>
                      <p className="text-[9px] text-text-muted font-semibold mt-0.5 uppercase tracking-wide">
                        {city.type} Primary
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-extrabold block" style={{ color: city.risk > 85 ? 'var(--danger)' : 'var(--warning)' }}>
                      {city.count} cases
                    </span>
                    <span className="text-[9px] font-mono text-text-muted font-bold block mt-0.5">
                      Risk Index: {city.risk}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div 
            className="p-3.5 rounded-xl border text-[10px] text-text-muted font-mono font-bold flex justify-between items-center" 
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border)' }}
          >
            <span>Total Hotspots: {filteredCities.length}</span>
            <span>Region: India / IN</span>
          </div>

        </div>

      </div>
    </PageTransition>
  );
};

export default RiskMap;
