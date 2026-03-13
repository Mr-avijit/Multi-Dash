import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ShieldAlert, ChevronRight, RefreshCw, Download, Search, Filter,
    AlertTriangle, XCircle, CheckCircle2, Clock, Eye, Zap, Activity,
    TrendingUp, TrendingDown, Bell, Shield, User, CreditCard,
    Smartphone, Globe, Lock, AlertCircle, ChevronLeft, ChevronDown,
    ArrowUpRight, MapPin, PhoneCall, Fingerprint, BadgeAlert
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';
import { Pagination, PaginationItem, PaginationPrevious, PaginationNext, PaginationEllipsis } from '@/components/ui/pagination';
import FraudAlertDetailView from './FraudAlertDetailView';

/* ── Types ── */
type Severity = 'Critical' | 'High' | 'Medium' | 'Low';
type AlertStatus = 'Open' | 'Under Investigation' | 'Resolved' | 'False Positive';
type FraudType = 'Card Skimming' | 'Phishing' | 'Account Takeover' | 'Identity Theft' | 'Insider Fraud' | 'Synthetic ID' | 'UPI Fraud' | 'Wire Fraud';
type Channel = 'ATM' | 'Online Banking' | 'Mobile App' | 'Branch' | 'UPI' | 'SWIFT' | 'POS';

interface FraudAlert {
    id: string; ref: string; type: FraudType; severity: Severity; status: AlertStatus;
    customer: string; accNo: string; channel: Channel; amount: number; location: string;
    detectedAt: string; assignedTo: string; riskScore: number; remarks: string;
}

/* ── Static Data ── */
const ALERTS: FraudAlert[] = [
    { id: 'FA001', ref: 'FRD-2025-0301', type: 'Card Skimming', severity: 'Critical', status: 'Under Investigation', customer: 'Rajesh Kumar', accNo: 'SB2934810', channel: 'ATM', amount: 48000, location: 'Andheri West, Mumbai', detectedAt: '05 Mar 05:14', assignedTo: 'Priya Menon', riskScore: 96, remarks: 'Duplicate card transactions at 3 ATMs within 20 mins' },
    { id: 'FA002', ref: 'FRD-2025-0302', type: 'Phishing', severity: 'High', status: 'Open', customer: 'Sunita Sharma', accNo: 'SB9201012', channel: 'Online Banking', amount: 25000, location: 'Pune, MH', detectedAt: '05 Mar 05:42', assignedTo: 'Arjun Nair', riskScore: 88, remarks: 'Credentials harvested via fake bank portal link' },
    { id: 'FA003', ref: 'FRD-2025-0303', type: 'Account Takeover', severity: 'Critical', status: 'Open', customer: 'Global Corp Ltd', accNo: 'CR4892310', channel: 'Mobile App', amount: 195000, location: 'Delhi NCR', detectedAt: '05 Mar 06:01', assignedTo: 'Unassigned', riskScore: 98, remarks: 'Password changed + 3 foreign IP logins in 30 min' },
    { id: 'FA004', ref: 'FRD-2025-0304', type: 'UPI Fraud', severity: 'High', status: 'Resolved', customer: 'Deepak Kulkarni', accNo: 'SB6310928', channel: 'UPI', amount: 12500, location: 'Bengaluru, KA', detectedAt: '04 Mar 23:11', assignedTo: 'Meera Iyer', riskScore: 79, remarks: 'Vishing call — victim shared OTP; funds recovered' },
    { id: 'FA005', ref: 'FRD-2025-0305', type: 'Identity Theft', severity: 'High', status: 'Under Investigation', customer: 'Sneha Patel', accNo: 'SB1029384', channel: 'Branch', detectedAt: '04 Mar 18:00', amount: 75000, location: 'Ahmedabad, GJ', assignedTo: 'Karan Shah', riskScore: 85, remarks: 'Fake ID submitted for joint account upgrade' },
    { id: 'FA006', ref: 'FRD-2025-0306', type: 'Wire Fraud', severity: 'Critical', status: 'Open', customer: 'Apex Industries', accNo: 'CR5920183', channel: 'SWIFT', amount: 1200000, location: 'International (Dubai)', detectedAt: '05 Mar 07:30', assignedTo: 'Rahul Verma', riskScore: 99, remarks: 'CEO impersonation email; wire instruction to UAE account' },
    { id: 'FA007', ref: 'FRD-2025-0307', type: 'Synthetic ID', severity: 'Medium', status: 'Under Investigation', customer: 'Unknown — Synthetic', accNo: 'SB4820193', channel: 'Online Banking', amount: 35000, location: 'Hyderabad, TS', detectedAt: '04 Mar 15:20', assignedTo: 'Priya Menon', riskScore: 72, remarks: 'Fabricated address + forged Aadhaar; confirmed ML model hit' },
    { id: 'FA008', ref: 'FRD-2025-0308', type: 'Card Skimming', severity: 'Medium', status: 'False Positive', customer: 'Rajan Malhotra', accNo: 'SB9830124', channel: 'POS', amount: 8200, location: 'Jaipur, RJ', detectedAt: '04 Mar 12:00', assignedTo: 'Arjun Nair', riskScore: 55, remarks: 'Customer confirmed genuine transaction — travel use' },
    { id: 'FA009', ref: 'FRD-2025-0309', type: 'Insider Fraud', severity: 'High', status: 'Under Investigation', customer: 'Internal — Teller', accNo: 'INT-TELLER-09', channel: 'Branch', amount: 90000, location: 'Fort Branch, Mumbai', detectedAt: '04 Mar 10:05', assignedTo: 'Rohit Sen', riskScore: 91, remarks: 'Unexplained cash withdrawals by teller — audit flagged' },
    { id: 'FA010', ref: 'FRD-2025-0310', type: 'Phishing', severity: 'Low', status: 'Resolved', customer: 'Neha Joshi', accNo: 'SB3829401', channel: 'Mobile App', amount: 2000, location: 'Pune, MH', detectedAt: '03 Mar 22:45', assignedTo: 'Meera Iyer', riskScore: 42, remarks: 'Suspicious APK installed; credentials reset; no funds lost' },
];

