import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Command, Search, Bell, Globe, MessageSquare,
  LayoutGrid, ChevronRight, Layers,
  Lock, Unlock, PenTool,
  Home, Info, Briefcase, Box, CreditCard, Star, Mail
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { getMenuForCard, MenuItem } from '@/lib/menuRegistry';
import { t } from '@/lib/i18n';

// ─────────────────────────────────────────────────────────────
//  Types
// ─────────────────────────────────────────────────────────────

const DEFAULT_MENU: any[] = [];

interface SidebarCardProps {
  className?: string;
  isCollapsed?: boolean;
  isLocked?: boolean;
  onToggleLock?: () => void;
  isDarkMode?: boolean;
  toggleTheme?: () => void;
  onSearchClick?: () => void;
  onLanguageClick?: () => void;
  onNotificationClick?: () => void;
  notificationCount?: number;
  activeCard?: { location: string; stats: string; themeColor: string } | null;
  selectedCountry?: { code: string; name: string; flag: string };
}

// ─────────────────────────────────────────────────────────────
//  Skeleton loader row
// ─────────────────────────────────────────────────────────────

function SkeletonRow({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: [0.4, 1, 0.4] }}
      transition={{ duration: 1.4, repeat: Infinity, delay }}
      className="h-9 rounded-xl bg-slate-100 dark:bg-neutral-800"
    />
  );
}

// ─────────────────────────────────────────────────────────────
//  Component
// ─────────────────────────────────────────────────────────────

