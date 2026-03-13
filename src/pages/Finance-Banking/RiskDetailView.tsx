import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ShieldAlert, ChevronLeft, ChevronRight, Download, Activity,
    Globe, User, Banknote, Clock, AlertTriangle, CheckCircle2,
    FileText, ArrowUpRight, XCircle, AlertCircle, Lock, Zap,
    Send, MessageSquare, TrendingUp, TrendingDown, Eye, BarChart2
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid,
    PolarAngleAxis, PolarRadiusAxis
} from 'recharts';

type RiskLevel = 'Critical' | 'High' | 'Medium' | 'Low';
type RiskCategory = 'Credit' | 'Operational' | 'Market' | 'Liquidity' | 'Compliance' | 'Reputational' | 'Cyber';

export interface RiskItem {
    id: string; ref: string; title: string; category: RiskCategory;
    level: RiskLevel; likelihood: number; impact: number; score: number;
    owner: string; status: 'Open' | 'Mitigating' | 'Accepted' | 'Closed';
    reviewed: string; exposure: number; trend: 'up' | 'down' | 'stable';
}

interface Props {
    risk: RiskItem; allRisks: RiskItem[];
    onBack: () => void; onSelect: (r: RiskItem) => void;
}

const LEVEL_CFG: Record<RiskLevel, { badge: string; dot: string; text: string; bg: string }> = {
    Critical: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 ring-1 ring-red-200', dot: 'bg-red-500', text: 'text-red-600', bg: 'from-red-500 to-rose-700' },
    High: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400 ring-1 ring-orange-200', dot: 'bg-orange-500', text: 'text-orange-600', bg: 'from-orange-400 to-amber-600' },
    Medium: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 ring-1 ring-amber-200', dot: 'bg-amber-400', text: 'text-amber-500', bg: 'from-amber-400 to-orange-500' },
    Low: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400 ring-1 ring-sky-200', dot: 'bg-sky-400', text: 'text-sky-600', bg: 'from-sky-400 to-blue-600' },
};
const STATUS_CFG = {
    Open: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    Mitigating: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    Accepted: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400',
    Closed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
};
const CAT_ICON: Record<RiskCategory, string> = { Credit: '💳', Operational: '⚙️', Market: '📈', Liquidity: '💧', Compliance: '📋', Reputational: '🏛️', Cyber: '🔐' };

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : n === 0 ? '—' : `₹${n.toLocaleString('en-IN')}`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.34, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const scoreBg = (s: number) => s >= 20 ? '#ef4444' : s >= 12 ? '#f97316' : s >= 8 ? '#f59e0b' : '#94a3b8';

const RISK_TREND = (base: number) => Array.from({ length: 7 }, (_, i) => ({ d: `W${i + 1}`, score: Math.max(1, Math.min(25, base + Math.round(Math.sin(i) * 3 - i * 0.3))) }));
const LIKELIHOOD_HISTORY = (l: number) => Array.from({ length: 6 }, (_, i) => ({ m: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'][i], L: Math.max(1, Math.min(5, l + Math.round(Math.sin(i) * 0.8))), I: Math.max(1, Math.min(5, 4 + Math.round(Math.cos(i) * 0.5))) }));

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any) => <div key={p.name} className="flex gap-1.5"><span className="text-slate-400">{p.name}:</span><span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span></div>)}
        </div>
    );
};

const RADAR_DATA = (r: RiskItem) => [
    { s: 'Likelihood', A: (r.likelihood / 5) * 100 },
    { s: 'Impact', A: (r.impact / 5) * 100 },
    { s: 'Velocity', A: r.trend === 'up' ? 80 : r.trend === 'stable' ? 50 : 30 },
    { s: 'Control', A: r.status === 'Closed' ? 20 : r.status === 'Mitigating' ? 45 : r.status === 'Accepted' ? 60 : 85 },
    { s: 'Exposure', A: r.exposure > 0 ? Math.min(100, (r.exposure / 300000000) * 100) : 20 },
    { s: 'Residual', A: Math.round((r.score / 25) * 100) },
];

