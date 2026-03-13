import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'motion/react';
import { Icon } from '@iconify/react';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';
import { 
    apiGetNotifications, 
    apiMarkNotificationRead, 
    apiDeleteNotification, 
    apiMarkAllNotificationsRead,
    NotificationData 
} from '@/lib/api';
import { goeyToast } from '@/components/ui/goey-toast';
import { format, isToday, isYesterday } from 'date-fns';
import { Button } from '@/components/ui/button';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05
        }
    }
} as const;

const itemVariants: Variants = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 400, damping: 30 } }
};

const detailVariants: Variants = {
    hidden: { opacity: 0, scale: 0.98, y: 10 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } },
    exit: { opacity: 0, scale: 0.98, y: -10, transition: { duration: 0.2 } }
};

export function NotificationsPage() {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState<NotificationData[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'inbox' | 'unread' | 'starred' | 'archive'>('inbox');
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [isMobileDetailOpen, setIsMobileDetailOpen] = useState(false);

    const fetchNotifications = async () => {
        setIsLoading(true);
        try {
            const data = await apiGetNotifications();
            setNotifications(data);
        } catch (err) {
            console.error('Failed to fetch notifications', err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchNotifications();
    }, []);

    const handleMarkAsRead = async (id: number) => {
        try {
            const success = await apiMarkNotificationRead(id);
            if (success) {
                setNotifications(prev => 
                    prev.map(n => n.id === id ? { ...n, read: true } : n)
                );
            }
        } catch (err) {
            goeyToast.error('Failed to mark as read');
        }
    };

    const handleDelete = async (id: number) => {
        try {
            const success = await apiDeleteNotification(id);
            if (success) {
                setNotifications(prev => prev.filter(n => n.id !== id));
                if (selectedId === id) {
                    setSelectedId(null);
                    setIsMobileDetailOpen(false);
                }
                goeyToast.success('Notification deleted');
            }
        } catch (err) {
            goeyToast.error('Failed to delete');
        }
    };

    const handleMarkAllAsRead = async () => {
        try {
            const success = await apiMarkAllNotificationsRead();
            if (success) {
                setNotifications(prev => prev.map(n => ({ ...n, read: true })));
                goeyToast.success('All marked as read');
            }
        } catch (err) {
            goeyToast.error('Failed to mark all as read');
        }
    };

    const formatDateShort = (dateStr: string) => {
        const date = new Date(dateStr);
        if (isToday(date)) return format(date, 'h:mm a');
        if (isYesterday(date)) return 'Yesterday';
        return format(date, 'MMM d');
    };

    const tFiltered = notifications.filter(n => {
        if (activeTab === 'unread') return !n.read;
        return true; // We don't have stardom/archive implemented in DB yet, so Inbox maps to All
    });

    const selectedNotification = notifications.find(n => n.id === selectedId);

    const selectMessage = (id: number) => {
        setSelectedId(id);
        setIsMobileDetailOpen(true);
        const notif = notifications.find(n => n.id === id);
        if (notif && !notif.read) {
            handleMarkAsRead(id);
        }
    };

    return (
        <div className="h-full w-full bg-slate-50 dark:bg-black flex flex-col overflow-hidden">
            {/* Top Toolbar */}
            <div className="h-16 shrink-0 border-b border-slate-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md flex items-center justify-between px-4 sm:px-6 z-20">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => navigate('/')}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg text-slate-500 transition-colors"
                    >
                        <Icon icon="solar:arrow-left-linear" className="size-5" />
                    </button>
                    <h1 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">Mailbox</h1>
                </div>

                <div className="flex items-center gap-2">
                    {notifications.some(n => !n.read) && (
                        <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={handleMarkAllAsRead}
                            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20"
                        >
                            Mark all as read
                        </Button>
                    )}
                    <button 
                        onClick={fetchNotifications}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg text-slate-500 transition-colors"
                        title="Refresh"
                    >
                        <Icon icon="solar:refresh-linear" className={cn("size-5", isLoading && "animate-spin")} />
                    </button>
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden relative">
                {/* Left Drawer / Nav */}
                <div className="w-20 lg:w-64 shrink-0 border-r border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col py-4 px-2 lg:px-4 space-y-2 hidden sm:flex">
                    <NavBtn 
                        active={activeTab === 'inbox'} 
                        icon="solar:inbox-line-bold-duotone" 
                        label="Inbox" 
                        count={notifications.length}
                        onClick={() => setActiveTab('inbox')} 
                    />
                    <NavBtn 
                        active={activeTab === 'unread'} 
                        icon="solar:letter-unread-bold-duotone" 
                        label="Unread" 
                        count={notifications.filter(n => !n.read).length}
                        onClick={() => setActiveTab('unread')} 
                    />
                    <div className="pt-4 mt-4 border-t border-slate-100 dark:border-neutral-800 opacity-50">
                        <NavBtn 
                            active={activeTab === 'starred'} 
                            icon="solar:star-bold-duotone" 
                            label="Starred" 
                            onClick={() => setActiveTab('starred')} 
                            disabled
                        />
                        <NavBtn 
                            active={activeTab === 'archive'} 
                            icon="solar:archive-bold-duotone" 
                            label="Archive" 
                            onClick={() => setActiveTab('archive')} 
                            disabled
                        />
                    </div>
                </div>

                {/* List Pane */}
                <div className={cn(
                    "flex-1 flex flex-col bg-white dark:bg-neutral-900 overflow-hidden transition-all duration-300",
                    isMobileDetailOpen ? "max-md:hidden" : "block",
                    selectedId ? "lg:flex-[0.4]" : "lg:flex-1"
                )}>
                    <div className="flex-1 overflow-y-auto no-scrollbar py-1">
                        {isLoading && notifications.length === 0 ? (
                            <div className="py-20 flex flex-col items-center justify-center space-y-4">
                                <Icon icon="line-md:loading-twotone-loop" className="size-10 text-indigo-500" />
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest italic">Syncing...</p>
                            </div>
                        ) : tFiltered.length === 0 ? (
                            <div className="py-20 flex flex-col items-center justify-center text-center px-4">
                                <Icon icon="solar:ghost-line-duotone" className="size-16 text-slate-200 dark:text-neutral-800 mb-4" />
                                <p className="text-sm font-bold text-slate-400">Your mailbox is empty.</p>
                            </div>
                        ) : (
                            <motion.div 
                                variants={containerVariants}
                                initial="hidden"
                                animate="show"
                            >
                                {tFiltered.map((n) => (
                                    <motion.button
                                        key={n.id}
                                        variants={itemVariants}
                                        onClick={() => selectMessage(n.id)}
                                        className={cn(
                                            "w-full text-left group flex items-center gap-3 px-4 py-3 sm:py-3.5 border-b border-slate-50 dark:border-neutral-800/50 transition-all relative overflow-hidden",
                                            selectedId === n.id ? "bg-indigo-50/50 dark:bg-indigo-900/10" : "hover:bg-slate-50 dark:hover:bg-neutral-800/40",
                                            !n.read && "before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-indigo-500"
                                        )}
                                    >
                                        <div className={cn(
                                            "size-9 sm:size-10 rounded-full flex items-center justify-center shrink-0 transition-transform group-hover:scale-105",
                                            n.read ? "bg-slate-100 dark:bg-neutral-800 text-slate-400 outline outline-4 outline-slate-50 dark:outline-neutral-800/30" : "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-500 outline outline-4 outline-indigo-50 dark:outline-indigo-500/10"
                                        )}>
                                            <Icon icon={n.read ? "solar:bell-linear" : "solar:bell-bold-duotone"} className="size-4 sm:size-5" />
                                        </div>

                                        <div className="flex-1 min-w-0 pr-12">
                                            <div className="flex items-center justify-between gap-2 mb-0.5">
                                                <h4 className={cn(
                                                    "text-sm tracking-tight transition-colors",
                                                    n.read ? "text-slate-500 dark:text-slate-400 font-medium" : "text-slate-900 dark:text-white font-bold"
                                                )}>
                                                    {n.title}
                                                </h4>
                                                <span className="text-[10px] sm:text-xs font-medium text-slate-400 uppercase tracking-tighter shrink-0">
                                                    {formatDateShort(n.created_at)}
                                                </span>
                                            </div>
                                            <p className={cn(
                                                "text-xs truncate transition-colors",
                                                n.read ? "text-slate-400 dark:text-slate-500" : "text-slate-600 dark:text-slate-400 font-medium"
                                            )}>
                                                {n.description}
                                            </p>
                                        </div>

                                        {/* Row Action: Delete (always visible on hover) */}
                                        <div className="absolute right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button 
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDelete(n.id);
                                                }}
                                                className="p-1.5 hover:bg-rose-50 dark:hover:bg-rose-900/20 text-slate-400 hover:text-rose-500 rounded-md transition-colors"
                                            >
                                                <Icon icon="solar:trash-bin-trash-linear" className="size-4" />
                                            </button>
                                        </div>
                                    </motion.button>
                                ))}
                            </motion.div>
                        )}
                    </div>
                </div>

                {/* Detail Pane */}
                <div className={cn(
                    "flex-1 bg-white dark:bg-neutral-900 overflow-hidden relative transition-all duration-300 z-10",
                    isMobileDetailOpen ? "max-md:absolute max-md:inset-0 max-md:flex" : "hidden",
                    selectedId ? "lg:flex" : "lg:hidden"
                )}>
                    <AnimatePresence mode="wait">
                        {selectedNotification ? (
                            <motion.div 
                                key={selectedNotification.id}
                                variants={detailVariants}
                                initial="hidden"
                                animate="show"
                                exit="exit"
                                className="flex-1 flex flex-col"
                            >
                                {/* Detail Header */}
                                <div className="h-14 sm:h-16 shrink-0 border-b border-slate-100 dark:border-neutral-800 flex items-center justify-between px-4 sm:px-6 bg-slate-50/50 dark:bg-neutral-800/20">
                                    <div className="flex items-center gap-2">
                                        <button 
                                            onClick={() => setIsMobileDetailOpen(false)}
                                            className="p-2 hover:bg-slate-200 dark:hover:bg-neutral-800 rounded-lg text-slate-500 md:hidden"
                                        >
                                            <Icon icon="solar:arrow-left-linear" className="size-5" />
                                        </button>
                                        <div className="flex items-center gap-2">
                                            <button 
                                                onClick={() => handleDelete(selectedNotification.id)}
                                                className="p-2 hover:bg-rose-50 dark:hover:bg-rose-900/20 text-slate-400 hover:text-rose-500 rounded-lg transition-colors"
                                                title="Delete"
                                            >
                                                <Icon icon="solar:trash-bin-trash-linear" className="size-5" />
                                            </button>
                                            <button 
                                                className="p-2 hover:bg-slate-200 dark:hover:bg-neutral-800 rounded-lg text-slate-400 transition-colors"
                                                title="Mark Star"
                                            >
                                                <Icon icon="solar:star-linear" className="size-5" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        <span>System Alert</span>
                                        <span className="mx-1">•</span>
                                        <span>ID: #{selectedNotification.id}</span>
                                    </div>
                                </div>

                                {/* Body */}
                                <div className="flex-1 overflow-y-auto p-6 sm:p-10">
                                    <div className="max-w-3xl mx-auto space-y-8">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-neutral-800 pb-8">
                                            <div className="space-y-1">
                                                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
                                                    {selectedNotification.title}
                                                </h2>
                                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                                    <div className="size-5 rounded-full bg-indigo-500 flex items-center justify-center text-[10px] text-white font-bold">R</div>
                                                    <span className="font-bold text-slate-900 dark:text-slate-200">ResourcePen Team</span>
                                                    <span>&lt;system@resourcepen.com&gt;</span>
                                                </div>
                                            </div>
                                            <div className="text-right shrink-0">
                                                <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">
                                                    {format(new Date(selectedNotification.created_at), 'MMM d, yyyy')}
                                                </p>
                                                <p className="text-[10px] text-slate-400 font-medium">
                                                    {format(new Date(selectedNotification.created_at), 'h:mm a')}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="prose prose-slate dark:prose-invert max-w-none">
                                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base whitespace-pre-wrap">
                                                {selectedNotification.description}
                                            </p>
                                        </div>

                                        {/* Dynamic content mockup based on title */}
                                        {selectedNotification.title.toLowerCase().includes('welcome') && (
                                            <motion.div 
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="p-6 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-xl shadow-indigo-500/20"
                                            >
                                                <h4 className="font-bold text-lg mb-2">Get Started!</h4>
                                                <p className="text-indigo-100 text-sm mb-4">You're ready to explore your new smart dashboard. Check out the latest features.</p>
                                                <Button 
                                                    onClick={() => navigate('/')}
                                                    className="bg-white text-indigo-600 font-bold hover:bg-indigo-50 border-none w-full sm:w-auto"
                                                >
                                                    Go to Dashboard
                                                </Button>
                                            </motion.div>
                                        )}

                                        <div className="pt-10 border-t border-slate-100 dark:border-neutral-800 mt-10">
                                            <div className="flex gap-2">
                                                <Button variant="outline" size="sm" className="rounded-xl font-bold gap-2">
                                                    <Icon icon="solar:reply-linear" className="size-4" />
                                                    Reply
                                                </Button>
                                                <Button variant="outline" size="sm" className="rounded-xl font-bold gap-2">
                                                    <Icon icon="solar:forward-linear" className="size-4" />
                                                    Forward
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-4">
                                <div className="size-20 rounded-full bg-slate-50 dark:bg-neutral-800/50 flex items-center justify-center text-slate-200 dark:text-neutral-800 mb-2">
                                    <Icon icon="solar:letter-unread-line-duotone" className="size-10" />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-lg font-bold text-slate-900 dark:text-white">Select a message to read</p>
                                    <p className="text-sm text-slate-500 max-w-xs mx-auto">Click on any notification in the list to view the full details and take actions.</p>
                                </div>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}

function NavBtn({ active, icon, label, count, onClick, disabled }: any) {
    return (
        <button
            onClick={disabled ? undefined : onClick}
            className={cn(
                "w-full flex items-center justify-center lg:justify-between px-3 py-2.5 rounded-xl transition-all group",
                active 
                    ? "bg-indigo-50 dark:bg-indigo-900/10 text-indigo-600 dark:text-indigo-400 shadow-sm ring-1 ring-indigo-100 dark:ring-indigo-900/30" 
                    : "text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800/60 hover:text-slate-900 dark:hover:text-white",
                disabled && "opacity-30 cursor-not-allowed grayscale"
            )}
        >
            <div className="flex items-center gap-3">
                <Icon icon={icon} className={cn("size-5 transition-transform group-hover:scale-110", active ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400")} />
                <span className={cn("text-sm font-bold hidden lg:block", active ? "text-indigo-600 dark:text-indigo-400" : "text-slate-600 dark:text-slate-400")}>
                    {label}
                </span>
            </div>
            {count !== undefined && count > 0 && (
                <span className={cn(
                    "hidden lg:flex px-2 py-0.5 rounded-full text-[10px] font-black transition-colors",
                    active ? "bg-indigo-500 text-white" : "bg-slate-100 dark:bg-neutral-800 text-slate-500"
                )}>
                    {count}
                </span>
            )}
        </button>
    );
}
