import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, ChevronRight, Download, Building2, Users, Landmark, CreditCard,
    Activity, CheckCircle2, AlertTriangle, Info, Shield, MapPin, Phone,
    Mail, TrendingUp, BarChart3, FileText, Clock, RefreshCw
} from 'lucide-react';
import {
    BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, AreaChart, Area, RadarChart,
    Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';

export interface BranchRecord {
    id: string; name: string; city: string; region: string;
    grade: string; manager: string; staff: number;
    deposits: number; loans: number; revenue: number;
    npa: number; collection: number; customers: number;
    txnCount: number; established: string;
}

interface Props { branch: BranchRecord; onBack: () => void; }
type TabKey = 'overview' | 'performance' | 'operations' | 'compliance';

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });
const fmtCr = (n: number) => `₹${n.toFixed(0)}Cr`;
const inputCls = 'w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40';

const REGION_COLORS: Record<string, string> = {
    North: '#f59e0b', South: '#059669', East: '#7c3aed', West: '#1d4ed8', Central: '#ef4444',
};
const GRADE_CFG: Record<string, { bg: string; text: string }> = {
    Platinum: { bg: 'bg-sky-50 dark:bg-sky-900/20', text: 'text-sky-700 dark:text-sky-400' },
    Gold: { bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-700 dark:text-amber-400' },
    Silver: { bg: 'bg-slate-100 dark:bg-neutral-800', text: 'text-slate-600 dark:text-slate-400' },
    Bronze: { bg: 'bg-orange-50 dark:bg-orange-900/20', text: 'text-orange-700 dark:text-orange-400' },
};

const MONTHLY_PERF = [
    { m: 'Sep', deposits: 0, loans: 0, revenue: 0, collection: 0 },
    { m: 'Oct', deposits: 0, loans: 0, revenue: 0, collection: 0 },
    { m: 'Nov', deposits: 0, loans: 0, revenue: 0, collection: 0 },
    { m: 'Dec', deposits: 0, loans: 0, revenue: 0, collection: 0 },
    { m: 'Jan', deposits: 0, loans: 0, revenue: 0, collection: 0 },
    { m: 'Feb', deposits: 0, loans: 0, revenue: 0, collection: 0 },
];

const RADAR_METRICS = [
    { metric: 'Deposits', score: 0 }, { metric: 'Loans', score: 0 },
    { metric: 'Collection', score: 0 }, { metric: 'Revenue', score: 0 },
    { metric: 'NPA Perf', score: 0 }, { metric: 'Customers', score: 0 },
];

function buildChartData(branch: BranchRecord) {
    const base = branch.revenue;
    return MONTHLY_PERF.map((m, i) => ({
        m: m.m,
        deposits: Math.round(branch.deposits * (0.82 + i * 0.04)),
        loans: Math.round(branch.loans * (0.84 + i * 0.035)),
        revenue: Math.round(base * (0.84 + i * 0.034)),
        collection: parseFloat((branch.collection - 2.4 + i * 0.48).toFixed(1)),
    }));
}

function buildRadar(branch: BranchRecord) {
    return [
        { metric: 'Deposits', score: Math.round((branch.deposits / 8420) * 100) },
        { metric: 'Loans', score: Math.round((branch.loans / 6840) * 100) },
        { metric: 'Collection', score: Math.round(branch.collection) },
        { metric: 'Revenue', score: Math.round((branch.revenue / 284) * 100) },
        { metric: 'NPA Perf', score: Math.max(0, Math.round(100 - branch.npa * 12)) },
        { metric: 'Customers', score: Math.round((branch.customers / 12480) * 100) },
    ];
}

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex gap-1.5 items-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke ?? '#888' }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

