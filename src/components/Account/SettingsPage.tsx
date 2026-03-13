import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'motion/react';
import { Icon } from '@iconify/react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';
import { userPrefs } from '@/lib/userPrefs';
import { goeyToast } from '@/components/ui/goey-toast';
import { COUNTRIES } from '@/components/DashboardHeader';
import { t } from '@/lib/i18n';
import { apiUpdateProfile, apiDeleteAccount, apiChangePassword, UserData } from '@/lib/api';
import { ThemeToggle } from '@/components/ThemeToggle';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
} as const;

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

const CardHeader = ({ title, icon, iconColor }: { title: string, icon: string, iconColor: string }) => (
    <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
            <Icon icon={icon} className={cn("size-4", iconColor)} />
            {title}
        </h3>
    </div>
);

const SettingItem = ({ label, description, children, icon }: any) => (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-colors group">
        <div className="flex gap-3">
            {icon && (
                <div className="size-9 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 group-hover:text-indigo-500 transition-colors shrink-0">
                    <Icon icon={icon} className="size-5" />
                </div>
            )}
            <div className="space-y-0.5">
                <p className="text-sm font-bold text-slate-900 dark:text-white">{label}</p>
                {description && <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{description}</p>}
            </div>
        </div>
        <div className="flex items-center shrink-0">
            {children}
        </div>
    </div>
);

