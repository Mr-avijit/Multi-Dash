import React from 'react';
import { ChevronLeft, ChevronRight, TrendingUp, TrendingDown, BarChart2, ShoppingCart, Users, Activity, DollarSign, Layers, AlertTriangle, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

// ─── Mini Dashboard Slide Types ─────────────────────────────────────────────

interface DashboardSlide {
    id: string;
    label: string;
    accentColor: string;
    render: (isDark: boolean) => React.ReactNode;
}

// ─── Helper Components ───────────────────────────────────────────────────────

const MiniStat = ({
    label, value, change, up, isDark, accent
}: { label: string; value: string; change: string; up: boolean; isDark: boolean; accent?: string }) => (
    <div className={cn('rounded-xl p-2 border', isDark ? 'bg-black/30 border-white/5' : 'bg-white border-slate-100 shadow-sm')}>
        <p className={cn('text-[8px] font-medium uppercase tracking-wider mb-0.5', isDark ? 'text-slate-500' : 'text-slate-400')}>{label}</p>
        <p className={cn('text-[13px] font-bold font-outfit leading-tight', isDark ? 'text-white' : 'text-slate-800')}>{value}</p>
        <div className={cn('flex items-center gap-0.5 mt-0.5', up ? 'text-emerald-400' : 'text-rose-400')}>
            {up ? <TrendingUp className="h-2 w-2" /> : <TrendingDown className="h-2 w-2" />}
            <span className="text-[8px] font-semibold">{change}</span>
        </div>
    </div>
);

const MiniBarChart = ({ bars, isDark, accent }: { bars: number[]; isDark: boolean; accent: string }) => (
    <div className="flex items-end gap-0.5 h-8">
        {bars.map((h, i) => (
            <div
                key={i}
                className="flex-1 rounded-[2px] transition-all"
                style={{
                    height: `${h}%`,
                    background: i === bars.length - 1 ? accent : isDark ? `${accent}40` : `${accent}30`
                }}
            />
        ))}
    </div>
);

const MiniLineChart = ({ points, isDark, accent }: { points: [number, number][]; isDark: boolean; accent: string }) => {
    const w = 100, h = 36;
    const maxY = Math.max(...points.map(p => p[1]));
    const minY = Math.min(...points.map(p => p[1]));
    const range = maxY - minY || 1;
    const xs = points.map((_, i) => (i / (points.length - 1)) * w);
    const ys = points.map(p => h - ((p[1] - minY) / range) * (h - 4) - 2);
    const pathD = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${ys[i].toFixed(1)}`).join(' ');
    const fillD = `${pathD} L${w},${h} L0,${h} Z`;

    return (
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height: h }}>
            <defs>
                <linearGradient id={`grad-${accent.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={accent} stopOpacity="0.3" />
                    <stop offset="100%" stopColor={accent} stopOpacity="0.0" />
                </linearGradient>
            </defs>
            <path d={fillD} fill={`url(#grad-${accent.replace('#', '')})`} />
            <path d={pathD} fill="none" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={xs[xs.length - 1]} cy={ys[ys.length - 1]} r="2" fill={accent} />
        </svg>
    );
};

const MiniProgress = ({ label, value, pct, isDark, accent }: { label: string; value: string; pct: number; isDark: boolean; accent: string }) => (
    <div>
        <div className="flex justify-between mb-0.5">
            <span className={cn('text-[8px] font-medium', isDark ? 'text-slate-400' : 'text-slate-500')}>{label}</span>
            <span className={cn('text-[8px] font-bold', isDark ? 'text-white' : 'text-slate-700')}>{value}</span>
        </div>
        <div className={cn('h-1 rounded-full', isDark ? 'bg-white/10' : 'bg-slate-100')}>
            <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: accent }} />
        </div>
    </div>
);

// ─── Dashboard Slide Definitions ─────────────────────────────────────────────

