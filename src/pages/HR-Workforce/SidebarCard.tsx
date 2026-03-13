import { Command, Search, Bell, Globe, MessageSquare } from 'lucide-react';
import { cn } from "@/lib/utils";
import { ThemeToggle } from '@/components/ThemeToggle';
import { UserDropdown } from '@/components/ui/user-dropdown';

interface SidebarCardProps {
  className?: string;
  isCollapsed?: boolean;
  isLocked?: boolean;
  onToggleLock?: () => void;
  isDarkMode?: boolean;
  toggleTheme?: () => void;
  onSearchClick?: () => void;
}

export function SidebarCard({ 
  className = '', 
  isCollapsed = false, 
  isLocked = true, 
  onToggleLock,
  isDarkMode,
  toggleTheme,
  onSearchClick
}: SidebarCardProps) {
  const items = [
    { id: '01', label: 'A' },
    { id: '02', label: 'B' },
    { id: '03', label: 'C' },
    { id: '04', label: 'D' },
  ];

  return (
    <div className={cn(
      "bg-white dark:bg-black rounded-2xl shadow-sm border border-slate-100 dark:border-neutral-800 flex flex-col transition-all duration-300 relative",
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
      
      <div className="flex flex-col gap-2 flex-1 px-2 pb-2">
        {items.map((item) => (
          <div
            key={item.id}
            className={cn(
              "flex items-center rounded-xl bg-slate-50 dark:bg-neutral-900 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300 group cursor-pointer overflow-hidden whitespace-nowrap hover:shadow-md hover:scale-[1.02] active:scale-95",
              isCollapsed ? "justify-center px-0 py-4 w-12 mx-auto" : "justify-between px-4 py-3 lg:py-4 w-full"
            )}
          >
            <span className={cn(
              "font-bold text-slate-400 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors",
              isCollapsed ? "text-sm" : "text-lg"
            )}>
              {item.id}
            </span>
            <span className={cn(
              "text-xl font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-all duration-300",
              isCollapsed ? "w-0 opacity-0 hidden" : "w-auto opacity-100 block"
            )}>
              {item.label}
            </span>
          </div>
        ))}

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
