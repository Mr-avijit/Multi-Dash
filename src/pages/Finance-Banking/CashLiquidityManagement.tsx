import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Droplets, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight,
    ChevronRight, Download, RefreshCw, Clock, AlertCircle, CheckCircle2,
    Banknote, Building2, Globe, Zap, Shield, BarChart3, Activity,
    ArrowRightLeft, Filter, Search, Eye, Bell, CalendarCheck
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line,
    ComposedChart, Legend
} from 'recharts';

/* ──────────────────────────────────────────────────────
   DATA
────────────────────────────────────────────────────── */
const INTRADAY_FLOW = [
    { t: '09:00', inflow: 42, outflow: 18, net: 24 },
    { t: '10:00', inflow: 67, outflow: 31, net: 36 },
    { t: '11:00', inflow: 55, outflow: 48, net: 7 },
    { t: '12:00', inflow: 78, outflow: 62, net: 16 },
    { t: '13:00', inflow: 34, outflow: 70, net: -36 },
    { t: '14:00', inflow: 91, outflow: 45, net: 46 },
    { t: '15:00', inflow: 120, outflow: 55, net: 65 },
    { t: '16:00', inflow: 88, outflow: 39, net: 49 },
    { t: '17:00', inflow: 53, outflow: 28, net: 25 },
];

const CASH_POSITION_7D = [
    { d: 'Mon', position: 284, required: 200, surplus: 84 },
    { d: 'Tue', position: 261, required: 200, surplus: 61 },
    { d: 'Wed', position: 310, required: 200, surplus: 110 },
    { d: 'Thu', position: 227, required: 200, surplus: 27 },
    { d: 'Fri', position: 296, required: 200, surplus: 96 },
    { d: 'Sat', position: 318, required: 200, surplus: 118 },
    { d: 'Sun', position: 302, required: 200, surplus: 102 },
];

const CURRENCY_SPLIT = [
    { name: 'INR', value: 68, color: '#0ea5e9' },
    { name: 'USD', value: 15, color: '#10b981' },
    { name: 'EUR', value: 9, color: '#6366f1' },
    { name: 'GBP', value: 5, color: '#f59e0b' },
    { name: 'Others', value: 3, color: '#94a3b8' },
];

const ACCOUNT_POOL = [
    { id: 'AC-001', name: 'Nostro USD', bank: 'CitiBank NY', currency: 'USD', balance: 48200000, status: 'Active', type: 'Nostro', change: +2.4 },
    { id: 'AC-002', name: 'Main INR Pool', bank: 'RBI — SGL', currency: 'INR', balance: 184500000, status: 'Active', type: 'CRR Pool', change: +0.8 },
    { id: 'AC-003', name: 'Vostro EUR', bank: 'Deutsche Bank', currency: 'EUR', balance: 22100000, status: 'Active', type: 'Vostro', change: -1.2 },
    { id: 'AC-004', name: 'Overnight Sweep', bank: 'Internal', currency: 'INR', balance: 31700000, status: 'Sweeping', type: 'Sweep', change: +5.1 },
    { id: 'AC-005', name: 'CRR Reserve', bank: 'RBI', currency: 'INR', balance: 68400000, status: 'Locked', type: 'CRR', change: 0 },
    { id: 'AC-006', name: 'SLR Holdings', bank: 'Internal', currency: 'INR', balance: 112800000, status: 'Active', type: 'SLR', change: +0.3 },
];

const LIQUIDITY_RATIOS: { label: string; value: number; threshold: number; unit: string; desc: string; color: string }[] = [
    { label: 'LCR', value: 128.4, threshold: 100, unit: '%', desc: 'Liquidity Coverage Ratio — RBI min 100%', color: '#10b981' },
    { label: 'NSFR', value: 112.7, threshold: 100, unit: '%', desc: 'Net Stable Funding Ratio — RBI min 100%', color: '#0ea5e9' },
    { label: 'CRR', value: 4.5, threshold: 4.5, unit: '%', desc: 'Cash Reserve Ratio — RBI mandated', color: '#6366f1' },
    { label: 'SLR', value: 18.8, threshold: 18.0, unit: '%', desc: 'Statutory Liquidity Ratio — RBI min 18%', color: '#f59e0b' },
];

