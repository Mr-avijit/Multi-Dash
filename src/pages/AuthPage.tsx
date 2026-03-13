import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    User, Mail, Lock, ArrowRight, Github, Chrome, KeyRound, Type,
    Shield, Zap, Users, CheckCircle2, Sun, Moon, SkipForward, Eye, EyeOff,
    Mars, Venus, Transgender, X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { DashboardCarousel } from '@/components/ui/feature-carousel';
import { userPrefs } from '@/lib/userPrefs';
import { apiRegister, apiLogin, apiLoginOtp, apiLaunchDashboard, apiVerifyOtp, apiResendOtp, apiForgotPassword, apiResetPassword, getUser, apiGetMe } from '@/lib/api';
import { goeyToast } from "@/components/ui/goey-toast";
import { encodeAccessKey } from '@/lib/utils';
import { Icon } from '@iconify/react';

const calculateStrength = (password: string) => {
    let strength = 0;
    if (password.length > 5) strength += 20;
    if (password.length > 7) strength += 20;
    if (/[A-Z]/.test(password)) strength += 20;
    if (/[0-9]/.test(password)) strength += 20;
    if (/[^A-Za-z0-9]/.test(password)) strength += 20;
    return strength;
};

const GoogleLoading = () => {
    return (
        <div className="flex gap-1 justify-center items-center h-4">
            {['#4285F4', '#EA4335', '#FBBC05', '#34A853'].map((color, i) => (
                <motion.div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: color }}
                    animate={{
                        y: [0, -5, 0],
                        scale: [1, 1.2, 1],
                        opacity: [0.6, 1, 0.6]
                    }}
                    transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        delay: i * 0.15,
                        ease: "easeInOut"
                    }}
                />
            ))}
        </div>
    );
};