export function SidebarCard({
  className = '',
  isCollapsed = false,
  isLocked = true,
  onToggleLock,
  isDarkMode,
  toggleTheme,
  onSearchClick,
  onLanguageClick,
  onNotificationClick,
  notificationCount = 0,
  activeCard,
  selectedCountry,
}: SidebarCardProps) {
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<string>('');

  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const currentTab = searchParams.get('tab') || 'product';

  // Fetch (lookup) menu when hovered card changes
  useEffect(() => {
    if (!activeCard) {
      setMenuItems([]);
      setExpandedMenus([]);
      setCurrentLocation('');
      return;
    }
    if (activeCard.location === currentLocation) return;

    setIsLoading(true);
    setMenuItems([]);
    setExpandedMenus([]);

    const timer = setTimeout(() => {
      const items = getMenuForCard(activeCard.location);
      setMenuItems(items);
      setCurrentLocation(activeCard.location);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [activeCard?.location]);

  const toggleSubmenu = (id: string) => {
    setExpandedMenus(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const themeColor = activeCard?.themeColor ?? '215 70% 50%';

  return (
    <div className={cn(
      'bg-white dark:bg-black rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)] border border-slate-100 dark:border-neutral-800 flex flex-col transition-all duration-300 relative',
      isCollapsed ? 'p-2' : 'p-3 md:p-4',
      className
    )}>

      {/* ── Dynamic tint overlay ── */}
      <AnimatePresence>
        {activeCard && (
          <motion.div
            key="tint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.04 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{ backgroundColor: `hsl(${themeColor})` }}
          />
        )}
      </AnimatePresence>

      {/* ── Brand Header ── */}
      <div className={cn(
        'flex items-center gap-3 px-2 py-2 mb-2 transition-all duration-300 relative z-10',
        isCollapsed ? 'justify-center px-0' : ''
      )}>
        <motion.div
          className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0"
          animate={{
            background: activeCard
              ? `linear - gradient(135deg, hsl(${themeColor}), hsl(${themeColor} / 0.7))`
              : 'linear-gradient(135deg, #2563eb, #4f46e5)',
            boxShadow: activeCard
              ? `0 8px 20px - 4px hsl(${themeColor} / 0.4)`
              : '0 8px 20px -4px rgba(37,99,235,0.3)',
          }}
          transition={{ duration: 0.4 }}
        >
          <PenTool className="text-white w-5 h-5" />
        </motion.div>

        <div className={cn(
          'flex flex-col overflow-hidden transition-all duration-300 origin-left',
          isCollapsed ? 'w-0 opacity-0 scale-95' : 'w-auto opacity-100 scale-100'
        )}>
          <AnimatePresence mode="wait">
            {activeCard ? (
              <motion.div key="active-title"
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                className="flex flex-col"
              >
                <h2 className="text-base font-bold text-slate-900 dark:text-white leading-tight whitespace-nowrap">
                  {activeCard.location}
                </h2>
                <span className="text-[11px] font-semibold whitespace-nowrap" style={{ color: `hsl(${themeColor})` }}>
                  {t('modulePreview', selectedCountry?.code)}
                </span>
              </motion.div>
            ) : (
              <motion.div key="default-title"
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                className="flex flex-col"
              >
                <h2 className="text-base font-bold text-slate-900 dark:text-white leading-tight whitespace-nowrap">
                  ResourcePen
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium whitespace-nowrap">
                  {t('premiumDashboards', selectedCountry?.code)}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Lock toggle — floating circle tab on the right border ── */}
      {onToggleLock && (!isCollapsed || !isLocked) && (
        <button
          onClick={(e) => { e.stopPropagation(); onToggleLock(); }}
          className="absolute top-[22px] right-0 translate-x-1/2 w-7 h-7 rounded-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 shadow-md hover:shadow-lg flex items-center justify-center transition-all duration-200 z-30 cursor-pointer"
          title={isLocked ? 'Click to unlock sidebar' : 'Click to lock sidebar'}
        >
          <div className={cn(
            'w-2.5 h-2.5 rounded-full transition-all duration-300',
            isLocked
              ? 'bg-red-400 shadow-[0_0_6px_rgba(239,68,68,0.8)]'
              : 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]'
          )} />
        </button>
      )}

      {/* ── Mobile Search ── */}
      <div className="lg:hidden px-2 mb-2 relative z-10">
        <div onClick={onSearchClick}
          className="flex items-center gap-3 bg-slate-50 dark:bg-neutral-900 p-2.5 rounded-xl border border-slate-100 dark:border-neutral-800 cursor-pointer text-slate-400"
        >
          <Search size={18} />
          <span className="text-sm font-medium">Search...</span>
        </div>
      </div>

      {/* ── Menu area ── */}
      <div className="flex flex-col flex-1 overflow-y-auto relative z-10 px-1 pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <AnimatePresence mode="wait">

          {/* Default menu (No active card hovered) */}
          {!activeCard && (
            <motion.div key="default"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex flex-col gap-1.5 mt-2 px-1"
            >
              {DEFAULT_MENU.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  onClick={() => navigate(`?tab=${item.id}`)}
                  className={cn(
                    'flex items-center transition-all duration-300 cursor-pointer select-none group relative',
                    isCollapsed
                      ? 'justify-center w-[46px] h-[46px] p-0 rounded-2xl hover:bg-[#F4F7FA] dark:hover:bg-white/5 mx-auto'
                      : 'justify-between px-4 py-3 w-full rounded-2xl hover:bg-[#F4F7FA] dark:hover:bg-white/5',
                    currentTab === item.id && 'accent-bg-subtle'
                  )}
                >
                  <div className={cn(
                    "flex items-center min-w-0 transition-transform duration-300",
                    !isCollapsed && "gap-4 group-hover:translate-x-1"
                  )}>
                    <span className={cn(
                      "flex-shrink-0 transition-colors duration-300",
                      currentTab === item.id ? "accent-text" : "text-slate-400 group-hover:accent-text"
                    )}>
                      {item.icon}
                    </span>
                    {!isCollapsed && (
                      <span className={cn(
                        "text-[15px] font-medium transition-colors duration-300 truncate",
                        currentTab === item.id ? "text-slate-900 dark:text-white" : "text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white"
                      )}>
                        {item.label}
                      </span>
                    )}
                  </div>
                  {!isCollapsed && currentTab === item.id && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute left-0 w-1 h-6 rounded-r-full accent-bg"
                    />
                  )}
                  {item.id === 'notifications' && notificationCount > 0 && (
                    <span className={cn(
                      "flex items-center justify-center bg-rose-500 text-white font-bold rounded-full text-[10px]",
                      isCollapsed ? "absolute top-2 right-2 size-4" : "size-5 px-1.5"
                    )}>
                      {notificationCount > 99 ? '99+' : notificationCount}
                    </span>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Skeleton while loading */}
          {activeCard && isLoading && (
            <motion.div key="skeleton"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex flex-col gap-2 px-1 pt-1"
            >
              {!isCollapsed && (
                <div className="mb-1 px-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 dark:text-slate-600">
                    Loading menu…
                  </span>
                </div>
              )}
              {Array.from({ length: 7 }).map((_, i) => (
                <SkeletonRow key={i} delay={i * 0.06} />
              ))}
            </motion.div>
          )}

          {/* Real menu */}
          {activeCard && !isLoading && menuItems.length > 0 && (
            <motion.div key={`menu - ${activeCard.location} `}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="flex flex-col gap-1.5 mt-2 px-1"
            >
              {!isCollapsed && (
                <div className="mb-2 px-3">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    {activeCard.location}
                  </span>
                </div>
              )}

              {menuItems.map((item, index) => {
                const isExpanded = expandedMenus.includes(item.id);
                return (
                  <div key={item.id} className="flex flex-col">
                    <motion.div
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03, duration: 0.3, ease: 'easeOut' }}
                      onClick={() => item.submenu && toggleSubmenu(item.id)}
                      className={cn(
                        'flex items-center transition-all duration-300 cursor-pointer select-none group',
                        isCollapsed
                          ? 'justify-center w-[46px] h-[46px] p-0 rounded-2xl hover:bg-[#F4F7FA] dark:hover:bg-white/5 mx-auto'
                          : 'justify-between px-4 py-3 w-full rounded-2xl hover:bg-[#F4F7FA] dark:hover:bg-white/5',
                      )}
                    >
                      {isCollapsed ? (
                        <span className="text-[#5C728A] dark:text-slate-400 group-hover:text-[#2E3C4D] dark:group-hover:text-slate-200 transition-colors flex items-center justify-center group-hover:scale-110 duration-300">
                          <Layers size={20} strokeWidth={1.75} />
                        </span>
                      ) : (
                        <>
                          <div className="flex items-center gap-4 min-w-0 group-hover:translate-x-1 transition-transform duration-300">
                            <span
                              className="flex-shrink-0 transition-colors duration-300"
                              style={{ color: `hsl(${themeColor})` }}
                            >
                              {item.icon ?? <Layers size={20} strokeWidth={1.75} />}
                            </span>
                            <span className="text-[15px] font-medium text-[#5C728A] dark:text-slate-400 group-hover:text-[#2E3C4D] dark:group-hover:text-white transition-colors duration-300 truncate tracking-wide">{item.label}</span>
                          </div>
                          {item.submenu && (
                            <ChevronRight
                              size={16}
                              strokeWidth={2}
                              className={cn(
                                'text-slate-400 flex-shrink-0 transition-transform duration-300 ml-1',
                                isExpanded && 'rotate-90'
                              )}
                            />
                          )}
                        </>
                      )}
                    </motion.div>

                    {/* Submenu */}
                    <AnimatePresence>
                      {!isCollapsed && item.submenu && isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div
                            className="flex flex-col gap-0.5 py-1 pl-8 pr-2 border-l-2 ml-5 mb-1"
                            style={{ borderColor: `hsl(${themeColor} / 0.25)` }}
                          >
                            {item.submenu.map((sub) => (
                              <div
                                key={sub}
                                className="px-3 py-1.5 text-[12px] font-medium rounded-lg cursor-pointer transition-colors text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-neutral-900/50"
                              >
                                {sub}
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          )}

        </AnimatePresence>

        {/* Mobile bottom row */}
        {!isCollapsed && (
          <div className="lg:hidden mt-auto pt-3 border-t border-slate-100 dark:border-neutral-800">
            <div className="flex items-center justify-around">
              <button
                onClick={onLanguageClick}
                className="relative p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-neutral-900 text-slate-500 dark:text-slate-400 group transition-all duration-300 ease-out"
                aria-label="Select Country"
              >
                <Globe size={22} className="group-hover:rotate-12 transition-transform duration-300 ease-out group-hover:accent-text" />
                <AnimatePresence>
                  {selectedCountry && (
                    <motion.div
                      key={selectedCountry.code}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="absolute bottom-[4px] right-[4px] flex items-center justify-center bg-white dark:bg-black rounded-[3px] ring-[2px] ring-white dark:ring-[#0a0a0a] shadow-[0_2px_4px_rgba(0,0,0,0.1)] z-10 overflow-hidden"
                      style={{ width: 16, height: 12 }}
                    >
                      <img
                        src={`https://flagcdn.com/w20/${selectedCountry.code.substring(0, 2)}.png`}
                        srcSet={`https://flagcdn.com/w40/${selectedCountry.code.substring(0, 2)}.png 2x`}
                        alt={selectedCountry.name}
                        className="w-full h-full object-cover rounded-[1px]"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
              <button
                onClick={onNotificationClick}
                className="relative p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-neutral-900 text-slate-500 dark:text-slate-400 group transition-all duration-300 ease-out"
                aria-label="Notifications"
              >
                <Bell size={22} className="group-hover:rotate-12 transition-transform duration-300 ease-out group-hover:text-[#CA8A04] dark:group-hover:text-[#FBBC05]" />
                {notificationCount > 0 && (
                  <span className="absolute top-[6px] right-[6px] flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500 ring-2 ring-white dark:ring-black"></span>
                  </span>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── Sidebar Footer ── */}
      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-auto pt-4 border-t border-slate-100 dark:border-neutral-800 flex flex-col gap-3 px-2 pb-2 relative z-10"
          >
            <div className="flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 font-medium px-2">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>ResourcePen System</span>
              </div>
              <span>v1.0.4</span>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
