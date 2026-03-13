import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Shield, AlertTriangle, CheckCircle2, Clock, TrendingUp, TrendingDown,
    Eye, Download, RefreshCw, Search, Filter, Activity, Globe, User,
    Banknote, ChevronRight, FileText, AlertCircle, XCircle, BarChart2,
    Fingerprint, Zap, Lock, ArrowUpRight
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
    RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import AMLAlertDetailView from './AMLAlertDetailView';
import AMLScanPage from './AMLScanPage';

/* ── Types ── */
type AlertLevel = 'Critical' | 'High' | 'Medium' | 'Low';
type AlertStatus = 'Open' | 'Investigating' | 'Cleared' | 'Escalated';
interface AMLAlert {
    id: string; ref: string; level: AlertLevel; status: AlertStatus;
    rule: string; customer: string; accNo: string; amount: number;
    location: string; detectedAt: string; assignedTo: string; riskScore: number;
    reason: string; txnCount: number;
}

/* ── Static Data ── */
const ALERTS: AMLAlert[] = [
    { id: 'A01', ref: 'AML-2025-0401', level: 'Critical', status: 'Open', rule: 'Structuring Pattern', customer: 'Anil Kapoor', accNo: 'SB1029384', amount: 4850000, location: 'Mumbai, MH', detectedAt: '05 Mar 10:12', assignedTo: 'Priya Menon', riskScore: 97, reason: '22 cash deposits just below ₹2L threshold across 5 branches in 48h', txnCount: 22 },
    { id: 'A02', ref: 'AML-2025-0402', level: 'Critical', status: 'Escalated', rule: 'Sanctions Match', customer: 'Unknown Entity', accNo: 'CR4892310', amount: 1200000, location: 'Delhi NCR', detectedAt: '05 Mar 09:40', assignedTo: 'Rahul Verma', riskScore: 99, reason: 'Partial name match against OFAC SDN list — cross-border wire to UAE', txnCount: 3 },
    { id: 'A03', ref: 'AML-2025-0403', level: 'High', status: 'Investigating', rule: 'Velocity Anomaly', customer: 'Global Traders Pvt', accNo: 'CR5920183', amount: 2950000, location: 'Ahmedabad, GJ', detectedAt: '05 Mar 08:55', assignedTo: 'Meera Iyer', riskScore: 88, reason: '38 transactions in 3 days — velocity 14x above peer group baseline', txnCount: 38 },
    { id: 'A04', ref: 'AML-2025-0404', level: 'High', status: 'Open', rule: 'Layering Detected', customer: 'Rajan Mehta', accNo: 'SB3829401', amount: 1850000, location: 'Chennai, TN', detectedAt: '05 Mar 08:20', assignedTo: 'Arjun Nair', riskScore: 86, reason: '3-hop fund layering via shell company accounts detected in graph analysis', txnCount: 11 },
    { id: 'A05', ref: 'AML-2025-0405', level: 'High', status: 'Investigating', rule: 'High-Risk Geography', customer: 'Apex Industries', accNo: 'CR5920183', amount: 12000000, location: 'International (Dubai)', detectedAt: '04 Mar 22:10', assignedTo: 'Priya Menon', riskScore: 94, reason: 'SWIFT transfer to FATF grey-listed jurisdiction — no apparent business purpose', txnCount: 1 },
    { id: 'A06', ref: 'AML-2025-0406', level: 'Medium', status: 'Investigating', rule: 'Dormant Reactivation', customer: 'Sunita Sharma', accNo: 'SB9201012', amount: 750000, location: 'Pune, MH', detectedAt: '04 Mar 18:33', assignedTo: 'Meera Iyer', riskScore: 72, reason: 'Account dormant 18 months — sudden high-value inflow followed by immediate withdrawal', txnCount: 4 },
    { id: 'A07', ref: 'AML-2025-0407', level: 'Medium', status: 'Open', rule: 'Round-Trip Funds', customer: 'Neha Enterprises', accNo: 'CR8291034', amount: 3200000, location: 'Hyderabad, TS', detectedAt: '04 Mar 15:20', assignedTo: 'Karan Shah', riskScore: 68, reason: 'Funds returned to originating account within 48h via 2 intermediate entities', txnCount: 6 },
    { id: 'A08', ref: 'AML-2025-0408', level: 'Low', status: 'Cleared', rule: 'PEP Transaction', customer: 'Kavita Singh', accNo: 'SB7193820', amount: 490000, location: 'Jaipur, RJ', detectedAt: '04 Mar 11:05', assignedTo: 'Rohit Sen', riskScore: 44, reason: 'PEP designation — transaction within expected range, cleared after EDD', txnCount: 2 },
];

