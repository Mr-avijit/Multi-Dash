import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, Download, FileText, X, Check, Shield, TrendingUp, TrendingDown,
    Info, Send, CheckCircle2, Banknote, Calendar, Layers, Activity, RefreshCw,
    CreditCard, Bell, Clock, Star, Percent, AlertTriangle, ArrowUpCircle,
    BarChart2, Target, User, Zap, PieChart as PIcon
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, ReferenceLine, LineChart, Line, PieChart, Pie, Cell, RadarChart, Radar,
    PolarGrid, PolarAngleAxis
} from 'recharts';

interface Portfolio {
    id: string; portfolioId: string; customer: string; customerId: string; type: string;
    totalValue: number; invested: number; returns: number; xirr: number; manager: string;
    risk: string; fdPct: number; mfPct: number; stockPct: number; bondPct: number;
    branch: string; since: string;
}
interface Props { portfolio: Portfolio; onBack: () => void; }

const fmtL = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(2)}L` : `₹${n.toLocaleString('en-IN')}`;
const TABS = ['Overview', 'Holdings Breakdown', 'Performance', 'Transactions', 'Actions', 'Reports'];

const RISK_C: Record<string, string> = {
    Low: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-400',
    Moderate: 'bg-amber-50 text-amber-700 dark:bg-amber-900/10 dark:text-amber-400',
    High: 'bg-red-50 text-red-700 dark:bg-red-900/10 dark:text-red-400',
};
const TYPE_C: Record<string, string> = {
    Discretionary: 'bg-violet-50 text-violet-700 dark:bg-violet-900/10 dark:text-violet-400',
    'Non-Discretionary': 'bg-sky-50 text-sky-700 dark:bg-sky-900/10 dark:text-sky-400',
    Advisory: 'bg-amber-50 text-amber-700 dark:bg-amber-900/10 dark:text-amber-400',
};
const ALLOC_COLORS = { FD: '#0ea5e9', MF: '#f59e0b', Stocks: '#ef4444', Bonds: '#10b981' };

const buildTrend = (value: number, months = 18) => {
    const mo = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    let v = value * 0.72;
    const data: any[] = [];
    for (let i = 0; i < months; i++) {
        v *= (1 + Math.random() * 0.04 - 0.01);
        data.push({ month: `${mo[i % 12]} '${24 + Math.floor(i / 12)}`, value: Math.round(v), bench: Math.round(v * (0.88 + Math.random() * 0.05)) });
    }
    data.push({ month: `${mo[months % 12]} '25`, value, bench: Math.round(value * 0.91) });
    return data;
};

const buildMonthlyPnl = (returns: number) => {
    const mo = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
    return mo.map((m, i) => ({ month: m, pnl: +(returns * (0.08 + i * 0.02) * (Math.random() > 0.25 ? 1 : -0.5)).toFixed(1), bench: +(returns * 0.065 * (1 + i * 0.02)).toFixed(1) }));
};

const buildHoldings = (p: Portfolio) => [
    { asset: 'Fixed Deposits', alloc: p.fdPct, value: Math.round(p.totalValue * p.fdPct / 100), color: ALLOC_COLORS.FD, ytd: 7.2, instruments: ['SB FD — ₹5L @ 7.2%', 'HDFC FD — ₹3L @ 7.4%'] },
    { asset: 'Mutual Funds', alloc: p.mfPct, value: Math.round(p.totalValue * p.mfPct / 100), color: ALLOC_COLORS.MF, ytd: 14.8, instruments: ['Axis Bluechip — ₹4L', 'Parag Parikh Flexi — ₹3.5L'] },
    { asset: 'Stocks & Equities', alloc: p.stockPct, value: Math.round(p.totalValue * p.stockPct / 100), color: ALLOC_COLORS.Stocks, ytd: 21.4, instruments: ['RELIANCE — 50 qty', 'INFY — 100 qty', 'TCS — 20 qty'] },
    { asset: 'Bonds & Securities', alloc: p.bondPct, value: Math.round(p.totalValue * p.bondPct / 100), color: ALLOC_COLORS.Bonds, ytd: 8.2, instruments: ['GoI 7.26% 2033', 'RIL NCD Series 8'] },
].filter(h => h.alloc > 0);