const GithubLoading = () => {
    return (
        <div className="flex gap-1 justify-center items-center h-4">
            {['#24292e', '#404448', '#6a737d', '#959da5'].map((color, i) => (
                <motion.div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: color }}
                    animate={{
                        y: [0, -5, 0],
                        scale: [1, 1.2, 1],
                        opacity: [0.6, 1, 0.6]
                    }}
                    transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        delay: i * 0.15,
                        ease: "easeInOut"
                    }}
                />
            ))}
        </div>
    );
};
export default function AuthPage() {
    const location = useLocation();
    const initialTab = (location.state as any)?.tab === 'signup' ? 'signup' : 'signin';
    const [activeTab, setActiveTab] = useState<'signin' | 'signup'>(initialTab);
    const [loginMethod, setLoginMethod] = useState<'password' | 'otp'>('password');
    const [otpPurpose, setOtpPurpose] = useState<'signup' | 'signin' | 'forgot' | null>(null);
    const [otpEmail, setOtpEmail] = useState('');
    const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
    const [timer, setTimer] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [isGithubLoading, setIsGithubLoading] = useState(false);
    const [isDark, setIsDark] = useState(() => userPrefs.getDarkMode());
    const [isForgotPassword, setIsForgotPassword] = useState(false);
    const [newPassword, setNewPassword] = useState('');
    const [confirmNewPassword, setConfirmNewPassword] = useState('');
    const [resetLinkSent, setResetLinkSent] = useState(false);

    const navigate = useNavigate();
    const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const processedParams = useRef<string | null>(null);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', gender: 'male' });
    const [authError, setAuthError] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [showSignupPassword, setShowSignupPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    useEffect(() => {
        userPrefs.setDarkMode(isDark);
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (timer > 0) {
            interval = setInterval(() => setTimer((p) => Math.max(0, p - 1)), 1000);
        }
        return () => clearInterval(interval);
    }, [timer]);

    useEffect(() => {
        if (processedParams.current === location.search) return;
        processedParams.current = location.search;

        const queryParams = new URLSearchParams(location.search);
        const tokenFromUrl = queryParams.get('token');
        const error = queryParams.get('error');
        const linked = queryParams.get('linked');

        if (error === 'account_not_found') {
            goeyToast.info("Account not found", {
                description: "This social account is not registered. Please switch to Sign Up to create an account!",
                duration: 5000
            });
            setActiveTab('signup');
            navigate('/auth', { replace: true });
        } else if (error === 'user_exists') {
            goeyToast.warning("Account already exists", {
                description: "This email is already registered. Please sign in instead!",
                duration: 5000
            });
            setActiveTab('signin');
            navigate('/auth', { replace: true });
        } else if (error === 'link_failed') {
            goeyToast.error("Linking Failed", {
               description: "Failed to link your account. Please try again.",
               duration: 5000
            });
            navigate('/settings', { replace: true });
        } else if (tokenFromUrl) {
            handleSocialCallback(tokenFromUrl, linked === 'true');
        }
    }, [location.search, navigate]);

    const handleSocialCallback = async (token: string, isLinked: boolean = false) => {
        setIsLoading(true);
        try {
            localStorage.setItem('auth_token', token);
            // Fetch fresh user data using the new token
            const user = await apiGetMe();

            goeyToast.success(`Welcome back, ${user?.name || 'User'}!`, {
                description: `Successfully signed in with social account.`
            });

            const redirectTo = await handleDashboardMapping();

            // Redirect to dashboard (this also clears the token from URL in history)
            setTimeout(() => {
                navigate(redirectTo, { replace: true });
            }, 1500);

        } catch (err: any) {
            setAuthError(err.message || 'Social login failed');
            localStorage.removeItem('auth_token');
            // Clear URL on error too
            navigate('/auth', { replace: true });
        } finally {
            setIsLoading(false);
        }
    };

    const handleOtpChange = (index: number, value: string) => {
        if (!/^\d*$/.test(value)) return;
        const newOtp = [...otpValues];
        newOtp[index] = value;
        setOtpValues(newOtp);
        if (value && index < 5) otpInputRefs.current[index + 1]?.focus();
    };

    const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === 'Backspace' && !otpValues[index] && index > 0)
            otpInputRefs.current[index - 1]?.focus();
    };

    const handleResendOtp = async () => {
        const email = otpEmail || formData.email;
        if (!email) return;

        setIsLoading(true);
        try {
            const res = await apiResendOtp(email);
            const expiry = new Date(res.otp_expiry).getTime();
            const now = Date.now();
            setTimer(Math.max(0, Math.floor((expiry - now) / 1000)));
            goeyToast.success("New OTP sent", { description: "Please check your inbox." });
            setOtpValues(['', '', '', '', '', '']);
        } catch (err: any) {
            setAuthError(err.message || "Failed to resend OTP");
        } finally {
            setIsLoading(false);
        }
    };

    // Clear error when switching tabs or methods
    useEffect(() => {
        setAuthError(null);
    }, [activeTab, loginMethod, isForgotPassword]);

    const handleDashboardMapping = async () => {
        const state = location.state as any;
        const user = await getUser();
        const accessKey = encodeAccessKey(user?.uniqued_id || 'guest');

        if (state?.mapDashboardId) {
            try {
                await goeyToast.promise(
                    apiLaunchDashboard(state.mapDashboardId, state.dashboardName, state.dashboardUniquedId),
                    {
                        loading: 'Deploying dashboard instance...',
                        success: () => 'Deployment successful!',
                        error: (err) => err.message || 'Launch failed.'
                    }
                );
            } catch (err) {
                console.error("Delayed launch failed:", err);
            }
        }

        const baseRedirect = state?.from || '/';
        const searchChar = baseRedirect.includes('?') ? '&' : '/?';
        const accessQuery = `_v=${encodeURIComponent(accessKey)}`;

        // If it was just a view redirect, also preserve it.
        // BUT if it's a launch operation (mapDashboardId exists), do NOT show 'view' text.
        const viewQuery = (state?.dashboardName && !state?.mapDashboardId) ? `view=${state.dashboardName}` : "";
        const combinedQuery = [accessQuery, viewQuery].filter(Boolean).join('&');

        return `${baseRedirect}${searchChar}${combinedQuery}`;
    };

    const handleSubmit = async (e?: React.FormEvent) => {
        e?.preventDefault();
        setAuthError(null);

        if (isForgotPassword && !otpPurpose) {
            setIsLoading(true);
            try {
                const res = await apiForgotPassword(formData.email);
                setOtpEmail(formData.email);
                setOtpPurpose('forgot');
                const expiry = res.otp_expiry ? new Date(res.otp_expiry).getTime() : Date.now() + 600000;
                setTimer(Math.max(0, Math.floor((expiry - Date.now()) / 1000)));
                goeyToast.success("Verification code sent", {
                    description: res.message || "Please check your inbox."
                });
            } catch (err: any) {
                setAuthError(err.message || "Failed to send reset code");
            } finally {
                setIsLoading(false);
            }
            return;
        }

        if (otpPurpose) {
            setIsLoading(true);
            try {
                const otpCode = otpValues.join('');

                if (otpPurpose === 'forgot') {
                    if (newPassword !== confirmNewPassword) {
                        setAuthError("Passwords do not match");
                        setIsLoading(false);
                        return;
                    }
                    if (newPassword.length < 6) {
                        setAuthError("Password must be at least 6 characters");
                        setIsLoading(false);
                        return;
                    }
                    await apiResetPassword(otpEmail || formData.email, otpCode, newPassword);
                    goeyToast.success("Password reset successful", {
                        description: "You can now sign in with your new password.",
                    });
                    setOtpPurpose(null);
                    setOtpValues(['', '', '', '', '', '']);
                    setNewPassword('');
                    setConfirmNewPassword('');
                    setIsForgotPassword(false);
                    setActiveTab('signin');
                } else {
                    const res = await apiVerifyOtp(otpEmail || formData.email, otpCode);

                    if (res.is_new_user) {
                        goeyToast.success("Account verified", {
                            description: "Your account is now active. Please sign in.",
                            expanded: true
                        });
                        setOtpPurpose(null);
                        setOtpValues(['', '', '', '', '', '']);
                        setActiveTab('signin');
                    } else {
                        goeyToast.success("Verification successful", {
                            description: `Welcome back, ${res.user?.name}!`,
                            expanded: true
                        });
                        const redirectTo = await handleDashboardMapping();
                        setTimeout(() => navigate(redirectTo), 1500);
                    }
                }
            } catch (err: any) {
                setAuthError(err.message || 'OTP verification failed');
            } finally {
                setIsLoading(false);
            }
            return;
        }

        if (activeTab === 'signup') {
            if (formData.password !== formData.confirmPassword) {
                setAuthError("Passwords do not match");
                return;
            }
            if (formData.password.length < 6) {
                setAuthError("Password must be at least 6 characters");
                return;
            }
        }

        setIsLoading(true);
        try {
            if (activeTab === 'signup') {
                const res = await apiRegister(formData.name, formData.email, formData.password, formData.gender);
                setOtpEmail(formData.email);
                setOtpPurpose('signup');
                const expiry = res.otp_expiry ? new Date(res.otp_expiry).getTime() : Date.now() + 600000;
                setTimer(Math.max(0, Math.floor((expiry - Date.now()) / 1000)));
                goeyToast.success("Check your email", {
                    description: "We've sent a 6-digit verification code to your email address.",
                    expanded: true
                });
            } else {
                let res;
                if (loginMethod === 'otp') {
                    res = await apiLoginOtp(formData.email);
                    setOtpEmail(res.email || formData.email);
                    setOtpPurpose('signin');
                    const expiry = res.otp_expiry ? new Date(res.otp_expiry).getTime() : Date.now() + 600000;
                    setTimer(Math.max(0, Math.floor((expiry - Date.now()) / 1000)));
                    goeyToast.success("Login code sent", {
                        description: "Please check your registered email for the 6-digit code."
                    });
                } else {
                    res = await apiLogin(formData.email, formData.password);
                    if (res.otp_required) {
                        setOtpEmail(res.email || formData.email);
                        setOtpPurpose('signin');
                        const expiry = res.otp_expiry ? new Date(res.otp_expiry).getTime() : Date.now() + 600000;
                        setTimer(Math.max(0, Math.floor((expiry - Date.now()) / 1000)));
                    } else if (res.token && res.user) {
                        goeyToast.success("Login successful", {
                            description: `Welcome back, ${res.user?.name || 'User'}! Redirecting...`,
                            expanded: true
                        });
                        const redirectTo = await handleDashboardMapping();
                        setTimeout(() => navigate(redirectTo), 1500);
                    }
                }
            }
        } catch (err: any) {
            const errorMsg = err.message || "";
            if (errorMsg.toLowerCase().includes('not found') || errorMsg.toLowerCase().includes('no account') || err.status === 404) {
                goeyToast.info("Account not found", {
                    description: "We couldn't find your account. Switching to Sign Up so you can create one!",
                    duration: 4000
                });

                // Pre-fill signup email if the identifier looks like an email
                if (formData.email.includes('@')) {
                    setFormData(prev => ({ ...prev, email: formData.email }));
                }

                setActiveTab('signup');
                return;
            }
            setAuthError(err.message || 'Authentication failed');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSocialLogin = (provider: 'google' | 'github') => {
        console.log('Social login clicked:', provider);

        if (provider === 'google') {
            setIsGoogleLoading(true);
            window.location.assign(`/api/auth/google?mode=${activeTab}`);
            return;
        }

        if (provider === 'github') {
            setIsGithubLoading(true);
            window.location.assign(`/api/auth/github?mode=${activeTab}`);
            return;
        }

        // Timer to clear loading state for unimplemented providers
        setTimeout(() => {
            setIsGoogleLoading(false);
            setIsGithubLoading(false);
        }, 1200);
    };

    const formVariants = {
        initial: { opacity: 0, x: -20, filter: 'blur(8px)' },
        animate: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as any } },
        exit: { opacity: 0, x: 20, filter: 'blur(8px)', transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] as any } }
    };

    // ── Theme tokens ───────────────────────────────────────────────────────────
    const transition = 'transition-all duration-1000 ease-in-out';
    const t = {
        pageBg: isDark ? `bg-[#0C0A09] ${transition}` : `bg-slate-100 ${transition}`,
        cardBg: isDark ? `bg-[#1C1917]/70 ${transition}` : `bg-white/80 ${transition}`,
        cardBorder: isDark ? `border-white/[0.08] ${transition}` : `border-slate-200 ${transition}`,
        rightBg: isDark ? `bg-[#1C1917]/90 ${transition}` : `bg-white/95 ${transition}`,
        tabBg: isDark ? `bg-black/40 border-white/5 ${transition}` : `bg-slate-100 border-slate-200 ${transition}`,
        tabActive: isDark ? `bg-[#34312D] border-white/5 ${transition}` : `bg-white border-slate-200 ${transition}`,
        tabText: isDark ? `text-white ${transition}` : `text-slate-800 ${transition}`,
        tabInactive: isDark ? `text-slate-400 hover:text-white ${transition}` : `text-slate-400 hover:text-slate-700 ${transition}`,
        titleText: isDark ? `text-white ${transition}` : `text-slate-900 ${transition}`,
        subText: isDark ? `text-slate-400 ${transition}` : `text-slate-500 ${transition}`,
        label: isDark ? `text-slate-300 ${transition}` : `text-slate-600 ${transition}`,
        inputBg: isDark
            ? `bg-black/40 border-white/5 text-white placeholder-slate-500 hover:border-white/10 ${transition}`
            : `bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 hover:border-slate-300 ${transition}`,
        socialBg: isDark
            ? `bg-black/20 border-white/5 text-slate-300 hover:bg-black/40 hover:text-white hover:border-white/10 ${transition}`
            : `bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 ${transition}`,
        dividerBorder: isDark ? `border-white/5 ${transition}` : `border-slate-200 ${transition}`,
        dividerText: isDark ? `bg-[#1C1917] text-slate-500 ${transition}` : `bg-white text-slate-400 ${transition}`,
        toggleBg: isDark
            ? `bg-white/10 hover:bg-white/20 text-slate-300 border-white/10 ${transition}`
            : `bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-200 ${transition}`,
    };

    return (
        <div className={cn('min-h-[100dvh] w-full text-slate-50 flex items-center justify-center p-3 sm:p-4 selection:bg-[#CA8A04] selection:text-white transition-colors duration-300 relative', t.pageBg)}>

            {/* Background ambience */}
            <div className="fixed inset-0 pointer-events-none">
                <div className={cn('absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full blur-[140px] mix-blend-screen animate-pulse', isDark ? 'bg-[#CA8A04]/10' : 'bg-amber-300/20')} style={{ animationDuration: '4s' }} />
                <div className={cn('absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[140px] mix-blend-screen animate-pulse', isDark ? 'bg-blue-900/10' : 'bg-blue-200/30')} style={{ animationDuration: '6s' }} />
            </div>

            {/* Main card */}
            <div className={cn(
                'max-w-6xl w-full h-auto lg:h-full lg:max-h-[760px] flex flex-col lg:flex-row rounded-[2rem] overflow-hidden backdrop-blur-2xl border shadow-[0_0_60px_-15px_rgba(0,0,0,0.5)] relative z-10 transition-all duration-500',
                t.cardBg, t.cardBorder
            )}>

                {/* ══════════════════════════════════════════════════════
                    LEFT — Visual showcase with dashboard carousel
                ═══════════════════════════════════════════════════════ */}
                <div className="relative hidden lg:flex flex-col w-1/2 overflow-hidden">
                    {/* Dark gradient layer */}
                    <div
                        className={cn('absolute inset-0 transition-opacity duration-1000 ease-in-out', isDark ? 'opacity-100' : 'opacity-0')}
                        style={{ background: 'linear-gradient(135deg, #0a0805 0%, #100d08 40%, #0d0c10 100%)' }}
                    />
                    {/* Light gradient layer */}
                    <div
                        className={cn('absolute inset-0 transition-opacity duration-1000 ease-in-out', !isDark ? 'opacity-100' : 'opacity-0')}
                        style={{ background: 'linear-gradient(135deg, #f8f4ee 0%, #faf7f2 60%, #f0ecf5 100%)' }}
                    />
                    {/* BG orbs */}
                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                        <motion.div className="absolute top-[-15%] left-[-10%] w-[70%] h-[70%] rounded-full"
                            style={{ background: isDark ? 'radial-gradient(circle, rgba(202,138,4,0.18) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(202,138,4,0.12) 0%, transparent 70%)' }}
                            animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
                            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }} />
                        <motion.div className="absolute bottom-[-10%] right-[-15%] w-[65%] h-[65%] rounded-full"
                            style={{ background: isDark ? 'radial-gradient(circle, rgba(59,7,100,0.25) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)' }}
                            animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
                            transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut', delay: 1 }} />
                        <div className="absolute inset-0 opacity-[0.03]" style={{
                            backgroundImage: 'linear-gradient(rgba(128,128,128,1) 1px, transparent 1px), linear-gradient(90deg, rgba(128,128,128,1) 1px, transparent 1px)',
                            backgroundSize: '40px 40px'
                        }} />
                        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
                    </div>

                    {/* ── LOGO (pinned top) */}
                    <motion.div
                        className="relative z-20 flex items-center gap-2.5 flex-shrink-0 px-8 pt-8"
                        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                    >
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#CA8A04] to-amber-800 flex items-center justify-center shadow-lg shadow-amber-900/50">
                            <div className="w-3 h-3 bg-white rounded-full" />
                        </div>
                        <span className={cn('font-outfit font-bold text-lg tracking-tight', isDark ? 'text-white' : 'text-slate-800')}>Nexus</span>
                        <span className="ml-1 text-[9px] font-semibold tracking-widest uppercase text-amber-400/80 bg-amber-400/10 border border-amber-400/20 px-1.5 py-0.5 rounded-full">Pro</span>
                    </motion.div>

                    {/* ── CENTRE (flex-1, shrinks safely) */}
                    <motion.div
                        className="relative z-20 flex-1 min-h-0 flex flex-col justify-center items-center px-6 py-3 overflow-hidden"
                        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.7 }}
                    >
                        {/* Headline */}
                        <div className="text-center mb-4 flex-shrink-0">
                            <h1 className={cn('text-3xl xl:text-4xl font-outfit font-bold leading-[1.15] mb-2', isDark ? 'text-white' : 'text-slate-900')}>
                                Unlock your <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-[#CA8A04] to-amber-600">
                                    data potential.
                                </span>
                            </h1>
                            <p className={cn('text-xs font-sans leading-relaxed max-w-[260px] mx-auto', isDark ? 'text-slate-400' : 'text-slate-500')}>
                                All your dashboards — analytics, finance, trading, and more — in one platform.
                            </p>
                        </div>

                        {/* Dashboard Carousel — fills remaining vertical space */}
                        <div className="w-full flex-1 min-h-0 flex flex-col items-center justify-center">
                            <DashboardCarousel
                                isDark={isDark}
                                className="w-full h-full"
                            />
                        </div>

                        {/* Feature rows */}
                        <motion.div
                            className="mt-3 w-full max-w-[300px] space-y-1.5 flex-shrink-0"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}
                        >
                            {[
                                { icon: Shield, text: 'Bank-grade security & compliance' },
                                { icon: Zap, text: 'Real-time analytics & alerts' },
                                { icon: Users, text: 'Multi-team collaboration' },
                            ].map(({ icon: Icon, text }) => (
                                <div key={text} className="flex items-center gap-2">
                                    <div className="w-5 h-5 rounded-md bg-amber-500/10 border border-amber-500/20 flex items-center justify-center flex-shrink-0">
                                        <Icon className="h-2.5 w-2.5 text-amber-400" />
                                    </div>
                                    <span className={cn('text-[10px] font-sans flex-1', isDark ? 'text-slate-400' : 'text-slate-500')}>{text}</span>
                                    <CheckCircle2 className="h-3 w-3 text-emerald-500 flex-shrink-0" />
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* ── FOOTER — Social proof (pinned bottom) */}
                    <motion.div
                        className="relative z-20 flex-shrink-0 px-8 pb-6 pt-2"
                        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, duration: 0.5 }}
                    >
                        <div className={cn('flex items-center gap-3 p-3 rounded-2xl border', isDark ? 'bg-white/[0.04] border-white/[0.07]' : 'bg-white border-slate-200 shadow-sm')}>
                            <div className="flex -space-x-2 flex-shrink-0">
                                {(['#CA8A04', '#0ea5e9', '#8b5cf6', '#10b981'] as const).map((color, i) => (
                                    <div key={i} className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-[9px] font-bold text-white flex-shrink-0"
                                        style={{ background: `linear-gradient(135deg, ${color}, ${color}99)`, borderColor: isDark ? '#0a0805' : '#fff', zIndex: 4 - i }}>
                                        {['A', 'K', 'M', 'R'][i]}
                                    </div>
                                ))}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className={cn('text-[11px] font-semibold font-outfit leading-tight', isDark ? 'text-white' : 'text-slate-800')}>12,000+ finance teams</p>
                                <p className={cn('text-[10px] truncate', isDark ? 'text-slate-500' : 'text-slate-400')}>trust Nexus for their data</p>
                            </div>
                            <div className="flex items-center gap-0.5 flex-shrink-0">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="w-2.5 h-2.5 text-amber-400 fill-current" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* ══════════════════════════════════════════════════════
                    RIGHT — Auth form
                    Theme toggle is in the top-right corner of THIS panel
                ═══════════════════════════════════════════════════════ */}
                <div className={cn('w-full lg:w-1/2 flex flex-col relative', t.rightBg)}>

                    {/* ── Top bar: skip button left, theme toggle right ── */}
                    <div className="flex-shrink-0 flex justify-between items-center px-5 pt-5 pb-0">
                        {/* ── Animated Skip Button ── */}
                        <motion.button
                            onClick={() => navigate('/')}
                            className={cn(
                                'flex items-center gap-2 px-4 py-2 rounded-[1rem] text-sm font-bold transition-all duration-300 border backdrop-blur-md group shadow-sm',
                                isDark ? 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/10 hover:text-white hover:border-white/20 hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]'
                                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 border-b-2 hover:border-b-blue-500/30'
                            )}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4 }}
                        >
                            <span>Skip</span>
                            <motion.div
                                animate={{ x: [0, 5, 0] }}
                                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                            >
                                <SkipForward className="h-4 w-4" />
                            </motion.div>
                        </motion.button>

                        {/* ── Animated Theme Toggle ── */}
                        <motion.button
                            onClick={() => setIsDark(p => !p)}
                            className={cn('p-2.5 rounded-xl transition-all duration-300 border relative overflow-hidden group shadow-sm hover:shadow-md', t.toggleBg)}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.92 }}
                            title="Toggle theme"
                        >
                            {/* Animated glowing background on hover */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-tr from-amber-400/20 via-transparent to-blue-500/20 opacity-0 group-hover:opacity-100"
                                animate={{ rotate: [0, 360] }}
                                transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                            />

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={isDark ? 'sun' : 'moon'}
                                    initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                                    exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                                    transition={{ duration: 0.3, type: 'spring', bounce: 0.5 }}
                                    className="relative z-10"
                                >
                                    {isDark ? <Sun className="h-4 w-4 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]" /> : <Moon className="h-4 w-4 text-indigo-500 drop-shadow-[0_0_4px_rgba(99,102,241,0.3)]" />}
                                </motion.div>
                            </AnimatePresence>
                        </motion.button>
                    </div>

                    <div className="flex-1 flex flex-col justify-center px-6 pb-6 pt-3 sm:px-8 sm:pb-8 sm:pt-3 lg:px-10 lg:pb-10 lg:pt-4 w-full max-w-xl mx-auto">

                        {/* Tabs */}
                        {!isForgotPassword && !otpPurpose && (
                            <div className={cn('flex p-1 rounded-xl mb-5 border relative z-20 shadow-inner', t.tabBg)}>
                                {(['signin', 'signup'] as const).map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => { setActiveTab(tab); }}
                                        className={cn('flex-1 py-2.5 px-4 text-sm font-semibold rounded-lg transition-all duration-300 relative font-outfit', activeTab === tab ? t.tabText : t.tabInactive)}
                                    >
                                        {activeTab === tab && (
                                            <motion.div layoutId="auth-tab"
                                                className={cn('absolute inset-0 rounded-lg -z-10 border', t.tabActive)}
                                                transition={{ type: 'spring', bounce: 0.2, duration: 0.55 }} />
                                        )}
                                        {tab === 'signin' ? 'Sign In' : 'Sign Up'}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Dynamic Title & Description */}
                        <div className="mb-5">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={otpPurpose || (isForgotPassword ? 'forgot' : activeTab)}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.25 }}
                                >
                                    <h2 className={cn('text-2xl font-outfit font-bold mb-1 tracking-tight', t.titleText)}>
                                        {otpPurpose === 'forgot' ? 'Verify to Reset Password' :
                                         otpPurpose === 'signup' ? 'Verify Account Creation' :
                                         otpPurpose === 'signin' ? 'Secure Login Verification' :
                                         isForgotPassword ? 'Reset password' :
                                         activeTab === 'signup' ? 'Create an account' : 'Welcome back'}
                                    </h2>
                                    <p className={cn('text-sm font-sans', t.subText)}>
                                        {otpPurpose === 'forgot' ? `Enter the 6-digit code sent to ${otpEmail || formData.email} to reset your password.` :
                                         otpPurpose === 'signup' ? `We've sent a 6-digit verification code to ${otpEmail || formData.email}` :
                                         otpPurpose === 'signin' ? `Enter the 6-digit security code sent to ${otpEmail || formData.email}` :
                                         isForgotPassword ? "Enter your email and we'll send you a reset code." :
                                         'Enter your details to access your dashboard.'}
                                    </p>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Auth Error / Success */}
                        <AnimatePresence>
                            {authError && (
                                <motion.div
                                    initial={{ opacity: 0, y: -8, height: 0 }}
                                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                                    exit={{ opacity: 0, y: -8, height: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className={cn('bg-red-500/10 border border-red-500/20 text-red-700 dark:text-red-400 px-4 py-3 rounded-xl relative mb-4 text-sm overflow-hidden')}
                                >
                                    <span className="block sm:inline">{authError}</span>
                                    <span className="absolute top-0 right-0 px-4 py-3 cursor-pointer" onClick={() => setAuthError(null)}>
                                        <X className="h-4 w-4" />
                                    </span>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="relative z-20">
                            <AnimatePresence mode="wait">
                                {isForgotPassword && !otpPurpose ? (
                                    /* --- FORGOT PASSWORD EMAIL STEP --- */
                                    <motion.div key="forgot-email" variants={formVariants} initial="initial" animate="animate" exit="exit" className="space-y-4">
                                        <div className="space-y-1.5">
                                            <label className={cn('text-[10px] font-semibold uppercase tracking-wider pl-1', t.label)}>Email Address</label>
                                            <div className="relative group">
                                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#CA8A04] transition-colors">
                                                    <Mail className="h-4 w-4" />
                                                </div>
                                                <input type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                                                    className={cn('block w-full pl-10 pr-4 py-3 border rounded-xl text-sm leading-5 focus:outline-none focus:ring-2 focus:ring-[#CA8A04]/50 focus:border-[#CA8A04] transition-all', t.inputBg)}
                                                    placeholder="you@example.com" />
                                            </div>
                                        </div>
                                        <button onClick={handleSubmit} disabled={isLoading || !formData.email}
                                            className="w-full flex justify-center items-center gap-2 py-3 px-4 rounded-xl shadow-[0_8px_20px_-8px_rgba(202,138,4,0.5)] text-sm font-semibold text-black bg-[#CA8A04] hover:bg-amber-400 transition-all duration-300 disabled:opacity-70">
                                            {isLoading ? <motion.div className="h-5 w-5 border-2 border-black/30 border-t-black rounded-full" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }} />
                                                : <>Send Reset Code</>}
                                        </button>
                                        <button type="button" onClick={() => setIsForgotPassword(false)} className={cn('w-full text-center text-xs font-semibold hover:text-amber-500 transition-colors py-2', t.subText)}>
                                            &larr; Back to Sign In
                                        </button>
                                    </motion.div>
                                ) : otpPurpose ? (
                                    /* --- UNIFIED OTP VERIFICATION --- */
                                    <motion.div key="otp-verify" variants={formVariants} initial="initial" animate="animate" exit="exit" className="space-y-6">
                                        <div className="flex justify-between gap-2 max-w-[320px] mx-auto">
                                            {otpValues.map((digit, idx) => (
                                                <input
                                                    key={idx}
                                                    ref={el => { otpInputRefs.current[idx] = el; }}
                                                    type="text"
                                                    maxLength={1}
                                                    value={digit}
                                                    onChange={e => handleOtpChange(idx, e.target.value)}
                                                    onKeyDown={e => handleOtpKeyDown(idx, e)}
                                                    className={cn('w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-bold border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#CA8A04]/50 focus:border-[#CA8A04] transition-all', t.inputBg)}
                                                />
                                            ))}
                                        </div>

                                        {otpPurpose === 'forgot' && (
                                            <div className="space-y-4 pt-2">
                                                <div className="space-y-1.5">
                                                    <label className={cn('text-[10px] font-semibold uppercase tracking-wider pl-1', t.label)}>New Password</label>
                                                    <div className="relative group">
                                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#CA8A04] transition-colors">
                                                            <Lock className="h-4 w-4" />
                                                        </div>
                                                        <input type={showPassword ? "text" : "password"} required value={newPassword} onChange={e => setNewPassword(e.target.value)}
                                                            className={cn('block w-full pl-10 pr-10 py-3 border rounded-xl text-sm leading-5 focus:outline-none focus:ring-2 focus:ring-[#CA8A04]/50 focus:border-[#CA8A04] transition-all', t.inputBg)}
                                                            placeholder="••••••••" autoComplete="new-password" />
                                                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200">
                                                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="space-y-1.5">
                                                    <label className={cn('text-[10px] font-semibold uppercase tracking-wider pl-1', t.label)}>Confirm New Password</label>
                                                    <div className="relative group">
                                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#CA8A04] transition-colors">
                                                            <Lock className="h-4 w-4" />
                                                        </div>
                                                        <input type={showConfirmPassword ? "text" : "password"} required value={confirmNewPassword} onChange={e => setConfirmNewPassword(e.target.value)}
                                                            className={cn('block w-full pl-10 pr-10 py-3 border rounded-xl text-sm leading-5 focus:outline-none focus:ring-2 focus:ring-[#CA8A04]/50 focus:border-[#CA8A04] transition-all', t.inputBg)}
                                                            placeholder="••••••••" autoComplete="new-password" />
                                                        <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200">
                                                            {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        <div className="space-y-4">
                                            <button onClick={handleSubmit} disabled={isLoading || otpValues.some(v => !v)}
                                                className="w-full flex justify-center items-center gap-2 py-3 px-4 rounded-xl shadow-[0_8px_20px_-8px_rgba(202,138,4,0.5)] text-sm font-semibold text-black bg-[#CA8A04] hover:bg-amber-400 transition-all duration-300 disabled:opacity-70">
                                                {isLoading ? <motion.div className="h-5 w-5 border-2 border-black/30 border-t-black rounded-full" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }} />
                                                    : <>{otpPurpose === 'forgot' ? 'Reset Password' : 'Verify & Continue'}</>}
                                            </button>

                                            <div className="flex flex-col items-center gap-3">
                                                <button type="button" disabled={timer > 0 || isLoading} onClick={handleResendOtp}
                                                    className={cn('text-xs font-semibold transition-colors disabled:opacity-50', timer > 0 ? t.subText : 'text-amber-500 hover:text-amber-400')}>
                                                    {timer > 0 ? `Resend code in ${Math.floor(timer / 60)}:${(timer % 60).toString().padStart(2, '0')}` : 'Didn\'t receive the code? Resend'}
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <motion.div key={activeTab} variants={formVariants} initial="initial" animate="animate" exit="exit">
                                        {activeTab === 'signin' ? (
                                            /* --- SIGN IN FORM --- */
                                            <form onSubmit={handleSubmit} className="space-y-4">
                                                {/* Login Method Toggle */}
                                                <div className="flex justify-center gap-6 mb-1">
                                                    <button type="button" onClick={() => setLoginMethod('password')}
                                                        className={cn("text-[10px] font-bold uppercase tracking-widest transition-all pb-1 border-b-2", loginMethod === 'password' ? "text-amber-500 border-amber-500" : "text-slate-500 border-transparent hover:text-slate-400")}>
                                                        Password
                                                    </button>
                                                    <button type="button" onClick={() => setLoginMethod('otp')}
                                                        className={cn("text-[10px] font-bold uppercase tracking-widest transition-all pb-1 border-b-2", loginMethod === 'otp' ? "text-amber-500 border-amber-500" : "text-slate-500 border-transparent hover:text-slate-400")}>
                                                        OTP Login
                                                    </button>
                                                </div>

                                                <div className="space-y-1.5">
                                                    <label className={cn('text-[10px] font-semibold uppercase tracking-wider pl-1', t.label)}>Email or User ID</label>
                                                    <div className="relative group">
                                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#CA8A04] transition-colors">
                                                            <Type className="h-4 w-4" />
                                                        </div>
                                                        <input type="text" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                                                            className={cn('block w-full pl-10 pr-4 py-3 border rounded-xl text-sm leading-5 focus:outline-none focus:ring-2 focus:ring-[#CA8A04]/50 focus:border-[#CA8A04] transition-all', t.inputBg)}
                                                            placeholder="Email or @username" autoComplete="username" />
                                                    </div>
                                                </div>

                                                {loginMethod === 'password' && (
                                                    <div className="space-y-1.5">
                                                        <div className="flex justify-between items-center px-1">
                                                            <label className={cn('text-[10px] font-semibold uppercase tracking-wider', t.label)}>Password</label>
                                                            <button type="button" onClick={() => setIsForgotPassword(true)} className="text-[10px] font-bold text-amber-500 hover:text-amber-400 transition-colors uppercase tracking-wider">
                                                                Forgot Password?
                                                            </button>
                                                        </div>
                                                        <div className="relative group">
                                                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#CA8A04] transition-colors">
                                                                <Lock className="h-4 w-4" />
                                                            </div>
                                                            <input type={showPassword ? "text" : "password"} required value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })}
                                                                className={cn('block w-full pl-10 pr-10 py-3 border rounded-xl text-sm leading-5 focus:outline-none focus:ring-2 focus:ring-[#CA8A04]/50 focus:border-[#CA8A04] transition-all', t.inputBg)}
                                                                placeholder="••••••••" autoComplete="current-password" />
                                                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200">
                                                                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                            </button>
                                                        </div>
                                                    </div>
                                                )}

                                                <button type="submit" disabled={isLoading}
                                                    className="w-full relative group flex justify-center items-center gap-2 py-3 px-4 rounded-xl shadow-[0_8px_20px_-8px_rgba(202,138,4,0.5)] text-sm font-semibold text-black bg-[#CA8A04] hover:bg-amber-400 transition-all duration-300 disabled:opacity-70 mt-2">
                                                    {isLoading ? <motion.div className="h-5 w-5 border-2 border-black/30 border-t-black rounded-full" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }} />
                                                        : <>{loginMethod === 'password' ? 'Sign In' : 'Send Login Code'} <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></>}
                                                </button>
                                            </form>
                                        ) : (
                                            /* --- SIGN UP FORM --- */
                                            <form onSubmit={handleSubmit} className="space-y-3">
                                                <div className="flex flex-col sm:flex-row gap-3">
                                                    <div className="flex-1 space-y-1">
                                                        <label className={cn('text-[10px] font-semibold uppercase tracking-wider pl-1', t.label)}>Full Name</label>
                                                        <div className="relative group">
                                                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#CA8A04] transition-colors">
                                                                <User className="h-4 w-4" />
                                                            </div>
                                                            <input type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                                                                className={cn('block w-full pl-10 pr-4 py-2.5 border rounded-xl text-sm leading-5 focus:outline-none focus:ring-2 focus:ring-[#CA8A04]/50 focus:border-[#CA8A04] transition-all', t.inputBg)}
                                                                placeholder="John Doe" />
                                                        </div>
                                                    </div>

                                                    <div className="flex-1 space-y-1">
                                                        <label className={cn('text-[10px] font-semibold uppercase tracking-wider pl-1', t.label)}>Gender</label>
                                                        <div className="flex gap-1.5">
                                                            {[
                                                                { id: 'male', icon: Mars, label: 'M' },
                                                                { id: 'female', icon: Venus, label: 'F' },
                                                                { id: 'other', icon: Transgender, label: 'O' }
                                                            ].map((g) => (
                                                                <button
                                                                    key={g.id}
                                                                    type="button"
                                                                    onClick={() => setFormData({ ...formData, gender: (g.id as any) })}
                                                                    className={cn(
                                                                        'flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border text-[10px] font-bold transition-all duration-200 uppercase tracking-tighter',
                                                                        formData.gender === g.id
                                                                            ? 'bg-[#CA8A04] border-[#CA8A04] text-black shadow-[0_4px_12px_-4px_rgba(202,138,4,0.4)]'
                                                                            : cn('hover:border-[#CA8A04]/50', t.socialBg)
                                                                    )}
                                                                >
                                                                    <g.icon className="h-3.5 w-3.5" />
                                                                    <span>{g.label}</span>
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="space-y-1">
                                                    <label className={cn('text-[10px] font-semibold uppercase tracking-wider pl-1', t.label)}>Email Address</label>
                                                    <div className="relative group">
                                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#CA8A04] transition-colors">
                                                            <Mail className="h-4 w-4" />
                                                        </div>
                                                        <input type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                                                            className={cn('block w-full pl-10 pr-4 py-2.5 border rounded-xl text-sm leading-5 focus:outline-none focus:ring-2 focus:ring-[#CA8A04]/50 focus:border-[#CA8A04] transition-all', t.inputBg)}
                                                            placeholder="you@example.com" />
                                                    </div>
                                                </div>

                                                <div className="flex flex-col sm:flex-row gap-3">
                                                    <div className="flex-1 space-y-1">
                                                        <label className={cn('text-[10px] font-semibold uppercase tracking-wider pl-1', t.label)}>Password</label>
                                                        <div className="relative group">
                                                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#CA8A04] transition-colors">
                                                                <Lock className="h-4 w-4" />
                                                            </div>
                                                            <input type={showPassword ? "text" : "password"} required value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })}
                                                                className={cn('block w-full pl-10 pr-10 py-2.5 border rounded-xl text-sm leading-5 focus:outline-none focus:ring-2 focus:ring-[#CA8A04]/50 focus:border-[#CA8A04] transition-all', t.inputBg)}
                                                                placeholder="••••••••" autoComplete="new-password" />
                                                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200">
                                                                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                            </button>
                                                        </div>
                                                    </div>

                                                    <div className="flex-1 space-y-1">
                                                        <label className={cn('text-[10px] font-semibold uppercase tracking-wider pl-1', t.label)}>Confirm Password</label>
                                                        <div className="relative group">
                                                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#CA8A04] transition-colors">
                                                                <Lock className="h-4 w-4" />
                                                            </div>
                                                            <input type={showConfirmPassword ? "text" : "password"} required value={formData.confirmPassword} onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                                                                className={cn('block w-full pl-10 pr-10 py-2.5 border rounded-xl text-sm leading-5 focus:outline-none focus:ring-2 focus:ring-[#CA8A04]/50 focus:border-[#CA8A04] transition-all', t.inputBg)}
                                                                placeholder="••••••••" autoComplete="new-password" />
                                                            <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200">
                                                                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>

                                                {formData.password && (
                                                    <div className="mt-1 space-y-1 px-1">
                                                        <div className="flex justify-between items-center">
                                                            <span className="text-[9px] font-bold uppercase text-slate-500">Security Strength</span>
                                                            <span className={cn('text-[9px] font-bold uppercase',
                                                                calculateStrength(formData.password) < 40 ? 'text-red-500' :
                                                                calculateStrength(formData.password) < 80 ? 'text-amber-500' : 'text-emerald-500'
                                                            )}>
                                                                {calculateStrength(formData.password) < 40 ? 'Weak' :
                                                                 calculateStrength(formData.password) < 80 ? 'Good' : 'Very Strong'}
                                                            </span>
                                                        </div>
                                                        <div className="h-1 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                                                            <motion.div className={cn('h-full',
                                                                calculateStrength(formData.password) < 40 ? 'bg-red-500' :
                                                                calculateStrength(formData.password) < 80 ? 'bg-amber-500' : 'bg-emerald-500'
                                                            )} initial={{ width: 0 }} animate={{ width: `${calculateStrength(formData.password)}%` }} />
                                                        </div>
                                                    </div>
                                                )}

                                                <button type="submit" disabled={isLoading}
                                                    className="w-full relative group flex justify-center items-center gap-2 py-2.5 px-4 rounded-xl shadow-[0_8px_20px_-8px_rgba(202,138,4,0.5)] text-sm font-semibold text-black bg-[#CA8A04] hover:bg-amber-400 transition-all duration-300 disabled:opacity-70 mt-2">
                                                    {isLoading ? <motion.div className="h-5 w-5 border-2 border-black/30 border-t-black rounded-full" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }} />
                                                        : <>Create Account <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /></>}
                                                </button>

                                            </form>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Social */}
                        {!otpPurpose && (
                            <div className={cn('mt-6 pt-6 border-t relative z-20', t.dividerBorder)}>
                                <div className={cn('absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 font-sans text-[10px] font-bold uppercase tracking-widest', t.dividerText)}>
                                    Or continue with
                                </div>
                                <div className="flex flex-wrap gap-2.5">
                                    <button type="button" onClick={() => handleSocialLogin('google')}
                                        disabled={isGoogleLoading || isGithubLoading || isLoading}
                                        className={cn('flex-1 min-w-[100px] inline-flex justify-center items-center py-2.5 px-3 border rounded-xl text-[11px] font-bold transition-all duration-300 group disabled:opacity-70', t.socialBg)}>
                                        {isGoogleLoading ? (
                                            <GoogleLoading />
                                        ) : (
                                            <>
                                                <Icon icon="logos:google-icon" className="h-3.5 w-3.5 mr-2" />
                                                <span>Google</span>
                                            </>
                                        )}
                                    </button>
                                    <button type="button" onClick={() => handleSocialLogin('github')}
                                        disabled={isGoogleLoading || isGithubLoading || isLoading}
                                        className={cn('flex-1 min-w-[100px] inline-flex justify-center items-center py-2.5 px-3 border rounded-xl text-[11px] font-bold transition-all duration-300 group disabled:opacity-70', t.socialBg)}>
                                        {isGithubLoading ? (
                                            <GithubLoading />
                                        ) : (
                                            <>
                                                <Icon icon="mdi:github" className="h-4 w-4 mr-2" />
                                                <span>GitHub</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Skip replaced to top header */}

                    </div>
                </div>
            </div>
        </div>
    );
}
