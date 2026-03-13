import { UserAvatar } from './UserAvatar';
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils"
import { Icon } from "@iconify/react";
import { useNavigate, useLocation } from "react-router-dom";
import { goeyToast } from "@/components/ui/goey-toast";
import { t } from '@/lib/i18n';
import { apiLogout } from '@/lib/api';

interface MenuItem {
  icon: string;
  label: string;
  action?: string;
  value?: string;
  badge?: {
    text: string;
    className: string;
  };
  rightIcon?: string;
  iconClass?: string;
  showAvatar?: boolean;
}

const getMenuItems = (countryCode: string): {
  status: MenuItem[];
  profile: MenuItem[];
  account: MenuItem[];
} => ({
  status: [
    { value: "focus", icon: "solar:emoji-funny-circle-line-duotone", label: "Focus" },
    { value: "offline", icon: "solar:moon-sleep-line-duotone", label: "Appear Offline" }
  ],
  profile: [
    { icon: "solar:user-circle-line-duotone", label: t("your_profile", countryCode), action: "profile" },
    { icon: "solar:settings-line-duotone", label: t("settings", countryCode), action: "settings" },
    { icon: "solar:bell-line-duotone", label: "Notifications", action: "notifications" }
  ],
  account: [
    {
      icon: "solar:widget-5-bold-duotone",
      label: "Switch Dashboard",
      action: "switch_dashboard"
    },
    {
      icon: "solar:users-group-rounded-bold-duotone",
      label: "Switch account",
      action: "switch",
      showAvatar: false
    },
    { icon: "solar:logout-2-bold-duotone", label: t("sign_out", countryCode), action: "logout" }
  ]
});

// ─── Read real user from localStorage ───────────────────────────────────────

function getStoredUser() {
  try {
    const raw = localStorage.getItem('user');
    if (!raw) return null;
    const u = JSON.parse(raw);
    const name: string = u.name || 'User';
    const email: string = u.email || '';
    const role: string = u.role || 'user';
    // Derive initials from name (up to 2 chars)
    const initials = name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w: string) => w[0].toUpperCase())
      .join('');
    const gender: string = u.gender || 'other';
    return {
      name,
      username: email,
      avatar: u.avatar || '',
      initials: initials || 'U',
      status: 'online',
      role,
      company: 'ResourcePen',
      gender,
    };
  } catch {
    return null;
  }
}

const DEFAULT_USER = {
  name: 'Guest User',
  username: '',
  avatar: '',
  initials: 'GU',
  status: 'online',
  role: 'guest',
  company: 'ResourcePen',
  gender: '',
};