const TREND_7D = [
    { d: 'Mon', critical: 3, high: 5, medium: 8, low: 4 },
    { d: 'Tue', critical: 2, high: 7, medium: 6, low: 5 },
    { d: 'Wed', critical: 5, high: 9, medium: 10, low: 3 },
    { d: 'Thu', critical: 4, high: 6, medium: 7, low: 6 },
    { d: 'Fri', critical: 6, high: 11, medium: 9, low: 4 },
    { d: 'Sat', critical: 2, high: 4, medium: 5, low: 2 },
    { d: 'Sun', critical: 3, high: 8, medium: 12, low: 7 },
];

const TYPE_PIE = [
    { name: 'Card Skimming', value: 22, color: '#ef4444' },
    { name: 'Phishing', value: 19, color: '#f97316' },
    { name: 'Account Takeover', value: 17, color: '#dc2626' },
    { name: 'UPI Fraud', value: 15, color: '#f59e0b' },
    { name: 'Wire Fraud', value: 12, color: '#8b5cf6' },
    { name: 'Identity Theft', value: 9, color: '#6366f1' },
    { name: 'Others', value: 6, color: '#94a3b8' },
];

const CHANNEL_BAR = [
    { ch: 'ATM', alerts: 28 }, { ch: 'Online', alerts: 35 }, { ch: 'UPI', alerts: 42 },
    { ch: 'Mobile', alerts: 24 }, { ch: 'Branch', alerts: 12 }, { ch: 'SWIFT', alerts: 8 }, { ch: 'POS', alerts: 16 },
];

const RISK_TREND = [
    { t: '00:00', score: 62 }, { t: '04:00', score: 78 }, { t: '08:00', score: 84 },
    { t: '10:00', score: 91 }, { t: '12:00', score: 76 }, { t: '16:00', score: 88 }, { t: '20:00', score: 95 },
];