const TREND_DATA = [
    { m: 'Sep', critical: 4, high: 8, medium: 12, low: 6 },
    { m: 'Oct', critical: 6, high: 10, medium: 15, low: 8 },
    { m: 'Nov', critical: 5, high: 12, medium: 11, low: 9 },
    { m: 'Dec', critical: 8, high: 9, medium: 14, low: 5 },
    { m: 'Jan', critical: 7, high: 14, medium: 18, low: 11 },
    { m: 'Feb', critical: 9, high: 11, medium: 13, low: 7 },
    { m: 'Mar', critical: 3, high: 5, medium: 6, low: 3 },
];

const RULE_BREAKDOWN = [
    { rule: 'Structuring', count: 28, color: '#ef4444' },
    { rule: 'Velocity Anomaly', count: 22, color: '#f97316' },
    { rule: 'Layering', count: 18, color: '#7c3aed' },
    { rule: 'Sanctions Match', count: 8, color: '#dc2626' },
    { rule: 'High-Risk Geo', count: 14, color: '#f59e0b' },
    { rule: 'PEP Txn', count: 10, color: '#0ea5e9' },
];

const GEO_RISK = [
    { geo: 'Maharashtra', alerts: 22, risk: 88 },
    { geo: 'Delhi NCR', alerts: 18, risk: 82 },
    { geo: 'Tamil Nadu', alerts: 14, risk: 74 },
    { geo: 'Gujarat', alerts: 11, risk: 68 },
    { geo: 'Karnataka', alerts: 9, risk: 60 },
    { geo: 'International', alerts: 6, risk: 95 },
];

const RADAR_DATA = [
    { subject: 'Structuring', A: 85 },
    { subject: 'Layering', A: 70 },
    { subject: 'Sanctions', A: 40 },
    { subject: 'Velocity', A: 78 },
    { subject: 'Geo Risk', A: 62 },
    { subject: 'PEP', A: 45 },
];

const DAILY_ALERTS = [
    { d: 'Day 1', alerts: 8 }, { d: 'Day 2', alerts: 12 }, { d: 'Day 3', alerts: 7 },
    { d: 'Day 4', alerts: 15 }, { d: 'Day 5', alerts: 11 }, { d: 'Day 6', alerts: 18 }, { d: 'Day 7', alerts: 9 },
];