const PAYMENT_OBLIGATIONS = [
    { time: '11:00', desc: 'RTGS bulk settlement — Corporate payroll', amount: 42700000, status: 'Pending', priority: 'High' },
    { time: '13:00', desc: 'NDS-OM — G-Sec purchase settlement', amount: 100000000, status: 'Scheduled', priority: 'High' },
    { time: '15:00', desc: 'NEFT batch — Vendor disbursements', amount: 18400000, status: 'Ready', priority: 'Medium' },
    { time: '16:30', desc: 'CLS FX settlement — USD/INR', amount: 32000000, status: 'Pending', priority: 'Medium' },
    { time: '17:30', desc: 'Overnight interbank borrowing repayment', amount: 25000000, status: 'Ready', priority: 'Low' },
];

const ALERTS_DATA = [
    { type: 'Warning', msg: 'USD Nostro balance below $50M threshold', time: '10:22 AM', sev: 'High' },
    { type: 'Info', msg: 'CRR buffer above required — ₹5.2Cr excess', time: '09:45 AM', sev: 'Low' },
    { type: 'Warning', msg: 'Intraday net position negative at 13:00', time: '13:02 PM', sev: 'Medium' },
    { type: 'Success', msg: 'Overnight sweep executed — ₹31.7Cr deployed', time: '08:00 AM', sev: 'Low' },
];

/* ──────────────────────────────────────────────────────
   HELPERS
────────────────────────────────────────────────────── */
const fmtCr = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : `₹${(n / 100000).toFixed(1)}L`;
const fmtM = (n: number) => n >= 1000000 ? `$${(n / 1000000).toFixed(1)}M` : `$${Math.round(n / 1000)}K`;
const fd = (d = 0) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay: d, ease: [0.22, 1, 0.36, 1] as any }
});

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2.5 text-xs min-w-[130px]">
            <p className="font-bold text-slate-700 dark:text-slate-300 mb-1.5">{label}</p>
            {payload.map((p: any) => (
                <div key={p.name} className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-2 h-2 rounded-full" style={{ background: p.fill ?? p.stroke ?? p.color }} />
                    <span className="text-slate-400 capitalize">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">
                        {typeof p.value === 'number' ? `₹${p.value}Cr` : p.value}
                    </span>
                </div>
            ))}
        </div>
    );
};

/* ──────────────────────────────────────────────────────
   ANIMATED GAUGE
────────────────────────────────────────────────────── */
function Gauge({ value, max, color, label, unit }: { value: number; max: number; color: string; label: string; unit: string }) {
    const pct = Math.min(value / max, 1);
    const r = 36; const circ = Math.PI * r; // half-circle
    return (
        <div className="flex flex-col items-center">
            <div className="relative w-24 h-14 overflow-hidden">
                <svg width="96" height="56" viewBox="0 0 96 56">
                    <path d="M8,52 A40,40 0 0,1 88,52" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="7" strokeLinecap="round" />
                    <path d="M8,52 A40,40 0 0,1 88,52" fill="none" stroke={color} strokeWidth="7" strokeLinecap="round"
                        strokeDasharray={circ} />
                </svg>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
                    <p className="text-base font-black leading-none" style={{ color }}>{value}{unit}</p>
                </div>
            </div>
            <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400 mt-0.5">{label}</p>
        </div>
    );
}

