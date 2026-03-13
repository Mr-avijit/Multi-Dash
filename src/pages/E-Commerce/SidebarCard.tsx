import React, { useState, useEffect } from 'react';
import {
  Command, Search, Bell, Globe, MessageSquare, PieChart, TrendingUp, Wallet, BarChart, Users,
  GraduationCap, FolderKanban, Megaphone, LayoutGrid, Settings, ChevronRight, Home,
  LayoutDashboard, ShoppingBag, ShoppingCart, CreditCard, Truck, FileText, UserCog,
  DollarSign, Layers, HelpCircle, ChevronDown, Box, ClipboardList, UserCheck, Tag,
  Percent, BarChart2, Image, Shield, LifeBuoy
} from 'lucide-react';
import { cn } from "@/lib/utils";
import { ThemeToggle } from '@/components/ThemeToggle';
import { UserDropdown } from '@/components/ui/user-dropdown';
import { motion, AnimatePresence } from 'motion/react';

export const ECOMMERCE_MENU = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboard size={20} />,
    submenu: ['Overview', 'Sales Analytics', 'Revenue Reports', 'Traffic Insights', 'Activity Logs'],
    onClick: undefined
  },
  {
    id: 'products',
    label: 'Products',
    icon: <ShoppingBag size={20} />,
    submenu: ['All Products', 'Add New Product', 'Categories', 'Brands', 'Attributes', 'Variants', 'Inventory', 'Reviews', 'Bulk Upload']
  },
  {
    id: 'orders',
    label: 'Orders',
    icon: <ShoppingCart size={20} />,
    submenu: ['Order Overview', 'Order Manage']
  },
  {
    id: 'customers',
    label: 'Customers',
    icon: <Users size={20} />,
    submenu: ['Customers Overview', 'Customer Manage', 'Customer Groups', 'Loyalty Program', 'Wallet', 'Customer Review', 'Support Tickets', 'Blocked Customers']
  },
  {
    id: 'payments',
    label: 'Payments',
    icon: <CreditCard size={20} />,
    submenu: ['Payment Overview', 'Transactions', 'Payment Methods', 'Payment Gateways', 'Refunds', 'Payouts', 'Payment Logs']
  },
  {
    id: 'shipping',
    label: 'Shipping',
    icon: <Truck size={20} />,
    submenu: ['Shipping Overview', 'Shipping Methods', 'Shipping Zones', 'Delivery Charges', 'Courier Partners', 'Tracking', 'Return Management']
  },
  {
    id: 'marketing',
    label: 'Marketing',
    icon: <Megaphone size={20} />,
    submenu: ['Marketing Overview', 'Coupons', 'Discount Campaigns', 'Flash Sales', 'Email Campaigns', 'SMS Campaigns', 'Push Notifications', 'Affiliate Program', 'SEO Tools']
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: <BarChart2 size={20} />,
    submenu: ['Analytics Overview', 'Sales Reports', 'Product Reports', 'Customer Reports', 'Tax Reports', 'Profit & Loss', 'Export Reports']
  },
  {
    id: 'cms',
    label: 'CMS',
    icon: <FileText size={20} />,
    submenu: ['Media Library', 'Banners', 'FAQs', 'Announcements']
  },
  {
    id: 'users',
    label: 'Users & Roles',
    icon: <UserCog size={20} />,
    submenu: ['User Overview', 'Staff Members', 'Role Permissions', 'User Activity', 'Login History']
  },
  {
    id: 'finance',
    label: 'Finance',
    icon: <DollarSign size={20} />,
    submenu: ['Revenue Summary', 'Expenses', 'Tax Management', 'Commission Management', 'Settlement Reports']
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: <Settings size={20} />,
    submenu: ['General Settings', 'Store Settings', 'Currency Settings', 'Tax Settings', 'Email Settings', 'Notification Settings', 'Security Settings', 'Maintenance Mode']
  },
  {
    id: 'support',
    label: 'Support',
    icon: <LifeBuoy size={20} />,
    submenu: ['Support Overview', 'Help Center', 'Documentation', 'Contact Support', 'Raise Ticket']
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
    const activeItem = ECOMMERCE_MENU.find(item =>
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
      // If it's a submenu item, pass "Parent > Child" or just "Child"
      // If it's a main item without submenu, pass "Label"
      const view = subItem ? subItem : item.label;
      onNavigate?.(view);
    }
    item.onClick?.();
  };

  const isActive = (item: any, subItem?: string) => {
    if (subItem) {
      return activeView === subItem;
    }
    // If it has a submenu, check if any submenu item is active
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
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium whitespace-nowrap">E-Commerce Admin</span>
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
          {ECOMMERCE_MENU.map((item, index) => {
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
      </div>
    </div>
  );
}
