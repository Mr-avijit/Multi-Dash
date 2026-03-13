import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SidebarCard, CRYPTO_MENU } from './SidebarCard';
import { Header } from './Header';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { SearchPopup } from '@/components/ui/search-popup';
import { BackToHomeButton } from '@/components/ui/back-to-home-button';
import { DashboardLoader } from '@/components/ui/dashboard-loader';
import { userPrefs } from '@/lib/userPrefs';
import { Overview } from './Overview';
import { RealTimeMarketSnapshot } from './RealTimeMarketSnapshot';
import { MarketTicker } from './MarketTicker';
import { PortfolioSummary } from './PortfolioSummary';
import { RevenueSummary } from './RevenueSummary';
import { LiveTradingActivity } from './LiveTradingActivity';
import { SystemStatus } from './SystemStatus';
import { AlertsNotifications } from './AlertsNotifications';
import { AllMarkets } from './AllMarkets';
import { SpotTrading } from './SpotTrading';
import { FuturesOrders } from './FuturesOrders';
import { MarginTrading } from './MarginTrading';
import { TradingPairs } from './TradingPairs';
import { AddTradingPair } from './AddTradingPair';
import { MarketStatusControl } from './MarketStatusControl';
import { OrderBookMonitor } from './OrderBookMonitor';
import { LiquidityManagement } from './LiquidityManagement';
import { PriceControls } from './PriceControls';
import { MarketAnalytics } from './MarketAnalytics';

const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const VIEW_MAP = new Map<string, string>();
CRYPTO_MENU.forEach(item => {
  if (item.submenu) {
    item.submenu.forEach(sub => VIEW_MAP.set(slugify(sub), sub));
  } else {
    VIEW_MAP.set(slugify(item.label), item.label);
  }
});

