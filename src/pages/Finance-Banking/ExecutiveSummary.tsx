import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight,
    DollarSign, BarChart3, Target, Award, Zap, Globe,
    ChevronRight, Download, Calendar, RefreshCw,
    ShieldCheck, Percent, Building, Users, Layers,
    CheckCircle2, AlertCircle, Clock, Star
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    ScatterChart, Scatter, ZAxis, Cell, ComposedChart, ReferenceLine
} from 'recharts';

// ─── Mock Data ────────────────────────────────────────────────────────────────
const quarterlyPnL = [
    { quarter: 'Q1 2024', revenue: 182, expenses: 114, netIncome: 68, provisions: 12 },
    { quarter: 'Q2 2024', revenue: 196, expenses: 119, netIncome: 77, provisions: 11 },
    { quarter: 'Q3 2024', revenue: 208, expenses: 125, netIncome: 83, provisions: 10 },
    { quarter: 'Q4 2024', revenue: 221, expenses: 131, netIncome: 90, provisions: 9 },
    { quarter: 'Q1 2025', revenue: 238, expenses: 138, netIncome: 100, provisions: 8 },
    { quarter: 'Q2 2025', revenue: 252, expenses: 143, netIncome: 109, provisions: 7 },
];

const roaRoe = [
    { month: 'Jan', roa: 1.12, roe: 14.2, nim: 3.8 },
    { month: 'Feb', roa: 1.18, roe: 14.9, nim: 3.9 },
    { month: 'Mar', roa: 1.15, roe: 14.5, nim: 3.7 },
    { month: 'Apr', roa: 1.22, roe: 15.3, nim: 4.0 },
    { month: 'May', roa: 1.28, roe: 15.8, nim: 4.1 },
    { month: 'Jun', roa: 1.24, roe: 15.5, nim: 4.0 },
    { month: 'Jul', roa: 1.31, roe: 16.2, nim: 4.2 },
    { month: 'Aug', roa: 1.35, roe: 16.7, nim: 4.3 },
    { month: 'Sep', roa: 1.33, roe: 16.4, nim: 4.2 },
    { month: 'Oct', roa: 1.40, roe: 17.1, nim: 4.4 },
    { month: 'Nov', roa: 1.38, roe: 16.9, nim: 4.3 },
    { month: 'Dec', roa: 1.45, roe: 17.6, nim: 4.5 },
];

const segmentRevenue = [
    { segment: 'Retail Banking', revenue: 420, yoy: 11.2, color: '#6366f1' },
    { segment: 'Corporate Banking', revenue: 315, yoy: 8.7, color: '#8b5cf6' },
    { segment: 'Treasury', revenue: 184, yoy: 14.3, color: '#10b981' },
    { segment: 'Investment', revenue: 142, yoy: 19.1, color: '#f59e0b' },
    { segment: 'Trade Finance', revenue: 98, yoy: 6.4, color: '#3b82f6' },
];

const radarData = [
    { metric: 'Profitability', score: 87, fullMark: 100 },
    { metric: 'Liquidity', score: 92, fullMark: 100 },
    { metric: 'Asset Quality', score: 78, fullMark: 100 },
    { metric: 'Capital', score: 95, fullMark: 100 },
    { metric: 'Efficiency', score: 82, fullMark: 100 },
    { metric: 'Growth', score: 88, fullMark: 100 },
];

const regionalData = [
    { region: 'North', assets: 12.4, loans: 8.2, deposits: 9.8, growth: 14.2 },
    { region: 'South', assets: 9.8, loans: 6.5, deposits: 7.9, growth: 11.7 },
    { region: 'East', assets: 7.2, loans: 4.8, deposits: 5.9, growth: 9.3 },
    { region: 'West', assets: 8.6, loans: 5.7, deposits: 6.8, growth: 12.8 },
    { region: 'Central', assets: 6.4, loans: 4.2, deposits: 5.1, growth: 8.1 },
];