const SLIDES: DashboardSlide[] = [
    {
        id: 'finance',
        label: 'Finance Banking',
        accentColor: '#CA8A04',
        render: (isDark) => (
            <div className="space-y-2.5">
                <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                        <DollarSign className="h-3 w-3 text-amber-400" />
                        <span className={cn('text-[10px] font-bold font-outfit', isDark ? 'text-white' : 'text-slate-800')}>Finance Overview</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-[8px] text-emerald-400 font-medium">Live</span>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                    <MiniStat label="Revenue" value="$2.4M" change="+12.5%" up={true} isDark={isDark} />
                    <MiniStat label="Transactions" value="18,492" change="+8.1%" up={true} isDark={isDark} />
                    <MiniStat label="Risk Score" value="94/100" change="-0.3%" up={false} isDark={isDark} />
                    <MiniStat label="Active Users" value="3,210" change="+21%" up={true} isDark={isDark} />
                </div>
                <MiniBarChart bars={[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100]} isDark={isDark} accent="#CA8A04" />
            </div>
        ),
    },
    {
        id: 'analytics',
        label: 'SaaS Analytics',
        accentColor: '#3b82f6',
        render: (isDark) => (
            <div className="space-y-2.5">
                <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                        <Activity className="h-3 w-3 text-blue-400" />
                        <span className={cn('text-[10px] font-bold font-outfit', isDark ? 'text-white' : 'text-slate-800')}>SaaS Analytics</span>
                    </div>
                    <span className={cn('text-[8px] px-1.5 py-0.5 rounded-full border font-medium', isDark ? 'bg-blue-400/10 border-blue-400/20 text-blue-400' : 'bg-blue-50 border-blue-200 text-blue-600')}>This Month</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                    <MiniStat label="MRR" value="$48.2K" change="+18%" up={true} isDark={isDark} />
                    <MiniStat label="Churn Rate" value="1.8%" change="-0.4%" up={true} isDark={isDark} />
                </div>
                <div className={cn('rounded-xl p-2 border', isDark ? 'bg-black/30 border-white/5' : 'bg-white border-slate-100')}>
                    <p className={cn('text-[8px] mb-1', isDark ? 'text-slate-500' : 'text-slate-400')}>Session Trend (7d)</p>
                    <MiniLineChart points={[[0, 30], [1, 45], [2, 38], [3, 60], [4, 52], [5, 70], [6, 85]]} isDark={isDark} accent="#3b82f6" />
                </div>
                <div className="space-y-1">
                    <MiniProgress label="Conversion Rate" value="4.2%" pct={42} isDark={isDark} accent="#3b82f6" />
                    <MiniProgress label="Avg Session Time" value="6m 14s" pct={64} isDark={isDark} accent="#3b82f6" />
                </div>
            </div>
        ),
    },
    {
        id: 'ecommerce',
        label: 'E-Commerce',
        accentColor: '#10b981',
        render: (isDark) => (
            <div className="space-y-2.5">
                <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                        <ShoppingCart className="h-3 w-3 text-emerald-400" />
                        <span className={cn('text-[10px] font-bold font-outfit', isDark ? 'text-white' : 'text-slate-800')}>E-Commerce</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-[8px] text-emerald-400 font-medium">Live</span>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                    <MiniStat label="Orders" value="1,284" change="+34%" up={true} isDark={isDark} />
                    <MiniStat label="GMV" value="$89.4K" change="+22%" up={true} isDark={isDark} />
                </div>
                <div className={cn('rounded-xl p-2 border', isDark ? 'bg-black/30 border-white/5' : 'bg-white border-slate-100')}>
                    <p className={cn('text-[8px] mb-1.5', isDark ? 'text-slate-500' : 'text-slate-400')}>Top Categories</p>
                    <div className="space-y-1">
                        {[
                            { name: 'Electronics', pct: 78, val: '38%' },
                            { name: 'Fashion', pct: 54, val: '26%' },
                            { name: 'Home & Garden', pct: 38, val: '18%' },
                        ].map(c => <MiniProgress key={c.name} label={c.name} value={c.val} pct={c.pct} isDark={isDark} accent="#10b981" />)}
                    </div>
                </div>
                <MiniBarChart bars={[50, 70, 60, 85, 65, 90, 75, 100, 80, 95, 85, 110]} isDark={isDark} accent="#10b981" />
            </div>
        ),
    },
    {
        id: 'trading',
        label: 'Crypto Trading',
        accentColor: '#8b5cf6',
        render: (isDark) => (
            <div className="space-y-2.5">
                <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                        <Layers className="h-3 w-3 text-violet-400" />
                        <span className={cn('text-[10px] font-bold font-outfit', isDark ? 'text-white' : 'text-slate-800')}>Crypto Trading</span>
                    </div>
                    <span className={cn('text-[8px] font-semibold', 'text-emerald-400')}>▲ BTC +4.2%</span>
                </div>
                <div className={cn('rounded-xl p-2 border', isDark ? 'bg-black/30 border-white/5' : 'bg-white border-slate-100')}>
                    <p className={cn('text-[8px] mb-1', isDark ? 'text-slate-500' : 'text-slate-400')}>Portfolio Value</p>
                    <p className={cn('text-base font-bold font-outfit', isDark ? 'text-white' : 'text-slate-800')}>$124,830</p>
                    <MiniLineChart points={[[0, 60], [1, 55], [2, 65], [3, 58], [4, 72], [5, 68], [6, 80], [7, 88]]} isDark={isDark} accent="#8b5cf6" />
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                    <MiniStat label="BTC" value="$68.4K" change="+4.2%" up={true} isDark={isDark} />
                    <MiniStat label="ETH" value="$3,840" change="-1.1%" up={false} isDark={isDark} />
                </div>
            </div>
        ),
    },
    {
        id: 'project',
        label: 'Project Mgmt',
        accentColor: '#f97316',
        render: (isDark) => (
            <div className="space-y-2.5">
                <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                        <BarChart2 className="h-3 w-3 text-orange-400" />
                        <span className={cn('text-[10px] font-bold font-outfit', isDark ? 'text-white' : 'text-slate-800')}>Project Mgmt</span>
                    </div>
                    <span className={cn('text-[8px] px-1.5 py-0.5 rounded-full border font-medium', isDark ? 'bg-orange-400/10 border-orange-400/20 text-orange-400' : 'bg-orange-50 border-orange-200 text-orange-500')}>Q1 2026</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                    <MiniStat label="Active Tasks" value="142" change="+8" up={true} isDark={isDark} />
                    <MiniStat label="Completed" value="89%" change="+5%" up={true} isDark={isDark} />
                </div>
                <div className={cn('rounded-xl p-2 border space-y-1', isDark ? 'bg-black/30 border-white/5' : 'bg-white border-slate-100')}>
                    <p className={cn('text-[8px] mb-0.5', isDark ? 'text-slate-500' : 'text-slate-400')}>Sprint Progress</p>
                    {[
                        { name: 'Design', pct: 95, val: '95%' },
                        { name: 'Backend', pct: 72, val: '72%' },
                        { name: 'Frontend', pct: 60, val: '60%' },
                    ].map(t => <MiniProgress key={t.name} label={t.name} value={t.val} pct={t.pct} isDark={isDark} accent="#f97316" />)}
                </div>
            </div>
        ),
    },
    {
        id: 'hr',
        label: 'HR Workforce',
        accentColor: '#ec4899',
        render: (isDark) => (
            <div className="space-y-2.5">
                <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                        <Users className="h-3 w-3 text-pink-400" />
                        <span className={cn('text-[10px] font-bold font-outfit', isDark ? 'text-white' : 'text-slate-800')}>HR Workforce</span>
                    </div>
                    <span className={cn('text-[8px] px-1.5 py-0.5 rounded-full border font-medium', isDark ? 'bg-pink-400/10 border-pink-400/20 text-pink-400' : 'bg-pink-50 border-pink-200 text-pink-600')}>March 2026</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                    <MiniStat label="Headcount" value="1,248" change="+32" up={true} isDark={isDark} />
                    <MiniStat label="Attrition" value="3.1%" change="-0.6%" up={true} isDark={isDark} />
                </div>
                <div className={cn('rounded-xl p-2 border space-y-1', isDark ? 'bg-black/30 border-white/5' : 'bg-white border-slate-100')}>
                    <p className={cn('text-[8px] mb-0.5', isDark ? 'text-slate-500' : 'text-slate-400')}>Dept. Distribution</p>
                    {[
                        { name: 'Engineering', pct: 45, val: '562' },
                        { name: 'Sales', pct: 28, val: '349' },
                        { name: 'Operations', pct: 18, val: '225' },
                    ].map(d => <MiniProgress key={d.name} label={d.name} value={d.val} pct={d.pct} isDark={isDark} accent="#ec4899" />)}
                </div>
                <MiniBarChart bars={[60, 72, 65, 80, 74, 88, 82, 90, 85, 92, 88, 95]} isDark={isDark} accent="#ec4899" />
            </div>
        ),
    },
    {
        id: 'education',
        label: 'Education LMS',
        accentColor: '#06b6d4',
        render: (isDark) => (
            <div className="space-y-2.5">
                <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                        <BookOpen className="h-3 w-3 text-cyan-400" />
                        <span className={cn('text-[10px] font-bold font-outfit', isDark ? 'text-white' : 'text-slate-800')}>Education LMS</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                        <span className="text-[8px] text-cyan-400 font-medium">Live</span>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                    <MiniStat label="Students" value="24,810" change="+1.2K" up={true} isDark={isDark} />
                    <MiniStat label="Completion" value="76.4%" change="+3.2%" up={true} isDark={isDark} />
                </div>
                <div className={cn('rounded-xl p-2 border', isDark ? 'bg-black/30 border-white/5' : 'bg-white border-slate-100')}>
                    <p className={cn('text-[8px] mb-1', isDark ? 'text-slate-500' : 'text-slate-400')}>Engagement (7d)</p>
                    <MiniLineChart points={[[0, 40], [1, 55], [2, 48], [3, 65], [4, 60], [5, 75], [6, 82]]} isDark={isDark} accent="#06b6d4" />
                </div>
                <MiniBarChart bars={[50, 60, 55, 72, 68, 80, 78, 88, 82, 90, 86, 94]} isDark={isDark} accent="#06b6d4" />
            </div>
        ),
    },
];