/* ── Config ── */
const LEVEL_CFG: Record<AlertLevel, { badge: string; dot: string; row: string }> = {
    Critical: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 ring-1 ring-red-200', dot: 'bg-red-500', row: 'hover:bg-red-50/30 dark:hover:bg-red-900/5' },
    High: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400 ring-1 ring-orange-200', dot: 'bg-orange-500', row: 'hover:bg-orange-50/30 dark:hover:bg-orange-900/5' },
    Medium: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 ring-1 ring-amber-200', dot: 'bg-amber-400', row: 'hover:bg-amber-50/30 dark:hover:bg-amber-900/5' },
    Low: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400 ring-1 ring-sky-200', dot: 'bg-sky-400', row: 'hover:bg-sky-50/30 dark:hover:bg-sky-900/5' },
};
const STATUS_CFG: Record<AlertStatus, { badge: string; icon: React.ReactNode }> = {
    Open: { badge: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', icon: <AlertCircle size={10} /> },
    Investigating: { badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', icon: <Clock size={10} /> },
    Cleared: { badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400', icon: <CheckCircle2 size={10} /> },
    Escalated: { badge: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400', icon: <ArrowUpRight size={10} /> },
};

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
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


const PAGE_SIZE = 6;

export default function AMLMonitor() {
    const [search, setSearch] = useState('');
    const [levelFilter, setLevelFilter] = useState<AlertLevel | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<AlertStatus | 'All'>('All');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<AMLAlert | null>(null);
    const [showScan, setShowScan] = useState(false);

    const filtered = useMemo(() => ALERTS.filter(a =>
        (levelFilter === 'All' || a.level === levelFilter) &&
        (statusFilter === 'All' || a.status === statusFilter) &&
        (!search || a.customer.toLowerCase().includes(search.toLowerCase()) ||
            a.ref.toLowerCase().includes(search.toLowerCase()) ||
            a.rule.toLowerCase().includes(search.toLowerCase()))
    ), [levelFilter, statusFilter, search]);

    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

    const totalAlerts = ALERTS.length;
    const critical = ALERTS.filter(a => a.level === 'Critical').length;
    const open = ALERTS.filter(a => a.status === 'Open').length;
    const escalated = ALERTS.filter(a => a.status === 'Escalated').length;
    const cleared = ALERTS.filter(a => a.status === 'Cleared').length;
    const totalExposure = ALERTS.reduce((s, a) => s + a.amount, 0);
    const avgRisk = Math.round(ALERTS.reduce((s, a) => s + a.riskScore, 0) / ALERTS.length);

    /* ── Page guards ── */
    if (showScan) return <AMLScanPage onClose={() => setShowScan(false)} />;
    if (selected) return (
        <AMLAlertDetailView
            alert={selected}
            allAlerts={filtered}
            onBack={() => setSelected(null)}
            onSelect={setSelected}
        />
    );

    return (
        <div className="space-y-6 pb-12">
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <Shield size={11} /><span className="font-medium text-slate-500">Fraud & Risk Management</span>
                        <ChevronRight size={12} /><span className="text-slate-700 dark:text-slate-300 font-semibold">AML Monitor</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-200/60 dark:shadow-none"
                            style={{ background: 'linear-gradient(135deg,#059669,#0d9488)' }}>
                            <Shield size={18} />
                        </div>
                        AML (Anti-Money Laundering) Monitor
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        {totalAlerts} active alerts ·<span className="text-red-600 font-bold"> {critical} critical</span> ·
                        <span className="text-violet-600 font-bold"> {escalated} escalated</span> ·
                        <span className="text-emerald-600 font-bold"> {cleared} cleared</span> ·
                        <span className="text-slate-600 dark:text-slate-300 font-bold"> {fmt(totalExposure)} exposure</span>
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    {[
                        { label: 'Export', icon: <Download size={13} /> },
                        { label: 'Refresh', icon: <RefreshCw size={13} /> },
                    ].map(b => (
                        <motion.button key={b.label} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                            {b.icon} {b.label}
                        </motion.button>
                    ))}
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        onClick={() => setShowScan(true)}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md shadow-emerald-200 dark:shadow-none"
                        style={{ background: 'linear-gradient(135deg,#059669,#0d9488)' }}>
                        <Lock size={13} /> Run Full AML Scan
                    </motion.button>
                </div>
            </motion.div>

            {/* ── Live status banner ── */}
            <motion.div {...fd(0.04)} className="flex items-center gap-3 px-5 py-3 rounded-2xl border"
                style={{ background: 'linear-gradient(to right, #f0fdf4, #f0fdfa)', borderColor: '#bbf7d0' }}>
                <div className="relative flex-shrink-0">
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    <div className="absolute inset-0 w-3 h-3 rounded-full bg-emerald-500 animate-ping opacity-60" />
                </div>
                <p className="text-xs font-bold text-emerald-700">AML ENGINE LIVE</p>
                <p className="text-xs text-slate-500">· 247 rules active · FATF Recommendation 20 · RBI AML Master Direction 2023 · Last scan: 05 Mar 04:08 IST</p>
                <span className="ml-auto text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 flex-shrink-0 whitespace-nowrap">
                    {open} OPEN ALERTS
                </span>
            </motion.div>

            {/* ── KPI Row 1 ── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                    { l: 'Total Alerts', v: totalAlerts, sub: 'This period', icon: <AlertTriangle size={15} />, from: 'from-slate-700', to: 'to-slate-900', delta: '+8%', up: false },
                    { l: 'Critical', v: critical, sub: 'Immediate action', icon: <XCircle size={15} />, from: 'from-red-500', to: 'to-rose-700', delta: `${critical} alerts`, up: false },
                    { l: 'Open', v: open, sub: 'Awaiting action', icon: <AlertCircle size={15} />, from: 'from-orange-400', to: 'to-amber-600', delta: 'Action due', up: false },
                    { l: 'Escalated', v: escalated, sub: 'LEA / Regulator', icon: <ArrowUpRight size={15} />, from: 'from-violet-500', to: 'to-purple-700', delta: 'Escalated', up: false },
                    { l: 'Cleared', v: cleared, sub: 'False positive / OK', icon: <CheckCircle2 size={15} />, from: 'from-emerald-500', to: 'to-teal-600', delta: '100% SLA', up: true },
                    { l: 'Avg Risk Score', v: avgRisk, sub: 'ML weighted', icon: <Activity size={15} />, from: 'from-sky-500', to: 'to-blue-700', delta: '/100', up: null as any },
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

            {/* ── KPI Row 2 — Accent Strips ── */}
            <div className="grid sm:grid-cols-3 gap-4">
                {[
                    { l: 'Total Flagged Exposure', v: fmt(totalExposure), sub: 'Across all active AML alerts', accent: 'border-l-4 border-l-red-500', vcolor: 'text-red-600' },
                    { l: 'Detection Rate', v: '94.2%', sub: 'ML model accuracy this month', accent: 'border-l-4 border-l-emerald-500', vcolor: 'text-emerald-600' },
                    { l: 'False Positive Rate', v: '12.5%', sub: 'Alerts cleared without action', accent: 'border-l-4 border-l-amber-400', vcolor: 'text-amber-500' },
                ].map((k, i) => (
                    <motion.div key={k.l} {...fd(0.12 + i * 0.04)} className={cn('bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4', k.accent)}>
                        <p className={cn('text-2xl font-black', k.vcolor)}>{k.v}</p>
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{k.l}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{k.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* ── Charts Row 1 ── */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Alert Trend */}
                <motion.div {...fd(0.16)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white">Monthly AML Alert Trend</p>
                            <p className="text-[11px] text-slate-400">By severity level — last 7 months</p>
                        </div>
                        <div className="flex gap-3 flex-wrap">
                            {[{ l: 'Critical', c: '#ef4444' }, { l: 'High', c: '#f97316' }, { l: 'Medium', c: '#f59e0b' }, { l: 'Low', c: '#94a3b8' }].map(x => (
                                <div key={x.l} className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ background: x.c }} /><span className="text-[10px] text-slate-400">{x.l}</span></div>
                            ))}
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={TREND_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={2}>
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

                {/* Rule Breakdown Donut */}
                <motion.div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Rule Breakdown</p>
                    <p className="text-[11px] text-slate-400 mb-3">Alerts by AML rule type</p>
                    <div className="h-[110px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={RULE_BREAKDOWN} cx="50%" cy="50%" innerRadius={28} outerRadius={50} paddingAngle={3} dataKey="count">
                                    {RULE_BREAKDOWN.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [v, 'Alerts']} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-1.5 mt-1">
                        {RULE_BREAKDOWN.slice(0, 5).map(e => (
                            <div key={e.rule} className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: e.color }} />
                                <span className="text-[10px] text-slate-500 flex-1 truncate">{e.rule}</span>
                                <div className="w-12 h-1 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ width: `${(e.count / 28) * 100}%`, background: e.color }} />
                                </div>
                                <span className="text-[10px] font-bold" style={{ color: e.color }}>{e.count}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* ── Charts Row 2 ── */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Daily Alert Volume */}
                <motion.div {...fd(0.2)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Daily Alert Volume</p>
                    <p className="text-[11px] text-slate-400 mb-4">AML alerts triggered — last 7 days</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={DAILY_ALERTS} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gAML" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#059669" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Area isAnimationActive={false} dataKey="alerts" name="Alerts" stroke="#059669" strokeWidth={2.5} fill="url(#gAML)" dot={{ fill: '#059669', r: 3, strokeWidth: 0 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Geographic Risk */}
                <motion.div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Geographic Risk Heatmap</p>
                    <p className="text-[11px] text-slate-400 mb-4">Alert density by region</p>
                    <div className="space-y-2.5">
                        {GEO_RISK.map(g => (
                            <div key={g.geo} className="flex items-center gap-3">
                                <span className="text-[11px] text-slate-500 w-28 flex-shrink-0">{g.geo}</span>
                                <div className="flex-1 h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full transition-all"
                                        style={{ width: `${(g.alerts / 22) * 100}%`, background: g.risk >= 90 ? '#ef4444' : g.risk >= 75 ? '#f97316' : g.risk >= 60 ? '#f59e0b' : '#10b981' }} />
                                </div>
                                <span className="text-[10px] font-bold text-slate-500 w-8 text-right">{g.alerts}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Risk Profile Radar */}
                <motion.div {...fd(0.24)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">AML Risk Profile</p>
                    <p className="text-[11px] text-slate-400 mb-2">Rule intensity by category</p>
                    <div className="h-[190px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart data={RADAR_DATA} margin={{ top: 0, right: 16, left: 16, bottom: 0 }}>
                                <PolarGrid stroke="rgba(0,0,0,0.06)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: '#94a3b8' }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 8, fill: '#94a3b8' }} />
                                <Radar name="Risk" dataKey="A" stroke="#059669" fill="#059669" fillOpacity={0.18} strokeWidth={2} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            {/* ── AML Alerts Table ── */}
            <motion.div {...fd(0.26)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Filters */}
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <BarChart2 size={16} className="text-emerald-500 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">AML Alert Register</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 font-bold">{filtered.length} alerts</span>
                    </div>
                    <div className="relative">
                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                            placeholder="Search alert / customer..."
                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/40 w-44" />
                    </div>
                    <select value={levelFilter} onChange={e => { setLevelFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'Critical', 'High', 'Medium', 'Low'].map(s => <option key={s}>{s}</option>)}
                    </select>
                    <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'Open', 'Investigating', 'Cleared', 'Escalated'].map(s => <option key={s}>{s}</option>)}
                    </select>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1000px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['Alert Ref', 'AML Rule', 'Level', 'Customer / Account', 'Amount', 'Risk Score', 'Txns', 'Location', 'Status', 'Assigned', ''].map(h => (
                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {paginated.map((a, i) => {
                                    const lc = LEVEL_CFG[a.level];
                                    const sc = STATUS_CFG[a.status];
                                    return (
                                        <motion.tr key={a.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.04, duration: 0.22 }}
                                            onClick={() => setSelected(a)}
                                            className={cn('border-b border-slate-50 dark:border-neutral-800/50 last:border-0 transition-colors cursor-pointer group', lc.row)}>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn('w-2 h-2 rounded-full flex-shrink-0', lc.dot)} />
                                                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{a.ref}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2"><span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{a.rule}</span></td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', lc.badge)}>
                                                    <div className={cn('w-1 h-1 rounded-full', lc.dot)} />{a.level}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{a.customer}</p>
                                                <p className="text-[10px] font-mono text-slate-400">{a.accNo}</p>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2"><span className="text-xs font-black text-red-600">{fmt(a.amount)}</span></td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-1.5">
                                                    <div className="w-10 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                        <div className="h-full rounded-full" style={{ width: `${a.riskScore}%`, background: a.riskScore >= 90 ? '#ef4444' : a.riskScore >= 70 ? '#f97316' : '#f59e0b' }} />
                                                    </div>
                                                    <span className={cn('text-[10px] font-black', a.riskScore >= 90 ? 'text-red-600' : a.riskScore >= 70 ? 'text-orange-500' : 'text-amber-500')}>{a.riskScore}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2"><span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">{a.txnCount}</span></td>
                                            <td className="py-3.5 pl-4 pr-2"><span className="text-[10px] text-slate-500">{a.location}</span></td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 w-fit', sc.badge)}>{sc.icon}{a.status}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-1">
                                                    <User size={10} className="text-slate-400 flex-shrink-0" />
                                                    <span className="text-[10px] text-slate-500">{a.assignedTo.split(' ')[0]}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-4">
                                                <Eye size={13} className="text-slate-300 group-hover:text-emerald-500 transition-colors" />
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
                        <Shield size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                        <p className="text-sm font-semibold text-slate-400">No AML alerts match your filters</p>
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
                                style={p === page ? { background: 'linear-gradient(135deg,#059669,#0d9488)' } : {}}>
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