export default function CryptoTradingDashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarLocked, setIsSidebarLocked] = useState(() => !userPrefs.getSidebarCollapsed());
  const [isSidebarHovered, setIsSidebarHovered] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => userPrefs.getDarkMode());
  const [isSearchPopupOpen, setIsSearchPopupOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const location = useLocation();
  const navigate = useNavigate();

  const pathParts = location.pathname.split('/').filter(Boolean);
  const cryptoIndex = pathParts.indexOf('crypto');
  let slug = '';
  if (cryptoIndex !== -1 && cryptoIndex + 1 < pathParts.length) {
    slug = pathParts[cryptoIndex + 1];
  }

  const activeView = slug ? VIEW_MAP.get(slug) : null;
  const isInvalidRoute = slug && !activeView;

  useEffect(() => {
    if (!slug) {
      navigate('/crypto/overview' + window.location.search, { replace: true });
    }
  }, [slug, navigate]);

  const handleNavigate = (view: string) => {
    navigate(`/crypto/${slugify(view)}${window.location.search}`);
  };

  const isDesktopSidebarCollapsed = !isSidebarLocked && !isSidebarHovered;

  useEffect(() => {
    userPrefs.setDarkMode(isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    userPrefs.setSidebarCollapsed(!isSidebarLocked);
  }, [isSidebarLocked]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isMobileMenuOpen && sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        const target = event.target as HTMLElement;
        const isHamburger = target.closest('button[aria-label="Toggle menu"]');
        if (!isHamburger) {
          setIsMobileMenuOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

  const handleSearchClick = () => {
    setIsMobileMenuOpen(false);
    setIsSearchPopupOpen(true);
  };

  const viewText = new URLSearchParams(window.location.search).get('view') || 'Crypto Trading';

  return (
    <DashboardLoader name="Crypto Trading" themeColor="210 80% 50%">
      <div className="min-h-screen lg:h-screen lg:overflow-hidden font-sans transition-colors duration-300 bg-slate-50/50 dark:bg-neutral-950 flex flex-col">
        {/* Global Crypto Ticker — always at very top */}
        <div id="crypto-ticker-bar" className="shrink-0 sticky top-0 z-[110]">
          <MarketTicker />
        </div>

        <div className="flex flex-col lg:flex-row gap-6 max-w-[1600px] mx-auto lg:h-full p-4 sm:p-6 w-full flex-1 overflow-hidden">
          <aside
            className={cn(
              "flex-shrink-0 hidden lg:block h-full transition-all duration-300 ease-in-out relative z-20",
              isDesktopSidebarCollapsed ? "w-20" : "w-64"
            )}
            onMouseEnter={() => !isSidebarLocked && setIsSidebarHovered(true)}
            onMouseLeave={() => !isSidebarLocked && setIsSidebarHovered(false)}
          >
            <SidebarCard
              className="h-full"
              isCollapsed={isDesktopSidebarCollapsed}
              isLocked={isSidebarLocked}
              onToggleLock={() => setIsSidebarLocked(!isSidebarLocked)}
              isDarkMode={isDarkMode}
              toggleTheme={() => setIsDarkMode(!isDarkMode)}
              onSearchClick={handleSearchClick}
              onNavigate={handleNavigate}
              activeView={activeView || ''}
            />
          </aside>

          <main className="flex-1 flex flex-col min-w-0 h-full relative isolate">
            <div className="shrink-0 z-50 relative pointer-events-none [&>*]:pointer-events-auto">
              <Header
                isOpen={isMobileMenuOpen}
                onToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                isDarkMode={isDarkMode}
                toggleTheme={() => setIsDarkMode(!isDarkMode)}
                activeView={viewText}
                tickerOffset={true}
              />
            </div>

            <AnimatePresence>
              {isMobileMenuOpen && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/10 backdrop-blur-[2px] z-30 lg:hidden"
                  />
                  <motion.div
                    ref={sidebarRef}
                    initial={{ x: '-100%', opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: '-100%', opacity: 0 }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    className="fixed top-[160px] left-4 sm:left-6 w-64 bottom-6 z-40 lg:hidden"
                  >
                    <SidebarCard
                      className="shadow-2xl border border-slate-100 dark:border-neutral-800 h-full"
                      isDarkMode={isDarkMode}
                      toggleTheme={() => setIsDarkMode(!isDarkMode)}
                      onSearchClick={handleSearchClick}
                      onNavigate={(view) => {
                        handleNavigate(view);
                        setIsMobileMenuOpen(false);
                      }}
                      activeView={activeView || ''}
                    />
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            <SearchPopup isOpen={isSearchPopupOpen} onClose={() => setIsSearchPopupOpen(false)} />

            <div className="flex-1 overflow-y-auto pb-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${slug}-${isDarkMode}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  {!slug ? null : isInvalidRoute ? (
                    <div className="flex flex-col items-center justify-center h-full text-center p-8">
                      <div className="w-16 h-16 bg-slate-100 dark:bg-neutral-900 rounded-2xl flex items-center justify-center mb-4 text-slate-500">
                        <span className="text-3xl">404</span>
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Page Not Found</h2>
                      <p className="text-slate-500 dark:text-slate-400 max-w-md">
                        The route <span className="font-mono bg-slate-100 dark:bg-neutral-900 px-1 py-0.5 rounded">{slug}</span> does not exist.
                      </p>
                      <button
                        onClick={() => navigate('/crypto/overview' + window.location.search)}
                        className="mt-6 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                      >
                        Back to Overview
                      </button>
                    </div>
                  ) : activeView === 'Overview' ? (
                    <Overview />
                  ) : activeView === 'Real-Time Market Snapshot' ? (
                    <RealTimeMarketSnapshot />
                  ) : activeView === 'Portfolio Summary' ? (
                    <PortfolioSummary />
                  ) : activeView === 'Revenue Summary' ? (
                    <RevenueSummary />
                  ) : activeView === 'Live Trading Activity' ? (
                    <LiveTradingActivity />
                  ) : activeView === 'System Status' ? (
                    <SystemStatus />
                  ) : activeView === 'Alerts & Notifications' ? (
                    <AlertsNotifications />
                  ) : activeView === 'All Markets' ? (
                    <AllMarkets />
                  ) : activeView === 'Spot Orders' ? (
                    <SpotTrading />
                  ) : activeView === 'Futures Orders' ? (
                    <FuturesOrders />
                  ) : activeView === 'Margin Trading' ? (
                    <MarginTrading />
                  ) : activeView === 'Trading Pairs' ? (
                    <TradingPairs />
                  ) : activeView === 'Add Trading Pair' ? (
                    <AddTradingPair />
                  ) : activeView === 'Market Status Control' ? (
                    <MarketStatusControl />
                  ) : activeView === 'Order Book Monitor' ? (
                    <OrderBookMonitor />
                  ) : activeView === 'Liquidity Management' ? (
                    <LiquidityManagement />
                  ) : activeView === 'Price Controls' ? (
                    <PriceControls />
                  ) : activeView === 'Market Analytics' ? (
                    <MarketAnalytics />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center p-8">
                      <div className="w-16 h-16 bg-slate-100 dark:bg-neutral-900 rounded-2xl flex items-center justify-center mb-4">
                        <span className="text-3xl">🚧</span>
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{activeView}</h2>
                      <p className="text-slate-500 dark:text-slate-400 max-w-md">
                        This page is currently under construction. Please check back later.
                      </p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>
    </DashboardLoader>
  );
}