const buildTxns = (p: Portfolio) => [
    { date: 'Mar 1, 2025', type: 'Buy', asset: 'Mutual Fund', desc: 'Axis Bluechip — SIP', amount: 25000, status: 'Executed' },
    { date: 'Feb 5, 2025', type: 'Buy', asset: 'Mutual Fund', desc: 'Parag Parikh Flexi Cap — SIP', amount: 15000, status: 'Executed' },
    { date: 'Jan 15, 2025', type: 'Sell', asset: 'Stocks', desc: 'INFY — 10 shares @ ₹1780', amount: 17800, status: 'Executed' },
    { date: 'Dec 28, 2024', type: 'Buy', asset: 'FD', desc: 'HDFC Bank FD — 12M @ 7.4%', amount: 300000, status: 'Executed' },
    { date: 'Nov 10, 2024', type: 'Buy', asset: 'Bonds', desc: 'RIL NCD — 500 units', amount: 500000, status: 'Executed' },
    { date: 'Oct 5, 2024', type: 'Coupon', asset: 'Bonds', desc: 'GoI G-Sec semi-annual coupon', amount: 18150, status: 'Credited' },
];

const T2 = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => (
            <div key={p.name} className="flex items-center gap-1.5 mt-0.5">
                <div className="w-2 h-2 rounded-full" style={{ background: p.color ?? p.stroke ?? '#8b5cf6' }} />
                <span className="text-slate-400">{p.name}:</span>
                <span className="font-bold">{typeof p.value === 'number' && p.value > 1000 ? fmtL(p.value) : p.value}</span>
            </div>
        ))}
    </div>
);

