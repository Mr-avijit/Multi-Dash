import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ShieldAlert, TrendingUp, TrendingDown, AlertTriangle, CheckCircle2,
    Clock, ChevronRight, Download, RefreshCw, Eye, Activity,
    BarChart2, User, Globe, Banknote, FileText, AlertCircle,
    ArrowUpRight, XCircle, Lock, Zap, Search, Filter
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
    RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    ScatterChart, Scatter
} from 'recharts';
import RiskDetailView from './RiskDetailView';
import NewRiskWizard from './NewRiskWizard';

/* ── Types ── */
type RiskLevel = 'Critical' | 'High' | 'Medium' | 'Low';
type RiskCategory = 'Credit' | 'Operational' | 'Market' | 'Liquidity' | 'Compliance' | 'Reputational' | 'Cyber';

interface RiskItem {
    id: string;
    ref: string;
    title: string;
    category: RiskCategory;
    level: RiskLevel;
    likelihood: number;   // 1-5
    impact: number;       // 1-5
    score: number;        // 1-25
    owner: string;
    status: 'Open' | 'Mitigating' | 'Accepted' | 'Closed';
    reviewed: string;
    exposure: number;
    trend: 'up' | 'down' | 'stable';
}

/* ── Data ── */
const RISKS: RiskItem[] = [
    { id: 'R01', ref: 'RSK-2025-001', title: 'Concentration Risk — Top 5 Borrowers', category: 'Credit', level: 'Critical', likelihood: 4, impact: 5, score: 20, owner: 'Priya Menon', status: 'Mitigating', reviewed: '04 Mar', exposure: 285000000, trend: 'up' },
    { id: 'R02', ref: 'RSK-2025-002', title: 'Interest Rate Sensitivity — MCLR Repricing', category: 'Market', level: 'High', likelihood: 4, impact: 4, score: 16, owner: 'Rahul Verma', status: 'Open', reviewed: '03 Mar', exposure: 142000000, trend: 'up' },
    { id: 'R03', ref: 'RSK-2025-003', title: 'Core Banking System Downtime Risk', category: 'Operational', level: 'High', likelihood: 2, impact: 5, score: 10, owner: 'Arjun Nair', status: 'Mitigating', reviewed: '01 Mar', exposure: 0, trend: 'stable' },
    { id: 'R04', ref: 'RSK-2025-004', title: 'NPA Surge — MSME Portfolio Q1', category: 'Credit', level: 'High', likelihood: 4, impact: 4, score: 16, owner: 'Meera Iyer', status: 'Open', reviewed: '04 Mar', exposure: 198000000, trend: 'up' },
    { id: 'R05', ref: 'RSK-2025-005', title: 'Liquidity Gap — Short-term Funding', category: 'Liquidity', level: 'Medium', likelihood: 2, impact: 4, score: 8, owner: 'Karan Shah', status: 'Mitigating', reviewed: '02 Mar', exposure: 75000000, trend: 'down' },
    { id: 'R06', ref: 'RSK-2025-006', title: 'PMLA Non-compliance — KYC Backlog', category: 'Compliance', level: 'High', likelihood: 3, impact: 4, score: 12, owner: 'Rohit Sen', status: 'Open', reviewed: '05 Mar', exposure: 0, trend: 'stable' },
    { id: 'R07', ref: 'RSK-2025-007', title: 'Forex Volatility — USD/INR Exposure', category: 'Market', level: 'Medium', likelihood: 3, impact: 3, score: 9, owner: 'Priya Menon', status: 'Accepted', reviewed: '28 Feb', exposure: 62000000, trend: 'stable' },
    { id: 'R08', ref: 'RSK-2025-008', title: 'Ransomware Attack Surface (FinTech APIs)', category: 'Cyber', level: 'High', likelihood: 3, impact: 5, score: 15, owner: 'Arjun Nair', status: 'Mitigating', reviewed: '03 Mar', exposure: 0, trend: 'up' },
    { id: 'R09', ref: 'RSK-2025-009', title: 'Third-Party Vendor — Payment Processor SLA', category: 'Operational', level: 'Medium', likelihood: 3, impact: 3, score: 9, owner: 'Karan Shah', status: 'Open', reviewed: '01 Mar', exposure: 0, trend: 'stable' },
    { id: 'R10', ref: 'RSK-2025-010', title: 'Reputational Risk — Media Inquiry (Branch Fraud)', category: 'Reputational', level: 'Medium', likelihood: 2, impact: 4, score: 8, owner: 'Meera Iyer', status: 'Mitigating', reviewed: '28 Feb', exposure: 0, trend: 'down' },
    { id: 'R11', ref: 'RSK-2025-011', title: 'Capital Adequacy — Basel III Shortfall', category: 'Compliance', level: 'Critical', likelihood: 3, impact: 5, score: 15, owner: 'Rahul Verma', status: 'Open', reviewed: '04 Mar', exposure: 320000000, trend: 'up' },
    { id: 'R12', ref: 'RSK-2025-012', title: 'Data Privacy — Customer PII Exposure', category: 'Cyber', level: 'Medium', likelihood: 2, impact: 4, score: 8, owner: 'Rohit Sen', status: 'Closed', reviewed: '20 Feb', exposure: 0, trend: 'down' },
];