/* ──────────────────────────────────────────────────────
   MAIN COMPONENT
────────────────────────────────────────────────────── */
export default function CashLiquidityManagement({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [tab, setTab] = useState<'Overview' | 'Positions' | 'Obligations' | 'Alerts'>('Overview');
    const [search, setSearch] = useState('');
    const [lastRefresh] = useState('04 Mar 2025, 11:56 AM');

    const totalCash = ACCOUNT_POOL.reduce((s, a) => s + (a.currency === 'INR' ? a.balance : 0), 0);
    const totalFx = ACCOUNT_POOL.filter(a => a.currency !== 'INR').reduce((s, a) => s + a.balance, 0);
    const todayInflow = INTRADAY_FLOW.reduce((s, r) => s + r.inflow, 0);
    const todayOutflow = INTRADAY_FLOW.reduce((s, r) => s + r.outflow, 0);
    const netPosition = todayInflow - todayOutflow;

    const filteredAccounts = useMemo(() =>
        ACCOUNT_POOL.filter(a => !search || a.name.toLowerCase().includes(search.toLowerCase()) || a.type.toLowerCase().includes(search.toLowerCase())),
        [search]);

    return (
        <div className="space-y-6 pb-10">

            {/* ── Header ── */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={() => onNavigate?.('Treasury Management')} className="hover:text-cyan-600 transition-colors">Treasury</button>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">Cash & Liquidity Management</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div
                            className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-200 dark:shadow-none">
                            <Droplets size={16} className="text-white" />
                        </div>
                        Cash & Liquidity Management
                    </h1>
                    <div className="flex items-center gap-3 mt-1">
                        <p className="text-xs text-slate-400">
                            Total pool: <span className="font-bold text-cyan-600">{fmtCr(totalCash + totalFx)}</span> ·
                            Net today: <span className={cn('font-bold', netPosition >= 0 ? 'text-emerald-600' : 'text-red-600')}>{netPosition >= 0 ? '+' : ''}{netPosition}Cr</span>
                        </p>
                        <span className="flex items-center gap-1 text-[10px] text-slate-400"><Clock size={10} />{lastRefresh}</span>
                    </div>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <motion.button
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-200 dark:shadow-none hover:shadow-lg transition-all">
                        <RefreshCw size={13} /> Refresh Positions
                    </motion.button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* ── KPI Strip ── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { l: 'Total Cash Pool', v: fmtCr(totalCash), sub: 'INR across all accounts', icon: <Banknote size={15} />, from: 'from-cyan-500', to: 'to-blue-600', delta: '+1.8%', up: true },
                    { l: 'Today\'s Inflow', v: `₹${todayInflow}Cr`, sub: 'Gross receipts', icon: <ArrowUpRight size={15} />, from: 'from-emerald-500', to: 'to-teal-600', delta: '+12.4%', up: true },
                    { l: 'Today\'s Outflow', v: `₹${todayOutflow}Cr`, sub: 'Gross payments', icon: <ArrowDownRight size={15} />, from: 'from-rose-500', to: 'to-red-600', delta: '-3.2%', up: false },
                    { l: 'FX Holdings', v: fmtCr(totalFx), sub: 'Nostro + Vostro', icon: <Globe size={15} />, from: 'from-violet-500', to: 'to-indigo-600', delta: '-0.9%', up: false },
                ].map((k, i) => (
                    <div key={k.l} {...fd(i * 0.07)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 cursor-default">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.from, k.to)}>{k.icon}</div>
                            <span className={cn('text-[10px] font-bold flex items-center gap-0.5 px-1.5 py-0.5 rounded-full', k.up ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' : 'bg-red-50 text-red-600 dark:bg-red-900/20')}>
                                {k.up ? <TrendingUp size={9} /> : <TrendingDown size={9} />} {k.delta}
                            </span>
                        </div>
                        <p className="text-xl font-black text-slate-800 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* ── Liquidity Ratio Gauges ── */}
            <div {...fd(0.15)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex items-center justify-between mb-5">
                    <div>
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white flex items-center gap-2"><Shield size={14} className="text-cyan-500" /> Regulatory Liquidity Ratios</h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">Live as of {lastRefresh} · RBI-mandated thresholds</p>
                    </div>
                    <span className="text-[10px] px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 font-bold border border-emerald-100 dark:border-emerald-900/30">All Compliant ✓</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {LIQUIDITY_RATIOS.map((r, i) => (
                        <div key={r.label}
                            className="flex flex-col items-center p-4 rounded-2xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                            <Gauge value={r.value} max={r.value * 1.3} color={r.color} label={r.label} unit={r.unit} />
                            <p className="text-[9px] text-slate-400 text-center mt-2 leading-relaxed">{r.desc}</p>
                            <div className="mt-2 flex items-center gap-1">
                                <span className="text-[9px] text-slate-400">Min:</span>
                                <span className="text-[9px] font-bold text-slate-600 dark:text-slate-400">{r.threshold}{r.unit}</span>
                                <CheckCircle2 size={9} className="text-emerald-500 ml-1" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Charts Row ── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Intraday Flow */}
                <div {...fd(0.18)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white flex items-center gap-2"><Activity size={13} className="text-cyan-500" /> Intraday Cash Flow</h3>
                            <p className="text-[11px] text-slate-400">Today's inflow vs. outflow vs. net position (₹Cr)</p>
                        </div>
                        <div className="flex items-center gap-3 text-[10px]">
                            {[['Inflow', '#10b981'], ['Outflow', '#ef4444'], ['Net', '#0ea5e9']].map(([l, c]) => (
                                <span key={l} className="flex items-center gap-1"><span className="w-2 h-2 rounded-full" style={{ background: c as string }} />{l}</span>
                            ))}
                        </div>
                    </div>
                    <div className="h-[195px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={INTRADAY_FLOW} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gIn" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="t" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Area isAnimationActive={false} dataKey="inflow" name="Inflow" fill="url(#gIn)" stroke="#10b981" strokeWidth={2} dot={false} />
                                <Bar isAnimationActive={false} dataKey="outflow" name="Outflow" fill="#ef4444" opacity={0.7} radius={[4, 4, 0, 0]} barSize={14} />
                                <Line isAnimationActive={false} dataKey="net" name="Net" stroke="#0ea5e9" strokeWidth={2} dot={false} strokeDasharray="5 3" />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Currency Split + 7D Position */}
                <div className="flex flex-col gap-4">
                    <div {...fd(0.2)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 flex-1">
                        <h3 className="text-xs font-semibold text-slate-800 dark:text-white mb-3">Currency Distribution</h3>
                        <div className="flex items-center gap-3">
                            <div className="h-[90px] w-[90px] flex-shrink-0">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie isAnimationActive={false} data={CURRENCY_SPLIT} cx="50%" cy="50%" innerRadius={24} outerRadius={42} paddingAngle={3} dataKey="value">
                                            {CURRENCY_SPLIT.map((e, i) => <Cell key={i} fill={e.color} />)}
                                        </Pie>
                                        <Tooltip formatter={(v: any) => [`${v}%`, '']} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="flex-1 space-y-1">
                                {CURRENCY_SPLIT.map(c => (
                                    <div key={c.name} className="flex items-center gap-1.5">
                                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: c.color }} />
                                        <span className="text-[10px] text-slate-500 flex-1">{c.name}</span>
                                        <div className="h-1.5 rounded-full flex-1 bg-slate-100 dark:bg-neutral-800 overflow-hidden">
                                            <div className="h-full rounded-full" style={{  background: c.color  }} />
                                        </div>
                                        <span className="text-[10px] font-bold" style={{ color: c.color }}>{c.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 flex-1">
                        <h3 className="text-xs font-semibold text-slate-800 dark:text-white mb-2">7-Day Cash Position</h3>
                        <div className="h-[100px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={CASH_POSITION_7D} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="gPos" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.25} />
                                            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="d" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <Tooltip formatter={(v: any) => [`₹${v}Cr`, '']} />
                                    <Area isAnimationActive={false} dataKey="required" name="Min Required" stroke="#f59e0b" strokeWidth={1.5} fill="none" dot={false} strokeDasharray="4 2" />
                                    <Area isAnimationActive={false} dataKey="position" name="Position" stroke="#0ea5e9" strokeWidth={2} fill="url(#gPos)" dot={false} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Tabs ── */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-wrap gap-1 p-2 border-b border-slate-100 dark:border-neutral-800">
                    {(['Overview', 'Positions', 'Obligations', 'Alerts'] as const).map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={cn('px-3 py-2 rounded-xl text-xs font-semibold transition-all', tab === t ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-500 hover:text-cyan-600 hover:bg-cyan-50 dark:hover:bg-cyan-900/10')}>
                            {t}{t === 'Alerts' && <span className="ml-1 text-[9px] bg-red-100 dark:bg-red-900/20 text-red-600 px-1.5 rounded-full">{ALERTS_DATA.filter(a => a.sev === 'High' || a.sev === 'Medium').length}</span>}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <div key={tab} className="p-5">

                        {/* ── OVERVIEW TAB ── */}
                        {tab === 'Overview' && (
                            <div className="space-y-4">
                                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Today's Liquidity Summary</h3>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {[
                                        { l: 'Opening Balance', v: '₹298.4Cr', icon: '🟦', sub: 'As of MarketOpen' },
                                        { l: 'Gross Inflows', v: `₹${todayInflow}Cr`, icon: '🟢', sub: 'RTGS + NEFT + Internal' },
                                        { l: 'Gross Outflows', v: `₹${todayOutflow}Cr`, icon: '🔴', sub: 'Settlements + Payroll' },
                                        { l: 'CRR Buffer', v: '₹5.2Cr excess', icon: '🛡️', sub: 'Above RBI minimum' },
                                        { l: 'Overnight Deployed', v: '₹31.7Cr', icon: '🌙', sub: 'Sweep + CBLo' },
                                        { l: 'Projected EOD', v: '₹302.1Cr', icon: '📊', sub: 'Based on pending flows' },
                                    ].map(item => (
                                        <div key={item.l} className="p-3.5 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-sm">{item.icon}</span>
                                                <p className="text-[10px] text-slate-400">{item.l}</p>
                                            </div>
                                            <p className="text-sm font-black text-slate-800 dark:text-white">{item.v}</p>
                                            <p className="text-[10px] text-slate-400 mt-0.5">{item.sub}</p>
                                        </div>
                                    ))}
                                </div>

                                {/* Standing orders summary */}
                                <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/10 dark:to-blue-900/10 border border-cyan-100 dark:border-cyan-900/30">
                                    <p className="text-xs font-bold text-cyan-700 dark:text-cyan-400 mb-3 flex items-center gap-1.5"><CalendarCheck size={13} /> Standing Instructions Today</p>
                                    <div className="grid sm:grid-cols-3 gap-2">
                                        {[
                                            { l: 'Overnight Sweep', v: '₹31.7Cr', dir: 'out', status: 'Executed' },
                                            { l: 'SLR Top-up', v: '₹12.0Cr', dir: 'in', status: 'Pending' },
                                            { l: 'CBLo Repo', v: '₹25.0Cr', dir: 'out', status: 'Scheduled' },
                                        ].map(si => (
                                            <div key={si.l} className="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                                <div>
                                                    <p className="text-[10px] font-semibold text-slate-700 dark:text-slate-300">{si.l}</p>
                                                    <p className="text-xs font-black text-cyan-600">{si.v}</p>
                                                </div>
                                                <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded-full',
                                                    si.status === 'Executed' ? 'bg-emerald-100 text-emerald-700' : si.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-sky-100 text-sky-700')}>
                                                    {si.status}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ── POSITIONS TAB ── */}
                        {tab === 'Positions' && (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Account Pool — Cash Positions</h3>
                                        <p className="text-[11px] text-slate-400">{filteredAccounts.length} accounts · Real-time balances</p>
                                    </div>
                                    <div className="relative">
                                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Account / type..."
                                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 w-44" />
                                    </div>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left min-w-[700px]">
                                        <thead>
                                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                                {['Account', 'Bank / Counterparty', 'Type', 'Currency', 'Balance', '24h Δ', 'Status'].map(h => (
                                                    <th key={h} className="text-[10px] font-medium text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap">{h}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredAccounts.map((a, i) => (
                                                <tr key={a.id}
                                                    className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-cyan-50/20 dark:hover:bg-cyan-900/5 transition-colors">
                                                    <td className="py-3.5 pl-4 pr-2">
                                                        <p className="text-xs font-bold text-slate-800 dark:text-white">{a.name}</p>
                                                        <p className="text-[9px] font-mono text-slate-400">{a.id}</p>
                                                    </td>
                                                    <td className="py-3.5 pl-4 pr-2"><span className="text-xs text-slate-600 dark:text-slate-400">{a.bank}</span></td>
                                                    <td className="py-3.5 pl-4 pr-2">
                                                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-400">{a.type}</span>
                                                    </td>
                                                    <td className="py-3.5 pl-4 pr-2"><span className="text-xs font-bold text-slate-700 dark:text-slate-300">{a.currency}</span></td>
                                                    <td className="py-3.5 pl-4 pr-2">
                                                        <span className="text-xs font-black text-slate-800 dark:text-white">{fmtCr(a.balance)}</span>
                                                    </td>
                                                    <td className="py-3.5 pl-4 pr-2">
                                                        <span className={cn('text-[10px] font-bold flex items-center gap-0.5', a.change > 0 ? 'text-emerald-600' : a.change < 0 ? 'text-red-600' : 'text-slate-400')}>
                                                            {a.change > 0 ? <TrendingUp size={9} /> : a.change < 0 ? <TrendingDown size={9} /> : null}
                                                            {a.change === 0 ? 'Flat' : `${a.change > 0 ? '+' : ''}${a.change}%`}
                                                        </span>
                                                    </td>
                                                    <td className="py-3.5 pl-4 pr-4">
                                                        <span className={cn('text-[9px] font-bold px-2 py-0.5 rounded-full',
                                                            a.status === 'Active' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' :
                                                                a.status === 'Sweeping' ? 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400' :
                                                                    'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400')}>
                                                            {a.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                {/* Pool total */}
                                <div className="flex justify-between items-center px-4 py-3 rounded-xl bg-cyan-50 dark:bg-cyan-900/10 border border-cyan-100 dark:border-cyan-900/30 text-xs">
                                    <span className="text-slate-500 font-medium">Total Pooled (INR equivalent)</span>
                                    <span className="font-black text-cyan-700 dark:text-cyan-400 text-sm">{fmtCr(ACCOUNT_POOL.reduce((s, a) => s + a.balance, 0))}</span>
                                </div>
                            </div>
                        )}

                        {/* ── OBLIGATIONS TAB ── */}
                        {tab === 'Obligations' && (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Today's Payment Obligations</h3>
                                        <p className="text-[11px] text-slate-400">Scheduled outflows requiring liquidity</p>
                                    </div>
                                    <span className="text-xs font-black text-red-600 bg-red-50 dark:bg-red-900/10 px-3 py-1.5 rounded-xl border border-red-100 dark:border-red-900/30">
                                        Total: {fmtCr(PAYMENT_OBLIGATIONS.reduce((s, o) => s + o.amount, 0))}
                                    </span>
                                </div>
                                <div className="space-y-2">
                                    {PAYMENT_OBLIGATIONS.map((o, i) => (
                                        <div key={i}
                                            className={cn('flex items-center gap-4 p-4 rounded-xl border transition-all',
                                                o.priority === 'High' ? 'bg-red-50/30 dark:bg-red-900/5 border-red-100 dark:border-red-900/30' :
                                                    o.priority === 'Medium' ? 'bg-amber-50/30 dark:bg-amber-900/5 border-amber-100 dark:border-amber-900/30' :
                                                        'bg-slate-50 dark:bg-neutral-800/40 border-slate-100 dark:border-neutral-800')}>
                                            <div className="flex flex-col items-center w-14 flex-shrink-0">
                                                <span className="text-sm font-black text-slate-700 dark:text-slate-200">{o.time}</span>
                                                <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded-full mt-1',
                                                    o.priority === 'High' ? 'bg-red-100 text-red-700' : o.priority === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-600')}>
                                                    {o.priority}
                                                </span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{o.desc}</p>
                                            </div>
                                            <div className="text-right flex-shrink-0">
                                                <p className="text-sm font-black text-slate-800 dark:text-white">{fmtCr(o.amount)}</p>
                                                <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded-full',
                                                    o.status === 'Ready' ? 'bg-emerald-100 text-emerald-700' :
                                                        o.status === 'Pending' ? 'bg-red-100 text-red-700' : 'bg-sky-100 text-sky-700')}>
                                                    {o.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                {/* Sufficiency check */}
                                <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/10 dark:to-teal-900/10 border border-emerald-100 dark:border-emerald-900/30 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <CheckCircle2 size={16} className="text-emerald-600" />
                                        <div>
                                            <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">Sufficient Liquidity</p>
                                            <p className="text-[10px] text-emerald-600 dark:text-emerald-500">Projected EOD buffer: ₹83.2Cr after all obligations</p>
                                        </div>
                                    </div>
                                    <span className="text-sm font-black text-emerald-600">+₹83.2Cr</span>
                                </div>
                            </div>
                        )}

                        {/* ── ALERTS TAB ── */}
                        {tab === 'Alerts' && (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Liquidity Alerts — Today</h3>
                                    <button className="flex items-center gap-1.5 text-xs text-cyan-600 font-semibold hover:underline"><Bell size={12} /> Configure Thresholds</button>
                                </div>
                                <div className="space-y-3">
                                    {ALERTS_DATA.map((a, i) => (
                                        <div key={i}
                                            className={cn('flex items-start gap-3 p-4 rounded-xl border',
                                                a.sev === 'High' ? 'bg-red-50 border-red-100 dark:bg-red-900/10 dark:border-red-900/30' :
                                                    a.sev === 'Medium' ? 'bg-amber-50 border-amber-100 dark:bg-amber-900/10 dark:border-amber-900/30' :
                                                        'bg-emerald-50/50 border-emerald-100 dark:bg-emerald-900/10 dark:border-emerald-900/20')}>
                                            <div className={cn('w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0',
                                                a.sev === 'High' ? 'bg-red-100 dark:bg-red-900/30' : a.sev === 'Medium' ? 'bg-amber-100 dark:bg-amber-900/30' : 'bg-emerald-100 dark:bg-emerald-900/30')}>
                                                {a.sev === 'High' ? <AlertCircle size={14} className="text-red-600" /> : a.sev === 'Medium' ? <AlertCircle size={14} className="text-amber-600" /> : <CheckCircle2 size={14} className="text-emerald-600" />}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between">
                                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{a.type}</p>
                                                    <span className="text-[10px] text-slate-400">{a.time}</span>
                                                </div>
                                                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">{a.msg}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 flex items-center gap-2 text-[11px] text-slate-500">
                                    <Bell size={12} className="text-cyan-500" />
                                    Alert thresholds configured: USD Nostro &lt; $50M · CRR buffer &lt; ₹2Cr · Intraday net &lt; −₹50Cr
                                </div>
                            </div>
                        )}

                    </div>
                </AnimatePresence>
            </div>
        </div>
    );
}