export default function BranchDetailView({ branch, onBack }: Props) {
    const [tab, setTab] = useState<TabKey>('overview');
    const [showAction, setShowAction] = useState<'audit' | 'target' | null>(null);
    const [submitted, setSubmitted] = useState(false);
    const [auditType, setAuditType] = useState('Routine Audit');
    const [targetDeposit, setTargetDeposit] = useState('');
    const [targetLoan, setTargetLoan] = useState('');
    const [targetRevenue, setTargetRevenue] = useState('');
    const [quarter, setQuarter] = useState('Q1 FY 2025-26');

    const color = REGION_COLORS[branch.region] ?? '#1d4ed8';
    const grade = GRADE_CFG[branch.grade] ?? GRADE_CFG.Silver;
    const chartData = buildChartData(branch);
    const radarData = buildRadar(branch);

    const tabs: { key: TabKey; label: string }[] = [
        { key: 'overview', label: 'Overview' },
        { key: 'performance', label: 'Performance' },
        { key: 'operations', label: 'Staff & Operations' },
        { key: 'compliance', label: 'Compliance & Alerts' },
    ];

    return (
        <div className="space-y-6 pb-12">
            {/* ── Header ── */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <button onClick={onBack} className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-300 shadow-sm transition-all">
                        <ArrowLeft size={16} />
                    </button>
                    <div>
                        <div className="flex items-center gap-2 text-xs text-slate-400 mb-0.5">
                            <span className="hover:text-blue-600 cursor-pointer" onClick={onBack}>Branch-wise Reports</span>
                            <ChevronRight size={11} />
                            <span className="font-semibold text-slate-700 dark:text-slate-300">Branch Detail</span>
                        </div>
                        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md" style={{ background: color }}>
                                <Building2 size={14} />
                            </div>
                            {branch.name}
                        </h1>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded-full', grade.bg, grade.text)}>{branch.grade}</span>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full text-white" style={{ background: color }}>{branch.region}</span>
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 shadow-sm transition-all">
                        <Download size={13} /> Export
                    </button>
                </div>
            </motion.div>

            {/* ── Hero Banner ── */}
            <motion.div {...fd(0.05)} className="relative rounded-2xl overflow-hidden shadow-xl" style={{ background: `linear-gradient(135deg, ${color}, ${color}cc)`, minHeight: 148 }}>
                <div className="absolute inset-0 opacity-10">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="absolute rounded-full border border-white" style={{ width: 80 + i * 90, height: 80 + i * 90, bottom: -40, right: -40 + i * 10, opacity: 0.5 }} />
                    ))}
                </div>
                <div className="relative p-6 grid sm:grid-cols-4 gap-4">
                    <div className="sm:col-span-2">
                        <p className="text-white/70 text-xs mb-1">{branch.region} Region · Est. {branch.established}</p>
                        <p className="text-white font-black text-2xl mb-1">{branch.name}</p>
                        <p className="text-white/80 text-sm font-semibold flex items-center gap-1.5"><MapPin size={12} />{branch.city}</p>
                        <p className="text-white/70 text-xs mt-2">Manager: <span className="font-semibold text-white">{branch.manager}</span></p>
                    </div>
                    {[
                        { l: 'Total Deposits', v: fmtCr(branch.deposits) },
                        { l: 'Total Revenue', v: fmtCr(branch.revenue) },
                        { l: 'Active Customers', v: branch.customers.toLocaleString('en-IN') },
                    ].map(k => (
                        <div key={k.l} className="text-right">
                            <p className="text-white/70 text-xs">{k.l}</p>
                            <p className="text-white font-black text-xl">{k.v}</p>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* ── KPI Strip ── */}
            <motion.div {...fd(0.08)} className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                {[
                    { l: 'Deposits', v: fmtCr(branch.deposits), c: 'text-blue-600' },
                    { l: 'Loans', v: fmtCr(branch.loans), c: 'text-emerald-600' },
                    { l: 'Revenue', v: fmtCr(branch.revenue), c: 'text-slate-800 dark:text-white' },
                    { l: 'Collection %', v: `${branch.collection}%`, c: branch.collection >= 95 ? 'text-emerald-600' : branch.collection >= 92 ? 'text-amber-600' : 'text-rose-600' },
                    { l: 'NPA %', v: `${branch.npa}%`, c: branch.npa <= 2 ? 'text-emerald-600' : branch.npa <= 3 ? 'text-amber-600' : 'text-rose-600' },
                    { l: 'Staff', v: branch.staff.toString(), c: 'text-slate-800 dark:text-white' },
                ].map(k => (
                    <div key={k.l} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <p className="text-[10px] text-slate-400 mb-0.5 uppercase tracking-wide">{k.l}</p>
                        <p className={cn('text-lg font-black', k.c)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* ── Tabs ── */}
            <motion.div {...fd(0.1)} className="flex gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-2xl w-fit overflow-x-auto">
                {tabs.map(t => (
                    <button key={t.key} onClick={() => { setTab(t.key); setShowAction(null); setSubmitted(false); }}
                        className={cn('px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all',
                            tab === t.key ? 'bg-white dark:bg-neutral-900 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
                        {t.label}
                    </button>
                ))}
            </motion.div>

            {/* ── OVERVIEW TAB ── */}
            {tab === 'overview' && (
                <motion.div {...fd(0.12)} className="space-y-5">
                    {/* Action cards */}
                    <div>
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Branch Management Actions</p>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {[
                                { key: 'audit' as const, label: 'Schedule Audit', icon: <Shield size={18} />, c: 'blue', desc: 'Initiate a routine, surprise, or RBI-directed audit for this branch.' },
                                { key: 'target' as const, label: 'Set Q-Targets', icon: <TrendingUp size={18} />, c: 'emerald', desc: 'Define quarterly targets for deposits, loans, and revenue for this branch.' },
                            ].map(a => (
                                <button key={a.key} onClick={() => { setShowAction(a.key); setSubmitted(false); }}
                                    className={cn('flex flex-col items-start gap-2 p-4 rounded-2xl border-2 text-left transition-all hover:shadow-md',
                                        showAction === a.key ? `border-${a.c}-400 bg-${a.c}-50 dark:bg-${a.c}-900/10` : 'border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 hover:border-slate-200')}>
                                    <div className="flex items-center gap-2.5">
                                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center bg-${a.c}-50 dark:bg-${a.c}-900/20`}>
                                            <span className={`text-${a.c}-600`}>{a.icon}</span>
                                        </div>
                                        <span className="text-sm font-bold text-slate-800 dark:text-white">{a.label}</span>
                                    </div>
                                    <p className="text-xs text-slate-500">{a.desc}</p>
                                </button>
                            ))}
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {showAction && !submitted && (
                            <motion.div key={showAction} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                                {showAction === 'audit' && (
                                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center"><Shield size={18} className="text-blue-600" /></div>
                                            <div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Schedule Branch Audit</h3><p className="text-xs text-slate-400">{branch.name} · {branch.city}</p></div>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Audit Type</label>
                                                <select className={inputCls} value={auditType} onChange={e => setAuditType(e.target.value)}>
                                                    {['Routine Audit', 'Surprise Audit', 'RBI-Directed Audit', 'Internal Audit', 'Concurrent Audit', 'Revenue Audit'].map(r => <option key={r}>{r}</option>)}
                                                </select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Scheduled Date</label>
                                                <input type="date" required className={inputCls} /></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Auditor Team</label>
                                                <select className={inputCls}>
                                                    {['Internal Audit Team A', 'Internal Audit Team B', 'External Auditor — Deloitte', 'RBI Inspection Team', 'Concurrent Auditor'].map(r => <option key={r}>{r}</option>)}
                                                </select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Duration</label>
                                                <select className={inputCls}>
                                                    {['1 Day', '2-3 Days', '1 Week', '2 Weeks', '1 Month'].map(r => <option key={r}>{r}</option>)}
                                                </select></div>
                                        </div>
                                        <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Scope Notes</label>
                                            <textarea rows={2} className={inputCls + ' resize-none'} placeholder="Areas to focus on — credit, ops, compliance..." /></div>
                                        <div className="flex justify-end gap-3">
                                            <button type="button" onClick={() => setShowAction(null)} className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                                            <button type="submit" className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all"><Shield size={13} />Schedule Audit</button>
                                        </div>
                                    </form>
                                )}
                                {showAction === 'target' && (
                                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center"><TrendingUp size={18} className="text-emerald-600" /></div>
                                            <div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Set Quarterly Targets</h3><p className="text-xs text-slate-400">{branch.name} · Current: ₹{branch.revenue}Cr revenue</p></div>
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Quarter</label>
                                            <div className="flex flex-wrap gap-2">
                                                {['Q1 FY 2025-26', 'Q2 FY 2025-26', 'Q3 FY 2025-26', 'Q4 FY 2025-26'].map(q => (
                                                    <button key={q} type="button" onClick={() => setQuarter(q)}
                                                        className={cn('px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all', quarter === q ? 'text-white border-transparent bg-emerald-600' : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}>
                                                        {q}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="grid sm:grid-cols-3 gap-4">
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Deposit Target (₹Cr)</label>
                                                <input className={inputCls} value={targetDeposit} onChange={e => setTargetDeposit(e.target.value)} required placeholder={`e.g. ${Math.round(branch.deposits * 1.1)}`} /></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Loan Target (₹Cr)</label>
                                                <input className={inputCls} value={targetLoan} onChange={e => setTargetLoan(e.target.value)} required placeholder={`e.g. ${Math.round(branch.loans * 1.08)}`} /></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Revenue Target (₹Cr)</label>
                                                <input className={inputCls} value={targetRevenue} onChange={e => setTargetRevenue(e.target.value)} required placeholder={`e.g. ${Math.round(branch.revenue * 1.12)}`} /></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Collection Target (%)</label>
                                                <input className={inputCls} placeholder="e.g. 96" /></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">NPA Target (%)</label>
                                                <input className={inputCls} placeholder={`e.g. ${Math.max(1.0, branch.npa - 0.5)}`} /></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">New Customers Target</label>
                                                <input className={inputCls} placeholder="e.g. 500" /></div>
                                        </div>
                                        <div className="flex justify-end gap-3">
                                            <button type="button" onClick={() => setShowAction(null)} className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                                            <button type="submit" className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all"><TrendingUp size={13} />Save Targets</button>
                                        </div>
                                    </form>
                                )}
                            </motion.div>
                        )}
                        {submitted && (
                            <motion.div key="ok" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                                className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-10 flex flex-col items-center gap-4 text-center">
                                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center"><CheckCircle2 size={28} className="text-emerald-600" /></div>
                                <div>
                                    <h3 className="text-base font-black text-slate-900 dark:text-white">Submitted Successfully</h3>
                                    <p className="text-sm text-slate-500 mt-1">{showAction === 'audit' ? 'Audit has been scheduled' : 'Quarterly targets have been saved'} for {branch.name}.</p>
                                    <p className="text-xs text-slate-400 mt-1 font-mono">Ref: BRN-{Date.now().toString().slice(-8)}</p>
                                </div>
                                <button onClick={() => { setSubmitted(false); setShowAction(null); }}
                                    className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl text-white transition-all" style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                                    Back to Overview
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Info Grid */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Branch Information</p>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {[
                                { l: 'Branch Name', v: branch.name }, { l: 'City', v: branch.city },
                                { l: 'Region', v: branch.region }, { l: 'Grade', v: branch.grade },
                                { l: 'Branch Manager', v: branch.manager }, { l: 'Staff Count', v: branch.staff.toString() },
                                { l: 'Established', v: branch.established }, { l: 'Customers', v: branch.customers.toLocaleString('en-IN') },
                                { l: 'Total Deposits', v: fmtCr(branch.deposits) }, { l: 'Loan Book', v: fmtCr(branch.loans) },
                                { l: 'Monthly Revenue', v: fmtCr(branch.revenue) }, { l: 'NPA Ratio', v: `${branch.npa}%` },
                            ].map(r => (
                                <div key={r.l} className="flex flex-col gap-0.5 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <span className="text-[10px] text-slate-400 uppercase tracking-wide">{r.l}</span>
                                    <span className="font-bold text-slate-800 dark:text-white text-xs">{r.v}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ── PERFORMANCE TAB ── */}
            {tab === 'performance' && (
                <motion.div {...fd(0.1)} className="space-y-5">
                    {/* Revenue trend */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Revenue Trend (₹Cr) — Sep–Feb 2025</p>
                        <p className="text-[11px] text-slate-400 mb-4">Monthly performance trajectory</p>
                        <div className="h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={color} stopOpacity={0.2} />
                                            <stop offset="95%" stopColor={color} stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                    <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <Tooltip content={<ChartTip />} />
                                    <Area isAnimationActive dataKey="revenue" name="Revenue ₹Cr" stroke={color} strokeWidth={2.5} fill="url(#gRev)" dot={{ fill: color, r: 3 }} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    {/* Deposits vs Loans */}
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Deposits vs Loans Trend</p>
                            <p className="text-[11px] text-slate-400 mb-4">₹Cr comparison — Sep–Feb 2025</p>
                            <div className="h-[170px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={chartData} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <Tooltip content={<ChartTip />} />
                                        <Bar isAnimationActive dataKey="deposits" name="Deposits" fill="#1d4ed8" radius={[4, 4, 0, 0]} barSize={14} />
                                        <Bar isAnimationActive dataKey="loans" name="Loans" fill="#059669" radius={[4, 4, 0, 0]} barSize={14} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        {/* Collection trend */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Collection Efficiency %</p>
                            <p className="text-[11px] text-slate-400 mb-4">Monthly recovery — Sep–Feb 2025</p>
                            <div className="h-[170px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={chartData} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis domain={[85, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} unit="%" />
                                        <Tooltip content={<ChartTip />} />
                                        <Line isAnimationActive dataKey="collection" name="Collection %" stroke="#f59e0b" strokeWidth={2.5} dot={{ fill: '#f59e0b', r: 3 }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                    {/* Radar */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Branch Performance Radar</p>
                        <p className="text-[11px] text-slate-400 mb-4">6-metric index score vs best branch (score out of 100)</p>
                        <div className="h-[240px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart data={radarData}>
                                    <PolarGrid stroke="rgba(0,0,0,0.06)" />
                                    <PolarAngleAxis dataKey="metric" tick={{ fontSize: 9, fill: '#94a3b8' }} />
                                    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 8, fill: '#94a3b8' }} />
                                    <Radar name={branch.name} dataKey="score" stroke={color} fill={color} fillOpacity={0.18} strokeWidth={2.5} />
                                    <Tooltip />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ── OPERATIONS TAB ── */}
            {tab === 'operations' && (
                <motion.div {...fd(0.1)} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Staff Overview</p>
                            <div className="space-y-3">
                                {[
                                    { role: 'Branch Manager', count: 1, icon: '👔' },
                                    { role: 'Assistant Managers', count: Math.min(3, Math.floor(branch.staff * 0.06)), icon: '🧑‍💼' },
                                    { role: 'Loan Officers', count: Math.floor(branch.staff * 0.18), icon: '📋' },
                                    { role: 'Teller / Cashier', count: Math.floor(branch.staff * 0.22), icon: '💰' },
                                    { role: 'Customer Relations', count: Math.floor(branch.staff * 0.14), icon: '🤝' },
                                    { role: 'Back Office / Ops', count: Math.floor(branch.staff * 0.28), icon: '🖥️' },
                                    { role: 'Security / Support', count: Math.floor(branch.staff * 0.12), icon: '🛡️' },
                                ].map(s => (
                                    <div key={s.role} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                        <div className="flex items-center gap-2.5">
                                            <span className="text-base">{s.icon}</span>
                                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{s.role}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-16 h-1.5 bg-slate-100 dark:bg-neutral-700 rounded-full overflow-hidden">
                                                <div className="h-full rounded-full" style={{ width: `${(s.count / branch.staff) * 100}%`, background: color }} />
                                            </div>
                                            <span className="text-xs font-black text-slate-700 dark:text-slate-300 w-4 text-right">{s.count}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Operational Metrics</p>
                            <div className="space-y-3">
                                {[
                                    { l: 'Total Customers', v: branch.customers.toLocaleString('en-IN'), sub: 'Active accounts', c: 'text-blue-600' },
                                    { l: 'Monthly Transactions', v: branch.txnCount.toLocaleString('en-IN'), sub: 'All channels combined', c: 'text-slate-800 dark:text-white' },
                                    { l: 'Avg Revenue / Staff', v: `₹${(branch.revenue / branch.staff).toFixed(1)}Cr`, sub: 'Staff productivity index', c: 'text-emerald-600' },
                                    { l: 'Deposit / Loan Ratio', v: `${(branch.deposits / branch.loans).toFixed(2)}x`, sub: 'Healthy >1.2x', c: (branch.deposits / branch.loans) >= 1.2 ? 'text-emerald-600' : 'text-rose-600' },
                                    { l: 'Revenue / Customer', v: `₹${((branch.revenue * 10000000) / branch.customers).toFixed(0)}`, sub: 'Annual per customer', c: 'text-amber-600' },
                                    { l: 'Branch Grade', v: branch.grade, sub: `${branch.region} region ranking`, c: GRADE_CFG[branch.grade]?.text.split(' ')[0] ?? 'text-slate-600' },
                                ].map(m => (
                                    <div key={m.l} className="flex justify-between items-start p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                        <div><p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{m.l}</p><p className="text-[10px] text-slate-400">{m.sub}</p></div>
                                        <span className={cn('text-sm font-black', m.c)}>{m.v}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ── COMPLIANCE TAB ── */}
            {tab === 'compliance' && (
                <motion.div {...fd(0.1)} className="space-y-5">
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className={cn('w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0', branch.npa <= 2 ? 'bg-emerald-100' : 'bg-amber-100')}>
                                <Shield size={22} className={branch.npa <= 2 ? 'text-emerald-600' : 'text-amber-600'} />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-slate-800 dark:text-white">Compliance Status — {branch.name}</h3>
                                <p className="text-xs text-slate-400">RBI & Internal compliance indicators as of Mar 2025</p>
                            </div>
                        </div>
                        <div className="space-y-3">
                            {[
                                { msg: `Gross NPA: ${branch.npa}% — ${branch.npa <= 2 ? 'Within RBI threshold (5%)' : branch.npa <= 3 ? 'Monitor closely — approaching yellow zone' : 'Elevated — remediation plan required'}`, type: branch.npa <= 2 ? 'ok' : branch.npa <= 3 ? 'warn' : 'crit' },
                                { msg: `Collection efficiency: ${branch.collection}% — ${branch.collection >= 95 ? 'Exceeds 95% target' : 'Below target — improvement plan active'}`, type: branch.collection >= 95 ? 'ok' : 'warn' },
                                { msg: 'KYC compliance: 98.4% of accounts fully KYC-compliant — within RBI mandate', type: 'ok' },
                                { msg: 'AML monitoring: No suspicious transactions flagged unresolved this quarter', type: 'ok' },
                                { msg: `Last audit: ${branch.grade === 'Platinum' ? 'Satisfactory — No major findings (Jan 2025)' : branch.grade === 'Gold' ? 'Satisfactory with minor observations (Dec 2024)' : 'Moderate findings — under review (Nov 2024)'}`, type: branch.grade === 'Platinum' ? 'ok' : 'info' },
                                { msg: 'CERSAI registration: All collateral registered — no defaults', type: 'ok' },
                                { msg: 'Branch insurance renewal due: Mar 31, 2025 — action pending', type: 'warn' },
                            ].map((a, i) => (
                                <div key={i} className={cn('flex items-start gap-3 p-3 rounded-xl',
                                    a.type === 'crit' ? 'bg-rose-50 border border-rose-200' :
                                        a.type === 'warn' ? 'bg-amber-50 border border-amber-100' :
                                            a.type === 'ok' ? 'bg-emerald-50 border border-emerald-100' : 'bg-sky-50 border border-sky-100')}>
                                    {a.type === 'crit' ? <AlertTriangle size={14} className="text-rose-600 flex-shrink-0 mt-0.5" />
                                        : a.type === 'warn' ? <AlertTriangle size={14} className="text-amber-600 flex-shrink-0 mt-0.5" />
                                            : a.type === 'ok' ? <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                                                : <Info size={14} className="text-sky-600 flex-shrink-0 mt-0.5" />}
                                    <p className="text-xs text-slate-600 dark:text-slate-400">{a.msg}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Audit History</p>
                        <div className="space-y-2">
                            {[
                                { date: 'Jan 2025', type: 'Routine Audit', auditor: 'Internal Audit Team A', result: 'Satisfactory', grade: 'ok' },
                                { date: 'Jul 2024', type: 'Concurrent Audit', auditor: 'M/s K.P. & Associates', result: 'Minor observations', grade: 'warn' },
                                { date: 'Mar 2024', type: 'RBI Inspection', auditor: 'RBI Regional Office', result: 'Satisfactory', grade: 'ok' },
                            ].map((a, i) => (
                                <div key={i} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[10px] font-mono bg-white dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 px-2 py-0.5 rounded font-semibold text-slate-500">{a.date}</span>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{a.type}</p>
                                            <p className="text-[10px] text-slate-400">{a.auditor}</p>
                                        </div>
                                    </div>
                                    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0',
                                        a.grade === 'ok' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700')}>
                                        {a.result}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