/* ── Chart Data ── */
const TREND = [
    { m: 'Sep', critical: 2, high: 5, medium: 8, low: 3 },
    { m: 'Oct', critical: 3, high: 6, medium: 7, low: 4 },
    { m: 'Nov', critical: 2, high: 7, medium: 9, low: 2 },
    { m: 'Dec', critical: 4, high: 5, medium: 8, low: 5 },
    { m: 'Jan', critical: 3, high: 8, medium: 10, low: 3 },
    { m: 'Feb', critical: 4, high: 6, medium: 7, low: 4 },
    { m: 'Mar', critical: 2, high: 5, medium: 5, low: 2 },
];

const EXPOSURE_TREND = [
    { m: 'Sep', exposure: 520 }, { m: 'Oct', exposure: 610 }, { m: 'Nov', exposure: 580 },
    { m: 'Dec', exposure: 720 }, { m: 'Jan', exposure: 840 }, { m: 'Feb', exposure: 790 }, { m: 'Mar', exposure: 882 },
];

const CATEGORY_DATA = [
    { cat: 'Credit', count: 3, color: '#ef4444', exposure: 483 },
    { cat: 'Market', count: 2, color: '#f97316', exposure: 204 },
    { cat: 'Operational', count: 2, color: '#7c3aed', exposure: 0 },
    { cat: 'Cyber', count: 2, color: '#dc2626', exposure: 0 },
    { cat: 'Compliance', count: 2, color: '#d97706', exposure: 320 },
    { cat: 'Liquidity', count: 1, color: '#0ea5e9', exposure: 75 },
    { cat: 'Reputational', count: 1, color: '#64748b', exposure: 0 },
];

const RADAR_DATA = [
    { subject: 'Credit', A: 82, fullMark: 100 },
    { subject: 'Market', A: 68, fullMark: 100 },
    { subject: 'Operational', A: 55, fullMark: 100 },
    { subject: 'Liquidity', A: 42, fullMark: 100 },
    { subject: 'Compliance', A: 74, fullMark: 100 },
    { subject: 'Cyber', A: 71, fullMark: 100 },
];

const CAPITAL_DATA = [
    { label: 'CET1 Ratio', value: 11.2, min: 7.0, color: '#059669' },
    { label: 'Tier 1 Capital', value: 12.8, min: 8.5, color: '#0ea5e9' },
    { label: 'Total CRAR', value: 14.1, min: 10.5, color: '#7c3aed' },
    { label: 'LCR', value: 118, min: 100, color: '#f59e0b' },
    { label: 'NSFR', value: 108, min: 100, color: '#10b981' },
];

