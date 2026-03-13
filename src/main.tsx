import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import App from './App';
import ECommerceDashboard from './pages/E-Commerce/ECommerceDashboard';
import CryptoTradingDashboard from './pages/Crypto-Trading/CryptoTradingDashboard';
import FinanceBankingDashboard from './pages/Finance-Banking/FinanceBankingDashboard';
import SaaSDashboard from './pages/SaaS-Analytics/SaaSDashboard';
import HRDashboard from './pages/HR-Workforce/HRDashboard';
import EducationDashboard from './pages/Education-LMS/EducationDashboard';
import ProjectDashboard from './pages/Project-Mgmt/ProjectDashboard';
import MarketingDashboard from './pages/Marketing/MarketingDashboard';
import AuthPage from './pages/AuthPage';
import { GoeyToaster } from '@/components/ui/goey-toast';
import './index.css';

import { isValidAccessKey } from '@/lib/utils';
import { useLocation } from 'react-router-dom';

const ProtectedDashboard = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const access = searchParams.get('_v');

  if (!access || !isValidAccessKey(access)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <GoeyToaster position="bottom-center" />
    <BrowserRouter>
      <Routes>
        {/* Public — home & all dashboards (View works without login) */}
        <Route path="/" element={<App />} />
        
        {/* Dashboards - protected by encrypted access key check */}
        <Route path="/ecommerce/*" element={<ProtectedDashboard><ECommerceDashboard /></ProtectedDashboard>} />
        <Route path="/crypto/*" element={<ProtectedDashboard><CryptoTradingDashboard /></ProtectedDashboard>} />
        <Route path="/finance/*" element={<ProtectedDashboard><FinanceBankingDashboard /></ProtectedDashboard>} />
        <Route path="/saas" element={<ProtectedDashboard><SaaSDashboard /></ProtectedDashboard>} />
        <Route path="/hr" element={<ProtectedDashboard><HRDashboard /></ProtectedDashboard>} />
        <Route path="/education" element={<ProtectedDashboard><EducationDashboard /></ProtectedDashboard>} />
        <Route path="/project-mgmt" element={<ProtectedDashboard><ProjectDashboard /></ProtectedDashboard>} />
        <Route path="/marketing" element={<ProtectedDashboard><MarketingDashboard /></ProtectedDashboard>} />

        {/* Auth page — always accessible, has a Skip button */}
        <Route path="/auth" element={<AuthPage />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