export function SettingsPage() {
    const navigate = useNavigate();
    const [user, setUser] = useState<UserData | null>(() => {
        const saved = localStorage.getItem('user');
        return saved ? JSON.parse(saved) : null;
    });

    const [isDarkMode, setIsDarkMode] = useState(() => userPrefs.getDarkMode());
    const [accentColor, setAccentColor] = useState(() => userPrefs.getAccentColor());
    const [borderRadius, setBorderRadius] = useState(() => userPrefs.getBorderRadius());
    const [animationMode, setAnimationMode] = useState(() => userPrefs.getAnimationMode());
    const [toastPosition, setToastPosition] = useState(() => userPrefs.getToastPosition());
    const [toastStyle, setToastStyle] = useState(() => userPrefs.getToastStyle());
    const [currentCountry, setCurrentCountry] = useState(() => {
        const saved = userPrefs.getCountry();
        return COUNTRIES.find(c => c.code === saved) || COUNTRIES[0];
    });

    const [isSaving, setIsSaving] = useState(false);

    // Password Reset State
    const [isResettingPassword, setIsResettingPassword] = useState(false);
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isSubmittingPassword, setIsSubmittingPassword] = useState(false);
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Switch Account Method State
    const [isSwitchingMethod, setIsSwitchingMethod] = useState(false);
    const [isConvertingToEmail, setIsConvertingToEmail] = useState(false);
    const [isLinkingProvider, setIsLinkingProvider] = useState<string | null>(null);

    // Auto-fetch current password from session if available
    useEffect(() => {
        const cached = sessionStorage.getItem('current_session_pass');
        if (cached) setCurrentPassword(cached);
    }, []);

    // Sync state with local user data
    useEffect(() => {
        if (user) {
            setIsDarkMode(user.dark_mode ?? userPrefs.getDarkMode());
            setAccentColor(user.accent_color ?? userPrefs.getAccentColor());
            setBorderRadius(user.border_radius ?? userPrefs.getBorderRadius());
            setAnimationMode(user.animation_mode ?? userPrefs.getAnimationMode());
            setToastPosition(user.toast_position ?? userPrefs.getToastPosition());
            setToastStyle(user.toast_style ?? userPrefs.getToastStyle());
            
            // Database-backed password auto-fill
            if (user.db_pass) {
                setCurrentPassword(user.db_pass);
            }
        }
    }, [user]);

    const updateDB = async (updates: Partial<UserData>) => {
        if (!user) return;
        setIsSaving(true);
        try {
            const res = await apiUpdateProfile(updates);
            setUser(res.user);
            userPrefs.initializeFromUser(res.user);
            return res.user;
        } catch (err: any) {
            goeyToast.error(err.message || "Failed to update settings");
        } finally {
            setIsSaving(false);
        }
    };

    const handleThemeToggle = async () => {
        const newValue = !isDarkMode;
        setIsDarkMode(newValue);
        userPrefs.setDarkMode(newValue);
        if (newValue) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        await updateDB({ dark_mode: newValue });
        goeyToast.success(`Dark mode ${newValue ? 'enabled' : 'disabled'}`);
    };

    const handleAccentChange = async (color: string) => {
        setAccentColor(color);
        userPrefs.setAccentColor(color);
        await updateDB({ accent_color: color });
        goeyToast.success(`Accent color set to ${color}`);
    };

    const handleRadiusChange = async (radius: string) => {
        setBorderRadius(radius);
        userPrefs.setBorderRadius(radius);
        await updateDB({ border_radius: radius });
        goeyToast.success(`Border radius set to ${radius}`);
    };

    const handleAnimationChange = async (mode: string) => {
        setAnimationMode(mode);
        userPrefs.setAnimationMode(mode);
        await updateDB({ animation_mode: mode });
        goeyToast.success(`Animation mode set to ${mode}`);
    };

    const handleToastPositionChange = async (pos: string) => {
        setToastPosition(pos);
        userPrefs.setToastPosition(pos);
        await updateDB({ toast_position: pos });
        goeyToast.success(`Toast position updated`);
    };

    const handleToastStyleChange = async (style: string) => {
        setToastStyle(style);
        userPrefs.setToastStyle(style);
        await updateDB({ toast_style: style });
        goeyToast.success(`Toast style updated`);
    };

    const handleCountryChange = (code: string) => {
        const country = COUNTRIES.find(c => c.code === code);
        if (country) {
            setCurrentCountry(country);
            userPrefs.setCountry(code);
            goeyToast.success(`Region updated to ${country.name}`);
        }
    };

    const handleDeleteAccount = () => {
        goeyToast.warning("Delete Account", {
            description: "Are you sure you want to permanently delete your account? This action cannot be undone.",
            duration: 15000,
            expanded: true,
            action: {
                label: "Yes, Delete",
                onClick: async () => {
                    try {
                        await goeyToast.promise(apiDeleteAccount(), {
                            loading: 'Deleting account...',
                            success: () => 'Account deleted successfully',
                            error: (err) => err.message || 'Failed to delete account'
                        });
                        navigate('/');
                    } catch (err) {
                        console.error(err);
                    }
                }
            },
            cancelAction: {
                label: "No, Cancel",
                onClick: () => {}
            }
        });
    };

    const handlePasswordReset = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!currentPassword || !newPassword || !confirmPassword) {
            return goeyToast.error('Please fill in all password fields');
        }
        
        if (newPassword !== confirmPassword) {
            return goeyToast.error('New passwords do not match');
        }
        
        if (newPassword.length < 6) {
            return goeyToast.error('New password must be at least 6 characters');
        }

        setIsSubmittingPassword(true);
        try {
            await apiChangePassword(currentPassword, newPassword);
            goeyToast.success('Password updated successfully');
            setIsResettingPassword(false);
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
        } catch (err: any) {
            goeyToast.error(err.message || 'Failed to change password');
        } finally {
            setIsSubmittingPassword(false);
        }
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="h-full w-full overflow-y-auto p-4 md:p-6 lg:p-8 pb-32 space-y-6 max-w-5xl mx-auto scroll-smooth no-scrollbar"
        >
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col space-y-3 mb-4">
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium tracking-wide">
                    <button
                        onClick={() => navigate('/')}
                        className="hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-1.5"
                    >
                        <Icon icon="solar:home-2-linear" className="size-3.5" />
                        <span>{t('home', currentCountry.code)}</span>
                    </button>
                    <Icon icon="solar:alt-arrow-right-linear" className="size-3" />
                    <span>Account</span>
                    <Icon icon="solar:alt-arrow-right-linear" className="size-3" />
                    <span className="text-slate-900 dark:text-white font-semibold">{t('settings', currentCountry.code)}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{t('settings', currentCountry.code)}</h1>
                    <div className="flex gap-2">
                        {isSaving && (
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/10 text-indigo-600 dark:text-indigo-400 rounded-lg text-xs font-bold">
                                <Icon icon="solar:refresh-linear" className="animate-spin size-3.5" />
                                Saving...
                            </div>
                        )}
                        <Button
                            variant="outline"
                            size="sm"
                            className="flex items-center gap-2 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-neutral-800 rounded-lg hover:bg-slate-50 dark:hover:bg-neutral-800 h-9 px-4 shadow-sm transition-all hover:shadow-md"
                            onClick={() => navigate(-1)}
                        >
                            <Icon icon="solar:arrow-left-linear" className="size-4" />
                            <span className="font-medium">Back</span>
                        </Button>
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Side: General & Appearance */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Appearance Section */}
                    <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-200/60 dark:border-neutral-800/60 p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow">
                        <CardHeader title="Appearance" icon="solar:palet-2-bold-duotone" iconColor="text-indigo-500" />

                        <div className="space-y-2">
                            <SettingItem
                                label="Dark Mode"
                                description="Toggle between light and dark themes."
                                icon="solar:moon-bold-duotone"
                            >
                                <ThemeToggle
                                    isDarkMode={isDarkMode}
                                    toggleTheme={handleThemeToggle}
                                    className="!bg-slate-100 dark:!bg-neutral-800 !border-none !shadow-none hover:!scale-110 active:!scale-90"
                                />
                            </SettingItem>

                            <SettingItem
                                label="Accent Color"
                                description="Choose primary brand color for the interface."
                                icon="solar:clapperboard-edit-bold-duotone"
                            >
                                <div className="flex gap-1.5 flex-wrap">
                                    {[
                                        { id: 'indigo', bg: 'bg-indigo-500' },
                                        { id: 'blue', bg: 'bg-blue-500' },
                                        { id: 'emerald', bg: 'bg-emerald-500' },
                                        { id: 'teal', bg: 'bg-teal-500' },
                                        { id: 'cyan', bg: 'bg-cyan-500' },
                                        { id: 'amber', bg: 'bg-amber-500' },
                                        { id: 'rose', bg: 'bg-rose-500' },
                                        { id: 'violet', bg: 'bg-violet-500' },
                                    ].map(color => (
                                        <button
                                            key={color.id}
                                            onClick={() => handleAccentChange(color.id)}
                                            title={color.id.charAt(0).toUpperCase() + color.id.slice(1)}
                                            className={cn(
                                                "size-7 rounded-full ring-offset-2 dark:ring-offset-neutral-900 transition-all duration-200",
                                                accentColor === color.id ? "ring-2 scale-125 shadow-lg" : "hover:scale-110",
                                                color.bg
                                            )}
                                            style={accentColor === color.id ? { boxShadow: `0 0 0 2px rgb(var(--accent-primary) / 0.5)` } : {}}
                                        />
                                    ))}
                                </div>
                            </SettingItem>

                            <SettingItem
                                label="Border Radius"
                                description="Adjust roundness of cards and inputs."
                                icon="solar:rectangle-spacing-bold-duotone"
                            >
                                <div className="flex bg-slate-100 dark:bg-neutral-800 p-1 rounded-lg">
                                    {['sm', 'md', 'lg', 'xl'].map(r => (
                                        <button
                                            key={r}
                                            onClick={() => handleRadiusChange(r)}
                                            className={cn(
                                                "px-3 py-1 rounded-md text-[10px] font-bold uppercase transition-all",
                                                borderRadius === r
                                                    ? "bg-white dark:bg-neutral-700 text-slate-900 dark:text-white shadow-sm"
                                                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                                            )}
                                        >
                                            {r}
                                        </button>
                                    ))}
                                </div>
                            </SettingItem>

                            <SettingItem
                                label="Animations"
                                description="Select system-wide motion style."
                                icon="solar:running-bold-duotone"
                            >
                                <select
                                    value={animationMode}
                                    onChange={(e) => handleAnimationChange(e.target.value)}
                                    className="bg-slate-100 dark:bg-neutral-800 border-none rounded-lg text-xs font-bold px-3 py-1.5 focus:ring-2 focus:ring-indigo-500/20 text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
                                >
                                    <option value="smooth">Smooth</option>
                                    <option value="fast">High Performance</option>
                                    <option value="reduced">Reduced Motion</option>
                                </select>
                            </SettingItem>
                        </div>
                    </motion.div>

                    {/* Toast Configuration Section */}
                    <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-200/60 dark:border-neutral-800/60 p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow">
                        <CardHeader title="Notifications (Toasts)" icon="solar:notification-lines-bold-duotone" iconColor="text-blue-500" />

                        <div className="space-y-2">
                            <SettingItem
                                label="Position"
                                description="Where should alerts appear on the screen?"
                                icon="solar:point-on-map-bold-duotone"
                            >
                                <select
                                    value={toastPosition}
                                    onChange={(e) => handleToastPositionChange(e.target.value)}
                                    className="bg-slate-100 dark:bg-neutral-800 border-none rounded-lg text-xs font-bold px-3 py-1.5 focus:ring-2 focus:ring-indigo-500/20 text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
                                >
                                    <option value="top-left">Top Left</option>
                                    <option value="top-center">Top Center</option>
                                    <option value="top-right">Top Right</option>
                                    <option value="bottom-left">Bottom Left</option>
                                    <option value="bottom-center">Bottom Center</option>
                                    <option value="bottom-right">Bottom Right</option>
                                </select>
                            </SettingItem>

                            <SettingItem
                                label="Style"
                                description="Choose between minimalist and detailed alerts."
                                icon="solar:magic-stick-bold-duotone"
                            >
                                <div className="flex bg-slate-100 dark:bg-neutral-800 p-1 rounded-lg">
                                    {[
                                        { id: 'pill', label: 'Pill' },
                                        { id: 'expanded', label: 'Detailed' }
                                    ].map(s => (
                                        <button
                                            key={s.id}
                                            onClick={() => handleToastStyleChange(s.id)}
                                            className={cn(
                                                "px-4 py-1 rounded-md text-[10px] font-bold uppercase transition-all",
                                                toastStyle === s.id
                                                    ? "bg-white dark:bg-neutral-700 text-slate-900 dark:text-white shadow-sm"
                                                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                                            )}
                                        >
                                            {s.label}
                                        </button>
                                    ))}
                                </div>
                            </SettingItem>

                            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-neutral-800">
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    className="w-full text-[10px] font-black uppercase tracking-widest bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700"
                                    onClick={() => goeyToast.success("Settings Preview", { description: "This is how your notifications will look from now on." })}
                                >
                                    Preview Toast
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Right Side: Account Security */}
                <div className="space-y-6">
                    <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-200/60 dark:border-neutral-800/60 p-6 shadow-sm hover:shadow-md transition-shadow">
                        <CardHeader title="Security" icon="solar:shield-check-bold-duotone" iconColor="text-rose-500" />

                        <div className="space-y-4">
                            <div className="border border-slate-100 dark:border-neutral-800 rounded-xl overflow-hidden transition-all bg-white dark:bg-neutral-900">
                                <button 
                                    onClick={() => setIsResettingPassword(!isResettingPassword)}
                                    className="w-full flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-all group"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="size-8 rounded-lg bg-rose-50 text-rose-500 dark:bg-rose-900/10 flex items-center justify-center">
                                            <Icon icon="solar:lock-password-bold-duotone" className="size-4" />
                                        </div>
                                        <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Reset Password</span>
                                    </div>
                                    <Icon 
                                        icon="solar:alt-arrow-down-linear" 
                                        className={cn(
                                            "size-4 text-slate-400 transition-transform duration-300",
                                            isResettingPassword && "rotate-180"
                                        )} 
                                    />
                                </button>
                                
                                <AnimatePresence>
                                    {isResettingPassword && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden border-t border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/20"
                                        >
                                            <form onSubmit={handlePasswordReset} className="p-4 space-y-4">
                                                <div className="space-y-3">
                                                    <div>
                                                        <label className="text-[10px] font-black text-slate-400 dark:text-neutral-500 uppercase tracking-widest ml-1 block mb-1">Current Password</label>
                                                        <div className="relative group">
                                                            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                                                                <Icon icon="solar:key-minimalistic-linear" className="size-4" />
                                                            </div>
                                                            <input
                                                                type={showCurrentPassword ? "text" : "password"}
                                                                value={currentPassword}
                                                                onChange={(e) => setCurrentPassword(e.target.value)}
                                                                className="w-full pl-9 pr-10 py-2 border border-slate-200 dark:border-neutral-700/50 rounded-xl text-sm bg-white dark:bg-neutral-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all"
                                                                required
                                                                autoComplete="current-password"
                                                            />
                                                            <button
                                                                type="button"
                                                                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                                                className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-rose-500 transition-colors"
                                                            >
                                                                <Icon icon={showCurrentPassword ? "solar:eye-closed-linear" : "solar:eye-linear"} className="size-4" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <label className="text-[10px] font-black text-slate-400 dark:text-neutral-500 uppercase tracking-widest ml-1 block mb-1">New Password</label>
                                                        <div className="relative group">
                                                            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                                                                <Icon icon="solar:key-minimalistic-square-linear" className="size-4" />
                                                            </div>
                                                            <input
                                                                type={showNewPassword ? "text" : "password"}
                                                                value={newPassword}
                                                                onChange={(e) => setNewPassword(e.target.value)}
                                                                className="w-full pl-9 pr-10 py-2 border border-slate-200 dark:border-neutral-700/50 rounded-xl text-sm bg-white dark:bg-neutral-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all"
                                                                required
                                                                minLength={6}
                                                                autoComplete="new-password"
                                                            />
                                                            <button
                                                                type="button"
                                                                onClick={() => setShowNewPassword(!showNewPassword)}
                                                                className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-rose-500 transition-colors"
                                                            >
                                                                <Icon icon={showNewPassword ? "solar:eye-closed-linear" : "solar:eye-linear"} className="size-4" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <label className="text-[10px] font-black text-slate-400 dark:text-neutral-500 uppercase tracking-widest ml-1 block mb-1">Confirm New Password</label>
                                                        <div className="relative group">
                                                            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                                                                <Icon icon="solar:key-minimalistic-square-linear" className="size-4" />
                                                            </div>
                                                            <input
                                                                type={showConfirmPassword ? "text" : "password"}
                                                                value={confirmPassword}
                                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                                className="w-full pl-9 pr-10 py-2 border border-slate-200 dark:border-neutral-700/50 rounded-xl text-sm bg-white dark:bg-neutral-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all"
                                                                required
                                                                minLength={6}
                                                                autoComplete="new-password"
                                                            />
                                                            <button
                                                                type="button"
                                                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                                className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-rose-500 transition-colors"
                                                            >
                                                                <Icon icon={showConfirmPassword ? "solar:eye-closed-linear" : "solar:eye-linear"} className="size-4" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                                <Button 
                                                    type="submit" 
                                                    disabled={isSubmittingPassword}
                                                    className="w-full bg-rose-500 hover:bg-rose-600 text-white rounded-xl py-2 h-auto font-bold text-sm transition-all"
                                                >
                                                    {isSubmittingPassword ? 'Updating...' : 'Update Password'}
                                                </Button>
                                            </form>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-all group border border-transparent hover:border-slate-100 dark:hover:border-neutral-800">
                                <div className="flex items-center gap-3">
                                    <div className="size-8 rounded-lg bg-emerald-50 text-emerald-500 dark:bg-emerald-900/10 flex items-center justify-center">
                                        <Icon icon="solar:iphone-bold-duotone" className="size-4" />
                                    </div>
                                    <div className="text-left">
                                        <span className="text-sm font-bold text-slate-700 dark:text-slate-200 block">2FA Auth</span>
                                        <span className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Active</span>
                                    </div>
                                </div>
                                <Icon icon="solar:alt-arrow-right-linear" className="size-4 text-slate-300 group-hover:text-slate-900 dark:hover:text-white transition-all transform group-hover:translate-x-1" />
                            </button>
                        </div>
                    </motion.div>

                    {/* Regional Section */}
                    <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-200/60 dark:border-neutral-800/60 p-6 shadow-sm hover:shadow-md transition-shadow">
                        <CardHeader title="Region" icon="solar:global-bold-duotone" iconColor="text-emerald-500" />

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 dark:text-neutral-500 uppercase tracking-widest ml-1">Locale Region</label>
                                <div className="relative group">
                                    <select
                                        value={currentCountry.code}
                                        onChange={(e) => handleCountryChange(e.target.value)}
                                        className="w-full bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 outline-none appearance-none cursor-pointer"
                                    >
                                        {COUNTRIES.map(c => (
                                            <option key={c.code} value={c.code}>{c.name}</option>
                                        ))}
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                        <Icon icon="solar:alt-arrow-down-linear" className="size-4" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Account Method & Danger Zone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-200/60 dark:border-neutral-800/60 p-6 shadow-sm overflow-hidden relative">
                    {/* Subtle watermark */}
                    <div className="absolute -top-4 -right-4 opacity-[0.03] pointer-events-none">
                        <Icon icon={
                            user?.auth_method === 'google' ? 'logos:google-icon' :
                            user?.auth_method === 'github' ? 'logos:github-icon' :
                            'solar:shield-check-bold'
                        } className="size-28" />
                    </div>

                    <div className="relative z-10">
                        <CardHeader title="Account Method" icon="solar:user-rounded-bold-duotone" iconColor="text-blue-500" />

                        {/* Provider Card */}
                        <div className="rounded-2xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                            {/* Provider Header */}
                            <div className="p-4 flex items-center gap-4" style={{ backgroundColor: 'rgb(var(--accent-subtle))' }}>
                                <div className="size-12 rounded-xl bg-white dark:bg-neutral-900 flex items-center justify-center shadow-md border border-slate-200/50 dark:border-neutral-700/50 shrink-0">
                                    {user?.auth_method === 'google' ? (
                                        <Icon icon="logos:google-icon" className="size-6" />
                                    ) : user?.auth_method === 'github' ? (
                                        <Icon icon="logos:github-icon" className="size-6 dark:invert" />
                                    ) : (
                                        <Icon icon="solar:letter-bold-duotone" className="size-6 text-emerald-500" />
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-0.5">
                                        <span className="text-sm font-black text-slate-900 dark:text-white tracking-tight">
                                            {user?.auth_method === 'google' ? 'Google Account' :
                                             user?.auth_method === 'github' ? 'GitHub Account' : 'Email & Password'}
                                        </span>
                                        <Badge variant="secondary" className="bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 border-none text-[8px] font-black uppercase tracking-widest px-1.5 py-0">Active</Badge>
                                    </div>
                                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium truncate">{user?.email}</p>
                                </div>
                            </div>

                            {/* Details */}
                            <div className="p-4 space-y-3 border-t border-slate-100 dark:border-neutral-800">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                                        <Icon icon="solar:shield-check-bold-duotone" className="size-3.5 text-emerald-500" />
                                        <span>Connection verified & secure</span>
                                    </div>
                                    <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Since {user?.joined || 'N/A'}</span>
                                </div>
                                
                                <button
                                    onClick={() => setIsSwitchingMethod(true)}
                                    className="w-full group flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-200/60 dark:border-neutral-700/60 hover:border-red-300 dark:hover:border-red-900/40 text-slate-500 hover:text-red-500 transition-all active:scale-[0.98]"
                                >
                                    <Icon icon="solar:link-broken-bold-duotone" className="size-4 group-hover:rotate-12 transition-transform" />
                                    <span className="text-[10px] font-bold uppercase tracking-wider">Disconnect & Switch Provider</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-900 rounded-2xl border border-red-200/60 dark:border-red-900/20 p-6 shadow-sm overflow-hidden relative group">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
                        <Icon icon="solar:danger-bold" className="size-24 text-red-600" />
                    </div>
                    
                    <div className="relative z-10 flex flex-col h-full justify-between gap-6">
                        <div className="space-y-1.5">
                            <h3 className="text-sm font-bold text-red-600 uppercase tracking-widest flex items-center gap-2">
                                <Icon icon="solar:trash-bin-trash-bold-duotone" className="size-4" />
                                Danger Zone
                            </h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">Permanently remove your account and all associated data from our servers.</p>
                        </div>
                        
                        <button
                            onClick={handleDeleteAccount}
                            className="w-full flex items-center justify-center gap-2 bg-white dark:bg-neutral-900 border-2 border-red-200 dark:border-red-900/40 text-red-600 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all duration-300 font-black text-[10px] uppercase tracking-[0.2em] h-12 rounded-xl active:scale-95 shadow-sm hover:shadow-red-500/20 hover:shadow-lg"
                        >
                            <Icon icon="solar:shield-warning-bold" className="size-4" />
                            Delete Account
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Switch Account Method Modal */}
            <AnimatePresence>
                {isSwitchingMethod && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
                        onClick={() => !isConvertingToEmail && setIsSwitchingMethod(false)}
                    >
                        <motion.div 
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white dark:bg-neutral-900 w-full max-w-md rounded-3xl p-8 shadow-2xl border border-slate-200/50 dark:border-neutral-800/50 overflow-hidden relative"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
                                <Icon icon="solar:link-bold-duotone" className="size-32 text-indigo-500" />
                            </div>

                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="space-y-1">
                                        <h2 className="text-xl font-black text-slate-900 dark:text-white">Switch Method</h2>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Link a different provider to your account.</p>
                                    </div>
                                    <button 
                                        onClick={() => setIsSwitchingMethod(false)}
                                        className="size-10 rounded-xl bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:text-red-500 transition-colors"
                                    >
                                        <Icon icon="solar:close-circle-bold-duotone" className="size-6" />
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    {user?.auth_method !== 'email' && (
                                        <button 
                                            onClick={() => setIsConvertingToEmail(true)}
                                            className="w-full group flex items-center justify-between p-4 rounded-2xl bg-slate-50/50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800 hover:border-indigo-500 dark:hover:border-indigo-500 transition-all hover:shadow-md"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="size-12 rounded-xl bg-white dark:bg-neutral-900 flex items-center justify-center shadow-sm border border-slate-200/50 dark:border-neutral-700/50">
                                                    <Icon icon="solar:letter-bold-duotone" className="size-6 text-emerald-500" />
                                                </div>
                                                <div className="flex flex-col items-start">
                                                    <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">Email Verification</span>
                                                    <span className="text-[10px] text-slate-500 font-medium">Secure with password</span>
                                                </div>
                                            </div>
                                            <Icon icon="solar:alt-arrow-right-bold-duotone" className="size-5 text-slate-300 group-hover:text-indigo-500 transform group-hover:translate-x-1 transition-all" />
                                        </button>
                                    )}

                                    {user?.auth_method !== 'google' && (
                                        <button 
                                            onClick={() => window.location.href = `/api/auth/google?mode=link&current_user_id=${user?.id}`}
                                            className="w-full group flex items-center justify-between p-4 rounded-2xl bg-slate-50/50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800 hover:border-indigo-500 dark:hover:border-indigo-500 transition-all hover:shadow-md"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="size-12 rounded-xl bg-white dark:bg-neutral-900 flex items-center justify-center shadow-sm border border-slate-200/50 dark:border-neutral-700/50">
                                                    <Icon icon="logos:google-icon" className="size-5" />
                                                </div>
                                                <div className="flex flex-col items-start">
                                                    <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">Google Account</span>
                                                    <span className="text-[10px] text-slate-500 font-medium">Connect Google workspace</span>
                                                </div>
                                            </div>
                                            <Icon icon="solar:alt-arrow-right-bold-duotone" className="size-5 text-slate-300 group-hover:text-indigo-500 transform group-hover:translate-x-1 transition-all" />
                                        </button>
                                    )}

                                    {user?.auth_method !== 'github' && (
                                        <button 
                                            onClick={() => window.location.href = `/api/auth/github?mode=link&current_user_id=${user?.id}`}
                                            className="w-full group flex items-center justify-between p-4 rounded-2xl bg-slate-50/50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800 hover:border-indigo-500 dark:hover:border-indigo-500 transition-all hover:shadow-md"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="size-12 rounded-xl bg-white dark:bg-neutral-900 flex items-center justify-center shadow-sm border border-slate-200/50 dark:border-neutral-700/50">
                                                    <Icon icon="logos:github-icon" className="size-6 dark:invert" />
                                                </div>
                                                <div className="flex flex-col items-start">
                                                    <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">GitHub Account</span>
                                                    <span className="text-[10px] text-slate-500 font-medium">Connect developer profile</span>
                                                </div>
                                            </div>
                                            <Icon icon="solar:alt-arrow-right-bold-duotone" className="size-5 text-slate-300 group-hover:text-indigo-500 transform group-hover:translate-x-1 transition-all" />
                                        </button>
                                    )}
                                </div>
                                
                                <p className="mt-8 text-[10px] text-center text-slate-400 font-medium leading-relaxed italic">
                                    Switching will update your login credentials but your account data and settings will remain completely untouched.
                                </p>
                            </div>

                            {/* Convert to Email Sub-Modal */}
                            <AnimatePresence>
                                {isConvertingToEmail && (
                                    <motion.div 
                                        initial={{ x: '100%' }}
                                        animate={{ x: 0 }}
                                        exit={{ x: '100%' }}
                                        className="absolute inset-0 z-20 bg-white dark:bg-neutral-900 p-8 flex flex-col"
                                    >
                                        <div className="flex items-center gap-4 mb-8">
                                            <button 
                                                onClick={() => setIsConvertingToEmail(false)}
                                                className="size-10 rounded-xl bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:text-indigo-500 transition-colors"
                                            >
                                                <Icon icon="solar:alt-arrow-left-bold-duotone" className="size-6" />
                                            </button>
                                            <h2 className="text-xl font-black text-slate-900 dark:text-white">Setup Password</h2>
                                        </div>

                                        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-6">Create a secure password to disconnect from social login and use your email instead.</p>

                                        <div className="space-y-4 flex-1">
                                            <div className="space-y-1.5">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">New Password</label>
                                                <div className="relative">
                                                    <input 
                                                        type={showNewPassword ? 'text' : 'password'}
                                                        value={newPassword}
                                                        onChange={(e) => setNewPassword(e.target.value)}
                                                        className="w-full bg-slate-50 dark:bg-neutral-800/50 border border-slate-200 dark:border-neutral-800 rounded-xl h-12 px-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                                        placeholder="••••••••"
                                                    />
                                                    <button 
                                                        onClick={() => setShowNewPassword(!showNewPassword)}
                                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-500"
                                                    >
                                                        <Icon icon={showNewPassword ? "solar:eye-bold-duotone" : "solar:eye-closed-bold-duotone"} className="size-5" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="space-y-1.5">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Confirm Password</label>
                                                <input 
                                                    type="password"
                                                    value={confirmPassword}
                                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                                    className="w-full bg-slate-50 dark:bg-neutral-800/50 border border-slate-200 dark:border-neutral-800 rounded-xl h-12 px-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                                    placeholder="••••••••"
                                                />
                                            </div>
                                        </div>

                                        <button
                                            disabled={!newPassword || newPassword !== confirmPassword || isSaving}
                                            onClick={async () => {
                                                setIsSaving(true);
                                                try {
                                                    await apiUpdateProfile({ auth_method: 'email', password: newPassword });
                                                    // Also update user locally
                                                    const updatedUser = { ...user!, auth_method: 'email' };
                                                    localStorage.setItem('user', JSON.stringify(updatedUser));
                                                    setUser(updatedUser as any);
                                                    
                                                    goeyToast.success("Success", { description: "Email authentication is now active." });
                                                    setIsConvertingToEmail(false);
                                                    setIsSwitchingMethod(false);
                                                } catch (err: any) {
                                                    goeyToast.error("Error", { description: err.message });
                                                } finally {
                                                    setIsSaving(false);
                                                }
                                            }}
                                            className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-indigo-600/20 active:scale-95 transition-all disabled:opacity-50 disabled:pointer-events-none"
                                        >
                                            {isSaving ? 'Processing...' : 'Complete Switch'}
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
