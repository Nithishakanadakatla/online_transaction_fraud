import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './components/layout/DashboardLayout';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import FraudDetection from './pages/FraudDetection';
import Alerts from './pages/Alerts';
import Analytics from './pages/Analytics';
import TransactionHistory from './pages/TransactionHistory';
import RiskMap from './pages/RiskMap';
import Settings from './pages/Settings';

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Dashboard Nested Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="predict" element={<FraudDetection />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="history" element={<TransactionHistory />} />
          <Route path="map" element={<RiskMap />} />
        </Route>
        
        {/* Settings Routes */}
        <Route path="/settings" element={<DashboardLayout />}>
          <Route index element={<Settings />} />
          <Route path=":section" element={<Settings />} />
        </Route>

        {/* Fallback Redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