export const UserDropdown = ({
  onAction = (action: string) => { },
  onStatusChange = (status: string) => { },
  selectedStatus = 'online',
  promoDiscount = '20% off',
  accounts = [],
  selectedCountryCode = 'us'
}) => {
  const MENU_ITEMS = getMenuItems(selectedCountryCode);
  // Re-derive user each render so it always reflects latest localStorage state
  const user = getStoredUser() ?? DEFAULT_USER;

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      online: "text-green-400 bg-green-900/30 border-green-500/50",
      offline: "text-gray-400 bg-gray-800 border-gray-600",
      busy: "text-red-400 bg-red-900/30 border-red-500/50"
    };
    return colors[status.toLowerCase()] || colors.online;
  };

  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const currentTab = searchParams.get('tab') || 'home';

  const handleActionClick = (action?: string) => {
    if (action === 'logout') {
      apiLogout();
      goeyToast.success("Successfully logged out", { description: `See you soon, ${user.name}!` });
      navigate('/auth');
    } else if (action === 'switch_dashboard') {
      navigate('/');
    } else if (['profile', 'settings', 'notifications'].includes(action || '')) {
      navigate(`?tab=${action}`);
    } else if (action) {
      onAction(action);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="outline-none focus:ring-0">
          <UserAvatar
            src={user.avatar}
            name={user.name}
            gender={user.gender}
            size={40}
            className="cursor-pointer border border-slate-200 dark:border-gray-700 shadow-sm transition-transform active:scale-95"
          />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent sideOffset={24} className="no-scrollbar w-[310px] rounded-2xl bg-white dark:bg-[#1c1c1c] border-slate-200 dark:border-gray-800 p-0 shadow-2xl" align="end">
        <section className="bg-transparent p-1">
          <div className="flex items-start gap-3 p-3 border-b border-slate-100 dark:border-gray-800">
            <UserAvatar
              src={user.avatar}
              name={user.name}
              gender={user.gender}
              size={48}
              className="cursor-pointer border border-slate-200 dark:border-gray-700 shadow-sm mt-0.5"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <h3 className="font-semibold text-sm text-slate-900 dark:text-white truncate">{user.name}</h3>
                <Badge className={`${getStatusColor(user.status)} border-[0.5px] text-[10px] px-1.5 py-0 rounded capitalize`}>
                  {user.status}
                </Badge>
              </div>
              <p className="text-slate-500 dark:text-gray-400 text-xs truncate mb-1">{user.username}</p>

              <div className="flex flex-wrap gap-1.5 mt-1">
                {(user as any).role && <Badge variant="secondary" className="text-[10px] px-1.5 py-0 bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 capitalize hover:bg-indigo-50">{(user as any).role}</Badge>}
                {(user as any).company && <Badge variant="secondary" className="text-[10px] px-1.5 py-0 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 hover:bg-blue-50">{(user as any).company}</Badge>}
                {(user as any).gender && <Badge variant="outline" className="text-[10px] px-1.5 py-0 capitalize border-slate-200 dark:border-gray-700">{(user as any).gender}</Badge>}
              </div>
            </div>
          </div>

          <DropdownMenuGroup>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger className="cursor-pointer p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 focus:bg-slate-100 dark:focus:bg-white/10 data-[state=open]:bg-slate-100 dark:data-[state=open]:bg-white/10">
                <span className="flex items-center gap-1.5 font-medium text-slate-600 dark:text-gray-400">
                  <Icon icon="solar:smile-circle-line-duotone" className="size-5 text-slate-500 dark:text-gray-400" />
                  Update status
                </span>
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent className="bg-white dark:bg-[#1c1c1c] border-slate-200 dark:border-gray-800 text-slate-900 dark:text-white shadow-xl">
                  <DropdownMenuRadioGroup value={selectedStatus} onValueChange={onStatusChange}>
                    {MENU_ITEMS.status.map((status, index) => (
                      <DropdownMenuRadioItem className="gap-2 hover:bg-slate-100 dark:hover:bg-white/10 focus:bg-slate-100 dark:focus:bg-white/10 cursor-pointer" key={index} value={status.value}>
                        <Icon icon={status.icon} className="size-5 text-slate-500 dark:text-gray-400" />
                        {status.label}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
          </DropdownMenuGroup>

          <DropdownMenuSeparator className="bg-slate-200 dark:bg-gray-800" />
          <DropdownMenuGroup>
            {MENU_ITEMS.profile.map((item, index) => {
              const isActive = currentTab === item.action;
              return (
                <DropdownMenuItem
                  key={index}
                  className={cn(
                    item.badge || item.showAvatar || item.rightIcon ? "justify-between" : "",
                    "p-2 rounded-lg cursor-pointer transition-colors focus:bg-slate-100 dark:focus:bg-white/10",
                    isActive ? "bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white" : "text-slate-700 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white"
                  )}
                  onClick={() => handleActionClick(item.action)}
                >
                  <span className="flex items-center gap-1.5 font-medium">
                    <Icon
                      icon={item.icon}
                      className={`size-5 ${item.iconClass || (isActive ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-gray-400")}`}
                    />
                    {item.label}
                  </span>
                  {item.badge && (
                    <Badge className={item.badge.className}>
                      {promoDiscount || item.badge.text}
                    </Badge>
                  )}
                  {item.rightIcon && (
                    <Icon
                      icon={item.rightIcon}
                      className={cn("size-4", isActive ? "text-slate-900 dark:text-white" : "text-slate-400 dark:text-gray-400")}
                    />
                  )}
                  {item.showAvatar && (
                    <UserAvatar
                      src={user.avatar}
                      name={user.name}
                      gender={user.gender}
                      size={24}
                      className="cursor-pointer shadow border border-slate-200 dark:border-gray-700"
                    />
                  )}
                </DropdownMenuItem>
              )
            })}
          </DropdownMenuGroup>
        </section>

        <section className="mt-1 p-1 rounded-2xl">
          <DropdownMenuGroup>
            {MENU_ITEMS.account.map((item, index) => {
              const isActive = (currentTab === item.action);
              return (
                <DropdownMenuItem
                  key={index}
                  className={cn(
                    item.badge || item.showAvatar || item.rightIcon ? "justify-between" : "",
                    "p-2 rounded-lg cursor-pointer transition-colors focus:bg-slate-100 dark:focus:bg-white/10",
                    isActive ? "bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white" : "text-slate-700 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white"
                  )}
                  onClick={() => handleActionClick(item.action)}
                >
                  <span className="flex items-center gap-1.5 font-medium">
                    <Icon
                      icon={item.icon}
                      className={`size-5 ${item.iconClass || (isActive ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-gray-400")}`}
                    />
                    {item.label}
                  </span>
                  {item.badge && (
                    <Badge className={item.badge.className}>
                      {promoDiscount || item.badge.text}
                    </Badge>
                  )}
                  {item.rightIcon && (
                    <Icon
                      icon={item.rightIcon}
                      className={cn("size-4", isActive ? "text-slate-900 dark:text-white" : "text-slate-400 dark:text-gray-400")}
                    />
                  )}
                  {item.showAvatar && (
                    <UserAvatar
                      src={user.avatar}
                      name={user.name}
                      gender={user.gender}
                      size={24}
                      className="cursor-pointer shadow border border-slate-200 dark:border-gray-700"
                    />
                  )}
                </DropdownMenuItem>
              )
            })}
          </DropdownMenuGroup>
        </section>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserDropdown;
