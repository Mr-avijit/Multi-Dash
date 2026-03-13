import React, { useState, useEffect } from 'react';
import {
  Command, Search, Bell, Globe, MessageSquare, ChevronRight,
  LayoutDashboard, LineChart, Activity, Briefcase, Users,
  Wallet, ShieldAlert, DollarSign, PieChart, Megaphone, Settings
} from 'lucide-react';
import { cn } from "@/lib/utils";
import { ThemeToggle } from '@/components/ThemeToggle';
import { UserDropdown } from '@/components/ui/user-dropdown';
import { motion, AnimatePresence } from 'motion/react';

export const CRYPTO_MENU = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboard size={20} />,
    submenu: ['Overview', 'Real-Time Market Snapshot', 'Portfolio Summary', 'Revenue Summary', 'Live Trading Activity', 'System Status', 'Alerts & Notifications']
  },
  {
    id: 'markets',
    label: 'Markets',
    icon: <LineChart size={20} />,
    submenu: ['All Markets', 'Trading Pairs', 'Add Trading Pair', 'Market Status Control', 'Order Book Monitor', 'Liquidity Management', 'Price Controls', 'Market Analytics']
  },
  {
    id: 'trading',
    label: 'Trading',
    icon: <Activity size={20} />,
    submenu: ['Spot Orders', 'Futures Orders', 'Margin Trading', 'Open Orders', 'Trade History', 'Liquidations', 'Manual Order Control', 'Trading Fee Configuration']
  },
  {
    id: 'portfolio',
    label: 'Portfolio Management',
    icon: <Briefcase size={20} />,
    submenu: ['User Portfolios', 'Asset Distribution', 'Holdings Overview', 'Portfolio Performance', 'Profit & Loss', 'Asset Allocation', 'Exposure Analysis']
  },
  {
    id: 'users',
    label: 'Users',
    icon: <Users size={20} />,
    submenu: ['All Users', 'KYC Verification', 'AML Review', 'Account Restrictions', 'User Wallets', 'Login History', 'Referral Program']
  },
  {
    id: 'wallet',
    label: 'Wallet & Transactions',
    icon: <Wallet size={20} />,
    submenu: ['Deposits', 'Withdrawals', 'Pending Withdrawals', 'Internal Transfers', 'Hot Wallet', 'Cold Wallet', 'Blockchain Monitor', 'Transaction Logs']
  },
  {
    id: 'risk',
    label: 'Risk & Compliance',
    icon: <ShieldAlert size={20} />,
    submenu: ['Risk Monitoring', 'Suspicious Activity', 'Fraud Detection', 'IP Monitoring', 'Withdrawal Limits', 'Compliance Reports', 'Sanction Screening']
  },
  {
    id: 'finance',
    label: 'Finance',
    icon: <DollarSign size={20} />,
    submenu: ['Platform Revenue', 'Fee Management', 'Commission Settings', 'Payout Reports', 'Tax Reports', 'Financial Statements']
  },
  {
    id: 'reports',
    label: 'Reports & Analytics',
    icon: <PieChart size={20} />,
    submenu: ['Trading Volume Report', 'Market Performance', 'User Growth Report', 'Revenue Charts', 'Portfolio Analytics', 'Export Data']
  },
  {
    id: 'announcements',
    label: 'Announcements',
    icon: <Megaphone size={20} />,
    submenu: ['Create Announcement', 'Maintenance Notices', 'Banner Management', 'Email Broadcast', 'Push Notifications']
  },
  {
    id: 'settings',
    label: 'System & Settings',
    icon: <Settings size={20} />,
    submenu: ['Exchange Settings', 'Security Settings', 'API Management', 'Webhooks', 'Role Permissions', 'Admin Users', 'System Logs', 'Maintenance Mode', 'Backup & Restore']
  }
];

interface SidebarCardProps {
  className?: string;
  isCollapsed?: boolean;
  isLocked?: boolean;
  onToggleLock?: () => void;
  isDarkMode?: boolean;
  toggleTheme?: () => void;
  onSearchClick?: () => void;
  onNavigate?: (view: string) => void;
  activeView?: string;
}

