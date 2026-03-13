import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, type Variants } from 'motion/react';
import { Icon } from '@iconify/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';
import { apiUpdateProfile, apiGetLoginHistory, apiGetLoginHistoryDetails, getToken } from '@/lib/api';
import { goeyToast } from '@/components/ui/goey-toast';
import { format, eachDayOfInterval, startOfYear, endOfYear, subYears, isSameDay, parseISO } from 'date-fns';

const BANNER_THEMES = [
    { id: 'aurora', label: 'Aurora', style: 'bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-500' },
    { id: 'obsidian', label: 'Obsidian', style: 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-800 to-black' },
    { id: 'sunset', label: 'Sunset', style: 'bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500' },
    { id: 'ocean', label: 'Ocean', style: 'bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-blue-700 via-blue-800 to-slate-900' },
    { id: 'amber', label: 'Ember', style: 'bg-gradient-to-br from-amber-200 via-orange-400 to-rose-500' },
    { id: 'midnight', label: 'Midnight', style: 'bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800' },
    { id: 'peach', label: 'Peach', style: 'bg-gradient-to-r from-rose-200 via-pink-200 to-orange-200' },
    { id: 'mint', label: 'Mint', style: 'bg-gradient-to-br from-green-200 via-emerald-300 to-teal-400' },
    { id: 'nebula', label: 'Nebula', style: 'bg-[conic-gradient(at_top_right,_var(--tw-gradient-stops))] from-violet-600 via-indigo-800 to-slate-900' },
    { id: 'sahara', label: 'Sahara', style: 'bg-gradient-to-tr from-yellow-600 via-amber-500 to-orange-300' },
    { id: 'frost', label: 'Frost', style: 'bg-gradient-to-b from-sky-100 via-blue-200 to-indigo-300' },
    { id: 'carbon', label: 'Carbon', style: 'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-700 via-neutral-900 to-black' },
];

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

const CardHeader = ({ title, icon, iconColor, sectionId, editingSection, handleEdit, handleSave, handleDiscard, isLoading }: any) => {
    const isEditing = editingSection === sectionId;
    return (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
                <Icon icon={icon} className={cn("size-4", iconColor)} />
                {title}
            </h3>
            {isEditing ? (
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={handleDiscard} disabled={isLoading} className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-md text-xs font-medium h-8 px-2.5">
                        <Icon icon="solar:close-circle-linear" className="size-3.5 mr-1" />
                        Discard
                    </Button>
                    <Button variant="ghost" size="sm" onClick={handleSave} disabled={isLoading} className="text-emerald-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 rounded-md text-xs font-medium h-8 px-2.5">
                        <Icon icon={isLoading ? "line-md:loading-twotone-loop" : "solar:check-circle-linear"} className="size-3.5 mr-1" />
                        {isLoading ? 'Saving...' : 'Save'}
                    </Button>
                </div>
            ) : (
                <Button variant="ghost" size="sm" onClick={() => handleEdit(sectionId)} className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-md text-xs font-medium h-8 px-2.5">
                    <Icon icon="solar:pen-linear" className="size-3.5 mr-1.5" />
                    Edit
                </Button>
            )}
        </div>
    );
};

const LoginContributionChart = () => {
    const [history, setHistory] = useState<{ date: string; count: number }[]>([]);
    const [detailedHistory, setDetailedHistory] = useState<{ id: number; login_at: string }[]>([]);
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [isLoading, setIsLoading] = useState(true);
    const [isLoadingDetails, setIsLoadingDetails] = useState(true);

    // Calculate available years dynamically
    const availableYears = useMemo(() => {
        const historyYears = detailedHistory.map(h => new Date(h.login_at).getFullYear());
        const uniqueYears = [...new Set([...historyYears, new Date().getFullYear()])];
        return uniqueYears.sort((a, b) => b - a);
    }, [detailedHistory]);

    useEffect(() => {
        const fetchHistory = async () => {
            setIsLoading(true);
            try {
                const data = await apiGetLoginHistory(selectedYear);
                setHistory(data);
            } catch (err) {
                console.error('Failed to fetch login history', err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchHistory();
    }, [selectedYear]);

    useEffect(() => {
        const fetchDetails = async () => {
            setIsLoadingDetails(true);
            try {
                const details = await apiGetLoginHistoryDetails();
                setDetailedHistory(details);
            } catch (err) {
                console.error('Failed to fetch login history details', err);
            } finally {
                setIsLoadingDetails(false);
            }
        };

        fetchDetails();
    }, []);

    // Generate days for the year
    const days = eachDayOfInterval({
        start: startOfYear(new Date(selectedYear, 0, 1)),
        end: endOfYear(new Date(selectedYear, 11, 31))
    });

    const getDayInfo = (date: Date) => {
        const dateStr = format(date, 'yyyy-MM-dd');
        const entry = history.find(h => h.date.split('T')[0] === dateStr);
        const count = entry ? entry.count : 0;
        
        // Find all login times for this specific day
        const dayTimes = detailedHistory
            .filter(h => format(parseISO(h.login_at), 'yyyy-MM-dd') === dateStr)
            .map(h => format(parseISO(h.login_at), 'hh:mm aa'))
            .sort();

        return { count, times: dayTimes };
    };

    const getColorClass = (count: number) => {
        if (count === 0) return 'bg-slate-100 dark:bg-neutral-800/80';
        if (count === 1) return 'bg-emerald-200 dark:bg-emerald-900/30';
        if (count === 2) return 'bg-emerald-300 dark:bg-emerald-800/50';
        if (count === 3) return 'bg-emerald-400 dark:bg-emerald-700/70';
        return 'bg-emerald-500 dark:bg-emerald-600';
    };

    return (
        <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-200/60 dark:border-neutral-800/60 p-5 md:p-6 shadow-sm hover:shadow-md transition-all duration-300">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="space-y-1">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
                        <Icon icon="solar:chart-square-bold-duotone" className="size-4 text-emerald-500" />
                        Login Activity
                    </h3>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-tighter">Your login frequency across the year</p>
                </div>
                <div className="flex gap-1.5 bg-slate-100/80 dark:bg-neutral-800/80 p-1 rounded-lg">
                    {availableYears.map(y => (
                        <button
                            key={y}
                            onClick={() => setSelectedYear(y)}
                            className={cn(
                                "px-3 py-1 rounded-md text-[10px] font-bold transition-all",
                                selectedYear === y 
                                    ? "bg-white dark:bg-neutral-700 text-slate-900 dark:text-white shadow-sm"
                                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                            )}
                        >
                            {y}
                        </button>
                    ))}
                </div>
            </div>

            {isLoading ? (
                <div className="h-32 flex items-center justify-center">
                    <Icon icon="line-md:loading-twotone-loop" className="size-6 text-slate-400" />
                </div>
            ) : (
                <div className="relative overflow-x-auto no-scrollbar pb-2">
                    <div className="min-w-[700px]">
                        <div className="grid grid-flow-col grid-rows-7 gap-1">
                            {days.map((day, idx) => {
                                const { count, times } = getDayInfo(day);
                                return (
                                    <div
                                        key={idx}
                                        title={`${format(day, 'MMM dd, yyyy')}: ${count} logins${times.length > 0 ? ` (${times.join(', ')})` : ''}`}
                                        className={cn(
                                            "size-3 rounded-sm transition-all relative",
                                            getColorClass(count)
                                        )}
                                    />
                                );
                            })}
                        </div>
                        <div className="flex justify-between mt-4 text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em] px-1 italic">
                            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => (
                                <span key={m}>{m}</span>
                            ))}
                        </div>
                    </div>
                </div>
            )}
            
            <div className="flex items-center gap-4 mt-8 pt-5 border-t border-slate-100 dark:border-neutral-800/60">
                <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">Activity Level</span>
                    <div className="flex gap-1">
                        {[0, 1, 2, 3, 4].map(v => (
                            <div key={v} className={cn("size-2.5 rounded-sm shadow-sm", getColorClass(v))} />
                        ))}
                    </div>
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-black ml-auto uppercase tracking-wider">
                    Total {selectedYear}: <span className="font-black text-slate-900 dark:text-white bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 rounded ml-1">{history.reduce((a, b) => a + b.count, 0)}</span>
                </p>
            </div>
        </motion.div>
    );
};

export function ProfilePage() {
    const navigate = useNavigate();
    const [editingSection, setEditingSection] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
    const [isUploadingCover, setIsUploadingCover] = useState(false);
    const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
    const [coverPhoto, setCoverPhoto] = useState<string | null>(null);
    const [showThemePicker, setShowThemePicker] = useState(false);

    // get user from storage
    const userStr = localStorage.getItem('user');
    const initialUser = userStr ? JSON.parse(userStr) : {
        name: 'Guest User',
        email: '',
        role: 'User',
        avatar: '',
        cover_photo: '',
        company: '',
        bio: '',
        location: '',
        skills: '',
        website: '',
        github_url: '',
        dribbble_url: '',
        linkedin_url: '',
        joined: 'Joined',
        gender: 'other',
        banner_theme: 'aurora',
        uniqued_id: '',
    };

    const [user, setUser] = useState(initialUser);
    const [editData, setEditData] = useState(initialUser);

    const handleEdit = (section: string) => {
        setEditingSection(section);
        setEditData(user);
    };

    const handleSave = async () => {
        if (!getToken()) {
            goeyToast.error('Login Required', {
                description: 'Please sign in to save profile changes.',
            });
            return;
        }
        setIsLoading(true);
        try {
            const res = await apiUpdateProfile(editData);
            setUser(res.user);
            goeyToast.success('Profile updated successfully', {
                description: 'Your profile changes have been saved and synced.',
            });
            setEditingSection(null);
        } catch (err) {
            goeyToast.error('Failed to update profile');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDiscard = () => {
        setEditingSection(null);
        setEditData(user);
    };

    const handleFileRead = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = error => reject(error);
        });
    };

    // User avatar upload
    const handleProfileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!getToken()) {
            goeyToast.error('Login Required', {
                description: 'Please sign in to update your profile photo.',
            });
            return;
        }
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setIsUploadingAvatar(true);
            try {
                const base64 = await handleFileRead(file);
                const res = await apiUpdateProfile({ ...user, avatar: base64 });
                setUser(res.user);
                setProfilePhoto(base64);
                goeyToast.success('Avatar updated');
            } catch (err) {
                goeyToast.error('Failed to upload avatar');
            } finally {
                setIsUploadingAvatar(false);
            }
        }
    };

    const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!getToken()) {
            goeyToast.error('Login Required', {
                description: 'Please sign in to update your cover photo.',
            });
            return;
        }
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setIsUploadingCover(true);
            try {
                const base64 = await handleFileRead(file);
                const res = await apiUpdateProfile({ ...user, cover_photo: base64, banner_theme: 'custom' });
                setUser(res.user);
                setCoverPhoto(base64);
                goeyToast.success('Cover photo updated!');
            } catch (err) {
                goeyToast.error('Failed to upload cover photo');
            } finally {
                setIsUploadingCover(false);
            }
        }
    };

    const handleThemeSelect = async (themeId: string) => {
        if (!getToken()) {
            goeyToast.error('Login Required', {
                description: 'Please sign in to change your banner theme.',
            });
            return;
        }
        try {
            const res = await apiUpdateProfile({ ...user, banner_theme: themeId, cover_photo: '' });
            setUser(res.user);
            setCoverPhoto('');
            goeyToast.success(`Banner theme updated!`);
            setShowThemePicker(false);
        } catch (err) {
            goeyToast.error('Failed to update theme');
        }
    };

    const getBannerStyle = () => {
        if (currentCover && currentCover !== '') return '';
        const theme = BANNER_THEMES.find(t => t.id === user.banner_theme);
        return theme ? theme.style : BANNER_THEMES[0].style;
    };

    const currentAvatar = profilePhoto || user.avatar || '';
    const currentCover = coverPhoto || user.cover_photo;


    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="h-full w-full overflow-y-auto p-4 md:p-6 lg:p-8 pb-24 space-y-6 max-w-5xl mx-auto scroll-smooth no-scrollbar"
        >
            {/* Breadcrumb and Page Title */}
            <motion.div variants={itemVariants} className="flex flex-col space-y-3 mb-4">
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium tracking-wide">
                    <button
                        onClick={() => navigate('/')}
                        className="hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-1.5"
                    >
                        <Icon icon="solar:home-2-linear" className="size-3.5" />
                        <span>Home</span>
                    </button>
                    <Icon icon="solar:alt-arrow-right-linear" className="size-3" />
                    <span>Account</span>
                    <Icon icon="solar:alt-arrow-right-linear" className="size-3" />
                    <span className="text-slate-900 dark:text-white font-semibold">Profile</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">User Profile</h1>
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
            </motion.div>

            {/* Profile Header Card */}
            <motion.div variants={itemVariants} className="relative bg-white dark:bg-neutral-900 rounded-2xl border border-slate-200/60 dark:border-neutral-800/60 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                {/* Banner area */}
                <div className="h-40 md:h-56 relative w-full overflow-hidden group/cover">
                    <AnimatePresence mode="wait">
                        {(currentCover && currentCover !== '') ? (
                            <motion.img
                                key="cover-img"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                src={currentCover}
                                alt=""
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                }}
                            />
                        ) : (
                            <motion.div
                                key={`cover-theme-${user.banner_theme}`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className={cn("w-full h-full", getBannerStyle())}
                            />
                        )}
                    </AnimatePresence>

                    {/* Overlay & Loading */}
                    <AnimatePresence>
                        {isUploadingCover ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 bg-slate-900/60 backdrop-blur-2xl flex flex-col items-center justify-center z-[40]"
                            >
                                <div className="size-14 relative mb-6">
                                    <svg className="w-full h-full animate-spin text-white" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
                                        <path className="opacity-100" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                </div>
                                <span className="text-white text-[10px] font-black tracking-[0.5em] uppercase text-center pl-[0.5em]">
                                    Uploading Cover...
                                </span>
                            </motion.div>
                        ) : (
                            <div className="absolute bottom-4 right-4 flex flex-col items-end gap-3 z-30">
                                <AnimatePresence>
                                    {showThemePicker && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="bg-white/90 dark:bg-black/70 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-2xl p-3 shadow-2xl max-w-sm"
                                        >
                                            <div className="grid grid-cols-6 gap-2">
                                                {BANNER_THEMES.map((t) => (
                                                    <button
                                                        key={t.id}
                                                        onClick={() => handleThemeSelect(t.id)}
                                                        className="group flex flex-col items-center gap-1"
                                                        title={t.label}
                                                    >
                                                        <div className={cn(
                                                            "size-[35px] rounded-lg border-2 transition-all group-hover:scale-110 active:scale-95 shadow-sm",
                                                            t.style,
                                                            user.banner_theme === t.id ? "border-white dark:border-indigo-500 scale-110 shadow-lg ring-2 ring-white/50" : "border-transparent"
                                                        )} />
                                                        <span className={cn(
                                                            "text-[7px] font-bold uppercase tracking-wider transition-colors",
                                                            user.banner_theme === t.id ? "text-white" : "text-white/60 group-hover:text-white"
                                                        )}>{t.label}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => setShowThemePicker(!showThemePicker)}
                                        className="bg-white/80 hover:bg-white dark:bg-black/50 dark:hover:bg-black/80 backdrop-blur-md border border-white/40 dark:border-white/20 text-slate-800 dark:text-white rounded-xl px-4 py-2 text-[11px] font-bold transition-all flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 active:scale-95 group-hover/cover:opacity-100 md:opacity-0"
                                    >
                                        <Icon icon="solar:palette-bold" className="size-4" />
                                        <span className="hidden sm:inline">Choose Theme</span>
                                    </button>

                                    <label
                                        className="bg-white/80 hover:bg-white dark:bg-black/50 dark:hover:bg-black/80 backdrop-blur-md border border-white/40 dark:border-white/20 text-slate-800 dark:text-white rounded-xl px-4 py-2 text-[11px] font-bold transition-all flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 active:scale-95 group-hover/cover:opacity-100 md:opacity-0"
                                    >
                                        <Icon icon="solar:camera-bold" className="size-4" />
                                        <span className="hidden sm:inline">Upload Cover</span>
                                        <input type="file" accept="image/*" className="hidden" onChange={handleCoverUpload} disabled={isUploadingCover} />
                                    </label>
                                </div>
                            </div>
                        )}
                    </AnimatePresence>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                </div>

                <div className="px-5 md:px-8 pb-6 md:pb-8">
                    <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-end -mt-12 sm:-mt-16 relative z-10 text-left">
                        {/* Avatar */}
                        <div className="relative group/avatar shrink-0">
                            <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="relative rounded-full">
                                <UserAvatar
                                    src={currentAvatar}
                                    name={user.name}
                                    size={130}
                                    gender={user.gender}
                                    className="ring-4 md:ring-6 ring-white dark:ring-neutral-900 rounded-full shadow-sm bg-white dark:bg-neutral-900 object-cover"
                                />
                                <AnimatePresence>
                                    {isUploadingAvatar && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="absolute inset-0 bg-slate-900/60 rounded-full flex items-center justify-center backdrop-blur-[4px] z-20 border-4 border-white dark:border-neutral-900"
                                        >
                                            <Icon icon="line-md:loading-twotone-loop" className="size-8 text-white" />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                                <label className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover/avatar:opacity-100 flex items-center justify-center transition-opacity backdrop-blur-[2px] cursor-pointer z-30">
                                    <Icon icon="solar:camera-linear" className="size-6 text-white" />
                                    <input type="file" accept="image/*" className="hidden" onChange={handleProfileUpload} disabled={isUploadingAvatar} />
                                </label>
                            </motion.div>
                            <div className="absolute bottom-2 right-2 size-4 md:size-5 bg-emerald-500 ring-4 ring-white dark:ring-neutral-900 rounded-full" />
                        </div>

                        {/* Basic Info */}
                        <div className="flex-1 space-y-1.5 pt-3 sm:pt-0 w-full mb-1">
                            <div className="flex flex-wrap items-center gap-3">
                                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                                    {user.name}
                                </h2>
                                <Badge variant="secondary" className="bg-slate-100/80 text-slate-700 dark:bg-neutral-800/80 dark:text-slate-300 border border-slate-200/80 dark:border-neutral-700/80 font-bold text-[10px] px-2.5 py-0.5 uppercase tracking-widest rounded-md shadow-sm">
                                    {user.gender.toUpperCase()}
                                </Badge>
                            </div>
                            <p className="text-slate-600 dark:text-slate-400 font-medium text-sm">
                                {user.role} {user.company && <><span className="text-slate-300 dark:text-slate-600 mx-1.5">•</span> <span className="text-slate-800 dark:text-slate-200 font-semibold">{user.company}</span></>}
                            </p>
                            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                                {user.location && (
                                    <span className="flex items-center gap-1.5">
                                        <Icon icon="solar:map-point-linear" className="size-3.5 text-slate-400 dark:text-slate-500" />
                                        {user.location}
                                    </span>
                                )}
                                <span className="flex items-center gap-1.5">
                                    <Icon icon="solar:calendar-linear" className="size-3.5 text-slate-400 dark:text-slate-500" />
                                    {user.joined}
                                </span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-2 w-full sm:w-auto mt-4 sm:mt-0">
                            <Button
                                onClick={() => handleEdit('about')}
                                className="flex-1 sm:flex-none rounded-lg h-9 px-5 bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-slate-200 transition-all text-sm font-semibold shadow-sm hover:shadow hover:-translate-y-0.5"
                            >
                                Edit Profile
                            </Button>
                        </div>
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
                {/* Left Column */}
                <div className="md:col-span-2 space-y-5 lg:space-y-6">
                    {/* About Section */}
                    <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-200/60 dark:border-neutral-800/60 p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                        <CardHeader title="About" icon="solar:user-id-bold-duotone" iconColor="text-indigo-500" sectionId="about" editingSection={editingSection} handleEdit={handleEdit} handleSave={handleSave} handleDiscard={handleDiscard} isLoading={isLoading} />
                        {editingSection === 'about' ? (
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Full Name</label>
                                        <input
                                            type="text"
                                            value={editData.name}
                                            onChange={e => setEditData({ ...editData, name: e.target.value })}
                                            className="w-full text-sm bg-slate-50 dark:bg-neutral-800/50 border border-slate-200 dark:border-neutral-700/50 rounded-lg p-2 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-bold"
                                            placeholder="Your name"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Gender</label>
                                        <div className="flex gap-2">
                                            {['male', 'female', 'other'].map(g => (
                                                <button
                                                    key={g}
                                                    onClick={() => setEditData({ ...editData, gender: g })}
                                                    className={cn(
                                                        "px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all flex-1 border flex items-center justify-center gap-1.5",
                                                        editData.gender === g
                                                            ? "bg-indigo-500 text-white border-indigo-500 shadow-md"
                                                            : "bg-slate-50 dark:bg-neutral-800 text-slate-500 border-slate-200 dark:border-neutral-700 hover:border-indigo-500"
                                                    )}
                                                >
                                                    <Icon icon={g === 'male' ? 'solar:user-bold' : g === 'female' ? 'solar:user-bold' : 'solar:users-group-rounded-bold'} className="size-3" />
                                                    {g}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Bio</label>
                                    <textarea
                                        value={editData.bio}
                                        onChange={e => setEditData({ ...editData, bio: e.target.value })}
                                        className="w-full text-sm bg-slate-50 dark:bg-neutral-800/50 border border-slate-200 dark:border-neutral-700/50 rounded-lg p-3 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all min-h-[100px] resize-none"
                                        placeholder="Write something about yourself..."
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Company</label>
                                        <input
                                            type="text"
                                            value={editData.company}
                                            onChange={e => setEditData({ ...editData, company: e.target.value })}
                                            className="w-full text-sm bg-slate-50 dark:bg-neutral-800/50 border border-slate-200 dark:border-neutral-700/50 rounded-lg p-2 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-semibold"
                                            placeholder="Where do you work?"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Location</label>
                                        <input
                                            type="text"
                                            value={editData.location}
                                            onChange={e => setEditData({ ...editData, location: e.target.value })}
                                            className="w-full text-sm bg-slate-50 dark:bg-neutral-800/50 border border-slate-200 dark:border-neutral-700/50 rounded-lg p-2 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                                            placeholder="Where are you based?"
                                        />
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-medium">
                                    {user.bio || <span className="italic text-slate-400">No bio provided yet.</span>}
                                </p>
                                <div className="flex flex-wrap gap-6 pt-2">
                                    {user.company && (
                                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                                            <Icon icon="solar:case-linear" className="size-4 text-indigo-400" />
                                            <span className="font-semibold text-slate-700 dark:text-slate-300">{user.company}</span>
                                        </div>
                                    )}
                                    {user.location && (
                                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                                            <Icon icon="solar:map-point-linear" className="size-4 text-indigo-400" />
                                            <span className="font-semibold text-slate-700 dark:text-slate-300">{user.location}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </motion.div>

                    {/* Skills/Tags */}
                    <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-200/60 dark:border-neutral-800/60 p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                        <CardHeader title="Skills" icon="solar:medal-ribbon-star-bold-duotone" iconColor="text-amber-500" sectionId="skills" editingSection={editingSection} handleEdit={handleEdit} handleSave={handleSave} handleDiscard={handleDiscard} isLoading={isLoading} />
                        {editingSection === 'skills' ? (
                            <div className="space-y-3">
                                <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Skills (comma separated)</label>
                                <input
                                    type="text"
                                    value={editData.skills}
                                    onChange={e => setEditData({ ...editData, skills: e.target.value })}
                                    className="w-full text-sm bg-slate-50 dark:bg-neutral-800/50 border border-slate-200 dark:border-neutral-700/50 rounded-lg p-2.5 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all"
                                    placeholder="React, TypeScript, Design Systems..."
                                />
                            </div>
                        ) : (
                            <div className="flex flex-wrap gap-2">
                                {user.skills ? user.skills.split(',').map((skill: string, idx: number) => (
                                    <motion.span whileHover={{ scale: 1.05 }} key={idx} className="px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-neutral-800/80 border border-slate-200/80 dark:border-neutral-700/80 text-slate-700 dark:text-slate-300 text-xs font-semibold shadow-sm cursor-pointer hover:border-indigo-400 hover:text-indigo-600 dark:hover:border-indigo-500 dark:hover:text-indigo-400 transition-colors">
                                        {skill.trim()}
                                    </motion.span>
                                )) : <span className="text-xs text-slate-400 italic">No skills added yet.</span>}
                            </div>
                        )}
                    </motion.div>

                    {/* Account Details */}
                    <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-200/60 dark:border-neutral-800/60 p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2 mb-4">
                            <Icon icon="solar:mailbox-bold-duotone" className="size-4 text-emerald-500" />
                            Account Details
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 group">
                                <div className="size-9 rounded-xl bg-slate-50 dark:bg-neutral-800/80 flex items-center justify-center border border-slate-200/60 dark:border-neutral-700/80 shrink-0 transition-all group-hover:scale-110 group-hover:shadow-sm">
                                    <Icon icon="solar:letter-bold-duotone" className="size-4 text-slate-500 dark:text-slate-400 group-hover:text-emerald-500 transition-colors" />
                                </div>
                                <div className="flex flex-col overflow-hidden">
                                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-0.5 uppercase tracking-wider">Email (Read-only)</span>
                                    <span className="text-xs font-bold text-slate-900 dark:text-white truncate">{user.email}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 group">
                                <div className="size-9 rounded-xl bg-slate-50 dark:bg-neutral-800/80 flex items-center justify-center border border-slate-200/60 dark:border-neutral-700/80 shrink-0 transition-all group-hover:scale-110 group-hover:shadow-sm">
                                    <Icon icon="solar:user-bold-duotone" className="size-4 text-slate-500 dark:text-slate-400 group-hover:text-amber-500 transition-colors" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-0.5 uppercase tracking-wider">Full Name</span>
                                    <span className="text-xs font-bold text-slate-900 dark:text-white">{user.name}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 group">
                                <div className="size-9 rounded-xl bg-slate-50 dark:bg-neutral-800/80 flex items-center justify-center border border-slate-200/60 dark:border-neutral-700/80 shrink-0 transition-all group-hover:scale-110 group-hover:shadow-sm">
                                    <Icon icon="solar:hashtag-bold-duotone" className="size-4 text-slate-500 dark:text-slate-400 group-hover:text-indigo-500 transition-colors" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-0.5 uppercase tracking-wider">User ID</span>
                                    <span className="text-xs font-bold text-slate-900 dark:text-white uppercase">{user.uniqued_id}</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Right Column */}
                <div className="space-y-5 lg:space-y-6">
                    {/* Contact Info */}
                    <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-200/60 dark:border-neutral-800/60 p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                        <CardHeader title="Contact" icon="solar:link-bold-duotone" iconColor="text-emerald-500" sectionId="contact" editingSection={editingSection} handleEdit={handleEdit} handleSave={handleSave} handleDiscard={handleDiscard} isLoading={isLoading} />
                        {editingSection === 'contact' ? (
                            <div className="space-y-3">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Website URL</label>
                                    <input
                                        type="text"
                                        value={editData.website}
                                        onChange={e => setEditData({ ...editData, website: e.target.value })}
                                        className="w-full text-sm bg-slate-50 dark:bg-neutral-800/50 border border-slate-200 dark:border-neutral-700/50 rounded-lg p-2 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
                                        placeholder="https://example.com"
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 group">
                                    <div className="size-9 rounded-xl bg-slate-50 dark:bg-neutral-800/80 flex items-center justify-center border border-slate-200/60 dark:border-neutral-700/80 shrink-0 transition-all group-hover:scale-110 group-hover:shadow-sm">
                                        <Icon icon="solar:link-bold-duotone" className="size-4 text-slate-500 dark:text-slate-400 group-hover:text-blue-500 transition-colors" />
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                        <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-0.5 uppercase tracking-wider">Website</span>
                                        {user.website ? (
                                            <a href={user.website} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 hover:underline transition-colors truncate">
                                                {user.website.replace(/^https?:\/\//, '')}
                                            </a>
                                        ) : <span className="text-xs text-slate-400 italic">No website set.</span>}
                                    </div>
                                </div>
                            </div>
                        )}
                    </motion.div>

                    {/* Social Links */}
                    <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-200/60 dark:border-neutral-800/60 p-5 md:p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                        <CardHeader title="Social" icon="solar:share-circle-bold-duotone" iconColor="text-pink-500" sectionId="social" editingSection={editingSection} handleEdit={handleEdit} handleSave={handleSave} handleDiscard={handleDiscard} isLoading={isLoading} />
                        {editingSection === 'social' ? (
                            <div className="space-y-4">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest flex items-center gap-1.5"><Icon icon="ri:github-fill" className="size-3" /> GitHub URL</label>
                                    <input
                                        type="text"
                                        value={editData.github_url}
                                        onChange={e => setEditData({ ...editData, github_url: e.target.value })}
                                        className="w-full text-sm bg-slate-50 dark:bg-neutral-800/50 border border-slate-200 dark:border-neutral-700/50 rounded-lg p-2 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition-all"
                                        placeholder="github.com/username"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest flex items-center gap-1.5"><Icon icon="ri:dribbble-fill" className="size-3" /> Dribbble URL</label>
                                    <input
                                        type="text"
                                        value={editData.dribbble_url}
                                        onChange={e => setEditData({ ...editData, dribbble_url: e.target.value })}
                                        className="w-full text-sm bg-slate-50 dark:bg-neutral-800/50 border border-slate-200 dark:border-neutral-700/50 rounded-lg p-2 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition-all"
                                        placeholder="dribbble.com/username"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest flex items-center gap-1.5"><Icon icon="ri:linkedin-fill" className="size-3" /> LinkedIn URL</label>
                                    <input
                                        type="text"
                                        value={editData.linkedin_url}
                                        onChange={e => setEditData({ ...editData, linkedin_url: e.target.value })}
                                        className="w-full text-sm bg-slate-50 dark:bg-neutral-800/50 border border-slate-200 dark:border-neutral-700/50 rounded-lg p-2 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-pink-500/50 transition-all"
                                        placeholder="linkedin.com/in/username"
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {[
                                    { name: 'GitHub', icon: 'ri:github-fill', url: user.github_url, color: 'group-hover:text-slate-900 dark:group-hover:text-white' },
                                    { name: 'Dribbble', icon: 'ri:dribbble-fill', url: user.dribbble_url, color: 'group-hover:text-pink-500' },
                                    { name: 'LinkedIn', icon: 'ri:linkedin-fill', url: user.linkedin_url, color: 'group-hover:text-blue-600' }
                                ].map((social, idx) => social.url ? (
                                    <a key={idx} href={social.url.startsWith('http') ? social.url : `https://${social.url}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-2.5 rounded-xl border border-transparent hover:border-slate-200/80 dark:hover:border-neutral-700/50 hover:bg-slate-50/50 dark:hover:bg-neutral-800/50 transition-all group hover:shadow-sm">
                                        <div className="flex items-center gap-3">
                                            <div className={cn("text-slate-400 transition-colors", social.color)}>
                                                <Icon icon={social.icon} className="size-4.5" />
                                            </div>
                                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{social.name}</span>
                                        </div>
                                        <Icon icon="solar:arrow-right-up-linear" className="size-3.5 text-slate-300 dark:text-slate-600 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all font-bold" />
                                    </a>
                                ) : null)}
                                {!(user.github_url || user.dribbble_url || user.linkedin_url) && (
                                    <p className="text-xs text-slate-400 italic py-2">No social links added.</p>
                                )}
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>

            {/* Login Activity & History Log at the bottom */}
            <LoginContributionChart />
        </motion.div>
    );
}