// ─── Carousel Component ───────────────────────────────────────────────────────

interface DashboardCarouselProps {
    isDark?: boolean;
    className?: string;
}

export const DashboardCarousel: React.FC<DashboardCarouselProps> = ({ isDark = true, className }) => {
    const [currentIndex, setCurrentIndex] = React.useState(0);
    const [direction, setDirection] = React.useState<1 | -1>(1);

    const goTo = (index: number, dir: 1 | -1) => {
        setDirection(dir);
        setCurrentIndex(index);
    };

    const handleNext = React.useCallback(() => {
        setDirection(1);
        setCurrentIndex(prev => (prev + 1) % SLIDES.length);
    }, []);

    const handlePrev = () => {
        setDirection(-1);
        setCurrentIndex(prev => (prev - 1 + SLIDES.length) % SLIDES.length);
    };

    // Slow auto-advance — 7 seconds
    React.useEffect(() => {
        const timer = setInterval(handleNext, 7000);
        return () => clearInterval(timer);
    }, [handleNext]);

    const slide = SLIDES[currentIndex];

    const variants = {
        enter: (d: number) => ({ opacity: 0, x: d * 32, scale: 0.97, filter: 'blur(4px)' }),
        center: { opacity: 1, x: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
        exit: (d: number) => ({ opacity: 0, x: d * -24, scale: 0.97, filter: 'blur(4px)', transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }),
    };

    return (
        <div className={cn('flex flex-col w-full', className)}>
            {/* Card viewport */}
            <div className="relative w-full flex-1 min-h-0 flex items-center justify-center">

                {/* Prev / Next nav */}
                <button
                    onClick={handlePrev}
                    className={cn(
                        'absolute left-0 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full flex items-center justify-center border transition-all duration-200',
                        isDark ? 'bg-white/10 border-white/10 text-white hover:bg-white/20' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm'
                    )}
                >
                    <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                    onClick={handleNext}
                    className={cn(
                        'absolute right-0 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full flex items-center justify-center border transition-all duration-200',
                        isDark ? 'bg-white/10 border-white/10 text-white hover:bg-white/20' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm'
                    )}
                >
                    <ChevronRight className="h-4 w-4" />
                </button>

                {/* Animated slide card */}
                <div className="w-full px-9 overflow-hidden">
                    <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                            key={slide.id}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            className={cn(
                                'w-full rounded-2xl p-4 border',
                                isDark
                                    ? 'bg-white/[0.04] border-white/[0.08] shadow-[0_0_30px_-8px_rgba(0,0,0,0.6)]'
                                    : 'bg-white border-slate-200 shadow-md'
                            )}
                            style={{
                                boxShadow: isDark
                                    ? `0 0 0 1px ${slide.accentColor}22, 0 8px 32px -8px rgba(0,0,0,0.5)`
                                    : `0 0 0 1px ${slide.accentColor}22, 0 4px 20px -4px rgba(0,0,0,0.08)`
                            }}
                        >
                            {slide.render(isDark)}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Dot indicators */}
            <div className="flex items-center justify-center gap-1.5 mt-3 flex-shrink-0">
                {SLIDES.map((s, i) => (
                    <button
                        key={s.id}
                        onClick={() => goTo(i, i > currentIndex ? 1 : -1)}
                        className="rounded-full transition-all duration-400"
                        style={{
                            width: i === currentIndex ? 20 : 6,
                            height: 5,
                            background: i === currentIndex
                                ? slide.accentColor
                                : isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.12)'
                        }}
                    />
                ))}
            </div>
        </div>
    );
};
