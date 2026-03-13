/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { SidebarCard } from './components/SidebarCard';
import { DashboardHeader } from './components/DashboardHeader';
import { DestinationCard } from '@/components/ui/card-21';
import { motion, AnimatePresence } from 'motion/react';
import { GlowingEffect } from '@/components/ui/glowing-effect';
import { cn } from '@/lib/utils';
import { SearchPopup } from '@/components/ui/search-popup';
import { LanguagePopup } from '@/components/ui/language-popup';
import { NotificationPopup } from '@/components/ui/notification-popup';
import { userPrefs } from '@/lib/userPrefs';
import { COUNTRIES } from '@/components/DashboardHeader';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { t } from '@/lib/i18n';
import { ProfilePage } from './components/Account/ProfilePage';
import { SettingsPage } from './components/Account/SettingsPage';
import { NotificationsPage } from './components/Account/NotificationsPage';
import { HomeSection } from './components/HomeSection';
import PerformancePage from './pages/PerformancePage';
import { apiGetMe, apiLogout, apiGetNotifications, apiDeleteNotification } from '@/lib/api';
import { formatDistanceToNow } from 'date-fns';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarLocked, setIsSidebarLocked] = useState(() => !userPrefs.getSidebarCollapsed());
  const [isSidebarHovered, setIsSidebarHovered] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => userPrefs.getDarkMode());
  const [isSearchPopupOpen, setIsSearchPopupOpen] = useState(false);
  const [isLanguagePopupOpen, setIsLanguagePopupOpen] = useState(false);
  const [globalCountry, setGlobalCountry] = useState(() => {
    const saved = userPrefs.getCountry();
    return COUNTRIES.find(c => c.code === saved) || COUNTRIES.find(c => c.code === 'us') || COUNTRIES[0];
  });
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);

  const fetchNotifications = async () => {
    const data = await apiGetNotifications();
    const transformed = data.map(n => ({
      id: String(n.id),
      title: n.title,
      description: n.description,
      time: formatDistanceToNow(new Date(n.created_at), { addSuffix: true }),
      read: n.read
    }));
    setNotifications(transformed);
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 120000); // 2 mins
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleCountryUpdate = () => {
      const saved = userPrefs.getCountry();
      const found = COUNTRIES.find(c => c.code === saved);
      if (found) setGlobalCountry(found);
    };
    window.addEventListener('country-update', handleCountryUpdate);
    return () => window.removeEventListener('country-update', handleCountryUpdate);
  }, []);

  const handleCountrySelect = (country: typeof COUNTRIES[0]) => {
    setGlobalCountry(country);
    userPrefs.setCountry(country.code);
  };
  const [hoveredCard, setHoveredCard] = useState<{ location: string; stats: string; themeColor: string } | null>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const currentTab = searchParams.get('tab') || 'product';
  const isCardViewActive = !!searchParams.get('view');

  // Initialize accent color from localStorage immediately (before API call)
  useEffect(() => {
    const savedAccent = userPrefs.getAccentColor();
    document.documentElement.setAttribute('data-accent', savedAccent);
  }, []);

  // Verify full session securely on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('auth_token');
      if (token) {
        const user = await apiGetMe();
        if (!user) {
          // Token invalid or user deleted from DB; terminate immediately
          apiLogout();
          navigate('/auth');
        } else {
          // Initialize user preferences from DB values
          userPrefs.initializeFromUser(user);
        }
      }
    };
    if (location.pathname !== '/auth') {
      checkAuth();
    }
  }, [location.pathname, navigate]);

  // Remove ?tab=product from URL automatically for cleaner appearance
  useEffect(() => {
    if (searchParams.get('tab') === 'product') {
      const newParams = new URLSearchParams(searchParams);
      newParams.delete('tab');
      const searchString = newParams.toString();
      navigate({ search: searchString ? `?${searchString}` : '' }, { replace: true });
    }
  }, [location.search, navigate]);

  const activeCard = hoveredCard;
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Sidebar is collapsed if it's NOT locked AND NOT hovered
  const isDesktopSidebarCollapsed = !isSidebarLocked && !isSidebarHovered;

  // Persist + apply dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Sync dark mode from settings page or other components
  useEffect(() => {
    const handleThemeUpdate = () => {
      const saved = userPrefs.getDarkMode();
      if (saved !== isDarkMode) {
        setIsDarkMode(saved);
      }
    };
    window.addEventListener('dark-mode-update', handleThemeUpdate);
    return () => window.removeEventListener('dark-mode-update', handleThemeUpdate);
  }, [isDarkMode]);

  const toggleTheme = () => {
    const newVal = !isDarkMode;
    setIsDarkMode(newVal);
    userPrefs.setDarkMode(newVal);
  };

  // Persist sidebar locked state (collapsed = !locked)
  useEffect(() => {
    userPrefs.setSidebarCollapsed(!isSidebarLocked);
  }, [isSidebarLocked]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Only handle mobile menu closing outside click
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

  const handleLanguageClick = () => {
    setIsMobileMenuOpen(false);
    setIsLanguagePopupOpen(true);
  };

  const handleNotificationClick = () => {
    setIsMobileMenuOpen(false);
    setIsNotificationOpen(true);
  };

  const handleUserAction = (action: string) => {
    if (['profile', 'settings', 'notifications'].includes(action)) {
      navigate(`?tab=${action}`);
    } else {
      // For other actions, we can just show a toast or handle accordingly
      console.log('Action:', action);
    }
  };

  const cards = [
    {
      id: "ecommerce-dash",
      imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80",
      location: t("ecommerce", globalCountry.code),
      stats: `${t("sales", globalCountry.code)} • ${t("orders", globalCountry.code)} • ${t("customers", globalCountry.code)}`,
      themeColor: "15 80% 50%", // Orange-Red
      href: "/ecommerce"
    },
    {
      id: "crypto-trading-dash",
      imageUrl: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=800&q=80",
      location: t("crypto_trading", globalCountry.code),
      stats: `${t("real_time", globalCountry.code)} • ${t("portfolio", globalCountry.code)} • ${t("market", globalCountry.code)}`,
      themeColor: "210 80% 50%", // Blue
      href: "/crypto"
    },
    {
      id: "finance-banking-dash",
      imageUrl: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=800&q=80",
      location: t("finance_banking", globalCountry.code),
      stats: `${t("transactions", globalCountry.code)} • ${t("savings", globalCountry.code)} • ${t("loans", globalCountry.code)}`,
      themeColor: "140 70% 40%", // Green
      href: "/finance"
    },
    {
      id: "hr-dash",
      imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
      location: t("hr_workforce", globalCountry.code),
      stats: `${t("employees", globalCountry.code)} • ${t("attendance", globalCountry.code)} • ${t("payroll", globalCountry.code)}`,
      themeColor: "330 70% 50%", // Pink
      href: "/hr"
    },
    {
      id: "education-dash",
      imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
      location: t("education_lms", globalCountry.code),
      stats: `${t("courses", globalCountry.code)} • ${t("students", globalCountry.code)} • ${t("progress", globalCountry.code)}`,
      themeColor: "40 90% 40%", // Amber
      href: "/education"
    },
    {
      id: "project-mgmt-dash",
      imageUrl: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=800&q=80",
      location: t("project_mgmt", globalCountry.code),
      stats: `${t("tasks", globalCountry.code)} • ${t("sprints", globalCountry.code)} • ${t("roadmap", globalCountry.code)}`,
      themeColor: "170 80% 40%", // Teal
      href: "/project-mgmt"
    }
  ];

  return (
    <div className="h-screen overflow-hidden p-4 md:p-6 lg:p-8 font-sans transition-colors duration-300 flex flex-col">
      <div className="flex flex-col lg:flex-row gap-4 md:gap-6 max-w-[1600px] mx-auto h-full w-full">

        {/* Desktop Sidebar Section */}
        <aside
          className={cn(
            "flex-shrink-0 hidden lg:block h-full transition-all duration-300 ease-in-out relative z-20",
            isDesktopSidebarCollapsed ? "w-20" : "w-64 xl:w-72"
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
            activeCard={activeCard}
            selectedCountry={globalCountry}
            onNotificationClick={handleNotificationClick}
            notificationCount={notifications.filter(n => !n.read).length}
          />
        </aside>

        {/* Main Content Section */}
        <main className="flex-1 flex flex-col min-w-0 h-full relative">
          <DashboardHeader
            isOpen={isMobileMenuOpen}
            onToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            isDarkMode={isDarkMode}
            toggleTheme={() => setIsDarkMode(!isDarkMode)}
            onAction={handleUserAction}
          />

          {/* Mobile Sidebar Drawer & Backdrop */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <>
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/10 backdrop-blur-[2px] z-40 lg:hidden"
                  onClick={() => setIsMobileMenuOpen(false)}
                />

                {/* Sliding Sidebar */}
                <motion.div
                  ref={sidebarRef}
                  initial={{ x: '-110%', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: '-110%', opacity: 0 }}
                  transition={{ type: "spring", damping: 25, stiffness: 200 }}
                  className="fixed top-[96px] md:top-[120px] bottom-4 left-4 w-[calc(100%-32px)] sm:w-[320px] z-50 lg:hidden rounded-3xl overflow-hidden shadow-2xl group"
                >
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={1.5}
                  />
                  <SidebarCard
                    className="h-full border-none relative z-10"
                    isDarkMode={isDarkMode}
                    toggleTheme={() => setIsDarkMode(!isDarkMode)}
                    onSearchClick={handleSearchClick}
                    onLanguageClick={handleLanguageClick}
                    onNotificationClick={handleNotificationClick}
                    notificationCount={notifications.filter(n => !n.read).length}
                    activeCard={activeCard}
                    selectedCountry={globalCountry}
                  />
                </motion.div>
              </>
            )}
          </AnimatePresence>

          <SearchPopup isOpen={isSearchPopupOpen} onClose={() => setIsSearchPopupOpen(false)} />
          <LanguagePopup
            isOpen={isLanguagePopupOpen}
            onClose={() => setIsLanguagePopupOpen(false)}
            selectedCountry={globalCountry}
            onSelectCountry={handleCountrySelect}
          />
          <NotificationPopup
            isOpen={isNotificationOpen}
            onClose={() => setIsNotificationOpen(false)}
            items={notifications}
            selectedCountryCode={globalCountry.code}
            onDelete={async (id) => {
              await apiDeleteNotification(Number(id));
              setNotifications(prev => prev.filter(n => n.id !== id));
            }}
          />

          {/* Content Area - Conditional Rendering with Animation */}
          <div className="flex-1 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {currentTab === 'profile' ? (
                <motion.div
                  key="profile"
                  initial={{ x: '100%', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: '-100%', opacity: 0 }}
                  transition={{ type: "spring", damping: 30, stiffness: 200 }}
                  className="absolute inset-0 z-10"
                >
                  <ProfilePage />
                </motion.div>
              ) : currentTab === 'settings' ? (
                <motion.div
                  key="settings"
                  initial={{ x: '100%', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: '-100%', opacity: 0 }}
                  transition={{ type: "spring", damping: 30, stiffness: 200 }}
                  className="absolute inset-0 z-10"
                >
                  <SettingsPage />
                </motion.div>
              ) : currentTab === 'notifications' ? (
                <motion.div
                  key="notifications"
                  initial={{ x: '100%', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: '-100%', opacity: 0 }}
                  transition={{ type: "spring", damping: 30, stiffness: 200 }}
                  className="absolute inset-0 z-10"
                >
                  <NotificationsPage />
                </motion.div>
              ) : currentTab === 'home' ? (
                <motion.div
                  key="home-section"
                  initial={{ x: '-100%', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: '100%', opacity: 0 }}
                  transition={{ type: "spring", damping: 30, stiffness: 200 }}
                  className="absolute inset-0 z-10 bg-slate-50 dark:bg-black"
                >
                  <HomeSection isDarkMode={isDarkMode} selectedCountryCode={globalCountry.code} />
                </motion.div>
              ) : currentTab === 'performance' ? (
                <motion.div
                  key="performance"
                  initial={{ x: '100%', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: '-100%', opacity: 0 }}
                  transition={{ type: "spring", damping: 30, stiffness: 200 }}
                  className="absolute inset-0 z-10 w-full h-full bg-slate-50 dark:bg-black overflow-y-auto no-scrollbar"
                >
                  <PerformancePage />
                </motion.div>
              ) : currentTab === 'product' ? (
                <motion.div
                  key="home-grid"
                  initial={{ x: '-100%', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: '100%', opacity: 0 }}
                  transition={{ type: "spring", damping: 30, stiffness: 200 }}
                  className="absolute inset-0 flex flex-col"
                >
                  <div className="flex-1 w-full h-full overflow-y-auto no-scrollbar pb-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 md:gap-6 px-1 pt-1 pb-4">
                      {cards.map((card, index) => (
                        <div
                          key={index}
                          className="h-48 sm:h-52 lg:h-60 w-full card-wrapper hover:scale-[1.02] shadow-sm hover:shadow-xl hover:z-10 rounded-2xl md:rounded-3xl transition-all duration-500 ease-out"
                          onMouseEnter={() => setHoveredCard(card)}
                          onMouseLeave={() => setHoveredCard(null)}
                        >
                          <DestinationCard
                            id={card.id}
                            imageUrl={card.imageUrl}
                            location={card.location}
                            stats={card.stats}
                            href={card.href}
                            themeColor={card.themeColor}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 flex items-center justify-center p-8 text-center"
                >
                  <div className="flex flex-col items-center max-w-sm">
                    <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-neutral-800 flex items-center justify-center mb-4">
                      <motion.div animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }} className="w-8 h-8 rounded-full border-[3px] border-indigo-500/30 border-t-indigo-500" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-800 dark:text-white capitalize mb-2">{currentTab} Page</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      This page is under construction and will be available soon.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div >
    </div >
  );
}