export function SidebarCard({
  className = '',
  isCollapsed = false,
  isLocked = true,
  onToggleLock,
  isDarkMode,
  toggleTheme,
  onSearchClick,
  onNavigate,
  activeView = 'Overview'
}: SidebarCardProps) {
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  useEffect(() => {
    const activeItem = CRYPTO_MENU.find(item =>
      item.submenu?.includes(activeView)
    );
    if (activeItem) {
      setExpandedMenus([activeItem.id]);
    }
  }, [activeView]);

  const toggleSubmenu = (id: string) => {
    setExpandedMenus(prev =>
      prev.includes(id) ? [] : [id]
    );
  };

  const handleMenuClick = (item: any, subItem?: string) => {
    if (item.submenu && !subItem && !isCollapsed) {
      toggleSubmenu(item.id);
    } else {
      const view = subItem ? subItem : item.label;
      onNavigate?.(view);
    }
    item.onClick?.();
  };

  const isActive = (item: any, subItem?: string) => {
    if (subItem) {
      return activeView === subItem;
    }
    if (item.submenu) {
      return item.submenu.includes(activeView);
    }
    return activeView === item.label;
  };

  return (
    <div className={cn(
      "bg-white dark:bg-black rounded-2xl shadow-2xl shadow-slate-200/60 dark:shadow-none border border-slate-100 dark:border-neutral-800 flex flex-col transition-all duration-300 relative",
      isCollapsed ? "p-2" : "p-3 md:p-4",
      className
    )}>
      {/* Lock/Unlock Toggle Button */}
      {onToggleLock && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleLock();
          }}
          className="absolute top-8 -right-3 w-6 h-6 rounded-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 shadow-sm hover:bg-slate-50 dark:hover:bg-neutral-800 flex items-center justify-center transition-colors z-50 cursor-pointer"
          title={isLocked ? "Lock sidebar" : "Unlock sidebar"}
        >
          <div
            className={cn(
              "w-2 h-2 rounded-full transition-colors duration-300",
              isLocked ? "bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.5)]" : "bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.5)]"
            )}
          />
        </button>
      )}

      {/* Brand Header */}
      <div className={cn("flex items-center gap-3 px-2 py-2 mb-2 transition-all duration-300 relative z-10", isCollapsed ? "justify-center px-0" : "")}>
        {/* Brand Logo */}
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 flex-shrink-0">
          <Command className="text-white w-5 h-5" />
        </div>

        {/* Brand Name */}
        <div className={cn(
          "flex flex-col overflow-hidden transition-all duration-300 origin-left",
          isCollapsed ? "w-0 opacity-0 scale-95" : "w-auto opacity-100 scale-100"
        )}>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-tight whitespace-nowrap">Acme Corp</h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium whitespace-nowrap">Crypto Trading</span>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="lg:hidden px-2 mb-2 relative z-10">
        <div
          onClick={onSearchClick}
          className="flex items-center gap-3 bg-slate-50 dark:bg-neutral-900 p-2.5 rounded-xl border border-slate-100 dark:border-neutral-800 cursor-pointer text-slate-400"
        >
          <Search size={18} />
          <span className="text-sm font-medium">Search...</span>
        </div>
      </div>

      <div className="flex flex-col gap-2 flex-1 overflow-y-auto relative z-10 px-2 pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className={cn(
          "flex flex-col",
          !isCollapsed ? "gap-1 px-0" : "gap-1 items-center"
        )}>
          {CRYPTO_MENU.map((item, index) => {
            const isItemActive = isActive(item);
            const isExpanded = expandedMenus.includes(item.id);

            return (
              <div key={item.id + item.label} className="flex flex-col">
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.02 }}
                  className={cn(
                    "flex items-center transition-all duration-200 group cursor-pointer overflow-hidden whitespace-nowrap select-none",
                    isCollapsed
                      ? "justify-center w-10 h-10 p-0 rounded-xl hover:bg-slate-100 dark:hover:bg-neutral-800"
                      : "justify-between px-3 py-2.5 w-full rounded-lg hover:bg-slate-50 dark:hover:bg-neutral-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200",
                    !isCollapsed && isItemActive && !item.submenu && "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium"
                  )}
                  onClick={() => handleMenuClick(item)}
                >
                  {isCollapsed ? (
                    <div className={cn(
                      "flex items-center justify-center w-full h-full relative group rounded-xl",
                      isItemActive && "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                    )}>
                      <span className={cn(
                        "transition-colors duration-300 flex items-center justify-center",
                        isItemActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                      )}>
                        {item.icon}
                      </span>
                      {/* Dot indicator for collapsed state */}
                      {isItemActive && (
                        <div className="absolute right-1 top-1 w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                      )}
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-3">
                        <span className={cn(
                          "transition-colors duration-300 flex items-center justify-center",
                          isItemActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                        )}>
                          {item.icon}
                        </span>
                        <span className={cn(
                          "font-medium text-sm transition-colors",
                          isExpanded ? "text-slate-900 dark:text-white font-semibold" : "",
                          isItemActive && !item.submenu ? "text-blue-600 dark:text-blue-400" : ""
                        )}>
                          {item.label}
                        </span>
                      </div>
                      {item.submenu && (
                        <ChevronRight
                          size={16}
                          className={cn(
                            "text-slate-400 transition-transform duration-200 ml-auto",
                            isExpanded ? "rotate-90 text-blue-600 dark:text-blue-400" : ""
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
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col gap-0.5 py-1 pl-10 pr-2">
                        {item.submenu.map((subItem) => {
                          const isSubActive = isActive(item, subItem);
                          return (
                            <div
                              key={subItem}
                              className={cn(
                                "px-3 py-2 text-[13px] font-medium rounded-lg cursor-pointer transition-colors flex items-center justify-between",
                                isSubActive
                                  ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/10"
                                  : "text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-neutral-900/50"
                              )}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleMenuClick(item, subItem);
                              }}
                            >
                              {subItem}
                              {isSubActive && <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />}
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Mobile Only: Shifted Header Components - Compressed Row */}
        <div className="lg:hidden mt-2 pt-3 border-t border-slate-100 dark:border-neutral-800">
          <div className="flex items-center justify-around">
            <button className="p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-neutral-900 text-slate-500 dark:text-slate-400">
              <Globe size={20} />
            </button>
            <button className="relative p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-neutral-900 text-slate-500 dark:text-slate-400">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-black"></span>
            </button>
            <button className="p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-neutral-900 text-slate-500 dark:text-slate-400">
              <MessageSquare size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Theme Toggle (Mobile Only) - REMOVED as per request to keep in Header */}
      {/* {toggleTheme && ( ... )} */}
    </div>
  );
}