const capitalAdequacy = [
    { label: 'CET1 Ratio', value: 14.8, threshold: 6.0, status: 'healthy' },
    { label: 'Tier 1 Capital', value: 16.2, threshold: 8.0, status: 'healthy' },
    { label: 'Total CAR', value: 18.5, threshold: 10.0, status: 'healthy' },
    { label: 'Leverage Ratio', value: 9.4, threshold: 3.0, status: 'healthy' },
];

const strategicInitiatives = [
    { title: 'Digital Transformation Phase 3', progress: 72, status: 'on-track', budget: '$45M', deadline: 'Dec 2025' },
    { title: 'Branch Network Expansion', progress: 55, status: 'on-track', budget: '$28M', deadline: 'Mar 2026' },
    { title: 'AI-Powered Risk Engine', progress: 38, status: 'delayed', budget: '$18M', deadline: 'Jun 2026' },
    { title: 'Green Finance Portfolio', progress: 90, status: 'ahead', budget: '$12M', deadline: 'Sep 2025' },
    { title: 'Core Banking Upgrade', progress: 65, status: 'on-track', budget: '$62M', deadline: 'Jan 2026' },
];

// ─── Helper ───────────────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] as any },
});

function Card({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
    return (
        <div
            {...fadeUp(delay)}
            className={cn(
                'bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm shadow-slate-200/50 dark:shadow-none transition-shadow duration-300 hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-neutral-900/50',
                className
            )}
        >
            {children}
        </div>
    );
}

function SectionHeader({ title, sub }: { title: string; sub?: string }) {
    return (
        <div className="px-5 pt-5 pb-3">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">{title}</h3>
            {sub && <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{sub}</p>}
        </div>
    );
}

const PnLTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl shadow-xl px-4 py-3 text-xs">
            <p className="font-semibold text-slate-800 dark:text-white mb-2">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex items-center gap-2 py-0.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                    <span className="text-slate-500 dark:text-slate-400 capitalize">{p.dataKey}:</span>
                    <span className="font-semibold text-slate-800 dark:text-white">${p.value}M</span>
                </div>
            ))}
        </div>
    );
};

const RatioTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl shadow-xl px-4 py-3 text-xs">
            <p className="font-semibold text-slate-800 dark:text-white mb-2">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex items-center gap-2 py-0.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                    <span className="text-slate-500 dark:text-slate-400">{p.dataKey.toUpperCase()}:</span>
                    <span className="font-semibold text-slate-800 dark:text-white">{p.value}%</span>
                </div>
            ))}
        </div>
    );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ExecutiveSummary() {
    const [period, setPeriod] = useState<'QTD' | 'YTD' | 'TTM'>('YTD');

    const execKPIs = [
        {
            label: 'Net Income',
            value: '$1.09B',
            change: '+18.4%',
            trend: 'up',
            sub: 'vs prior year',
            icon: <DollarSign size={18} />,
            iconBg: 'bg-indigo-50 dark:bg-indigo-900/20',
            iconColor: 'text-indigo-600 dark:text-indigo-400',
        },
        {
            label: 'Return on Equity',
            value: '17.6%',
            change: '+2.1pp',
            trend: 'up',
            sub: 'vs 15.5% last year',
            icon: <Percent size={18} />,
            iconBg: 'bg-emerald-50 dark:bg-emerald-900/20',
            iconColor: 'text-emerald-600 dark:text-emerald-400',
        },
        {
            label: 'Total Assets',
            value: '$44.4B',
            change: '+11.8%',
            trend: 'up',
            sub: 'Balance sheet growth',
            icon: <Layers size={18} />,
            iconBg: 'bg-sky-50 dark:bg-sky-900/20',
            iconColor: 'text-sky-600 dark:text-sky-400',
        },
        {
            label: 'Cost-Income Ratio',
            value: '42.8%',
            change: '-3.2pp',
            trend: 'down-good',
            sub: 'Efficiency improvement',
            icon: <Target size={18} />,
            iconBg: 'bg-amber-50 dark:bg-amber-900/20',
            iconColor: 'text-amber-600 dark:text-amber-400',
        },
        {
            label: 'NPA Ratio',
            value: '1.82%',
            change: '-0.31pp',
            trend: 'down-good',
            sub: 'Asset quality improved',
            icon: <ShieldCheck size={18} />,
            iconBg: 'bg-green-50 dark:bg-green-900/20',
            iconColor: 'text-green-600 dark:text-green-400',
        },
        {
            label: 'Dividend Yield',
            value: '3.4%',
            change: '+0.3pp',
            trend: 'up',
            sub: 'Recommended payout',
            icon: <Award size={18} />,
            iconBg: 'bg-purple-50 dark:bg-purple-900/20',
            iconColor: 'text-purple-600 dark:text-purple-400',
        },
        {
            label: 'NIM',
            value: '4.5%',
            change: '+0.7pp',
            trend: 'up',
            sub: 'Net interest margin',
            icon: <TrendingUp size={18} />,
            iconBg: 'bg-rose-50 dark:bg-rose-900/20',
            iconColor: 'text-rose-600 dark:text-rose-400',
        },
        {
            label: 'CAR',
            value: '18.5%',
            change: 'Well above 10%',
            trend: 'neutral',
            sub: 'Capital adequacy',
            icon: <Building size={18} />,
            iconBg: 'bg-orange-50 dark:bg-orange-900/20',
            iconColor: 'text-orange-600 dark:text-orange-400',
        },
    ];

    return (
        <div className="space-y-6 pb-8">

            {/* ── Page Header ─────────────────────────────────────────────────────── */}
            <div {...fadeUp(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                            <Zap size={11} />
                            BOARD REPORT
                        </span>
                        <span className="text-xs text-slate-400 dark:text-slate-500">February 2025</span>
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Executive Summary</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Consolidated financial performance for the Board of Directors</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <div className="flex items-center bg-slate-100 dark:bg-neutral-800 rounded-xl p-0.5">
                        {(['QTD', 'YTD', 'TTM'] as const).map(p => (
                            <button
                                key={p}
                                onClick={() => setPeriod(p)}
                                className={cn(
                                    'px-3 py-1.5 text-xs font-medium rounded-lg transition-all',
                                    period === p
                                        ? 'bg-white dark:bg-neutral-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                                        : 'text-slate-500 dark:text-slate-400'
                                )}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                    <button className="p-2 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors shadow-sm">
                        <RefreshCw size={15} />
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200 dark:shadow-none">
                        <Download size={15} />
                        <span className="hidden sm:inline">Board Pack</span>
                    </button>
                </div>
            </div>

            {/* ── KPI Cards 2×4 Grid ──────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3">
                {execKPIs.map((kpi, i) => (
                    <div
                        key={kpi.label}
                        {...fadeUp(0.04 * i)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 p-4 shadow-sm shadow-slate-200/50 dark:shadow-none hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-neutral-900/50 transition-all duration-300"
                    >
                        <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center mb-3', kpi.iconBg)}>
                            <span className={kpi.iconColor}>{kpi.icon}</span>
                        </div>
                        <p className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{kpi.value}</p>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 leading-tight">{kpi.label}</p>
                        <span className={cn(
                            'inline-flex items-center gap-0.5 text-[10px] font-semibold mt-2 px-1.5 py-0.5 rounded-md',
                            kpi.trend === 'up' && 'text-emerald-700 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-900/20',
                            kpi.trend === 'down-good' && 'text-emerald-700 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-900/20',
                            kpi.trend === 'neutral' && 'text-sky-700 bg-sky-50 dark:text-sky-400 dark:bg-sky-900/20',
                        )}>
                            {kpi.trend === 'up' && <ArrowUpRight size={10} />}
                            {kpi.trend === 'down-good' && <ArrowDownRight size={10} />}
                            {kpi.change}
                        </span>
                    </div>
                ))}
            </div>

            {/* ── Row: P&L Trend (2/3) + Health Radar (1/3) ────────────────────── */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Quarterly P&L */}
                <Card className="xl:col-span-2" delay={0.1}>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-5 pt-5 pb-3 gap-3">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Quarterly P&L Performance</h3>
                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Revenue, expenses, provisions & net income ($M)</p>
                        </div>
                        <div className="flex items-center gap-4 text-xs">
                            {[
                                { color: '#6366f1', label: 'Revenue' },
                                { color: '#10b981', label: 'Net Income' },
                                { color: '#f87171', label: 'Expenses' },
                            ].map(l => (
                                <div key={l.label} className="flex items-center gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
                                    <span className="text-slate-500 dark:text-slate-400">{l.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="px-3 pb-5 h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={quarterlyPnL} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="revG" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#6366f1" stopOpacity={0.18} />
                                        <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="nimG" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#10b981" stopOpacity={0.18} />
                                        <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--tw-border-opacity, rgba(0,0,0,0.06))" vertical={false} />
                                <XAxis dataKey="quarter" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}M`} />
                                <Tooltip content={<PnLTooltip />} />
                                <Area isAnimationActive={false} type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#revG)" />
                                <Area isAnimationActive={false} type="monotone" dataKey="netIncome" stroke="#10b981" strokeWidth={2.5} fill="url(#nimG)" />
                                <Bar isAnimationActive={false} dataKey="expenses" fill="#fca5a5" radius={[4, 4, 0, 0]} barSize={22} opacity={0.7} />
                                <Bar isAnimationActive={false} dataKey="provisions" fill="#fde68a" radius={[4, 4, 0, 0]} barSize={22} opacity={0.8} />
                                <ReferenceLine y={200} stroke="#6366f1" strokeDasharray="4 3" strokeOpacity={0.4} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* CAMELS-style Radar */}
                <Card delay={0.15}>
                    <SectionHeader title="Bank Health Score" sub="CAMELS-style assessment" />
                    <div className="px-3 pb-3 h-[260px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                                <PolarGrid stroke="#e2e8f0" strokeOpacity={0.5} />
                                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10, fill: '#94a3b8' }} />
                                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 9, fill: '#94a3b8' }} tickCount={4} />
                                <Radar name="Score" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.18} strokeWidth={2} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="px-5 pb-5 grid grid-cols-2 gap-2">
                        {radarData.map(d => (
                            <div key={d.metric} className="flex items-center justify-between bg-slate-50 dark:bg-neutral-800/40 rounded-lg px-3 py-2">
                                <span className="text-[11px] text-slate-500 dark:text-slate-400">{d.metric}</span>
                                <span className={cn(
                                    'text-[11px] font-bold',
                                    d.score >= 90 ? 'text-emerald-600 dark:text-emerald-400' :
                                        d.score >= 80 ? 'text-indigo-600 dark:text-indigo-400' :
                                            'text-amber-600 dark:text-amber-400'
                                )}>{d.score}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* ── Row: ROE/ROA/NIM Lines + Segment Breakdown ───────────────────── */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                {/* Key Ratio Trends */}
                <Card delay={0.2}>
                    <SectionHeader title="Key Ratio Trends" sub="ROA, ROE & NIM over 12 months" />
                    <div className="px-3 pb-5 h-[280px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={roaRoe} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                                <Tooltip content={<RatioTooltip />} />
                                <Line isAnimationActive={false} type="monotone" dataKey="roe" stroke="#6366f1" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: '#6366f1' }} />
                                <Line isAnimationActive={false} type="monotone" dataKey="nim" stroke="#10b981" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: '#10b981' }} />
                                <Line isAnimationActive={false} type="monotone" dataKey="roa" stroke="#f59e0b" strokeWidth={2} dot={false} strokeDasharray="5 3" activeDot={{ r: 5, fill: '#f59e0b' }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex items-center justify-center gap-6 pb-4">
                        {[
                            { color: '#6366f1', label: 'ROE' },
                            { color: '#10b981', label: 'NIM' },
                            { color: '#f59e0b', label: 'ROA (dashed)' },
                        ].map(l => (
                            <div key={l.label} className="flex items-center gap-1.5 text-xs">
                                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
                                <span className="text-slate-500 dark:text-slate-400">{l.label}</span>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Business Segment Revenue */}
                <Card delay={0.25}>
                    <SectionHeader title="Revenue by Business Segment" sub="YTD performance vs prior year" />
                    <div className="px-5 pb-5 space-y-3.5">
                        {segmentRevenue.map((seg, i) => (
                            <div
                                key={seg.segment}
                            >
                                <div className="flex items-center justify-between mb-1.5">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: seg.color }} />
                                        <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{seg.segment}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-0.5">
                                            <ArrowUpRight size={11} />+{seg.yoy}%
                                        </span>
                                        <span className="text-xs font-bold text-slate-800 dark:text-white">${seg.revenue}M</span>
                                    </div>
                                </div>
                                <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div
                                        className="h-full rounded-full"
                                        style={{ backgroundColor: seg.color }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* ── Row: Capital Adequacy + Regional + Strategic Initiatives ──────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Capital Adequacy */}
                <Card delay={0.3}>
                    <SectionHeader title="Capital Adequacy" sub="Regulatory compliance status" />
                    <div className="px-5 pb-5 space-y-4">
                        {capitalAdequacy.map((cap, i) => {
                            const pct = Math.min((cap.value / (cap.threshold * 2.5)) * 100, 100);
                            return (
                                <div
                                    key={cap.label}
                                >
                                    <div className="flex items-center justify-between mb-1.5">
                                        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{cap.label}</span>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] text-slate-400 dark:text-slate-500">Min: {cap.threshold}%</span>
                                            <span className="text-sm font-bold text-slate-800 dark:text-white">{cap.value}%</span>
                                        </div>
                                    </div>
                                    <div className="relative h-2.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500"
                                        />
                                        {/* Threshold marker */}
                                        <div
                                            className="absolute top-0 bottom-0 w-0.5 bg-red-400 dark:bg-red-500 opacity-60"
                                            style={{ left: `${(cap.threshold / (cap.threshold * 2.5)) * 100}%` }}
                                        />
                                    </div>
                                    <div className="flex items-center gap-1 mt-1">
                                        <CheckCircle2 size={11} className="text-emerald-500" />
                                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                                            {(cap.value - cap.threshold).toFixed(1)}pp above regulatory minimum
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </Card>

                {/* Regional Performance */}
                <Card delay={0.33}>
                    <SectionHeader title="Regional Performance" sub="Assets & loan book by zone ($B)" />
                    <div className="px-3 pb-2 h-[260px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={regionalData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="region" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip
                                    contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, fontSize: 11, boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}
                                    formatter={(v: number, n: string) => [`$${v}B`, n.charAt(0).toUpperCase() + n.slice(1)]}
                                />
                                <Bar isAnimationActive={false} dataKey="assets" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={14} />
                                <Bar isAnimationActive={false} dataKey="loans" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={14} />
                                <Bar isAnimationActive={false} dataKey="deposits" fill="#a78bfa" radius={[4, 4, 0, 0]} barSize={14} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="px-5 pb-4 space-y-2">
                        {regionalData.map(r => (
                            <div key={r.region} className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2">
                                    <Globe size={12} className="text-slate-400" />
                                    <span className="text-slate-600 dark:text-slate-400 font-medium">{r.region}</span>
                                </div>
                                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">+{r.growth}% YoY</span>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Strategic Initiatives */}
                <Card delay={0.36}>
                    <SectionHeader title="Strategic Initiatives" sub="FY2025–2026 portfolio progress" />
                    <div className="px-5 pb-5 space-y-4">
                        {strategicInitiatives.map((init, i) => (
                            <div
                                key={init.title}
                                className="p-3 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/30 hover:bg-slate-100/50 dark:hover:bg-neutral-800/60 transition-colors cursor-pointer"
                            >
                                <div className="flex items-start justify-between gap-2 mb-2">
                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 leading-tight">{init.title}</p>
                                    <span className={cn(
                                        'text-[10px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap flex-shrink-0',
                                        init.status === 'on-track' && 'bg-sky-50 text-sky-600 dark:bg-sky-900/20 dark:text-sky-400',
                                        init.status === 'ahead' && 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400',
                                        init.status === 'delayed' && 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400',
                                    )}>
                                        {init.status === 'on-track' ? '● On Track' : init.status === 'ahead' ? '▲ Ahead' : '▼ Delayed'}
                                    </span>
                                </div>
                                <div className="h-1.5 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden mb-2">
                                    <div
                                        className={cn(
                                            'h-full rounded-full',
                                            init.status === 'ahead' ? 'bg-emerald-500' :
                                                init.status === 'delayed' ? 'bg-red-400' :
                                                    'bg-indigo-500'
                                        )}
                                    />
                                </div>
                                <div className="flex items-center justify-between text-[10px] text-slate-400 dark:text-slate-500">
                                    <span>{init.progress}% complete</span>
                                    <span>{init.budget} · {init.deadline}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* ── Bottom: Board Highlights ─────────────────────────────────────── */}
            <Card delay={0.45}>
                <SectionHeader title="Board Highlights & Management Commentary" sub="Key points for discussion at the Q2 2025 board meeting" />
                <div className="px-5 pb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        {
                            type: 'success',
                            icon: <TrendingUp size={16} />,
                            title: 'Record Net Income',
                            body: 'Net income reached $1.09B, an 18.4% YoY growth, driven by strong NIM expansion and higher fee-based revenues.',
                        },
                        {
                            type: 'info',
                            icon: <Star size={16} />,
                            title: 'Digital Adoption Surge',
                            body: 'Mobile banking active users grew 41% to 6.8M. Digital transactions now constitute 72% of total volume.',
                        },
                        {
                            type: 'warning',
                            icon: <AlertCircle size={16} />,
                            title: 'Credit Risk Watch',
                            body: 'Sectoral stress in SME segment requires closer monitoring. Provision coverage maintained at 138%.',
                        },
                        {
                            type: 'action',
                            icon: <Clock size={16} />,
                            title: 'Pending Board Approvals',
                            body: 'Dividend recommendation of ₹28/share, branch expansion into 3 new states, and AI Risk Engine Phase 2 budget.',
                        },
                    ].map((h, i) => (
                        <div
                            key={h.title}
                            className={cn(
                                'p-4 rounded-xl border transition-all hover:shadow-sm cursor-pointer',
                                h.type === 'success' && 'bg-emerald-50/50 border-emerald-100 dark:bg-emerald-900/10 dark:border-emerald-900/20',
                                h.type === 'info' && 'bg-sky-50/50 border-sky-100 dark:bg-sky-900/10 dark:border-sky-900/20',
                                h.type === 'warning' && 'bg-amber-50/50 border-amber-100 dark:bg-amber-900/10 dark:border-amber-900/20',
                                h.type === 'action' && 'bg-indigo-50/50 border-indigo-100 dark:bg-indigo-900/10 dark:border-indigo-900/20',
                            )}
                        >
                            <div className={cn(
                                'w-8 h-8 rounded-xl flex items-center justify-center mb-3',
                                h.type === 'success' && 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
                                h.type === 'info' && 'bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400',
                                h.type === 'warning' && 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400',
                                h.type === 'action' && 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400',
                            )}>
                                {h.icon}
                            </div>
                            <p className="text-xs font-semibold text-slate-800 dark:text-white mb-1.5">{h.title}</p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{h.body}</p>
                        </div>
                    ))}
                </div>
            </Card>

        </div>
    );
}