export default function PortfolioDetailView({ portfolio: p, onBack }: Props) {
    const [tab, setTab] = useState('Overview');
    const [activePanel, setActivePanel] = useState<string | null>(null);
    // rebalance
    const [newFD, setNewFD] = useState(String(p.fdPct));
    const [newMF, setNewMF] = useState(String(p.mfPct));
    const [newStk, setNewStk] = useState(String(p.stockPct));
    const [newBnd, setNewBnd] = useState(String(p.bondPct));
    // withdraw
    const [withAmt, setWithAmt] = useState('');
    const [withConfirm, setWithConfirm] = useState(false);
    // SWP
    const [swpAmt, setSwpAmt] = useState('');
    const [swpDate, setSwpDate] = useState('5th every month');
    // alert
    const [alertPct, setAlertPct] = useState('');
    const [alertSet, setAlertSet] = useState(false);
    // reports
    const [reportYear, setReportYear] = useState('FY 2024-25');

    const trend = useMemo(() => buildTrend(p.totalValue), [p]);
    const monthly = useMemo(() => buildMonthlyPnl(p.returns), [p]);
    const holdings = useMemo(() => buildHoldings(p), [p]);
    const txns = useMemo(() => buildTxns(p), [p]);

    const gain = p.totalValue - p.invested;
    const gainPct = ((gain / p.invested) * 100).toFixed(1);
    const isGain = gain >= 0;
    const pieData = holdings.map(h => ({ name: h.asset, value: h.alloc, color: h.color }));

    const newTotal = [newFD, newMF, newStk, newBnd].map(Number).reduce((a, b) => a + b, 0);
    const rebalValid = newTotal === 100;

    const radarData = [
        { subject: 'Returns', A: Math.min(100, p.xirr * 5) },
        { subject: 'Diversification', A: pieData.filter(d => d.value > 0).length * 25 },
        { subject: 'Risk-Adj', A: p.risk === 'Low' ? 90 : p.risk === 'Moderate' ? 70 : 50 },
        { subject: 'Liquidity', A: p.fdPct + p.mfPct * 0.8 },
        { subject: 'Income', A: Math.min(100, (p.fdPct * 0.072 + p.bondPct * 0.082) * 10) },
    ];

    return (
        <div className="space-y-5 pb-10">
            {/* Header */}
            <div
                className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={onBack} className="hover:text-violet-600 transition-colors flex items-center gap-1"><ChevronLeft size={12} /> Portfolio Register</button>
                        <span className="text-slate-300">/</span>
                        <span className="text-slate-700 dark:text-slate-300 font-medium">{p.portfolioId}</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-lg shadow-violet-200 dark:shadow-none">
                            <Layers size={16} className="text-white" />
                        </div>
                        {p.customer}'s Portfolio
                    </h1>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                        <span className="text-[11px] font-mono text-slate-400 bg-slate-100 dark:bg-neutral-800 px-2 py-0.5 rounded-lg">{p.portfolioId}</span>
                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', TYPE_C[p.type])}>{p.type}</span>
                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', RISK_C[p.risk])}>{p.risk} Risk</span>
                        <span className="text-[10px] text-slate-400 flex items-center gap-1"><User size={10} /> {p.manager}</span>
                    </div>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all"><Download size={13} /> Portfolio Report</button>
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all"><FileText size={13} /> Tax Summary</button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Portfolio Value', v: fmtL(p.totalValue), sub: `Since ${p.since}`, icon: <Banknote size={14} />, from: 'from-violet-500', to: 'to-purple-600' },
                    { l: 'Total Invested', v: fmtL(p.invested), sub: `${p.type} PMS`, icon: <Target size={14} />, from: 'from-amber-400', to: 'to-orange-600' },
                    { l: 'Unrealised Gain', v: `${isGain ? '+' : ''}${fmtL(gain)}`, sub: `${isGain ? '+' : ''}${gainPct}% overall`, icon: isGain ? <TrendingUp size={14} /> : <TrendingDown size={14} />, from: isGain ? 'from-emerald-500' : 'from-red-500', to: isGain ? 'to-teal-600' : 'to-rose-600' },
                    { l: 'XIRR (Annualised)', v: `${p.xirr}%`, sub: `vs ~11% benchmark`, icon: <BarChart2 size={14} />, from: 'from-sky-500', to: 'to-blue-600' },
                ].map((c, i) => (
                    <div key={c.l}
                        className="rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 p-4 shadow-sm">
                        <div className={cn('w-7 h-7 rounded-lg bg-gradient-to-br flex items-center justify-center text-white mb-3 shadow-sm', c.from, c.to)}>{c.icon}</div>
                        <p className="text-xs font-bold text-slate-800 dark:text-white">{c.v}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">{c.l}</p>
                        <p className="text-[10px] text-slate-400">{c.sub}</p>
                    </div>
                ))}
            </div>

            {/* Allocation bar */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                <div className="flex justify-between items-center mb-2">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Asset Allocation</p>
                    <p className="text-[11px] text-slate-400">{p.branch} Branch · Managed by {p.manager}</p>
                </div>
                <div className="h-3 rounded-full overflow-hidden flex gap-0.5">
                    {[{ v: p.fdPct, c: ALLOC_COLORS.FD }, { v: p.mfPct, c: ALLOC_COLORS.MF }, { v: p.stockPct, c: ALLOC_COLORS.Stocks }, { v: p.bondPct, c: ALLOC_COLORS.Bonds }].map((seg, i) => (
                        <div key={i} className="h-full rounded-sm" style={{ background: seg.c }} />
                    ))}
                </div>
                <div className="flex gap-4 mt-2">
                    {[['FD', p.fdPct, ALLOC_COLORS.FD], ['Mutual Funds', p.mfPct, ALLOC_COLORS.MF], ['Stocks', p.stockPct, ALLOC_COLORS.Stocks], ['Bonds', p.bondPct, ALLOC_COLORS.Bonds]].map(([l, v, c]) => (
                        <div key={l as string} className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-sm" style={{ background: c as string }} />
                            <span className="text-[10px] text-slate-500">{l} <strong className="text-slate-700 dark:text-slate-300">{v}%</strong></span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-wrap gap-1 p-2 border-b border-slate-100 dark:border-neutral-800">
                    {TABS.map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={cn('px-3 py-2 rounded-xl text-xs font-semibold transition-all', tab === t ? 'bg-violet-600 text-white shadow-sm' : 'text-slate-500 hover:text-violet-600 hover:bg-violet-50 dark:hover:bg-violet-900/10')}>
                            {t}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <div key={tab} className="p-5">

                        {/* ─── OVERVIEW ─── */}
                        {tab === 'Overview' && (
                            <div className="space-y-5">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Portfolio Value Trend</h3>
                                    <p className="text-[11px] text-slate-400 mb-3">Portfolio growth vs benchmark over 18 months</p>
                                    <div className="h-[200px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={trend} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                                <defs>
                                                    <linearGradient id="gPort" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                                                    </linearGradient>
                                                    <linearGradient id="gBench" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="0%" stopColor="#94a3b8" stopOpacity={0.1} />
                                                        <stop offset="100%" stopColor="#94a3b8" stopOpacity={0} />
                                                    </linearGradient>
                                                </defs>
                                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                <XAxis dataKey="month" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} interval={3} />
                                                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => fmtL(v)} />
                                                <Tooltip content={<T2 />} />
                                                <Area isAnimationActive={false} type="monotone" dataKey="value" name="Portfolio" stroke="#8b5cf6" strokeWidth={2.5} fill="url(#gPort)" dot={false} />
                                                <Area isAnimationActive={false} type="monotone" dataKey="bench" name="Benchmark" stroke="#94a3b8" strokeWidth={1.5} fill="url(#gBench)" dot={false} strokeDasharray="4 4" />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {[['Portfolio ID', p.portfolioId], ['Customer', p.customer], ['Customer ID', p.customerId], ['Type', p.type], ['Risk Profile', p.risk], ['Manager', p.manager], ['Branch', p.branch], ['Since', p.since], ['Total Invested', fmtL(p.invested)], ['Current Value', fmtL(p.totalValue)], ['Overall Returns', `+${p.returns}%`], ['XIRR', `${p.xirr}% p.a.`]].map(([l, v]) => (
                                        <div key={l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                            <p className="text-[10px] text-slate-400">{l}</p>
                                            <p className="text-xs font-bold text-slate-800 dark:text-white mt-0.5 break-all">{v}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ─── HOLDINGS BREAKDOWN ─── */}
                        {tab === 'Holdings Breakdown' && (
                            <div className="space-y-5">
                                <div className="grid lg:grid-cols-2 gap-5">
                                    <div>
                                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3">Asset Allocation Pie</h3>
                                        <div className="h-[180px]">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <PieChart>
                                                    <Pie isAnimationActive={false} data={pieData} cx="50%" cy="50%" innerRadius={42} outerRadius={72} paddingAngle={3} dataKey="value">
                                                        {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                                                    </Pie>
                                                    <Tooltip formatter={(v: any, n: any) => [`${v}%`, n]} />
                                                </PieChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3">Portfolio Score</h3>
                                        <div className="h-[180px]">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <RadarChart data={radarData}>
                                                    <PolarGrid stroke="rgba(0,0,0,0.08)" />
                                                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: '#94a3b8' }} />
                                                    <Radar name="Score" dataKey="A" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.2} strokeWidth={2} />
                                                </RadarChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    {holdings.map((h, i) => (
                                        <div key={h.asset}
                                            className="p-4 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/20">
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-3 h-3 rounded-sm" style={{ background: h.color }} />
                                                    <p className="text-xs font-bold text-slate-800 dark:text-white">{h.asset}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-xs font-black text-slate-800 dark:text-white">{fmtL(h.value)}</p>
                                                    <p className="text-[10px] text-emerald-600">+{h.ytd}% YTD</p>
                                                </div>
                                            </div>
                                            <div className="h-2 bg-slate-100 dark:bg-neutral-700 rounded-full overflow-hidden mb-2">
                                                <div className="h-full rounded-full" style={{ background: h.color }} />
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-[10px] text-slate-400">{h.alloc}% of portfolio</span>
                                                <div className="flex gap-1 flex-wrap justify-end">
                                                    {h.instruments.map(ins => <span key={ins} className="text-[9px] bg-slate-100 dark:bg-neutral-800 text-slate-500 px-1.5 py-0.5 rounded-md">{ins}</span>)}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ─── PERFORMANCE ─── */}
                        {tab === 'Performance' && (
                            <div className="space-y-5">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Monthly P&L vs Benchmark</h3>
                                    <div className="h-[200px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={monthly} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                                                <Tooltip content={<T2 />} />
                                                <ReferenceLine y={0} stroke="rgba(0,0,0,0.08)" />
                                                <Bar isAnimationActive={false} dataKey="pnl" name="Portfolio %" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                                                <Bar isAnimationActive={false} dataKey="bench" name="Benchmark %" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {[
                                        ['3M Return', `${(p.returns * 0.22).toFixed(1)}%`, 'text-violet-600'],
                                        ['6M Return', `${(p.returns * 0.48).toFixed(1)}%`, 'text-violet-600'],
                                        ['1Y Return', `+${p.returns}%`, 'text-emerald-600'],
                                        ['XIRR', `${p.xirr}%`, 'text-emerald-600'],
                                    ].map(([l, v, c]) => (
                                        <div key={l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 text-center">
                                            <p className="text-[10px] text-slate-400">{l}</p>
                                            <p className={cn('text-base font-black mt-1', c)}>{v}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-4 rounded-xl bg-violet-50 dark:bg-violet-900/10 border border-violet-200 dark:border-violet-900/30">
                                    <p className="text-xs font-bold text-violet-700 dark:text-violet-400 mb-3">Alpha & Risk Metrics</p>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                        {[
                                            ['Alpha (vs Nifty 50)', `+${(p.xirr - 11).toFixed(1)}%`],
                                            ['Beta', p.risk === 'Low' ? '0.62' : p.risk === 'Moderate' ? '0.88' : '1.24'],
                                            ['Sharpe Ratio', p.risk === 'Low' ? '1.42' : p.risk === 'Moderate' ? '1.18' : '0.92'],
                                            ['Max Drawdown', p.risk === 'Low' ? '−4.2%' : p.risk === 'Moderate' ? '−8.7%' : '−14.3%'],
                                            ['Volatility (σ)', p.risk === 'Low' ? '5.1%' : p.risk === 'Moderate' ? '9.4%' : '16.2%'],
                                            ['Inception Returns', `+${p.returns}%`],
                                        ].map(([l, v]) => (
                                            <div key={l} className="flex flex-col gap-0.5">
                                                <span className="text-[10px] text-violet-500">{l}</span>
                                                <span className="text-xs font-black text-violet-700 dark:text-violet-300">{v}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ─── TRANSACTIONS ─── */}
                        {tab === 'Transactions' && (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div><h3 className="text-sm font-semibold text-slate-800 dark:text-white">Transaction History</h3><p className="text-[11px] text-slate-400">All buy / sell / income transactions across asset classes</p></div>
                                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600"><Download size={12} /> Export</button>
                                </div>
                                <div className="grid grid-cols-3 gap-3">
                                    {[{ l: 'Total Invested', v: fmtL(p.invested), c: 'text-violet-600' }, { l: 'Net Gain', v: `+${fmtL(gain)}`, c: 'text-emerald-600' }, { l: 'XIRR', v: `${p.xirr}%`, c: 'text-amber-600' }].map(r => (
                                        <div key={r.l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                            <p className="text-[10px] text-slate-400">{r.l}</p>
                                            <p className={cn('text-sm font-black mt-0.5', r.c)}>{r.v}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left min-w-[540px]">
                                            <thead><tr className="bg-slate-50 dark:bg-neutral-800/50 border-b border-slate-100 dark:border-neutral-700">
                                                {['Date', 'Type', 'Asset Class', 'Description', 'Amount', 'Status'].map(h => (
                                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-2.5 px-4">{h}</th>
                                                ))}
                                            </tr></thead>
                                            <tbody>{txns.map((t, i) => (
                                                <tr key={i} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/60 dark:hover:bg-neutral-800/20 transition-colors">
                                                    <td className="py-2.5 px-4 text-[11px] text-slate-500">{t.date}</td>
                                                    <td className="py-2.5 px-4">
                                                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', t.type === 'Buy' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-400' : t.type === 'Sell' ? 'bg-red-50 text-red-700 dark:bg-red-900/10 dark:text-red-400' : 'bg-sky-50 text-sky-700')}>{t.type}</span>
                                                    </td>
                                                    <td className="py-2.5 px-4 text-[11px] text-slate-600 dark:text-slate-400">{t.asset}</td>
                                                    <td className="py-2.5 px-4 text-[11px] text-slate-700 dark:text-slate-300 max-w-[160px] truncate">{t.desc}</td>
                                                    <td className="py-2.5 px-4 text-[11px] font-bold text-slate-800 dark:text-white">₹{t.amount.toLocaleString('en-IN')}</td>
                                                    <td className="py-2.5 px-4"><span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-900/10 dark:text-emerald-400">{t.status}</span></td>
                                                </tr>
                                            ))}</tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ─── ACTIONS ─── */}
                        {tab === 'Actions' && (
                            <div className="space-y-4">
                                {[
                                    { key: 'rebalance', icon: <RefreshCw size={16} />, title: 'Rebalance Portfolio', sub: 'Adjust asset allocation percentages to match target', color: 'from-violet-500 to-purple-600' },
                                    { key: 'topup', icon: <ArrowUpCircle size={16} />, title: 'Top-Up Investment', sub: 'Invest additional lump-sum into this portfolio', color: 'from-emerald-500 to-teal-600' },
                                    { key: 'withdraw', icon: <Banknote size={16} />, title: 'Partial Withdrawal', sub: 'Withdraw a portion of the portfolio to bank account', color: 'from-red-500 to-rose-600' },
                                    { key: 'swp', icon: <Calendar size={16} />, title: 'Systematic Withdrawal Plan (SWP)', sub: 'Set up monthly auto-withdrawal from portfolio', color: 'from-amber-500 to-orange-600' },
                                    { key: 'alert', icon: <Bell size={16} />, title: 'Set Portfolio Alert', sub: 'Notify when portfolio value or returns cross a threshold', color: 'from-sky-500 to-blue-600' },
                                    { key: 'nominee', icon: <Shield size={16} />, title: 'Update Nominee', sub: 'Change or add nominee for portfolio assets', color: 'from-teal-500 to-emerald-600' },
                                ].map(a => (
                                    <div key={a.key} className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                        <button onClick={() => setActivePanel(activePanel === a.key ? null : a.key)} className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-neutral-800/30 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br text-white flex items-center justify-center shadow-sm', a.color)}>{a.icon}</div>
                                                <div className="text-left"><p className="text-xs font-semibold text-slate-800 dark:text-white">{a.title}</p><p className="text-[10px] text-slate-400">{a.sub}</p></div>
                                            </div>
                                            <ChevronLeft size={14} className={cn('text-slate-400 transition-transform', activePanel === a.key ? 'rotate-90' : '-rotate-90')} />
                                        </button>
                                        <AnimatePresence>
                                            {activePanel === a.key && (
                                                <div className="overflow-hidden border-t border-slate-100 dark:border-neutral-800">
                                                    <div className="p-4 space-y-3 bg-slate-50/50 dark:bg-neutral-800/20">

                                                        {a.key === 'rebalance' && (<>
                                                            <p className="text-[11px] text-slate-500 dark:text-slate-400">Adjust allocation — must total 100%</p>
                                                            <div className="grid grid-cols-2 gap-3">
                                                                {[['FD %', newFD, setNewFD], ['Mutual Funds %', newMF, setNewMF], ['Stocks %', newStk, setNewStk], ['Bonds %', newBnd, setNewBnd]].map(([l, v, setter]: any) => (
                                                                    <div key={l as string}>
                                                                        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">{l}</label>
                                                                        <input type="number" value={v as string} onChange={e => setter(e.target.value)} min={0} max={100}
                                                                            className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/50" />
                                                                    </div>
                                                                ))}
                                                            </div>
                                                            <div className={cn('p-2 rounded-xl text-xs font-semibold text-center', rebalValid ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700')}>
                                                                Total: {newTotal}% {rebalValid ? '✓ Valid' : `— needs ${100 - newTotal}% more`}
                                                            </div>
                                                            <button disabled={!rebalValid} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold disabled:opacity-40 transition-all"><RefreshCw size={13} /> Submit Rebalancing Request</button>
                                                        </>)}

                                                        {a.key === 'topup' && (<>
                                                            <div className="grid grid-cols-3 gap-2">
                                                                {['50,000', '1,00,000', '5,00,000', '10,00,000', '25,00,000', 'Custom'].map(amt => (
                                                                    <button key={amt} className="px-2 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-emerald-400 hover:bg-emerald-50 transition-all">₹{amt}</button>
                                                                ))}
                                                            </div>
                                                            <input type="number" placeholder="Or enter custom amount" className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/50" />
                                                            <select className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none">
                                                                <option>Invest as per current allocation</option><option>Invest in specific asset class</option>
                                                            </select>
                                                            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold transition-all"><ArrowUpCircle size={13} /> Proceed to Invest</button>
                                                        </>)}

                                                        {a.key === 'withdraw' && (<>
                                                            <div className="grid grid-cols-2 gap-3">
                                                                {[['Portfolio Value', fmtL(p.totalValue)], ['Available to Withdraw (~80%)', fmtL(Math.round(p.totalValue * 0.8))]].map(([l, v]) => (
                                                                    <div key={l} className="p-3 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20"><p className="text-[10px] text-slate-400">{l}</p><p className="text-xs font-black text-red-600">{v}</p></div>
                                                                ))}
                                                            </div>
                                                            <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Withdrawal Amount (₹)</label>
                                                                <input type="number" value={withAmt} onChange={e => setWithAmt(e.target.value)} placeholder="Enter amount" className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-400/50" /></div>
                                                            <label className="flex items-start gap-2 cursor-pointer">
                                                                <button onClick={() => setWithConfirm(c => !c)} className={cn('w-4 h-4 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0', withConfirm ? 'bg-red-600 border-red-600' : 'border-slate-300')}>{withConfirm && <Check size={8} className="text-white" />}</button>
                                                                <span className="text-[11px] text-slate-600 dark:text-slate-400">I understand early withdrawal may attract exit load and tax implications. Amount credited within 3–5 working days.</span>
                                                            </label>
                                                            <button disabled={!withAmt || !withConfirm} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold disabled:opacity-40 transition-all"><Banknote size={13} /> Request Withdrawal</button>
                                                        </>)}

                                                        {a.key === 'swp' && (<>
                                                            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20 text-[11px] text-amber-700 dark:text-amber-400">SWP allows regular withdrawals from your portfolio — ideal for retirement income or regular cash flows.</div>
                                                            <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Monthly Withdrawal (₹)</label>
                                                                <input type="number" value={swpAmt} onChange={e => setSwpAmt(e.target.value)} placeholder="e.g. 25000" className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50" /></div>
                                                            <select value={swpDate} onChange={e => setSwpDate(e.target.value)} className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none">
                                                                {['1st every month', '5th every month', '10th every month', '15th every month', '25th every month'].map(d => <option key={d}>{d}</option>)}
                                                            </select>
                                                            {swpAmt && <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 text-[11px] text-amber-700 dark:text-amber-400">
                                                                At this rate, portfolio sustains for approx. <strong>{Math.round(p.totalValue / parseInt(swpAmt))} months</strong> (without market growth)
                                                            </div>}
                                                            <button disabled={!swpAmt} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold disabled:opacity-40 transition-all"><Calendar size={13} /> Activate SWP</button>
                                                        </>)}

                                                        {a.key === 'alert' && (<>
                                                            <div className="flex gap-2 flex-wrap">{['Value Drops Below', 'Value Rises Above', 'Return Drops Below', 'XIRR Above'].map(t => (
                                                                <button key={t} className="px-2.5 py-1.5 rounded-xl text-[10px] font-bold border border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-sky-400 hover:bg-sky-50 transition-all">{t}</button>
                                                            ))}</div>
                                                            <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">Alert Threshold</label>
                                                                <input type="number" value={alertPct} onChange={e => setAlertPct(e.target.value)} placeholder="e.g. 10 (for 10% drop)" className="w-full text-sm px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50" /></div>
                                                            {!alertSet ? <button onClick={() => setAlertSet(true)} disabled={!alertPct} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold disabled:opacity-40 transition-all"><Bell size={13} /> Set Alert</button>
                                                                : <div className="flex items-center gap-2 text-xs text-emerald-600 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 p-3 rounded-xl"><CheckCircle2 size={14} /> Portfolio alert activated — you'll be notified when threshold is breached</div>}
                                                        </>)}

                                                        {a.key === 'nominee' && (<>
                                                            <input placeholder="Nominee Full Name" className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-400/50" />
                                                            <select className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none">{['Spouse', 'Child', 'Parent', 'Sibling', 'Other'].map(o => <option key={o}>{o}</option>)}</select>
                                                            <input placeholder="Date of Birth (DD/MM/YYYY)" className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-400/50" />
                                                            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold transition-all"><Shield size={13} /> Update Nominee</button>
                                                        </>)}

                                                    </div>
                                                </div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* ─── REPORTS ─── */}
                        {tab === 'Reports' && (
                            <div className="space-y-5">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 space-y-3">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Available Reports</p>
                                        {[
                                            { l: 'Portfolio Performance Report', icon: <Download size={12} /> },
                                            { l: 'Capital Gains Statement', icon: <Download size={12} /> },
                                            { l: 'Transaction History (Full)', icon: <Download size={12} /> },
                                            { l: 'Asset Allocation Report', icon: <Download size={12} /> },
                                            { l: 'Consolidated Account Statement (CAS)', icon: <Download size={12} /> },
                                            { l: 'Email Reports for Tax Filing', icon: <Send size={12} /> },
                                        ].map(r => (
                                            <div key={r.l} className="flex items-center justify-between">
                                                <p className="text-[11px] text-slate-600 dark:text-slate-400">{r.l}</p>
                                                <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-white dark:bg-neutral-700 border border-slate-200 dark:border-neutral-600 text-slate-600 hover:bg-slate-50 transition-all">{r.icon}{r.icon.type === Send ? 'Send' : 'Download'}</button>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 space-y-3">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Tax Summary — {reportYear}</p>
                                        <div className="flex gap-2 flex-wrap">
                                            {['FY 2024-25', 'FY 2023-24', 'FY 2022-23'].map(y => (
                                                <button key={y} onClick={() => setReportYear(y)} className={cn('px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all', reportYear === y ? 'bg-violet-600 text-white border-violet-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600')}>{y}</button>
                                            ))}
                                        </div>
                                        {[
                                            ['STCG (20%) — Equity', `₹${Math.round(gain * 0.15).toLocaleString('en-IN')}`],
                                            ['LTCG (12.5% > 1.25L) — Equity', `₹${Math.max(0, Math.round((gain - 125000) * 0.125 * 0.5)).toLocaleString('en-IN')}`],
                                            ['Coupon/Interest Income', `₹${Math.round(p.invested * 0.07 * 0.3).toLocaleString('en-IN')}`],
                                            ['TDS Deducted', `₹${Math.round(p.invested * 0.007 * 0.3).toLocaleString('en-IN')}`],
                                            ['Net Tax Payable (Approx)', `₹${Math.round(gain * 0.12).toLocaleString('en-IN')}`],
                                        ].map(([l, v]) => (
                                            <div key={l} className="flex justify-between py-1.5 border-b border-slate-100 dark:border-neutral-700 last:border-0">
                                                <span className="text-[11px] text-slate-500">{l}</span>
                                                <span className="text-[11px] font-bold text-slate-800 dark:text-white">{v}</span>
                                            </div>
                                        ))}
                                        <button className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold hover:bg-violet-700 transition-all"><Download size={13} /> Download Tax Report for {reportYear}</button>
                                    </div>
                                </div>
                                <div className="p-4 rounded-xl bg-violet-50 dark:bg-violet-900/10 border border-violet-200 dark:border-violet-900/30 flex items-start gap-2 text-xs text-violet-700 dark:text-violet-400">
                                    <Info size={14} className="flex-shrink-0 mt-0.5" />
                                    <div><strong>PMS Tax Note:</strong> PMS gains are taxed in the hands of the investor, not the fund. Each transaction (buy/sell) in the portfolio is a separate taxable event. SEBI-registered PMS must provide annual tax reports to clients.</div>
                                </div>
                            </div>
                        )}

                    </div>
                </AnimatePresence>
            </div>
        </div>
    );
}
