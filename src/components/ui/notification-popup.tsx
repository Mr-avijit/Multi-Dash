"use client";

import React from 'react';
import { Bell, X, Archive, Trash2, ChevronRight, GripVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { t } from '@/lib/i18n';

interface NotificationItem {
    id: string;
    title: string;
    description: string;
    time: string;
}

interface NotificationPopupProps {
    isOpen: boolean;
    onClose: () => void;
    items: NotificationItem[];
    onDelete: (id: string) => void;
    selectedCountryCode: string;
}

export function NotificationPopup({ isOpen, onClose, items, onDelete, selectedCountryCode }: NotificationPopupProps) {
    const [activeId, setActiveId] = React.useState<string | null>(null);

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="relative w-full max-w-sm bg-white dark:bg-neutral-900 rounded-[28px] shadow-2xl border border-slate-200 dark:border-neutral-800 flex flex-col overflow-hidden z-10"
                    >
                        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/30">
                            <div className="flex items-center gap-2">
                                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                                    {t('notifications', selectedCountryCode)}
                                </h3>
                                {items.length > 0 && (
                                    <Badge variant="secondary" className="bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-none px-2 py-0.5 rounded-full text-[10px]">
                                        {items.length} {t('new_badge', selectedCountryCode)}
                                    </Badge>
                                )}
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 bg-white dark:bg-neutral-800 hover:bg-slate-100 dark:hover:bg-neutral-700 border border-slate-200 dark:border-neutral-800 rounded-full transition-colors"
                            >
                                <X className="text-slate-500 w-4 h-4" />
                            </button>
                        </div>

                        <div className="overflow-y-auto max-h-[450px] no-scrollbar">
                            {items.length === 0 ? (
                                <div className="p-12 text-center flex flex-col items-center justify-center gap-4">
                                    <div className="w-16 h-16 rounded-3xl bg-slate-50 dark:bg-neutral-800/50 flex items-center justify-center">
                                        <Bell className="size-8 text-slate-300 dark:text-slate-600" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-900 dark:text-white mb-1">
                                            {t('all_caught_up', selectedCountryCode)}
                                        </p>
                                        <p className="text-sm text-slate-400">Check back later for updates</p>
                                    </div>
                                </div>
                            ) : (
                                <ul className="divide-y divide-slate-100 dark:divide-neutral-800/50">
                                    {items.map((item) => {
                                        const isActive = activeId === item.id;
                                        return (
                                            <li
                                                key={item.id}
                                                className="relative flex items-center justify-between p-5 hover:bg-slate-50 dark:hover:bg-neutral-800/30 transition-colors group"
                                            >
                                                <motion.div
                                                    animate={{ x: isActive ? -45 : 0 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="flex-1 min-w-0"
                                                >
                                                    <div className="flex justify-between items-start mb-1.5 gap-2">
                                                        <span className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">
                                                            {item.title}
                                                        </span>
                                                        <span className="text-[10px] whitespace-nowrap text-slate-400 dark:text-slate-500 shrink-0 mt-0.5">
                                                            {item.time}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed truncate">
                                                        {item.description}
                                                    </p>
                                                </motion.div>

                                                <div className="ml-2 flex items-center shrink-0 absolute right-5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                                                    {isActive ? (
                                                        <div className="flex items-center space-x-1.5 bg-white/90 dark:bg-neutral-800/90 backdrop-blur-md p-1 rounded-xl shadow-lg border border-slate-100 dark:border-neutral-700">
                                                            <button
                                                                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-700 text-slate-500"
                                                                onClick={() => setActiveId(null)}
                                                            >
                                                                <Archive size={14} />
                                                            </button>
                                                            <button
                                                                className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/40 text-red-500"
                                                                onClick={() => onDelete(item.id)}
                                                            >
                                                                <Trash2 size={14} />
                                                            </button>
                                                            <button
                                                                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-700 text-slate-400"
                                                                onClick={() => setActiveId(null)}
                                                            >
                                                                <ChevronRight size={14} />
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <button
                                                            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-400 transition-colors shadow-sm bg-white dark:bg-neutral-700"
                                                            onClick={() => setActiveId(item.id)}
                                                        >
                                                            <GripVertical size={16} />
                                                        </button>
                                                    )}
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </div>

                        {items.length > 0 && (
                            <div className="p-4 bg-slate-50/50 dark:bg-neutral-800/30 border-t border-slate-100 dark:border-neutral-800">
                                <button
                                    onClick={() => {
                                        const searchParams = new URLSearchParams(window.location.search);
                                        searchParams.set('tab', 'notifications');
                                        window.history.pushState({}, '', `?${searchParams.toString()}`);
                                        window.dispatchEvent(new PopStateEvent('popstate'));
                                        onClose();
                                    }}
                                    className="w-full py-2.5 bg-white dark:bg-neutral-800 hover:bg-slate-100 dark:hover:bg-neutral-700 text-slate-900 dark:text-white text-xs font-bold uppercase tracking-wider rounded-xl border border-slate-200 dark:border-neutral-800 transition-all flex items-center justify-center gap-2 group"
                                >
                                    <span>View all notifications</span>
                                    <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                                </button>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
