import React, { useState, useEffect, useRef } from 'react';
import { SidebarCard } from './SidebarCard';
import { Header } from './Header';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { SearchPopup } from '@/components/ui/search-popup';
import { BackToHomeButton } from '@/components/ui/back-to-home-button';
import { DashboardLoader } from '@/components/ui/dashboard-loader';
import { userPrefs } from '@/lib/userPrefs';

export default function EducationDashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarLocked, setIsSidebarLocked] = useState(() => !userPrefs.getSidebarCollapsed());
  const [isSidebarHovered, setIsSidebarHovered] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => userPrefs.getDarkMode());
  const [isSearchPopupOpen, setIsSearchPopupOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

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

  const viewText = new URLSearchParams(window.location.search).get('view') || 'Education / LMS';

  return (
    <DashboardLoader name="Education / LMS" themeColor="38 90% 50%">
      <div className="min-h-screen lg:h-screen lg:overflow-hidden p-6 font-sans transition-colors duration-300">
        <div className="flex flex-col lg:flex-row gap-6 max-w-[1600px] mx-auto lg:h-full">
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
            />
          </aside>

          <main className="flex-1 flex flex-col min-w-0 h-full relative">
            <Header
              isOpen={isMobileMenuOpen}
              onToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              isDarkMode={isDarkMode}
              toggleTheme={() => setIsDarkMode(!isDarkMode)}
              activeView={viewText}
            />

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
                    className="fixed top-[110px] left-6 w-64 z-40 lg:hidden"
                  >
                    <SidebarCard
                      className="shadow-2xl border border-slate-100 dark:border-neutral-800 h-full"
                      isDarkMode={isDarkMode}
                      toggleTheme={() => setIsDarkMode(!isDarkMode)}
                      onSearchClick={handleSearchClick}
                    />
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            <SearchPopup isOpen={isSearchPopupOpen} onClose={() => setIsSearchPopupOpen(false)} />

            <div className="flex-1 overflow-y-auto p-4">
              <h1 className="text-3xl font-bold mb-4 text-slate-800 dark:text-white">Education & LMS Dashboard</h1>
              <p className="text-slate-600 dark:text-slate-400">Manage courses, students, and progress.</p>
            </div>
          </main>
        </div>
      </div>
    </DashboardLoader>
  );
}
