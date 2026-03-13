/**
 * Shared DashboardHeader — used by ALL 8 dashboard pages.
 *
 * Fixes applied:
 * 1. Solid white/black header background (no multi-color gradient)
 * 2. z-index raised to z-[100] so it always sits above page content
 * 3. BackToHomeButton always visible on mobile (alwaysShow prop)
 */
import React, { useState, useRef, useEffect } from 'react';
import { Bell, Search, Globe, Command, LogIn, UserPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { BackToHomeButton } from '@/components/ui/back-to-home-button';
import NotificationsWithActions from '@/components/ui/notifications-with-actions';
import { UserDropdown } from '@/components/ui/user-dropdown';
import { userPrefs } from '@/lib/userPrefs';
import { useLocation, useNavigate } from 'react-router-dom';
import { t } from '@/lib/i18n';
import { apiLogout, apiUpdateProfile } from '@/lib/api';

// ... (keep COUNTRIES and mapping as is)

// ─── Auth helper ─────────────────────────────────────────────────────────────
function getStoredUser(): { name: string; email: string; role: string } | null {
    try {
        const raw = localStorage.getItem('user');
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

export interface DashboardHeaderProps {
    isOpen: boolean;
    onToggle: () => void;
    isDarkMode?: boolean;
    toggleTheme?: () => void;
    activeView?: string;
    tickerOffset?: boolean;
    onAction?: (action: string) => void;
}

export const COUNTRIES = [
    { code: 'ar', name: 'Argentina', flag: '🇦🇷' },
    { code: 'au', name: 'Australia', flag: '🇦🇺' },
    { code: 'at', name: 'Austria', flag: '🇦🇹' },
    { code: 'bd', name: 'Bangladesh', flag: '🇧🇩' },
    { code: 'be', name: 'Belgium', flag: '🇧🇪' },
    { code: 'br', name: 'Brazil', flag: '🇧🇷' },
    { code: 'ca', name: 'Canada', flag: '🇨🇦' },
    { code: 'cl', name: 'Chile', flag: '🇨🇱' },
    { code: 'cn', name: 'China', flag: '🇨🇳' },
    { code: 'co', name: 'Colombia', flag: '🇨🇴' },
    { code: 'cz', name: 'Czech Republic', flag: '🇨🇿' },
    { code: 'dk', name: 'Denmark', flag: '🇩🇰' },
    { code: 'eg', name: 'Egypt', flag: '🇪🇬' },
    { code: 'fi', name: 'Finland', flag: '🇫🇮' },
    { code: 'fr', name: 'France', flag: '🇫🇷' },
    { code: 'de', name: 'Germany', flag: '🇩🇪' },
    { code: 'gr', name: 'Greece', flag: '🇬🇷' },
    { code: 'in-en', name: 'India (ENG)', flag: '🇮🇳' },
    { code: 'in-hi', name: 'India (HIN)', flag: '🇮🇳' },
    { code: 'id', name: 'Indonesia', flag: '🇮🇩' },
    { code: 'ie', name: 'Ireland', flag: '🇮🇪' },
    { code: 'il', name: 'Israel', flag: '🇮🇱' },
    { code: 'it', name: 'Italy', flag: '🇮🇹' },
    { code: 'jp', name: 'Japan', flag: '🇯🇵' },
    { code: 'my', name: 'Malaysia', flag: '🇲🇾' },
    { code: 'mx', name: 'Mexico', flag: '🇲🇽' },
    { code: 'nl', name: 'Netherlands', flag: '🇳🇱' },
    { code: 'nz', name: 'New Zealand', flag: '🇳🇿' },
    { code: 'ng', name: 'Nigeria', flag: '🇳🇬' },
    { code: 'no', name: 'Norway', flag: '🇳🇴' },
    { code: 'pk', name: 'Pakistan', flag: '🇵🇰' },
    { code: 'pe', name: 'Peru', flag: '🇵🇪' },
    { code: 'ph', name: 'Philippines', flag: '🇵🇭' },
    { code: 'pl', name: 'Poland', flag: '🇵🇱' },
    { code: 'pt', name: 'Portugal', flag: '🇵🇹' },
    { code: 'ru', name: 'Russia', flag: '🇷🇺' },
    { code: 'sa', name: 'Saudi Arabia', flag: '🇸🇦' },
    { code: 'sg', name: 'Singapore', flag: '🇸🇬' },
    { code: 'za', name: 'South Africa', flag: '🇿🇦' },
    { code: 'kr', name: 'South Korea', flag: '🇰🇷' },
    { code: 'es', name: 'Spain', flag: '🇪🇸' },
    { code: 'se', name: 'Sweden', flag: '🇸🇪' },
    { code: 'ch', name: 'Switzerland', flag: '🇨🇭' },
    { code: 'th', name: 'Thailand', flag: '🇹🇭' },
    { code: 'tr', name: 'Turkey', flag: '🇹🇷' },
    { code: 'ae', name: 'United Arab Emirates', flag: '🇦🇪' },
    { code: 'gb', name: 'United Kingdom', flag: '🇬🇧' },
    { code: 'us', name: 'United States', flag: '🇺🇸' },
    { code: 'vn', name: 'Vietnam', flag: '🇻🇳' }
];

export function DashboardHeader({ isOpen, onToggle, isDarkMode, toggleTheme, activeView, tickerOffset, onAction }: DashboardHeaderProps) {
    const [langOpen, setLangOpen] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState(() => {
        const saved = userPrefs.getCountry();
        return COUNTRIES.find(c => c.code === saved) || COUNTRIES.find(c => c.code === 'us') || COUNTRIES[0];
    });
    const [countrySelected, setCountrySelected] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [user, setUser] = useState(() => getStoredUser());

    const filteredCountries = COUNTRIES.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
    const langDropdownRef = useRef<HTMLDivElement>(null);
    const location = useLocation();
    const navigate = useNavigate();

    const hasViewParam = new URLSearchParams(location.search).has('view');

    // Sync country state when updated anywhere
    useEffect(() => {
        const handleCountryUpdate = () => {
            const saved = userPrefs.getCountry();
            const found = COUNTRIES.find(c => c.code === saved);
            if (found) {
                setSelectedCountry(found);
                setCountrySelected(true);
            }
        };
        handleCountryUpdate(); // Initial sync check if already set
        window.addEventListener('country-update', handleCountryUpdate);
        return () => window.removeEventListener('country-update', handleCountryUpdate);
    }, []);

    // Sync user state when storage changes (login / logout in same or other tab)
    useEffect(() => {
        const sync = () => setUser(getStoredUser());
        window.addEventListener('storage', sync);
        window.addEventListener('focus', sync);
        return () => {
            window.removeEventListener('storage', sync);
            window.removeEventListener('focus', sync);
        };
    }, []);

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (langDropdownRef.current && !langDropdownRef.current.contains(e.target as Node)) {
                setLangOpen(false);
                setTimeout(() => setSearchQuery(''), 200);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleUserAction = (action: string) => {
        if (action === 'logout') {
            apiLogout();
            setUser(null);
            navigate('/');
        } else if (onAction) {
            onAction(action);
        }
    };

    return (
        <>
            {/* Spacer that reserves vertical space equal to the fixed header height on mobile */}
            <div className="h-[76px] md:h-[90px] lg:hidden" />

            <header
                className={[
                    // ── Layout ──
                    'fixed left-4 right-4',
                    tickerOffset ? 'top-[54px]' : 'top-4',
                    'md:left-6 md:right-6',
                    tickerOffset ? 'md:top-[60px]' : 'md:top-6',
                    'lg:static lg:w-auto lg:relative lg:top-auto',
                    // ── Solid white / black — NO gradient ──
                    'bg-white dark:bg-black',
                    // ── Shape & shadow ──
                    'rounded-2xl',
                    'px-4 py-3 md:px-6 md:py-4',
                    'shadow-xl shadow-slate-200/60 dark:shadow-black/40',
                    'border border-slate-100 dark:border-neutral-800',
                    // ── Flex ──
                    'flex items-center justify-between',
                    'mb-4 md:mb-6',
                    // ── z-index raised ──
                    'z-[105]', // Raised above standard scrolling content (usually z-10)
                    'outline-none',
                    'transition-colors duration-300',
                ].join(' ')}
            >
                {/* ── Left ── */}
                <div className="flex items-center gap-3 md:gap-4">

                    {/* Hamburger */}
                    <button
                        onClick={onToggle}
                        className="p-2 hover:bg-slate-50 dark:hover:bg-neutral-900 rounded-xl text-slate-500 dark:text-slate-400 lg:hidden focus:outline-none group transition-colors"
                        aria-label="Toggle menu"
                    >
                        <div className="w-6 h-6 flex flex-col justify-center items-center gap-1.5">
                            <motion.span
                                animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                                className="w-6 h-0.5 bg-slate-700 dark:bg-slate-300 rounded-full origin-center"
                                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                            />
                            <motion.span
                                animate={isOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                                className="w-4 h-0.5 bg-slate-700 dark:bg-slate-300 rounded-full self-end group-hover:w-6 transition-all duration-300"
                            />
                            <motion.span
                                animate={isOpen ? { rotate: -45, y: -6, width: 24 } : { rotate: 0, y: 0, width: 12 }}
                                className="h-0.5 bg-slate-700 dark:bg-slate-300 rounded-full self-end origin-center"
                                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                            />
                        </div>
                    </button>

                    {/* Mobile logo — only shown on md, hidden on small mobile to save space */}
                    <div className="hidden md:flex lg:hidden items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-slate-900 dark:bg-white flex items-center justify-center flex-shrink-0">
                            <Command className="text-white dark:text-slate-900 w-4 h-4" />
                        </div>
                    </div>

                    {/* Back-to-home — Conditionally render if 'view' exists */}
                    {hasViewParam && (
                        <div className="flex items-center">
                            <BackToHomeButton
                                alwaysShow
                                className="!static !shadow-none !border !border-slate-200 dark:!border-neutral-700 !bg-white dark:!bg-neutral-900 hover:!bg-slate-50 dark:hover:!bg-neutral-800 !rounded-xl !w-9 !h-9 !z-auto"
                            />
                        </div>
                    )}

                    {/* Search */}
                    <div className="relative hidden md:block ml-2">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder={t('search_dashboard', selectedCountry.code)}
                            className="bg-slate-50 dark:bg-neutral-900 pl-10 pr-4 py-2 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 w-48 lg:w-64 transition-all text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                        />
                    </div>
                </div>

                {/* ── Right ── */}
                <div className="flex items-center gap-3 md:gap-4">

                    {/* Region / Country */}
                    <div className="relative hidden lg:block" ref={langDropdownRef}>
                        <button
                            onClick={() => setLangOpen(p => !p)}
                            className="relative p-2 hover:bg-slate-50 dark:hover:bg-neutral-900 rounded-xl text-slate-500 dark:text-slate-400 group transition-all duration-300 ease-out"
                            aria-label="Select Country"
                        >
                            <Globe size={22} className="group-hover:rotate-12 transition-transform duration-300 ease-out group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
                            <AnimatePresence>
                                {countrySelected && selectedCountry && (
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
                        <AnimatePresence>
                            {langOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 8 }}
                                    transition={{ duration: 0.18 }}
                                    className="absolute top-full right-0 mt-4 w-64 bg-white dark:bg-neutral-900 rounded-2xl shadow-xl border border-slate-100 dark:border-neutral-800 overflow-hidden flex flex-col z-50 origin-top-right"
                                >
                                    <div className="p-2 border-b border-slate-100 dark:border-neutral-800 shrink-0">
                                        <div className="relative">
                                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                            <input
                                                type="text"
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                placeholder={t('search', selectedCountry.code)}
                                                className="w-full bg-slate-50 dark:bg-neutral-800/50 pl-8 pr-3 py-2 rounded-xl text-sm outline-none focus:ring-1 focus:ring-blue-500/50 text-slate-800 dark:text-slate-200 placeholder:text-slate-400"
                                                autoFocus
                                            />
                                        </div>
                                    </div>
                                    <div className="overflow-y-auto max-h-[320px] no-scrollbar py-1">
                                        {filteredCountries.length > 0 ? (
                                            filteredCountries.map(country => (
                                                <button
                                                    key={country.code}
                                                    onClick={async () => {
                                                        setSelectedCountry(country);
                                                        setCountrySelected(true);
                                                        userPrefs.setCountry(country.code);
                                                        // Sync language to database
                                                        try {
                                                            await apiUpdateProfile({ location: country.code });
                                                        } catch (err) {
                                                            console.error('Failed to sync language to DB:', err);
                                                        }
                                                        setLangOpen(false);
                                                        setTimeout(() => setSearchQuery(''), 200);
                                                    }}
                                                    className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors"
                                                >
                                                    <img
                                                        src={`https://flagcdn.com/w40/${country.code.substring(0, 2)}.png`}
                                                        srcSet={`https://flagcdn.com/w80/${country.code.substring(0, 2)}.png 2x`}
                                                        width="20"
                                                        alt={country.name}
                                                        className="shrink-0 rounded-sm shadow-sm"
                                                    />
                                                    <span className="font-medium truncate">{country.name}</span>
                                                    {selectedCountry.code === country.code && (
                                                        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
                                                    )}
                                                </button>
                                            ))
                                        ) : (
                                            <div className="py-8 text-center text-sm text-slate-400 flex flex-col items-center justify-center gap-2">
                                                <Globe size={24} className="text-slate-300 dark:text-slate-600 opacity-50" />
                                                No country found
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Theme Toggle — visible on all screen sizes */}
                    {toggleTheme && (
                        <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
                    )}

                    {/* Bell (Desktop) */}
                    <div className="hidden lg:block">
                        <NotificationsWithActions placement="bottom" selectedCountryCode={selectedCountry.code} />
                    </div>

                    {/* Auth section — user avatar OR sign-in/sign-up */}
                    <div className="relative pl-0 lg:pl-4 lg:ml-2 lg:border-l border-slate-100 dark:border-neutral-800">
                        <AnimatePresence mode="wait">
                            {user ? (
                                <motion.div
                                    key="user"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.15 }}
                                >
                                    <UserDropdown onAction={handleUserAction} selectedCountryCode={selectedCountry.code} />
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="auth"
                                    initial={{ opacity: 0, x: 8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 8 }}
                                    transition={{ duration: 0.15 }}
                                    className="flex items-center gap-2"
                                >
                                    {/* Glass Sign In */}
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => navigate('/auth')}
                                        className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-[#CA8A04] dark:hover:text-[#FBBC05] transition-all duration-300 rounded-xl border border-slate-200 dark:border-white/10 hover:border-[#CA8A04]/30 dark:hover:border-[#FBBC05]/30 bg-white/50 dark:bg-white/[0.03] backdrop-blur-md shadow-sm hover:shadow-md"
                                    >
                                        <LogIn size={15} className="transition-transform group-hover:-translate-x-0.5" />
                                        {t('sign_in', selectedCountry.code)}
                                    </motion.button>

                                    {/* Pro Sign Up (Amber CTA) */}
                                    <motion.button
                                        whileHover={{ scale: 1.05, translateY: -1 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => navigate('/auth', { state: { tab: 'signup' } })}
                                        className="flex items-center gap-2 px-3 sm:px-6 py-2 text-sm font-bold text-black bg-gradient-to-r from-[#CA8A04] to-[#FBBC05] hover:from-amber-400 hover:to-amber-300 rounded-xl transition-all duration-300 shadow-[0_10px_20px_-10px_rgba(202,138,4,0.5)] active:shadow-inner relative overflow-hidden group"
                                    >
                                        {/* Particle/Glow effect on hover */}
                                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                                        <UserPlus size={16} />
                                        <span className="hidden sm:inline">{t('sign_up', selectedCountry.code)}</span>
                                        <span className="sm:hidden">{t('sign_up', selectedCountry.code)}</span>
                                    </motion.button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </header>
        </>
    );
}