const MITIGATION_STEPS = (r: RiskItem) => [
    { step: 'Risk Identified', done: true, date: '01 Mar' },
    { step: 'Initial Assessment', done: true, date: '02 Mar' },
    { step: 'Owner Assigned', done: true, date: r.reviewed },
    { step: 'Mitigation Plan', done: r.status !== 'Open', date: r.status !== 'Open' ? '04 Mar' : 'Pending' },
    { step: 'Controls Implemented', done: r.status === 'Closed', date: r.status === 'Closed' ? '05 Mar' : 'Pending' },
    { step: 'Board Sign-off', done: r.status === 'Closed', date: r.status === 'Closed' ? '06 Mar' : 'Pending' },
];

const TABS = ['Overview', 'Risk Analysis', 'Mitigation Plan', 'Evidence', 'Actions', 'Notes'];

export default function RiskDetailView({ risk: r, allRisks, onBack, onSelect }: Props) {
    const [tab, setTab] = useState('Overview');
    const [note, setNote] = useState('');
    const [savedNotes, setSavedNotes] = useState([`[${r.reviewed}] Risk registered and assigned to ${r.owner}. Initial score: ${r.score}/25.`]);

    const lc = LEVEL_CFG[r.level];
    const idx = allRisks.findIndex(x => x.id === r.id);
    const prev = idx > 0 ? allRisks[idx - 1] : null;
    const next = idx < allRisks.length - 1 ? allRisks[idx + 1] : null;

    const trendData = RISK_TREND(r.score);
    const lhData = LIKELIHOOD_HISTORY(r.likelihood);
    const radarData = RADAR_DATA(r);
    const mitigSteps = MITIGATION_STEPS(r);

    const ACTIONS = [
        { label: 'Escalate to Board', icon: <ArrowUpRight size={14} />, color: 'bg-red-600 hover:bg-red-700 text-white', disabled: r.level === 'Low' },
        { label: 'Start Mitigation', icon: <Zap size={14} />, color: 'bg-violet-600 hover:bg-violet-700 text-white', disabled: r.status === 'Closed' },
        { label: 'Accept Risk', icon: <CheckCircle2 size={14} />, color: 'bg-sky-600 hover:bg-sky-700 text-white', disabled: r.status === 'Accepted' || r.status === 'Closed' },
        { label: 'Close Risk', icon: <XCircle size={14} />, color: 'bg-emerald-600 hover:bg-emerald-700 text-white', disabled: r.status === 'Closed' },
        { label: 'Generate ICAAP Report', icon: <FileText size={14} />, color: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-800', disabled: false },
        { label: 'Schedule Review', icon: <Clock size={14} />, color: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-800', disabled: false },
        { label: 'Notify Risk Owner', icon: <Send size={14} />, color: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-800', disabled: false },
        { label: 'Add Control', icon: <Lock size={14} />, color: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-800', disabled: false },
    ];

    return (
        <div className="space-y-5 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <button onClick={onBack} className="hover:text-rose-600 transition-colors flex items-center gap-1 font-medium">
                            <ChevronLeft size={12} /> Risk Assessment
                        </button>
                        <ChevronRight size={12} />
                        <span className="font-mono font-bold text-slate-800 dark:text-white">{r.ref}</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className={cn('w-10 h-10 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white shadow-md flex-shrink-0', lc.bg)}>
                            <ShieldAlert size={18} />
                        </div>
                        {r.title}
                    </h1>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5', lc.badge)}>
                            <div className={cn('w-1.5 h-1.5 rounded-full', lc.dot)} />{r.level}
                        </span>
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full', STATUS_CFG[r.status])}>{r.status}</span>
                        <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-600">{CAT_ICON[r.category]} {r.category}</span>
                        <span className="text-[11px] font-mono text-slate-400">{r.ref}</span>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
                    <button onClick={() => prev && onSelect(prev)} disabled={!prev}
                        className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 disabled:opacity-30 hover:bg-white dark:hover:bg-neutral-800 transition-all">
                        <ChevronLeft size={16} />
                    </button>
                    <span className="text-[11px] text-slate-400">{idx + 1}/{allRisks.length}</span>
                    <button onClick={() => next && onSelect(next)} disabled={!next}
                        className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 disabled:opacity-30 hover:bg-white dark:hover:bg-neutral-800 transition-all">
                        <ChevronRight size={16} />
                    </button>
                    <button onClick={onBack} className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        <XCircle size={13} /> Close
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white"
                        style={{ background: 'linear-gradient(135deg,#e11d48,#9f1239)' }}>
                        <Download size={13} /> Export
                    </button>
                </div>
            </motion.div>

            {/* KPI Strip */}
            <motion.div {...fd(0.06)} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                    { l: 'Risk Score', v: `${r.score}/25`, c: r.score >= 20 ? 'text-red-600' : r.score >= 12 ? 'text-orange-500' : 'text-amber-500' },
                    { l: 'Likelihood', v: `${r.likelihood}/5`, c: 'text-slate-800 dark:text-white' },
                    { l: 'Impact', v: `${r.impact}/5`, c: 'text-slate-800 dark:text-white' },
                    { l: 'Exposure', v: fmt(r.exposure), c: 'text-red-600' },
                    { l: 'Owner', v: r.owner.split(' ')[0], c: 'text-violet-600' },
                    { l: 'Reviewed', v: r.reviewed, c: 'text-slate-600 dark:text-slate-300' },
                ].map(k => (
                    <div key={k.l} className="bg-white dark:bg-neutral-900/80 rounded-xl border border-slate-100 dark:border-neutral-800 shadow-sm p-3">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide">{k.l}</p>
                        <p className={cn('text-sm font-black mt-0.5 truncate', k.c)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* Tabs */}
            <motion.div {...fd(0.1)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="flex border-b border-slate-100 dark:border-neutral-800 overflow-x-auto">
                    {TABS.map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={cn('px-5 py-3.5 text-xs font-semibold whitespace-nowrap transition-all border-b-2',
                                tab === t ? 'text-rose-600 border-rose-500 bg-rose-50/50 dark:bg-rose-900/10' : 'text-slate-500 border-transparent hover:text-slate-700 hover:bg-slate-50 dark:hover:bg-neutral-800/50')}>
                            {t}
                        </button>
                    ))}
                </div>
                <div className="p-6">
                    <AnimatePresence mode="wait">
                        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>

                            {/* OVERVIEW */}
                            {tab === 'Overview' && (
                                <div className="grid lg:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Risk Details</h3>
                                        <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                            {[
                                                { label: 'Risk Title', value: r.title },
                                                { label: 'Category', value: `${CAT_ICON[r.category]} ${r.category}` },
                                                { label: 'Risk Level', value: r.level, accent: lc.text + ' font-bold' },
                                                { label: 'Likelihood (1-5)', value: `${r.likelihood} — ${r.likelihood >= 4 ? 'Very Likely' : r.likelihood >= 3 ? 'Possible' : 'Unlikely'}` },
                                                { label: 'Impact (1-5)', value: `${r.impact} — ${r.impact >= 4 ? 'Severe' : r.impact >= 3 ? 'Moderate' : 'Minor'}` },
                                                { label: 'Risk Score', value: `${r.score} / 25 (L×I)`, accent: 'font-black ' + lc.text },
                                                { label: 'Financial Exposure', value: fmt(r.exposure), accent: 'font-black text-red-600' },
                                                { label: 'Risk Owner', value: r.owner },
                                                { label: 'Status', value: r.status },
                                                { label: 'Last Reviewed', value: r.reviewed },
                                                { label: 'Risk Trend', value: r.trend === 'up' ? '↑ Increasing' : r.trend === 'down' ? '↓ Decreasing' : '→ Stable', accent: r.trend === 'up' ? 'text-red-600 font-bold' : r.trend === 'down' ? 'text-emerald-600 font-bold' : 'text-slate-500' },
                                            ].map(row => (
                                                <div key={row.label} className="flex items-start justify-between gap-3 px-4 py-3 border-b border-slate-50 dark:border-neutral-800/60 last:border-0">
                                                    <span className="text-[11px] text-slate-400 whitespace-nowrap flex-shrink-0">{row.label}</span>
                                                    <p className={cn('text-xs text-right text-slate-700 dark:text-slate-300', row.accent)}>{row.value}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        {/* Score Gauge */}
                                        <div className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-5 text-center">
                                            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-3">Risk Score</p>
                                            <div className="relative w-36 h-36 mx-auto">
                                                <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                                                    <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth="12" />
                                                    <circle cx="60" cy="60" r="50" fill="none" stroke={scoreBg(r.score)} strokeWidth="12" strokeLinecap="round"
                                                        strokeDasharray={`${(r.score / 25) * 314} 314`} />
                                                </svg>
                                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                                    <p className={cn('text-4xl font-black', lc.text)}>{r.score}</p>
                                                    <p className="text-[10px] text-slate-400">/25</p>
                                                </div>
                                            </div>
                                            <p className={cn('text-sm font-bold mt-2', lc.text)}>
                                                {r.score >= 20 ? '🔴 Critical Risk' : r.score >= 12 ? '🟠 High Risk' : r.score >= 8 ? '🟡 Medium Risk' : '🔵 Low Risk'}
                                            </p>
                                        </div>
                                        {/* Regulatory Context */}
                                        <div className="bg-violet-50 dark:bg-violet-900/10 border border-violet-100 dark:border-violet-900/30 rounded-xl p-4 space-y-2">
                                            <p className="text-[10px] font-bold uppercase tracking-wider text-violet-600">Regulatory Framework</p>
                                            {r.category === 'Credit' && <p className="text-xs text-slate-600 dark:text-slate-400">RBI Large Exposure Framework · IRAC Norms 2023 · Basel III Credit RWA</p>}
                                            {r.category === 'Market' && <p className="text-xs text-slate-600 dark:text-slate-400">RBI Market Risk Capital Charge · IRS/Forex Hedging Policy · BCBS FRTB</p>}
                                            {r.category === 'Operational' && <p className="text-xs text-slate-600 dark:text-slate-400">RBI Cyber Security Framework · DPDPA 2023 · Basel III Op Risk SMA</p>}
                                            {r.category === 'Liquidity' && <p className="text-xs text-slate-600 dark:text-slate-400">RBI LCR Framework 2014 · NSFR Guidelines 2021 · Contingency Funding Plan</p>}
                                            {r.category === 'Compliance' && <p className="text-xs text-slate-600 dark:text-slate-400">PMLA 2002 · RBI KYC MD 2023 · Basel III Pillar 2 ICAAP</p>}
                                            {r.category === 'Cyber' && <p className="text-xs text-slate-600 dark:text-slate-400">RBI IT Framework for Banks · CERT-In Directions 2022 · DPDPA 2023</p>}
                                            {r.category === 'Reputational' && <p className="text-xs text-slate-600 dark:text-slate-400">RBI Board Governance Charter · SEBI LODR 2015 · Media & Comms Policy</p>}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* RISK ANALYSIS */}
                            {tab === 'Risk Analysis' && (
                                <div className="space-y-6">
                                    <div className="grid sm:grid-cols-2 gap-5">
                                        <div>
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Risk Score — 7-Week Trend</p>
                                            <div className="h-[180px]">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <AreaChart data={trendData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                                        <defs><linearGradient id="gRD" x1="0" y1="0" x2="0" y2="1">
                                                            <stop offset="5%" stopColor="#e11d48" stopOpacity={0.25} />
                                                            <stop offset="95%" stopColor="#e11d48" stopOpacity={0} />
                                                        </linearGradient></defs>
                                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                        <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <YAxis domain={[0, 25]} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <Tooltip content={<ChartTip />} />
                                                        <Area isAnimationActive={false} dataKey="score" name="Score" stroke="#e11d48" strokeWidth={2.5} fill="url(#gRD)" dot={{ fill: '#e11d48', r: 3, strokeWidth: 0 }} />
                                                    </AreaChart>
                                                </ResponsiveContainer>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Likelihood & Impact Trend</p>
                                            <div className="h-[180px]">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <BarChart data={lhData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                        <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <YAxis domain={[0, 5]} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <Tooltip content={<ChartTip />} />
                                                        <Bar isAnimationActive={false} dataKey="L" name="Likelihood" fill="#f97316" radius={[3, 3, 0, 0]} barSize={12} />
                                                        <Bar isAnimationActive={false} dataKey="I" name="Impact" fill="#ef4444" radius={[3, 3, 0, 0]} barSize={12} />
                                                    </BarChart>
                                                </ResponsiveContainer>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="grid sm:grid-cols-2 gap-5">
                                        <div>
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Risk Dimension Radar</p>
                                            <div className="h-[200px]">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <RadarChart data={radarData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                                                        <PolarGrid stroke="rgba(0,0,0,0.06)" />
                                                        <PolarAngleAxis dataKey="s" tick={{ fontSize: 9, fill: '#94a3b8' }} />
                                                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 8, fill: '#94a3b8' }} />
                                                        <Radar name="Risk" dataKey="A" stroke="#e11d48" fill="#e11d48" fillOpacity={0.15} strokeWidth={2} />
                                                    </RadarChart>
                                                </ResponsiveContainer>
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Dimension Breakdown</p>
                                            {radarData.map(d => (
                                                <div key={d.s}>
                                                    <div className="flex justify-between text-[11px] mb-1">
                                                        <span className="text-slate-500">{d.s}</span>
                                                        <span className="font-bold" style={{ color: d.A >= 70 ? '#ef4444' : d.A >= 50 ? '#f97316' : '#f59e0b' }}>{Math.round(d.A)}</span>
                                                    </div>
                                                    <div className="w-full h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                        <div className="h-full rounded-full" style={{ width: `${d.A}%`, background: d.A >= 70 ? '#ef4444' : d.A >= 50 ? '#f97316' : '#f59e0b' }} />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* MITIGATION PLAN */}
                            {tab === 'Mitigation Plan' && (
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Mitigation Lifecycle</p>
                                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 font-bold">
                                            {mitigSteps.filter(s => s.done).length}/{mitigSteps.length} complete
                                        </span>
                                    </div>
                                    <div className="relative pl-8 space-y-0">
                                        <div className="absolute left-3 top-3 bottom-3 w-0.5 bg-slate-100 dark:bg-neutral-800" />
                                        {mitigSteps.map((step, i) => (
                                            <div key={i} className="relative pb-5 last:pb-0">
                                                <div className={cn('absolute -left-5 w-4 h-4 rounded-full border-2 flex items-center justify-center',
                                                    step.done ? 'border-emerald-500 bg-emerald-500' : i === mitigSteps.findIndex(s => !s.done) ? 'border-amber-400 bg-amber-400 animate-pulse' : 'border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-900')}>
                                                    {step.done && (
                                                        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="w-2 h-2">
                                                            <polyline points="20 6 9 17 4 12" />
                                                        </svg>
                                                    )}
                                                </div>
                                                <div className={cn('bg-white dark:bg-neutral-900/60 rounded-xl border p-4', step.done ? 'border-emerald-100 dark:border-emerald-900/30' : 'border-slate-100 dark:border-neutral-800')}>
                                                    <div className="flex items-center justify-between mb-0.5">
                                                        <p className="text-xs font-bold text-slate-800 dark:text-white">{step.step}</p>
                                                        <span className="text-[10px] font-mono text-slate-400">{step.date}</span>
                                                    </div>
                                                    {step.done && <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1"><CheckCircle2 size={10} /> Completed</span>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 rounded-xl p-4 text-xs text-amber-700 dark:text-amber-400">
                                        <p className="font-bold mb-1">Recommended Controls</p>
                                        {r.category === 'Credit' && 'Enforce single/group borrower limits · Sector-wise concentration caps · Monthly NPA monitoring'}
                                        {r.category === 'Market' && 'Duration gap analysis · Interest rate stress tests · Hedging via IRS/FRA'}
                                        {r.category === 'Operational' && 'Business continuity drills · System redundancy · Vendor SLA monitoring'}
                                        {r.category === 'Liquidity' && 'LCR buffer maintenance · Contingency funding lines · Daily stress testing'}
                                        {r.category === 'Compliance' && 'KYC remediation drive · Compliance calendar · RBI circular tracking'}
                                        {r.category === 'Cyber' && 'Penetration testing · API gateway WAF · Incident response drill'}
                                        {r.category === 'Reputational' && 'Media monitoring · Board communication policy · PR crisis plan'}
                                    </div>
                                </div>
                            )}

                            {/* EVIDENCE */}
                            {tab === 'Evidence' && (
                                <div className="space-y-3">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Supporting Documents</p>
                                    {[
                                        { name: 'Risk_Assessment_Report.pdf', type: 'Assessment', size: '1.2 MB', date: r.reviewed },
                                        { name: 'Board_Risk_Committee_Minutes.pdf', type: 'Governance', size: '840 KB', date: r.reviewed },
                                        { name: 'Control_Testing_Evidence.xlsx', type: 'Control Test', size: '2.1 MB', date: '01 Mar' },
                                        { name: 'Stress_Test_Results_Q1.pdf', type: 'Stress Test', size: '3.4 MB', date: '28 Feb' },
                                    ].map((doc, i) => (
                                        <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 hover:shadow-sm transition-all">
                                            <div className="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-900/20 flex items-center justify-center text-rose-600 flex-shrink-0">
                                                <FileText size={16} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{doc.name}</p>
                                                <p className="text-[10px] text-slate-400">{doc.type} · {doc.size} · {doc.date}</p>
                                            </div>
                                            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-neutral-700 text-xs text-slate-600 hover:bg-slate-50 transition-all flex-shrink-0">
                                                <Download size={11} /> Download
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* ACTIONS */}
                            {tab === 'Actions' && (
                                <div className="space-y-4">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Risk Management Actions</p>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {ACTIONS.map((a, i) => (
                                            <button key={i} disabled={a.disabled}
                                                className={cn('flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed', a.color)}>
                                                {a.icon} {a.label}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="bg-sky-50 dark:bg-sky-900/10 border border-sky-200 dark:border-sky-900/30 rounded-xl p-4 text-xs text-sky-700 dark:text-sky-400">
                                        All actions are logged in the Risk Governance audit trail. Board escalation requires CRO authorization.
                                    </div>
                                </div>
                            )}

                            {/* NOTES */}
                            {tab === 'Notes' && (
                                <div className="space-y-4">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Risk Management Notes</p>
                                    <div className="space-y-3">
                                        {savedNotes.map((n, i) => (
                                            <div key={i} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border border-slate-100 dark:border-neutral-800">{n}</div>
                                        ))}
                                    </div>
                                    <textarea value={note} onChange={e => setNote(e.target.value)} rows={4} placeholder="Add a risk management note..."
                                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-400/40 resize-none" />
                                    <button onClick={() => { if (note.trim()) { setSavedNotes(p => [...p, `[05 Mar] ${note}`]); setNote(''); } }}
                                        disabled={!note.trim()}
                                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white disabled:opacity-40"
                                        style={{ background: 'linear-gradient(135deg,#e11d48,#9f1239)' }}>
                                        <Send size={12} /> Save Note
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </motion.div>

            {/* Prev/Next */}
            <motion.div {...fd(0.18)} className="flex items-center justify-between gap-3">
                <button onClick={() => prev && onSelect(prev)} disabled={!prev}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">
                    <ChevronLeft size={14} /> {prev ? prev.ref : 'First'}
                </button>
                <button onClick={onBack} className="text-xs text-slate-400 hover:text-rose-600 transition-colors font-medium">↩ Back to Risk Register</button>
                <button onClick={() => next && onSelect(next)} disabled={!next}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">
                    {next ? next.ref : 'Last'} <ChevronRight size={14} />
                </button>
            </motion.div>
        </div>
    );
}