/* ── Config ── */
const SEV_CFG: Record<Severity, { badge: string; dot: string; icon: React.ReactNode }> = {
    Critical: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 ring-1 ring-red-200 dark:ring-red-900/40', dot: 'bg-red-500', icon: <XCircle size={10} /> },
    High: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400 ring-1 ring-orange-200 dark:ring-orange-900/40', dot: 'bg-orange-500', icon: <AlertTriangle size={10} /> },
    Medium: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 ring-1 ring-amber-200 dark:ring-amber-900/40', dot: 'bg-amber-400', icon: <AlertCircle size={10} /> },
    Low: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400 ring-1 ring-sky-200 dark:ring-sky-900/40', dot: 'bg-sky-400', icon: <Bell size={10} /> },
};

const STATUS_CFG: Record<AlertStatus, { badge: string; icon: React.ReactNode }> = {
    Open: { badge: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', icon: <AlertTriangle size={10} /> },
    'Under Investigation': { badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', icon: <Clock size={10} /> },
    Resolved: { badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400', icon: <CheckCircle2 size={10} /> },
    'False Positive': { badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-700 dark:text-slate-400', icon: <Shield size={10} /> },
};

const CHANNEL_ICON: Record<Channel, React.ReactNode> = {
    ATM: <CreditCard size={11} />, 'Online Banking': <Globe size={11} />,
    'Mobile App': <Smartphone size={11} />, Branch: <MapPin size={11} />,
    UPI: <Zap size={11} />, SWIFT: <ArrowUpRight size={11} />, POS: <CreditCard size={11} />,
};

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const Tip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2.5 text-xs">
            <p className="font-bold text-slate-600 dark:text-slate-300 mb-1">{label}</p>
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


const PAGE_SIZE = 5;

/* ── Main Component ── */
export default function FraudAlerts() {
    const [search, setSearch] = useState('');
    const [sevFilter, setSevFilter] = useState<Severity | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<AlertStatus | 'All'>('All');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<FraudAlert | null>(null);

    const filtered = useMemo(() => ALERTS.filter(a =>
        (sevFilter === 'All' || a.severity === sevFilter) &&
        (statusFilter === 'All' || a.status === statusFilter) &&
        (!search || a.customer.toLowerCase().includes(search.toLowerCase()) ||
            a.ref.toLowerCase().includes(search.toLowerCase()) ||
            a.type.toLowerCase().includes(search.toLowerCase()))
    ), [sevFilter, statusFilter, search]);

    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const pages = (() => {
        if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
        const r: (number | string)[] = [1];
        const s = Math.max(2, page - 2), e = Math.min(totalPages - 1, page + 2);
        if (s > 2) r.push('...');
        for (let i = s; i <= e; i++) r.push(i);
        if (e < totalPages - 1) r.push('...');
        r.push(totalPages);
        return r;
    })();

    const critical = ALERTS.filter(a => a.severity === 'Critical').length;
    const open = ALERTS.filter(a => a.status === 'Open').length;
    const investigating = ALERTS.filter(a => a.status === 'Under Investigation').length;
    const resolved = ALERTS.filter(a => a.status === 'Resolved').length;
    const totalRisk = ALERTS.reduce((s, a) => s + a.amount, 0);

    /* Guard — show detail page when a row is selected */
    if (selected) return (
        <FraudAlertDetailView
            alert={selected}
            allAlerts={filtered}
            onBack={() => setSelected(null)}
            onSelect={setSelected}
        />
    );

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <span className="font-medium text-slate-500">Fraud & Risk Management</span>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-semibold">Fraud Alerts</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-lg shadow-red-200 dark:shadow-none" style={{ background: 'linear-gradient(135deg,#ef4444,#dc2626)' }}>
                            <ShieldAlert size={17} />
                        </div>
                        Fraud Alerts Dashboard
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        {ALERTS.length} alerts today ·
                        <span className="text-red-600 font-bold"> {critical} critical</span> ·
                        <span className="text-amber-600 font-bold"> {open} open</span> ·
                        <span className="text-violet-600 font-bold"> {fmt(totalRisk)} at risk</span>
                    </p>
                </div>
                <div className="flex gap-2">
                    <motion.button
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl text-white shadow-md shadow-red-200 dark:shadow-none"
                        style={{ background: 'linear-gradient(135deg,#ef4444,#dc2626)' }}>
                        <RefreshCw size={13} /> Refresh
                    </motion.button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* Live Pulse Banner */}
            <div {...fd(0.05)} className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-gradient-to-r from-red-50 to-rose-50 dark:from-red-900/10 dark:to-rose-900/10 border border-red-100 dark:border-red-900/30">
                <div className="relative flex-shrink-0">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="absolute inset-0 w-3 h-3 rounded-full bg-red-500 animate-ping opacity-60" />
                </div>
                <p className="text-xs font-bold text-red-700 dark:text-red-400">LIVE MONITORING</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">· Real-time ML-based fraud detection active · Last scan: <span className="font-semibold text-slate-700 dark:text-slate-300">05 Mar 2025, 02:03 IST</span></p>
                <span className="ml-auto text-[10px] font-bold px-2.5 py-1 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 flex-shrink-0">{critical} CRITICAL</span>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                    { l: 'Total Alerts', v: ALERTS.length, sub: 'Today', icon: <Bell size={15} />, from: 'from-slate-700', to: 'to-slate-900', delta: '+18%', up: false },
                    { l: 'Critical', v: critical, sub: 'Immediate action', icon: <XCircle size={15} />, from: 'from-red-500', to: 'to-rose-700', delta: `${critical} alerts`, up: false },
                    { l: 'Open / Unresolved', v: open, sub: 'Pending action', icon: <AlertTriangle size={15} />, from: 'from-orange-400', to: 'to-red-500', delta: 'Urgent', up: false },
                    { l: 'Investigating', v: investigating, sub: 'Cases active', icon: <Activity size={15} />, from: 'from-amber-400', to: 'to-orange-500', delta: 'In progress', up: null as any },
                    { l: 'Resolved Today', v: resolved, sub: 'Closed cases', icon: <CheckCircle2 size={15} />, from: 'from-emerald-500', to: 'to-teal-600', delta: '80% SLA', up: true },
                ].map((k, i) => (
                    <div key={k.l} {...fd(i * 0.06)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.from, k.to)}>{k.icon}</div>
                            {k.up !== null && (
                                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5', k.up ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' : 'bg-red-50 text-red-600 dark:bg-red-900/20')}>
                                    {k.up ? <TrendingUp size={8} /> : <TrendingDown size={8} />} {k.delta}
                                </span>
                            )}
                        </div>
                        <p className="text-2xl font-black text-slate-800 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* Amount at Risk + Score Strip */}
            <div {...fd(0.12)} className="grid sm:grid-cols-3 gap-4">
                {[
                    { l: 'Total Amount at Risk', v: fmt(totalRisk), sub: 'All open + investigating', accent: 'border-l-4 border-l-red-500', vcolor: 'text-red-600' },
                    { l: 'Avg. Risk Score', v: `${(ALERTS.reduce((s, a) => s + a.riskScore, 0) / ALERTS.length).toFixed(0)}/100`, sub: 'ML model weighted avg', accent: 'border-l-4 border-l-orange-500', vcolor: 'text-orange-600' },
                    { l: 'False Positive Rate', v: `${((ALERTS.filter(a => a.status === 'False Positive').length / ALERTS.length) * 100).toFixed(0)}%`, sub: 'Model accuracy indicator', accent: 'border-l-4 border-l-emerald-500', vcolor: 'text-emerald-600' },
                ].map((k, i) => (
                    <div key={k.l} className={cn('bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4', k.accent)}>
                        <p className={cn('text-xl font-black', k.vcolor)}>{k.v}</p>
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{k.l}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* 7-Day Trend */}
                <div {...fd(0.14)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white">Alert Trend — 7 Days</p>
                            <p className="text-[11px] text-slate-400">By severity level</p>
                        </div>
                        <div className="flex gap-3 flex-wrap">
                            {[{ l: 'Critical', c: '#ef4444' }, { l: 'High', c: '#f97316' }, { l: 'Medium', c: '#f59e0b' }, { l: 'Low', c: '#0ea5e9' }].map(x => (
                                <div key={x.l} className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ background: x.c }} /><span className="text-[10px] text-slate-400">{x.l}</span></div>
                            ))}
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={TREND_7D} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={2}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<Tip />} />
                                <Bar isAnimationActive={false} dataKey="critical" name="Critical" fill="#ef4444" radius={[3, 3, 0, 0]} barSize={10} />
                                <Bar isAnimationActive={false} dataKey="high" name="High" fill="#f97316" radius={[3, 3, 0, 0]} barSize={10} />
                                <Bar isAnimationActive={false} dataKey="medium" name="Medium" fill="#f59e0b" radius={[3, 3, 0, 0]} barSize={10} />
                                <Bar isAnimationActive={false} dataKey="low" name="Low" fill="#0ea5e9" radius={[3, 3, 0, 0]} barSize={10} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Fraud Type Donut */}
                <div {...fd(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Fraud Type Mix</p>
                    <p className="text-[11px] text-slate-400 mb-3">by alert volume %</p>
                    <div className="h-[110px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={TYPE_PIE} cx="50%" cy="50%" innerRadius={30} outerRadius={52} paddingAngle={3} dataKey="value">
                                    {TYPE_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [`${v}%`, '']} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-1.5 mt-1">
                        {TYPE_PIE.slice(0, 5).map(e => (
                            <div key={e.name} className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: e.color }} />
                                <span className="text-[10px] text-slate-500 flex-1 truncate">{e.name}</span>
                                <div className="w-12 h-1 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ background: e.color }} />
                                </div>
                                <span className="text-[10px] font-bold" style={{ color: e.color }}>{e.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Channel Distribution + Risk Score Line */}
            <div className="grid lg:grid-cols-2 gap-4">
                {/* Channel Bar */}
                <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Alerts by Channel</p>
                    <p className="text-[11px] text-slate-400 mb-4">Where fraud is being detected</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={CHANNEL_BAR} layout="vertical" margin={{ top: 0, right: 8, left: 8, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" horizontal={false} />
                                <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis type="category" dataKey="ch" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={48} />
                                <Tooltip content={<Tip />} />
                                <Bar isAnimationActive={false} dataKey="alerts" name="Alerts" radius={[0, 4, 4, 0]} barSize={12}>
                                    {CHANNEL_BAR.map((_, i) => <Cell key={i} fill={i % 2 === 0 ? '#ef4444' : '#f97316'} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Intraday Risk Score */}
                <div {...fd(0.2)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Intraday Risk Score</p>
                    <p className="text-[11px] text-slate-400 mb-4">Aggregate fraud risk level — 05 Mar</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={RISK_TREND} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gRisk" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="t" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                                <Tooltip content={<Tip />} />
                                <Area isAnimationActive={false} dataKey="score" name="Risk Score" stroke="#ef4444" strokeWidth={2.5} fill="url(#gRisk)" dot={false} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Alert Register */}
            <div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1">
                        <BadgeAlert size={16} className="text-red-500 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Alert Register</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-50 dark:bg-red-900/20 text-red-600 font-bold">{filtered.length} records</span>
                    </div>
                    <div className="relative">
                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Alert / customer / type..."
                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-400/40 w-44" />
                    </div>
                    <select value={sevFilter} onChange={e => setSevFilter(e.target.value as any)}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 focus:outline-none">
                        {['All', 'Critical', 'High', 'Medium', 'Low'].map(s => <option key={s}>{s}</option>)}
                    </select>
                    <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as any)}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 focus:outline-none">
                        {['All', 'Open', 'Under Investigation', 'Resolved', 'False Positive'].map(s => <option key={s}>{s}</option>)}
                    </select>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[900px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['Reference', 'Type', 'Severity', 'Customer / Account', 'Channel', 'Amount at Risk', 'Risk Score', 'Status', 'Assigned To', 'Detected At'].map(h => (
                                    <th key={h} className="text-[10px] font-medium text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {paginated.map((a, i) => {
                                const sc = SEV_CFG[a.severity];
                                const st = STATUS_CFG[a.status];
                                return (
                                    <tr key={a.id}
                                        onClick={() => setSelected(a)}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-red-50/30 dark:hover:bg-red-900/5 transition-colors cursor-pointer group">
                                        <td className="py-3.5 pl-4 pr-2">
                                            <div className="flex items-center gap-1.5">
                                                <div className={cn('w-2 h-2 rounded-full flex-shrink-0 animate-pulse', sc.dot)} />
                                                <span className="text-[10px] font-mono text-slate-500">{a.ref}</span>
                                            </div>
                                        </td>
                                        <td className="py-3.5 pl-4 pr-2"><span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{a.type}</span></td>
                                        <td className="py-3.5 pl-4 pr-2">
                                            <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 w-fit', sc.badge)}>{sc.icon} {a.severity}</span>
                                        </td>
                                        <td className="py-3.5 pl-4 pr-2">
                                            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{a.customer}</p>
                                            <p className="text-[10px] font-mono text-slate-400">{a.accNo}</p>
                                        </td>
                                        <td className="py-3.5 pl-4 pr-2">
                                            <span className="text-[10px] text-slate-500 flex items-center gap-1">{CHANNEL_ICON[a.channel]}{a.channel}</span>
                                        </td>
                                        <td className="py-3.5 pl-4 pr-2">
                                            <span className="text-xs font-black text-red-600">{fmt(a.amount)}</span>
                                        </td>
                                        <td className="py-3.5 pl-4 pr-2">
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-12 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                    <div className="h-full rounded-full" style={{ width: `${a.riskScore}%`, background: a.riskScore >= 90 ? '#ef4444' : a.riskScore >= 70 ? '#f97316' : '#f59e0b' }} />
                                                </div>
                                                <span className={cn('text-[10px] font-black', a.riskScore >= 90 ? 'text-red-600' : a.riskScore >= 70 ? 'text-orange-500' : 'text-amber-500')}>{a.riskScore}</span>
                                            </div>
                                        </td>
                                        <td className="py-3.5 pl-4 pr-2">
                                            <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 w-fit', st.badge)}>{st.icon} {a.status}</span>
                                        </td>
                                        <td className="py-3.5 pl-4 pr-2">
                                            <div className="flex items-center gap-1">
                                                <User size={10} className="text-slate-400 flex-shrink-0" />
                                                <span className={cn('text-[10px]', a.assignedTo === 'Unassigned' ? 'text-red-500 font-bold' : 'text-slate-500')}>{a.assignedTo}</span>
                                            </div>
                                        </td>
                                        <td className="py-3.5 pl-4 pr-4">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="text-[10px] text-slate-400">{a.detectedAt}</span>
                                                <Eye size={12} className="text-slate-300 group-hover:text-red-400 transition-colors flex-shrink-0" />
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Empty state */}
                {filtered.length === 0 && (
                    <div className="py-16 text-center">
                        <ShieldAlert size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                        <p className="text-sm font-semibold text-slate-400">No alerts match your filters</p>
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="p-4 border-t border-slate-100 dark:border-neutral-800 overflow-x-auto">
                        <Pagination>
                            <PaginationPrevious onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} />
                            {pages.map((p, i) => p === '...' ? <PaginationEllipsis key={`e${i}`} /> :
                                <PaginationItem key={p} isActive={p === page} onClick={() => setPage(p as number)}>{p}</PaginationItem>)}
                            <PaginationNext onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} />
                        </Pagination>
                    </div>
                )}
            </div>

        </div>
    );
}
