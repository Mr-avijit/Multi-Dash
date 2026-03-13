"use client";

import * as React from "react"
import { Bell, GripVertical, Trash2, Archive, ChevronRight } from "lucide-react"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "motion/react"
import { t } from "@/lib/i18n"
import { apiGetNotifications, apiDeleteNotification, apiMarkNotificationRead } from "@/lib/api"
import { formatDistanceToNow } from "date-fns"
import { cn } from "@/lib/utils"

interface NotificationItem {
    id: string
    title: string
    description: string
    time: string
}

interface NotificationsWithActionsProps {
    items?: NotificationItem[]
    placement?: "top" | "right" | "bottom" | "left"
    selectedCountryCode?: string
}

export default function NotificationsWithActions({
    placement = "bottom",
    selectedCountryCode = 'us'
}: NotificationsWithActionsProps) {
    const [notifications, setNotifications] = React.useState<any[]>([])
    const [activeId, setActiveId] = React.useState<string | null>(null)
    const [isLoading, setIsLoading] = React.useState(true)

    const fetchNotifications = async () => {
        setIsLoading(true);
        const data = await apiGetNotifications();
        const transformed = data.map(n => ({
            id: String(n.id),
            title: n.title,
            description: n.description,
            time: formatDistanceToNow(new Date(n.created_at), { addSuffix: true }),
            read: n.read
        }));
        setNotifications(transformed);
        setIsLoading(false);
    };

    React.useEffect(() => {
        fetchNotifications();
    }, []);

    const handleArchive = async (id: string) => {
        await apiMarkNotificationRead(Number(id));
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
        setActiveId(null)
    }

    const handleDelete = async (id: string) => {
        await apiDeleteNotification(Number(id));
        setNotifications((prev) => prev.filter((n) => n.id !== id))
        setActiveId(null)
    }

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <Popover>
            <PopoverTrigger asChild>
                <button className="relative flex size-10 items-center justify-center shrink-0 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-full transition-colors outline-none">
                    <Bell size={20} strokeWidth={2} />
                    {unreadCount > 0 && (
                        <span className="absolute top-2 right-2 flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                        </span>
                    )}
                </button>
            </PopoverTrigger>
            <PopoverContent
                className="w-[360px] p-0 border-slate-200 dark:border-neutral-800 bg-white dark:bg-[#1c1c1c] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.3)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)] rounded-[24px] overflow-hidden"
                align="end"
                side={placement}
                sideOffset={28}
                alignOffset={-4}
            >
                <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.98, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                    transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 25,
                        mass: 1
                    }}
                >
                    <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-neutral-800">
                        <h3 className="font-semibold text-sm text-slate-900 dark:text-white">{t('notifications', selectedCountryCode)}</h3>
                        {unreadCount > 0 && (
                            <Badge variant="secondary" className="text-[10px] px-2 py-0.5 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                                {unreadCount} {t('new_badge', selectedCountryCode)}
                            </Badge>
                        )}
                    </div>
                    <Card className="max-h-[360px] overflow-y-auto no-scrollbar rounded-none border-none shadow-none bg-transparent">
                        {isLoading ? (
                            <div className="p-12 text-center text-sm text-slate-400">Loading...</div>
                        ) : notifications.length === 0 ? (
                            <div className="p-8 text-sm text-slate-500 dark:text-slate-400 text-center flex flex-col items-center justify-center gap-3">
                                <Bell className="size-8 text-slate-300 dark:text-slate-600 opacity-50" />
                                <p>{t('all_caught_up', selectedCountryCode)}</p>
                            </div>
                        ) : (
                            <ul className="divide-y divide-slate-100 dark:divide-neutral-800/50">
                                {notifications.map((item) => {
                                    const isActive = activeId === item.id
                                    return (
                                        <li
                                            key={item.id}
                                            className={cn(
                                                "flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-colors group relative",
                                                item.read ? "opacity-60" : "opacity-100"
                                            )}
                                        >
                                            {!item.read && (
                                                <div className="absolute left-1.5 size-1.5 bg-blue-500 rounded-full" />
                                            )}
                                            {/* Left text with animation */}
                                            <motion.div
                                                animate={{ x: isActive ? -40 : 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="flex-1 min-w-0"
                                            >
                                                <div className="flex justify-between items-start mb-1 gap-2">
                                                    <span className="font-medium text-sm text-slate-900 dark:text-slate-100 truncate">{item.title}</span>
                                                    <span className="text-[10px] whitespace-nowrap text-slate-400 dark:text-slate-500 shrink-0 mt-0.5">
                                                        {item.time}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed truncate">
                                                    {item.description}
                                                </p>
                                            </motion.div>

                                            {/* Right side controls */}
                                            <div className="ml-2 flex items-center shrink-0 bg-white/50 dark:bg-black/50 backdrop-blur-sm rounded-lg p-0.5 shadow-sm opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity absolute right-4">
                                                {isActive ? (
                                                    <div className="flex items-center space-x-1">
                                                        <button
                                                            className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-neutral-700 transition-colors"
                                                            onClick={() => handleArchive(item.id)}
                                                            title="Archive"
                                                        >
                                                            <Archive className="size-3.5 text-slate-500 dark:text-slate-400" />
                                                        </button>
                                                        <button
                                                            className="p-1.5 rounded-md hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
                                                            onClick={() => handleDelete(item.id)}
                                                            title="Delete"
                                                        >
                                                            <Trash2 className="size-3.5 text-red-500 dark:text-red-400" />
                                                        </button>
                                                        <button
                                                            className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-neutral-700 transition-colors"
                                                            onClick={() => setActiveId(null)}
                                                        >
                                                            <ChevronRight className="size-3.5 text-slate-500 dark:text-slate-400" />
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <button
                                                        className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors"
                                                        onClick={() =>
                                                            setActiveId(isActive ? null : item.id)
                                                        }
                                                    >
                                                        <GripVertical className="size-4 text-slate-400" />
                                                    </button>
                                                )}
                                            </div>
                                        </li>
                                    )
                                })}
                            </ul>
                        )}
                    </Card>

                    {notifications.length > 0 && (
                        <div className="p-3 bg-slate-50/50 dark:bg-neutral-800/30 border-t border-slate-100 dark:border-neutral-800">
                            <button
                                onClick={() => {
                                    const searchParams = new URLSearchParams(window.location.search);
                                    searchParams.set('tab', 'notifications');
                                    window.history.pushState({}, '', `?${searchParams.toString()}`);
                                    window.dispatchEvent(new PopStateEvent('popstate'));
                                }}
                                className="w-full py-2 flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 hover:text-indigo-600 dark:text-slate-500 dark:hover:text-indigo-400 transition-colors group"
                            >
                                <span>View all notifications</span>
                                <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                            </button>
                        </div>
                    )}
                </motion.div>
            </PopoverContent>
        </Popover>
    )
}