/* ── Config ── */
const LEVEL_CFG: Record<RiskLevel, { badge: string; dot: string; row: string; scoreBg: string }> = {
    Critical: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 ring-1 ring-red-200', dot: 'bg-red-500', row: 'hover:bg-red-50/30 dark:hover:bg-red-900/5', scoreBg: 'bg-red-500' },
    High: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400 ring-1 ring-orange-200', dot: 'bg-orange-500', row: 'hover:bg-orange-50/30 dark:hover:bg-orange-900/5', scoreBg: 'bg-orange-500' },
    Medium: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 ring-1 ring-amber-200', dot: 'bg-amber-400', row: 'hover:bg-amber-50/20 dark:hover:bg-amber-900/5', scoreBg: 'bg-amber-400' },
    Low: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400 ring-1 ring-sky-200', dot: 'bg-sky-400', row: 'hover:bg-sky-50/20 dark:hover:bg-sky-900/5', scoreBg: 'bg-sky-400' },
};
const STATUS_CFG = {
    Open: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    Mitigating: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    Accepted: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400',
    Closed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
};
const CAT_CFG: Record<RiskCategory, { icon: string; color: string }> = {
    Credit: { icon: '💳', color: '#ef4444' },
    Operational: { icon: '⚙️', color: '#7c3aed' },
    Market: { icon: '📈', color: '#f97316' },
    Liquidity: { icon: '💧', color: '#0ea5e9' },
    Compliance: { icon: '📋', color: '#d97706' },
    Reputational: { icon: '🏛️', color: '#64748b' },
    Cyber: { icon: '🔐', color: '#dc2626' },
};

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : n === 0 ? '—' : `₹${n.toLocaleString('en-IN')}`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any) => (
                <div key={p.name} className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

/* ── Risk Heatmap (5×5) ── */
const HEATMAP_COLOR = (l: number, i: number) => {
    const s = l * i;
    if (s >= 20) return 'bg-red-500 text-white';
    if (s >= 12) return 'bg-orange-400 text-white';
    if (s >= 8) return 'bg-amber-300 text-slate-800';
    if (s >= 4) return 'bg-yellow-200 text-slate-700';
    return 'bg-emerald-100 text-slate-600';
};

const HEATMAP_LABEL = (l: number, i: number) => {
    const s = l * i;
    return s >= 20 ? 'Critical' : s >= 12 ? 'High' : s >= 8 ? 'Medium' : s >= 4 ? 'Low' : 'VLow';
};

function RiskHeatmap({ risks }: { risks: RiskItem[] }) {
    return (
        <div>
            <div className="flex gap-1 mb-1.5 pl-8">
                {['1', '2', '3', '4', '5'].map(c => (
                    <div key={c} className="flex-1 text-center text-[9px] font-bold text-slate-400">{c}</div>
                ))}
            </div>
            <div className="space-y-1">
                {[5, 4, 3, 2, 1].map(row => (
                    <div key={row} className="flex items-center gap-1">
                        <div className="w-7 text-[9px] font-bold text-slate-400 text-right pr-1 flex-shrink-0">{row}</div>
                        {[1, 2, 3, 4, 5].map(col => {
                            const cell = risks.filter(r => r.likelihood === col && r.impact === row);
                            const s = row * col;
                            return (
                                <div key={col} className={cn('flex-1 h-10 rounded-lg flex flex-col items-center justify-center relative transition-all', HEATMAP_COLOR(row, col))}>
                                    {cell.length > 0 && (
                                        <div className="flex flex-wrap justify-center gap-0.5 px-0.5">
                                            {cell.map(r => (
                                                <div key={r.id} title={r.title}
                                                    className="w-3.5 h-3.5 rounded-full bg-white/30 backdrop-blur-sm border border-white/40 text-[8px] font-black flex items-center justify-center text-white cursor-pointer hover:scale-125 transition-transform">
                                                    {r.ref.replace('RSK-2025-0', '')}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    {cell.length === 0 && (
                                        <span className="text-[9px] font-medium opacity-50">{HEATMAP_LABEL(row, col)}</span>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
            <div className="flex justify-between mt-2">
                <span className="text-[9px] text-slate-400">← Likelihood →</span>
                <div className="flex items-center gap-2">
                    {[{ l: 'Low', c: 'bg-emerald-100' }, { l: 'Medium', c: 'bg-amber-300' }, { l: 'High', c: 'bg-orange-400' }, { l: 'Critical', c: 'bg-red-500' }].map(x => (
                        <div key={x.l} className="flex items-center gap-1">
                            <div className={cn('w-2.5 h-2.5 rounded', x.c)} />
                            <span className="text-[9px] text-slate-400">{x.l}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

const PAGE_SIZE = 8;

export default function RiskAssessment() {
    const [search, setSearch] = useState('');
    const [levelFilter, setLevelFilter] = useState<RiskLevel | 'All'>('All');
    const [catFilter, setCatFilter] = useState<RiskCategory | 'All'>('All');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<RiskItem | null>(null);
    const [showWizard, setShowWizard] = useState(false);

    const filtered = useMemo(() => RISKS.filter(r =>
        (levelFilter === 'All' || r.level === levelFilter) &&
        (catFilter === 'All' || r.category === catFilter) &&
        (!search || r.title.toLowerCase().includes(search.toLowerCase()) ||
            r.ref.toLowerCase().includes(search.toLowerCase()) ||
            r.owner.toLowerCase().includes(search.toLowerCase()))
    ), [levelFilter, catFilter, search]);

    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

    const critical = RISKS.filter(r => r.level === 'Critical').length;
    const high = RISKS.filter(r => r.level === 'High').length;
    const open = RISKS.filter(r => r.status === 'Open').length;
    const mitigating = RISKS.filter(r => r.status === 'Mitigating').length;
    const totalExposure = RISKS.reduce((s, r) => s + r.exposure, 0);
    const avgScore = (RISKS.reduce((s, r) => s + r.score, 0) / RISKS.length).toFixed(1);
    const overallRisk = critical > 1 ? 'Critical' : critical === 1 ? 'High' : high > 2 ? 'High' : 'Medium';

    /* ── Page guards ── */
    if (showWizard) return <NewRiskWizard onClose={() => setShowWizard(false)} />;
    if (selected) return (
        <RiskDetailView
            risk={selected}
            allRisks={filtered}
            onBack={() => setSelected(null)}
            onSelect={setSelected}
        />
    );

    return (
        <div className="space-y-6 pb-12">

            {/* ── Header ── */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <ShieldAlert size={11} />
                        <span className="font-medium text-slate-500">Fraud & Risk Management</span>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-semibold">Risk Assessment</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-rose-200/50 dark:shadow-none"
                            style={{ background: 'linear-gradient(135deg,#e11d48,#9f1239)' }}>
                            <ShieldAlert size={18} />
                        </div>
                        Enterprise Risk Assessment
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        {RISKS.length} risks registered ·
                        <span className="text-red-600 font-bold"> {critical} critical</span> ·
                        <span className="text-orange-500 font-bold"> {high} high</span> ·
                        <span className="text-amber-500 font-bold"> {open} open</span> ·
                        <span className="text-violet-600 font-bold"> {mitigating} mitigating</span>
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    {[{ l: 'Export', i: <Download size={13} /> }, { l: 'Refresh', i: <RefreshCw size={13} /> }].map(b => (
                        <motion.button key={b.l} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                            {b.i} {b.l}
                        </motion.button>
                    ))}
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        onClick={() => setShowWizard(true)}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md shadow-rose-200/50 dark:shadow-none"
                        style={{ background: 'linear-gradient(135deg,#e11d48,#9f1239)' }}>
                        <Zap size={13} /> New Risk
                    </motion.button>
                </div>
            </motion.div>

            {/* ── Overall Risk Banner ── */}
            <motion.div {...fd(0.05)}
                className={cn('flex flex-wrap items-center gap-4 px-5 py-4 rounded-2xl border',
                    overallRisk === 'Critical' ? 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-900/30' :
                        overallRisk === 'High' ? 'bg-orange-50 border-orange-200 dark:bg-orange-900/10 dark:border-orange-900/30' :
                            'bg-amber-50 border-amber-200 dark:bg-amber-900/10 dark:border-amber-900/30')}>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className={cn('w-4 h-4 rounded-full', overallRisk === 'Critical' ? 'bg-red-500' : overallRisk === 'High' ? 'bg-orange-500' : 'bg-amber-400')} />
                        <div className={cn('absolute inset-0 w-4 h-4 rounded-full animate-ping opacity-50', overallRisk === 'Critical' ? 'bg-red-500' : overallRisk === 'High' ? 'bg-orange-500' : 'bg-amber-400')} />
                    </div>
                    <span className={cn('text-sm font-black', overallRisk === 'Critical' ? 'text-red-700 dark:text-red-400' : overallRisk === 'High' ? 'text-orange-700 dark:text-orange-400' : 'text-amber-700 dark:text-amber-400')}>
                        ENTERPRISE RISK RATING: {overallRisk.toUpperCase()}
                    </span>
                </div>
                <p className="text-xs text-slate-500 flex-1">RBI Risk-Based Supervision Framework · Basel III · ICAAP assessed Q1 2025 · Next board review: 15 Mar 2025</p>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 text-slate-600 whitespace-nowrap">
                    Avg Score: {avgScore} / 25
                </span>
            </motion.div>

            {/* ── KPI Row 1 ── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                    { l: 'Total Risks', v: RISKS.length, sub: 'Risk register', icon: <ShieldAlert size={15} />, from: 'from-slate-700', to: 'to-slate-900', delta: '+2 this week', up: false },
                    { l: 'Critical', v: critical, sub: 'Board attention', icon: <XCircle size={15} />, from: 'from-red-500', to: 'to-rose-700', delta: 'Action now', up: false },
                    { l: 'High', v: high, sub: 'Escalated', icon: <AlertTriangle size={15} />, from: 'from-orange-400', to: 'to-amber-600', delta: 'Monitor', up: false },
                    { l: 'Open', v: open, sub: 'Unmitigated', icon: <AlertCircle size={15} />, from: 'from-violet-500', to: 'to-purple-700', delta: 'Action due', up: false },
                    { l: 'Mitigating', v: mitigating, sub: 'In progress', icon: <Activity size={15} />, from: 'from-amber-400', to: 'to-orange-500', delta: 'On track', up: true },
                    { l: 'Avg Risk Score', v: avgScore, sub: 'Likelihood × impact', icon: <BarChart2 size={15} />, from: 'from-sky-500', to: 'to-blue-700', delta: '/25', up: null as any },
                ].map((k, i) => (
                    <motion.div key={k.l} {...fd(i * 0.05)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all p-4 cursor-default">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.from, k.to)}>{k.icon}</div>
                            {k.up !== null && (
                                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5', k.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600')}>
                                    {k.up ? <TrendingUp size={8} /> : <TrendingDown size={8} />} {k.delta}
                                </span>
                            )}
                        </div>
                        <p className="text-2xl font-black text-slate-800 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400">{k.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* ── KPI Row 2 — Exposure + Regulatory Metrics ── */}
            <div className="grid sm:grid-cols-3 gap-4">
                <motion.div {...fd(0.12)} className="border-l-4 border-l-red-500 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                    <p className="text-2xl font-black text-red-600">{fmt(totalExposure)}</p>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">Total Financial Exposure</p>
                    <p className="text-[11px] text-slate-400">Quantifiable risk-adjusted loss potential</p>
                </motion.div>
                <motion.div {...fd(0.14)} className="border-l-4 border-l-violet-500 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                    <p className="text-2xl font-black text-violet-600">14.1%</p>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">Capital Adequacy Ratio (CRAR)</p>
                    <p className="text-[11px] text-slate-400">RBI minimum: 10.5% · Buffer: +3.6%</p>
                </motion.div>
                <motion.div {...fd(0.16)} className="border-l-4 border-l-emerald-500 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                    <p className="text-2xl font-black text-emerald-600">118%</p>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">Liquidity Coverage Ratio (LCR)</p>
                    <p className="text-[11px] text-slate-400">Regulatory minimum: 100%</p>
                </motion.div>
            </div>

            {/* ── Charts Row 1 ── */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Risk Trend Bar */}
                <motion.div {...fd(0.18)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white">Monthly Risk Count Trend</p>
                            <p className="text-[11px] text-slate-400">By severity level — last 7 months</p>
                        </div>
                        <div className="flex gap-3 flex-wrap">
                            {[{ l: 'Critical', c: '#ef4444' }, { l: 'High', c: '#f97316' }, { l: 'Medium', c: '#f59e0b' }, { l: 'Low', c: '#94a3b8' }].map(x => (
                                <div key={x.l} className="flex items-center gap-1">
                                    <div className="w-2 h-2 rounded-full" style={{ background: x.c }} />
                                    <span className="text-[10px] text-slate-400">{x.l}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={TREND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={2}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive={false} dataKey="critical" name="Critical" fill="#ef4444" radius={[3, 3, 0, 0]} barSize={9} />
                                <Bar isAnimationActive={false} dataKey="high" name="High" fill="#f97316" radius={[3, 3, 0, 0]} barSize={9} />
                                <Bar isAnimationActive={false} dataKey="medium" name="Medium" fill="#f59e0b" radius={[3, 3, 0, 0]} barSize={9} />
                                <Bar isAnimationActive={false} dataKey="low" name="Low" fill="#94a3b8" radius={[3, 3, 0, 0]} barSize={9} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Risk Radar */}
                <motion.div {...fd(0.2)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Risk Profile Radar</p>
                    <p className="text-[11px] text-slate-400 mb-2">Risk intensity by category</p>
                    <div className="h-[210px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart data={RADAR_DATA} margin={{ top: 5, right: 20, left: 20, bottom: 0 }}>
                                <PolarGrid stroke="rgba(0,0,0,0.06)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: '#94a3b8' }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 8, fill: '#94a3b8' }} />
                                <Radar name="Risk" dataKey="A" stroke="#e11d48" fill="#e11d48" fillOpacity={0.15} strokeWidth={2} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            {/* ── Charts Row 2 ── */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Exposure Trend */}
                <motion.div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Financial Exposure Trend</p>
                    <p className="text-[11px] text-slate-400 mb-4">Quantified risk exposure (₹ Cr)</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={EXPOSURE_TREND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gExp" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#e11d48" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#e11d48" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip formatter={(v: any) => [`₹${v}Cr`, 'Exposure']} />
                                <Area isAnimationActive={false} dataKey="exposure" name="Exposure" stroke="#e11d48" strokeWidth={2.5} fill="url(#gExp)" dot={{ fill: '#e11d48', r: 3, strokeWidth: 0 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Category Breakdown */}
                <motion.div {...fd(0.24)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Risk by Category</p>
                    <p className="text-[11px] text-slate-400 mb-3">Risks per category type</p>
                    <div className="h-[100px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={CATEGORY_DATA} cx="50%" cy="50%" innerRadius={28} outerRadius={46} paddingAngle={3} dataKey="count">
                                    {CATEGORY_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [v, 'Risks']} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-1.5 mt-2">
                        {CATEGORY_DATA.map(c => (
                            <div key={c.cat} className="flex items-center gap-1.5">
                                <span className="text-[11px]">{CAT_CFG[c.cat as RiskCategory]?.icon}</span>
                                <span className="text-[10px] text-slate-500 flex-1">{c.cat}</span>
                                <div className="w-14 h-1 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ width: `${(c.count / 3) * 100}%`, background: c.color }} />
                                </div>
                                <span className="text-[10px] font-bold" style={{ color: c.color }}>{c.count}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Capital / Regulatory Table */}
                <motion.div {...fd(0.26)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Regulatory Capital Metrics</p>
                    <p className="text-[11px] text-slate-400 mb-4">Basel III / RBI ratios vs minimum</p>
                    <div className="space-y-3">
                        {CAPITAL_DATA.map(c => {
                            const isPercent = c.label !== 'LCR' && c.label !== 'NSFR';
                            const fillPct = Math.min(100, (c.value / (isPercent ? 20 : 150)) * 100);
                            const safe = c.value > c.min * 1.05;
                            return (
                                <div key={c.label}>
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">{c.label}</span>
                                        <div className="flex items-center gap-1.5">
                                            <span className="text-[11px] font-black" style={{ color: c.color }}>{c.value}{isPercent ? '%' : '%'}</span>
                                            <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded-full', safe ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600')}>
                                                {safe ? '✓ OK' : '⚠ LOW'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="relative w-full h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <div className="h-full rounded-full" style={{ width: `${fillPct}%`, background: c.color }} />
                                        {/* min line */}
                                        <div className="absolute top-0 bottom-0 w-0.5 bg-slate-400/60"
                                            style={{ left: `${Math.min(100, (c.min / (isPercent ? 20 : 150)) * 100)}%` }} />
                                    </div>
                                    <p className="text-[9px] text-slate-400 mt-0.5">Min: {c.min}{isPercent ? '%' : '%'}</p>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>

            {/* ── Risk Heatmap + Category Bars ── */}
            <div className="grid lg:grid-cols-2 gap-4">
                {/* Risk Heatmap */}
                <motion.div {...fd(0.28)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Risk Heatmap (Likelihood × Impact)</p>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600">5×5 Matrix</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mb-4">Hover numbered dots for risk name · Y-axis = Impact · X-axis = Likelihood</p>
                    <RiskHeatmap risks={RISKS} />
                </motion.div>

                {/* Category Exposure Bar */}
                <motion.div {...fd(0.30)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Exposure by Category (₹ Cr)</p>
                    <p className="text-[11px] text-slate-400 mb-4">Quantifiable financial exposure by risk type</p>
                    <div className="h-[240px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={CATEGORY_DATA.filter(c => c.exposure > 0)} margin={{ top: 5, right: 5, left: -10, bottom: 0 }} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" horizontal={false} />
                                <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}Cr`} />
                                <YAxis type="category" dataKey="cat" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} width={80} />
                                <Tooltip formatter={(v: any) => [`₹${v}Cr`, 'Exposure']} />
                                <Bar isAnimationActive={false} dataKey="exposure" radius={[0, 6, 6, 0]} barSize={20}>
                                    {CATEGORY_DATA.filter(c => c.exposure > 0).map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            {/* ── Risk Register Table ── */}
            <motion.div {...fd(0.32)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <ShieldAlert size={16} className="text-rose-500 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Risk Register</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-900/20 text-rose-600 font-bold">{filtered.length} risks</span>
                    </div>
                    <div className="relative">
                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                            placeholder="Search risk / owner..."
                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-400/40 w-40" />
                    </div>
                    <select value={levelFilter} onChange={e => { setLevelFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'Critical', 'High', 'Medium', 'Low'].map(s => <option key={s}>{s}</option>)}
                    </select>
                    <select value={catFilter} onChange={e => { setCatFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'Credit', 'Market', 'Operational', 'Liquidity', 'Compliance', 'Cyber', 'Reputational'].map(s => <option key={s}>{s}</option>)}
                    </select>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1100px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['Risk Ref', 'Risk Title', 'Category', 'Level', 'L × I = Score', 'Exposure', 'Owner', 'Status', 'Trend', 'Reviewed'].map(h => (
                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {paginated.map((r, i) => {
                                    const lc = LEVEL_CFG[r.level];
                                    return (
                                        <motion.tr key={r.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.04, duration: 0.22 }}
                                            onClick={() => setSelected(r)}
                                            className={cn('border-b border-slate-50 dark:border-neutral-800/50 last:border-0 transition-colors cursor-pointer group', lc.row)}>
                                            <td className="py-3 pl-4 pr-2">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn('w-2 h-2 rounded-full flex-shrink-0', lc.dot)} />
                                                    <span className="text-[10px] font-mono text-slate-500">{r.ref}</span>
                                                </div>
                                            </td>
                                            <td className="py-3 pl-4 pr-2 max-w-[200px]">
                                                <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 line-clamp-2">{r.title}</p>
                                            </td>
                                            <td className="py-3 pl-4 pr-2">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="text-sm">{CAT_CFG[r.category]?.icon}</span>
                                                    <span className="text-[10px] text-slate-500">{r.category}</span>
                                                </div>
                                            </td>
                                            <td className="py-3 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', lc.badge)}>
                                                    <div className={cn('w-1 h-1 rounded-full', lc.dot)} />{r.level}
                                                </span>
                                            </td>
                                            <td className="py-3 pl-4 pr-2">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="text-[10px] text-slate-400">{r.likelihood}×{r.impact}=</span>
                                                    <span className={cn('text-sm font-black px-1.5 py-0.5 rounded-lg text-white', lc.scoreBg)}>{r.score}</span>
                                                </div>
                                            </td>
                                            <td className="py-3 pl-4 pr-2">
                                                <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">{fmt(r.exposure)}</span>
                                            </td>
                                            <td className="py-3 pl-4 pr-2">
                                                <div className="flex items-center gap-1">
                                                    <User size={10} className="text-slate-400" />
                                                    <span className="text-[10px] text-slate-500">{r.owner.split(' ')[0]}</span>
                                                </div>
                                            </td>
                                            <td className="py-3 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 w-fit', STATUS_CFG[r.status])}>
                                                    {r.status}
                                                </span>
                                            </td>
                                            <td className="py-3 pl-4 pr-2">
                                                {r.trend === 'up' && <TrendingUp size={14} className="text-red-500" />}
                                                {r.trend === 'down' && <TrendingDown size={14} className="text-emerald-500" />}
                                                {r.trend === 'stable' && <div className="w-4 h-0.5 rounded bg-slate-300" />}
                                            </td>
                                            <td className="py-3 pl-4 pr-4">
                                                <span className="text-[10px] text-slate-400">{r.reviewed}</span>
                                            </td>
                                        </motion.tr>
                                    );
                                })}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>

                {filtered.length === 0 && (
                    <div className="py-16 text-center">
                        <ShieldAlert size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                        <p className="text-sm font-semibold text-slate-400">No risks match your filters</p>
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="p-4 border-t border-slate-100 dark:border-neutral-800 flex items-center gap-2 justify-center">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">← Prev</button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                            <button key={p} onClick={() => setPage(p)}
                                className={cn('w-7 h-7 text-xs rounded-lg font-semibold transition-all', p === page ? 'text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}
                                style={p === page ? { background: 'linear-gradient(135deg,#e11d48,#9f1239)' } : {}}>
                                {p}
                            </button>
                        ))}
                        <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">Next →</button>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
