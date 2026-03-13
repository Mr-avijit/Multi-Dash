import React, { useState, useEffect } from 'react';
import {
  Command, Search, Globe, Bell, MessageSquare, ChevronRight,
  LayoutDashboard, Users, Wallet, ArrowRightLeft, CreditCard,
  Landmark, TrendingUp, Building2, ShieldAlert,
  PieChart, MapPin, Settings,
  HelpCircle, Lock, LogOut
} from 'lucide-react';
import { cn } from "@/lib/utils";
import { ThemeToggle } from '@/components/ThemeToggle';
import { UserDropdown } from '@/components/ui/user-dropdown';
import { motion, AnimatePresence } from 'motion/react';

export const FINANCE_MENU = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    defaultView: 'Overview / Home',
    icon: <LayoutDashboard size={20} />,
    submenu: ['Overview / Home', 'Executive Summary', 'Branch Dashboard', 'Real-Time Analytics']
  },
  {
    id: 'customers',
    label: 'Customer Management',
    defaultView: 'All Customers',
    icon: <Users size={20} />,
    submenu: ['All Customers', 'Individual Customers (Retail)', 'Corporate Customers (Business)', 'KYC Verification', 'Customer Onboarding', 'Customer Profiles', 'Blacklisted Customers', 'Customer Support Tickets']
  },
  {
    id: 'accounts',
    label: 'Account Management',
    defaultView: 'All Accounts',
    icon: <Wallet size={20} />,
    submenu: ['All Accounts', 'Savings Accounts', 'Current / Checking Accounts', 'Fixed Deposit Accounts', 'Recurring Deposit Accounts', 'Joint Accounts', 'Dormant Accounts', 'Account Opening Requests', 'Account Closure Requests', 'Account Statements']
  },
  {
    id: 'transactions',
    label: 'Transactions',
    defaultView: 'All Transactions',
    icon: <ArrowRightLeft size={20} />,
    submenu: ['All Transactions', 'Fund Transfers', 'Deposits', 'Withdrawals', 'Payment History', 'Pending Transactions', 'Failed / Reversed Transactions', 'Transaction Limits', 'Transaction Disputes']
  },
  {
    id: 'cards',
    label: 'Cards Management',
    defaultView: 'All Cards',
    icon: <CreditCard size={20} />,
    submenu: ['All Cards', 'Debit Cards', 'Credit Cards', 'Prepaid Cards', 'Virtual Cards', 'Card Issuance Requests', 'Card Block / Unblock', 'Card Limit Management', 'PIN Management', 'Card Transaction History']
  },
  {
    id: 'loans',
    label: 'Loans & Credit',
    defaultView: 'All Loans',
    icon: <Landmark size={20} />,
    submenu: ['All Loans', 'Personal Loans', 'Home / Mortgage Loans', 'Auto Loans', 'Gold Loans', 'Business Loans', 'Education Loans', 'Loan Applications', 'Loan Repayments', 'EMI Schedule', 'Overdue / NPA Loans', 'Loan Restructuring', 'Collateral Management']
  },
  {
    id: 'investments',
    label: 'Investments',
    defaultView: 'All Investment Products',
    icon: <TrendingUp size={20} />,
    submenu: ['All Investment Products', 'Fixed Deposits (FD)', 'Recurring Deposits (RD)', 'Mutual Funds', 'Stocks & Equities', 'Bonds & Securities', 'Portfolio Management', 'Investment Applications', 'Maturity Alerts']
  },
  {
    id: 'treasury',
    label: 'Treasury Management',
    defaultView: 'Cash & Liquidity Management',
    icon: <Building2 size={20} />,
    submenu: ['Cash & Liquidity Management', 'Interbank Transactions', 'Foreign Exchange (Forex)', 'Money Market Operations', 'Investment Portfolio', 'Treasury Reports']
  },
  {
    id: 'fraud',
    label: 'Fraud & Risk Management',
    defaultView: 'Fraud Alerts',
    icon: <ShieldAlert size={20} />,
    submenu: ['Fraud Alerts', 'Suspicious Activity Reports (SAR)', 'AML (Anti-Money Laundering) Monitor', 'Risk Assessment', 'Blocked Accounts', 'Fraud Cases', 'Compliance Reports', 'Audit Trail / Logs']
  },
  {
    id: 'reports',
    label: 'Reports & Analytics',
    defaultView: 'Financial Reports',
    icon: <PieChart size={20} />,
    submenu: ['Financial Reports', 'Transaction Reports', 'Customer Reports', 'Loan Reports', 'Card Reports', 'Branch-wise Reports', 'Regulatory Reports', 'Custom Report Builder', 'Scheduled Reports']
  },
  {
    id: 'notifications',
    label: 'Notifications & Alerts',
    defaultView: 'All Notifications',
    icon: <Bell size={20} />,
    submenu: ['All Notifications', 'System Alerts', 'Customer Alerts', 'Fraud Alerts', 'Compliance Alerts', 'Alert Templates', 'Notification Settings']
  },
  {
    id: 'branch',
    label: 'Branch Management',
    defaultView: 'All Branches',
    icon: <MapPin size={20} />,
    submenu: ['All Branches', 'Add New Branch', 'Branch Performance', 'ATM Management', 'Branch Staff', 'Branch Settings']
  },
  {
    id: 'settings',
    label: 'Settings',
    defaultView: 'General Settings',
    icon: <Settings size={20} />,
    submenu: ['General Settings', 'Bank Profile & Branding', 'Interest Rate Management', 'Fee & Charge Management', 'Currency Settings', 'Tax Configuration', 'Email & SMS Templates', 'API Integrations', 'Security Settings', 'Backup & Data Management', 'System Logs']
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
  activeView = 'Overview / Home'
}: SidebarCardProps) {
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  useEffect(() => {
    const activeItem = FINANCE_MENU.find(item =>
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
    if (subItem) {
      // Clicking a submenu item → navigate directly
      onNavigate?.(subItem);
    } else if (item.submenu && !isCollapsed) {
      // Clicking a parent with submenu → expand AND navigate to defaultView
      toggleSubmenu(item.id);
      if (item.defaultView) {
        onNavigate?.(item.defaultView);
      }
    } else {
      // No submenu (collapsed or direct item)
      const view = item.defaultView ?? item.label;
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
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 flex-shrink-0">
          <Building2 className="text-white w-5 h-5" />
        </div>

        <div className={cn(
          "flex flex-col overflow-hidden transition-all duration-300 origin-left",
          isCollapsed ? "w-0 opacity-0 scale-95" : "w-auto opacity-100 scale-100"
        )}>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-tight whitespace-nowrap">FinanceCore Bank</h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium whitespace-nowrap">Dashboard UI</span>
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
          {FINANCE_MENU.map((item, index) => {
            const isItemActive = isActive(item);
            const isExpanded = expandedMenus.includes(item.id);

            return (
              <div key={item.id + item.label} className="flex flex-col">
                <div
                  className={cn(
                    "flex items-center transition-all duration-200 group cursor-pointer overflow-hidden whitespace-nowrap select-none",
                    isCollapsed
                      ? "justify-center w-10 h-10 p-0 rounded-xl hover:bg-slate-100 dark:hover:bg-neutral-800"
                      : "justify-between px-3 py-2.5 w-full rounded-lg hover:bg-slate-50 dark:hover:bg-neutral-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200",
                    !isCollapsed && isItemActive && !item.submenu && "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 font-medium"
                  )}
                  onClick={() => handleMenuClick(item)}
                >
                  {isCollapsed ? (
                    <div className={cn(
                      "flex items-center justify-center w-full h-full relative group rounded-xl",
                      isItemActive && "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400"
                    )}>
                      <span className={cn(
                        "transition-colors duration-300 flex items-center justify-center",
                        isItemActive ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400"
                      )}>
                        {item.icon}
                      </span>
                      {isItemActive && (
                        <div className="absolute right-1 top-1 w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                      )}
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-3">
                        <span className={cn(
                          "transition-colors duration-300 flex items-center justify-center",
                          isItemActive ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                        )}>
                          {item.icon}
                        </span>
                        <span className={cn(
                          "font-medium text-sm transition-colors",
                          isExpanded ? "text-slate-900 dark:text-white font-semibold" : "",
                          isItemActive && !item.submenu ? "text-indigo-600 dark:text-indigo-400" : ""
                        )}>
                          {item.label}
                        </span>
                      </div>
                      {item.submenu && (
                        <ChevronRight
                          size={16}
                          className={cn(
                            "text-slate-400 transition-transform duration-200 ml-auto",
                            isExpanded ? "rotate-90 text-indigo-600 dark:text-indigo-400" : ""
                          )}
                        />
                      )}
                    </>
                  )}
                </div>

                <AnimatePresence>
                  {!isCollapsed && item.submenu && isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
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
                                  ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/10"
                                  : "text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-neutral-900/50"
                              )}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleMenuClick(item, subItem);
                              }}
                            >
                              {subItem}
                              {isSubActive && <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />}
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

        {/* Bottom Sidebar Items */}
        <div className={cn(
          "mt-6 pt-6 border-t border-slate-100 dark:border-neutral-800 flex flex-col gap-1",
          isCollapsed ? "items-center" : "px-0"
        )}>
          {[
            { label: 'Help & Documentation', icon: <HelpCircle size={20} /> },
            { label: 'Support / Contact Us', icon: <MessageSquare size={20} /> },
            { label: 'Lock Screen', icon: <Lock size={20} /> },
            { label: 'Logout', icon: <LogOut size={20} className="text-red-500 group-hover:text-red-600" />, customHoverText: "text-red-600", customHoverBg: "hover:bg-red-50 dark:hover:bg-red-500/10" }
          ].map((item, idx) => (
            <div
              key={idx}
              onClick={() => {
                if (item.label === 'Help & Documentation' || item.label === 'Support / Contact Us') {
                  onNavigate?.(item.label);
                }
              }}
              className={cn(
                "flex items-center transition-all duration-200 group cursor-pointer overflow-hidden whitespace-nowrap",
                isCollapsed
                  ? "justify-center w-10 h-10 p-0 rounded-xl hover:bg-slate-100 dark:hover:bg-neutral-800"
                  : `justify-start gap-3 px-3 py-2 w-full rounded-lg text-slate-600 dark:text-slate-400 ${item.customHoverBg || 'hover:bg-slate-50 dark:hover:bg-neutral-900'} hover:text-slate-900 dark:hover:text-slate-200`,
                activeView === item.label && !isCollapsed && "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400 font-bold hover:text-indigo-700 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20",
                activeView === item.label && isCollapsed && "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400"
              )}>
              <span className={cn(
                "transition-colors duration-300 flex items-center justify-center",
                isCollapsed ? "text-slate-400" : "text-slate-400",
                activeView === item.label && "text-indigo-600 dark:text-indigo-500"
              )}>
                {item.icon}
              </span>
              {!isCollapsed && (
                <span className={cn("font-medium text-sm transition-colors", item.customHoverText || "group-hover:text-slate-600 dark:group-hover:text-slate-300")}>
                  {item.label}
                </span>
              )}
            </div>
          ))}
        </div>



        {/* Footer */}
        {!isCollapsed && (
          <div className="mt-4 flex flex-col items-center justify-center text-center gap-1 opacity-60">
            <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500">v3.5.1</span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500">&copy; 2025 FinanceCore Bank</span>
          </div>
        )}

        {/* Mobile Only: Shifted Header Components */}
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
    </div>
  );
}
