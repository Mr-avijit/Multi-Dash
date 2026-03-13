import React, { useRef, useEffect, useState } from 'react';
import { Search, Globe, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COUNTRIES } from '../DashboardHeader';
import { t } from '@/lib/i18n';

interface LanguagePopupProps {
    isOpen: boolean;
    onClose: () => void;
    selectedCountry: typeof COUNTRIES[0];
    onSelectCountry: (country: typeof COUNTRIES[0]) => void;
}

export function LanguagePopup({ isOpen, onClose, selectedCountry, onSelectCountry }: LanguagePopupProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    const filteredCountries = COUNTRIES.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => {
                inputRef.current?.focus();
            }, 100);
        } else {
            setTimeout(() => setSearchQuery(''), 200);
        }
    }, [isOpen]);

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
                        className="relative w-full max-w-sm bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-neutral-800 flex flex-col overflow-hidden z-10"
                    >
                        <div className="flex items-center p-3 border-b border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50">
                            <div className="flex-1 relative">
                                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder={t("search", selectedCountry.code)}
                                    className="w-full bg-white dark:bg-neutral-900 pl-9 pr-3 py-2 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/30 border border-slate-200 dark:border-neutral-800 text-slate-800 dark:text-slate-200 placeholder:text-slate-400"
                                />
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 ml-2 bg-white dark:bg-neutral-900 hover:bg-slate-100 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800 rounded-xl transition-colors"
                                aria-label="Close"
                            >
                                <X className="text-slate-500 w-4 h-4" />
                            </button>
                        </div>
                        <div className="overflow-y-auto h-[400px] no-scrollbar py-2">
                            {filteredCountries.length > 0 ? (
                                filteredCountries.map(country => (
                                    <button
                                        key={country.code}
                                        onClick={() => {
                                            onSelectCountry(country);
                                            onClose();
                                        }}
                                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors"
                                    >
                                        <img
                                            src={`https://flagcdn.com/w40/${country.code.substring(0, 2)}.png`}
                                            srcSet={`https://flagcdn.com/w80/${country.code.substring(0, 2)}.png 2x`}
                                            width="24"
                                            alt={country.name}
                                            className="shrink-0 rounded-sm shadow-sm"
                                        />
                                        <span className="font-medium truncate">{country.name}</span>
                                        {selectedCountry.code === country.code && (
                                            <div className="ml-auto w-2 h-2 rounded-full bg-blue-500 shrink-0 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
                                        )}
                                    </button>
                                ))
                            ) : (
                                <div className="py-12 text-center text-sm text-slate-400 flex flex-col items-center justify-center gap-3">
                                    <Globe size={32} className="text-slate-300 dark:text-slate-600 opacity-50" />
                                    {t("noCountry", selectedCountry.code)} "{searchQuery}"
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
