import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ShieldX, ShieldAlert, AlertTriangle, CheckCircle2, XCircle,
    Search, Download, ChevronDown, Eye, MoreHorizontal,
    MapPin, Calendar, Clock, FileText, Building2, User,
    ArrowUpRight, Ban, Flag, Activity, TrendingDown, RefreshCw,
    Filter, Lock, Unlock, ChevronRight
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer
} from 'recharts';
import BlacklistCaseDetail from './BlacklistCaseDetail';
import AddToBlacklist from './AddToBlacklist';

// ─── Types ────────────────────────────────────────────────────────────────────
type BLStatus = 'Active' | 'Under Review' | 'Appealing' | 'Cleared';
type BLReason = 'Fraud' | 'AML' | 'Defaulter' | 'Identity Theft' | 'Compliance' | 'Court Order';
type Severity = 'Critical' | 'High' | 'Medium' | 'Low';

interface BLRecord {
    id: string; name: string; customerId: string; city: string;
    reason: BLReason; severity: Severity; status: BLStatus;
    blacklistedOn: string; reviewDate: string;
    flaggedBy: string; caseRef: string; notes: string;
    balance: number; lossExposure: number;
}

// ─── Mock Data ─────────────────────────────────────────────────────────────────
const blTrend = [
    { m: 'Sep', added: 12, cleared: 4, active: 98 },
    { m: 'Oct', added: 18, cleared: 6, active: 110 },
    { m: 'Nov', added: 9, cleared: 8, active: 111 },
    { m: 'Dec', added: 21, cleared: 5, active: 127 },
    { m: 'Jan', added: 14, cleared: 9, active: 132 },
    { m: 'Feb', added: 11, cleared: 7, active: 136 },
];
const reasonBreakdown = [
    { name: 'Fraud', value: 38, color: '#ef4444' },
    { name: 'AML', value: 24, color: '#f97316' },
    { name: 'Defaulter', value: 18, color: '#eab308' },
    { name: 'Identity Theft', value: 10, color: '#8b5cf6' },
    { name: 'Court Order', value: 6, color: '#6366f1' },
    { name: 'Compliance', value: 4, color: '#3b82f6' },
];
const geoRisk = [
    { city: 'Mumbai', cases: 42, risk: 'Critical' },
    { city: 'Delhi', cases: 31, risk: 'High' },
    { city: 'Bangalore', cases: 24, risk: 'High' },
    { city: 'Pune', cases: 18, risk: 'Medium' },
    { city: 'Chennai', cases: 12, risk: 'Medium' },
    { city: 'Kolkata', cases: 9, risk: 'Low' },
];
const resolutionTrend = [
    { m: 'Sep', resolved: 4, avgDays: 28 },
    { m: 'Oct', resolved: 6, avgDays: 24 },
    { m: 'Nov', resolved: 8, avgDays: 21 },
    { m: 'Dec', resolved: 5, avgDays: 19 },
    { m: 'Jan', resolved: 9, avgDays: 16 },
    { m: 'Feb', resolved: 7, avgDays: 14 },
];
const severityData = [
    { s: 'Critical', n: 22, color: '#ef4444' },
    { s: 'High', n: 48, color: '#f97316' },
    { s: 'Medium', n: 41, color: '#eab308' },
    { s: 'Low', n: 25, color: '#6366f1' },
];

const RECORDS: BLRecord[] = [
    { id: 'BL-10041', name: 'Ramesh Gupta', customerId: 'CIF-00291', city: 'Mumbai', reason: 'Fraud', severity: 'Critical', status: 'Active', blacklistedOn: '14 Jan 2025', reviewDate: '14 Apr 2025', flaggedBy: 'Risk Team', caseRef: 'FIR-2025-0841', notes: 'Multiple fraudulent transactions reported.', balance: 0, lossExposure: 480000 },
    { id: 'BL-10042', name: 'Sunita Verma', customerId: 'CIF-00342', city: 'Delhi', reason: 'AML', severity: 'High', status: 'Under Review', blacklistedOn: '22 Jan 2025', reviewDate: '22 Mar 2025', flaggedBy: 'Compliance', caseRef: 'AML-2025-0112', notes: 'Suspicious international transfers flagged.', balance: 12000, lossExposure: 240000 },
    { id: 'BL-10043', name: 'Vikram Nair', customerId: 'CIF-00481', city: 'Pune', reason: 'Defaulter', severity: 'Medium', status: 'Appealing', blacklistedOn: '03 Feb 2025', reviewDate: '03 May 2025', flaggedBy: 'Loan Dept.', caseRef: 'DEF-2025-0033', notes: 'Home loan EMI defaulted for 6 months.', balance: 8500, lossExposure: 180000 },
    { id: 'BL-10044', name: 'Anita Shah', customerId: 'CIF-00519', city: 'Bangalore', reason: 'Identity Theft', severity: 'High', status: 'Active', blacklistedOn: '08 Feb 2025', reviewDate: '08 May 2025', flaggedBy: 'Branch Mgr.', caseRef: 'CYB-2025-0057', notes: 'Account used with stolen identity documents.', balance: 0, lossExposure: 95000 },
    { id: 'BL-10045', name: 'Mohit Sharma', customerId: 'CIF-00624', city: 'Mumbai', reason: 'Court Order', severity: 'Critical', status: 'Active', blacklistedOn: '12 Feb 2025', reviewDate: '12 Aug 2025', flaggedBy: 'Legal Dept.', caseRef: 'CRT-2025-0019', notes: 'Court directed account freeze — ongoing case.', balance: 24000, lossExposure: 620000 },
    { id: 'BL-10046', name: 'Preet Kaur', customerId: 'CIF-00711', city: 'Chandigarh', reason: 'Fraud', severity: 'High', status: 'Active', blacklistedOn: '18 Feb 2025', reviewDate: '18 May 2025', flaggedBy: 'Risk Team', caseRef: 'FIR-2025-0942', notes: 'Card skimming scheme involvement.', balance: 0, lossExposure: 122000 },
    { id: 'BL-10047', name: 'Dinesh Rao', customerId: 'CIF-00398', city: 'Chennai', reason: 'Compliance', severity: 'Low', status: 'Cleared', blacklistedOn: '02 Nov 2024', reviewDate: '02 Feb 2025', flaggedBy: 'Compliance', caseRef: 'COM-2024-0088', notes: 'Cleared after regulatory hearing. Reinstated.', balance: 48000, lossExposure: 0 },
    { id: 'BL-10048', name: 'Fatima Mirza', customerId: 'CIF-00822', city: 'Hyderabad', reason: 'AML', severity: 'Critical', status: 'Active', blacklistedOn: '25 Feb 2025', reviewDate: '25 May 2025', flaggedBy: 'FIU-India', caseRef: 'AML-2025-0201', notes: 'Under FIU investigation for hawala connections.', balance: 0, lossExposure: 1240000 },
    { id: 'BL-10049', name: 'Suresh Pillai', customerId: 'CIF-00164', city: 'Kerala', reason: 'Defaulter', severity: 'Medium', status: 'Under Review', blacklistedOn: '20 Jan 2025', reviewDate: '20 Apr 2025', flaggedBy: 'Loan Dept.', caseRef: 'DEF-2025-0044', notes: 'Vehicle loan + personal loan default.', balance: 3200, lossExposure: 98000 },
    { id: 'BL-10050', name: 'Kavitha Nair', customerId: 'CIF-00937', city: 'Bangalore', reason: 'Fraud', severity: 'High', status: 'Appealing', blacklistedOn: '14 Dec 2024', reviewDate: '14 Mar 2025', flaggedBy: 'Audit Team', caseRef: 'FIR-2024-1188', notes: 'Appeal submitted — under legal scrutiny.', balance: 5600, lossExposure: 320000 },
    { id: 'BL-10051', name: 'Arun Joshi', customerId: 'CIF-00483', city: 'Delhi', reason: 'Identity Theft', severity: 'Medium', status: 'Cleared', blacklistedOn: '10 Oct 2024', reviewDate: '10 Jan 2025', flaggedBy: 'Branch Mgr.', caseRef: 'CYB-2024-0094', notes: 'Case resolved. Genuine victim of identity theft.', balance: 62000, lossExposure: 0 },
    { id: 'BL-10052', name: 'Riya Bose', customerId: 'CIF-01042', city: 'Kolkata', reason: 'AML', severity: 'High', status: 'Active', blacklistedOn: '26 Feb 2025', reviewDate: '26 May 2025', flaggedBy: 'Compliance', caseRef: 'AML-2025-0218', notes: 'Cash transactions exceed reporting threshold.', balance: 0, lossExposure: 560000 },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fadeUp = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });

const sevMeta: Record<Severity, { cls: string; dot: string; bar: string }> = {
    Critical: { cls: 'bg-red-50    text-red-700    dark:bg-red-900/20    dark:text-red-400', dot: 'bg-red-500', bar: 'bg-red-500' },
    High: { cls: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400', dot: 'bg-orange-500', bar: 'bg-orange-500' },
    Medium: { cls: 'bg-amber-50  text-amber-700  dark:bg-amber-900/20  dark:text-amber-400', dot: 'bg-amber-500', bar: 'bg-amber-500' },
    Low: { cls: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400', dot: 'bg-indigo-500', bar: 'bg-indigo-500' },
};
const stMeta: Record<BLStatus, { cls: string; dot: string }> = {
    'Active': { cls: 'bg-red-50    text-red-700    dark:bg-red-900/20    dark:text-red-400', dot: 'bg-red-500' },
    'Under Review': { cls: 'bg-amber-50  text-amber-700  dark:bg-amber-900/20  dark:text-amber-400', dot: 'bg-amber-500' },
    'Appealing': { cls: 'bg-sky-50    text-sky-700    dark:bg-sky-900/20    dark:text-sky-400', dot: 'bg-sky-500' },
    'Cleared': { cls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
};
const reaColor: Record<BLReason, string> = {
    Fraud: 'text-red-600 dark:text-red-400', AML: 'text-orange-600 dark:text-orange-400',
    Defaulter: 'text-amber-600 dark:text-amber-400', 'Identity Theft': 'text-purple-600 dark:text-purple-400',
    Compliance: 'text-sky-600 dark:text-sky-400', 'Court Order': 'text-indigo-600 dark:text-indigo-400',
};

function WCard({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
    return (
        <div {...fadeUp(delay)} className={cn('bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm', className)}>
            {children}
        </div>
    );
}
const CTTP = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-semibold text-slate-700 dark:text-white mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex items-center gap-2 mt-0.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color ?? p.fill }} />
                    <span className="text-slate-500">{p.name}:</span>
                    <span className="font-bold text-slate-800 dark:text-white">{p.value}</span>
                </div>
            ))}
        </div>
    );
};


// ─── Main Component ───────────────────────────────────────────────────────────
export default function BlacklistedCustomers() {
    const [view, setView] = useState<'list' | 'detail' | 'add'>('list');
    const [search, setSearch] = useState('');
    const [sevFil, setSevFil] = useState<'All' | Severity>('All');
    const [stFil, setStFil] = useState<'All' | BLStatus>('All');
    const [reaFil, setReaFil] = useState<'All' | BLReason>('All');
    const [sortKey, setSortKey] = useState<keyof BLRecord>('blacklistedOn');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<BLRecord | null>(null);
    const PAGE = 8;

    const filtered = useMemo(() => {
        let r = RECORDS.filter(r => {
            const q = search.toLowerCase();
            return (sevFil === 'All' || r.severity === sevFil)
                && (stFil === 'All' || r.status === stFil)
                && (reaFil === 'All' || r.reason === reaFil)
                && (!q || r.name.toLowerCase().includes(q) || r.id.toLowerCase().includes(q) || r.caseRef.toLowerCase().includes(q) || r.city.toLowerCase().includes(q));
        });
        return [...r].sort((a, b) => {
            const av = a[sortKey] as any, bv = b[sortKey] as any;
            return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
    }, [search, sevFil, stFil, reaFil, sortKey, sortDir]);

    const paged = filtered.slice((page - 1) * PAGE, page * PAGE);
    const totalPgs = Math.max(1, Math.ceil(filtered.length / PAGE));

    const total = RECORDS.length;
    const active = RECORDS.filter(r => r.status === 'Active').length;
    const critical = RECORDS.filter(r => r.severity === 'Critical').length;
    const cleared = RECORDS.filter(r => r.status === 'Cleared').length;
    const review = RECORDS.filter(r => r.status === 'Under Review' || r.status === 'Appealing').length;
    const totalLoss = RECORDS.filter(r => r.status !== 'Cleared').reduce((s, r) => s + r.lossExposure, 0);

    const handleSort = (k: keyof BLRecord) => {
        if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortKey(k); setSortDir('desc'); }
    };

    const openDetail = (r: BLRecord) => { setSelected(r); setView('detail'); };

    // ── Full-page add form view
    if (view === 'add') {
        return <AddToBlacklist onBack={() => setView('list')} />;
    }

    // ── Full-page detail view
    if (view === 'detail' && selected) {
        return <BlacklistCaseDetail
            record={selected}
            onBack={() => { setView('list'); setSelected(null); }}
            onStatusChange={(id, status) => {
                // update local records if needed
                setView('list');
                setSelected(null);
            }}
        />;
    }

    return (
        <div className="space-y-6 pb-10">

            {/* ── Header ──────────────────────────────────────────────── */}
            <div {...fadeUp(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-400 mb-0.5">Customer Management</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <ShieldX size={22} className="text-red-500" /> Blacklisted Customers
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Fraud · AML · Defaulters · Court Orders · Compliance violations</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <Download size={13} /> Export
                    </button>
                    <button onClick={() => setView('add')}
                        className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-red-600 hover:bg-red-700 text-white transition-colors shadow-sm shadow-red-200 dark:shadow-none">
                        <Ban size={13} /> Add to Blacklist
                    </button>
                </div>
            </div>

            {/* ── Alert Banner ─────────────────────────────────────────── */}
            <div {...fadeUp(0.04)} className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-red-600 to-red-700 p-4 shadow-lg shadow-red-100 dark:shadow-none">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-white rounded-full -translate-y-20 translate-x-20" />
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-white rounded-full translate-y-16 -translate-x-16" />
                </div>
                <div className="relative flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                            <AlertTriangle size={18} className="text-white" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-white">{critical} Critical Cases Require Immediate Attention</p>
                            <p className="text-xs text-red-200 mt-0.5">Total estimated loss exposure: <strong className="text-white">₹{(totalLoss / 100000).toFixed(1)}L</strong> · {active} accounts actively blocked</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={() => { setSevFil('Critical'); setPage(1); }} className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-white text-red-700 hover:bg-red-50 transition-colors">
                            <Flag size={12} /> View Critical
                        </button>
                    </div>
                </div>
            </div>

            {/* ── KPI Widgets ──────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                    { label: 'Total Blacklisted', value: total.toString(), delta: 'All time records', up: false, icon: <Ban size={18} />, col: 'red' },
                    { label: 'Active Blocks', value: active.toString(), delta: 'Accounts frozen', up: false, icon: <Lock size={18} />, col: 'orange' },
                    { label: 'Critical Cases', value: critical.toString(), delta: 'Immediate priority', up: false, icon: <ShieldX size={18} />, col: 'rose' },
                    { label: 'Under Review', value: review.toString(), delta: 'Pending decision', up: true, icon: <Clock size={18} />, col: 'amber' },
                    { label: 'Cleared / Resolved', value: cleared.toString(), delta: 'Reinstated safely', up: true, icon: <Unlock size={18} />, col: 'emerald' },
                    { label: 'Loss Exposure', value: `₹${(totalLoss / 100000).toFixed(0)}L`, delta: 'Active cases only', up: false, icon: <TrendingDown size={18} />, col: 'slate' },
                ].map((k, i) => {
                    const bgMap: Record<string, string> = {
                        red: 'bg-red-50    dark:bg-red-900/20    text-red-600    dark:text-red-400',
                        orange: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400',
                        rose: 'bg-rose-50   dark:bg-rose-900/20   text-rose-600   dark:text-rose-400',
                        amber: 'bg-amber-50  dark:bg-amber-900/20  text-amber-600  dark:text-amber-400',
                        emerald: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
                        slate: 'bg-slate-100 dark:bg-neutral-800   text-slate-600  dark:text-slate-400',
                    };
                    return (
                        <WCard key={k.label} delay={0.06 + i * 0.04} className="p-4">
                            <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center mb-3', bgMap[k.col])}>{k.icon}</div>
                            <p className="text-xl font-bold text-slate-900 dark:text-white">{k.value}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">{k.label}</p>
                            <p className={cn('text-[10px] font-semibold mt-1.5 flex items-center gap-0.5', k.up ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500')}>
                                {k.up ? <ArrowUpRight size={11} /> : <AlertTriangle size={9} />} {k.delta}
                            </p>
                        </WCard>
                    );
                })}
            </div>

            {/* ── Severity Tiles ────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {severityData.map((s, i) => {
                    const pct = Math.round((s.n / total) * 100);
                    const isActive = sevFil === s.s;
                    return (
                        <motion.button key={s.s} {...fadeUp(0.16 + i * 0.04)}
                            onClick={() => { setSevFil(isActive ? 'All' : s.s as Severity); setPage(1); }}
                            className={cn('p-4 rounded-xl border text-left transition-all hover:shadow-md',
                                isActive ? 'border-transparent shadow-md' : 'bg-white dark:bg-neutral-900 border-slate-100 dark:border-neutral-800')}
                            style={isActive ? { background: s.color, borderColor: s.color } : {}}>
                            <div className={cn('flex items-center gap-2 mb-2')}>
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: isActive ? 'rgba(255,255,255,0.7)' : s.color }} />
                                <span className={cn('text-[10px] font-bold uppercase tracking-wider', isActive ? 'text-white/80' : 'text-slate-400')}>{s.s}</span>
                            </div>
                            <p className={cn('text-2xl font-bold', isActive ? 'text-white' : 'text-slate-800 dark:text-white')}>{s.n}</p>
                            <p className={cn('text-[10px] mt-0.5', isActive ? 'text-white/70' : 'text-slate-400')}>{pct}% of total</p>
                        </motion.button>
                    );
                })}
            </div>

            {/* ── Charts Row 1 ─────────────────────────────────────────── */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <WCard delay={0.20} className="xl:col-span-2">
                    <div className="px-5 pt-5 pb-3 flex items-center justify-between">
                        <div>
                            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Blacklist Activity Trend</h3>
                            <p className="text-xs text-slate-400 mt-0.5">Added vs cleared per month · running total</p>
                        </div>
                        <div className="flex items-center gap-3 text-[10px] text-slate-400">
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500 inline-block" />Added</span>
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />Cleared</span>
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-400 inline-block" />Active</span>
                        </div>
                    </div>
                    <div className="px-3 pb-5 h-[240px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={blTrend} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                <defs>
                                    {[['gAct', '#6366f1'], ['gAdd', '#ef4444'], ['gClr', '#10b981']].map(([id, c]) => (
                                        <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor={c} stopOpacity={0.2} />
                                            <stop offset="100%" stopColor={c} stopOpacity={0} />
                                        </linearGradient>
                                    ))}
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CTTP />} />
                                <Area isAnimationActive={false} type="monotone" dataKey="active" name="Active Total" stroke="#6366f1" strokeWidth={2.5} fill="url(#gAct)" dot={false} />
                                <Area isAnimationActive={false} type="monotone" dataKey="added" name="Added" stroke="#ef4444" strokeWidth={2} fill="url(#gAdd)" dot={{ r: 3, fill: '#ef4444' }} activeDot={{ r: 5 }} />
                                <Area isAnimationActive={false} type="monotone" dataKey="cleared" name="Cleared" stroke="#10b981" strokeWidth={2} fill="url(#gClr)" dot={{ r: 3, fill: '#10b981' }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>

                <WCard delay={0.22}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Reason Breakdown</h3>
                        <p className="text-xs text-slate-400 mt-0.5">By blacklist category</p>
                    </div>
                    <div className="px-3 pb-2 h-[150px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={reasonBreakdown} cx="50%" cy="50%" innerRadius={44} outerRadius={68} dataKey="value" stroke="none" paddingAngle={2}>
                                    {reasonBreakdown.map((d, i) => <Cell key={i} fill={d.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any, n: any) => [`${v}%`, n]} contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, fontSize: 11 }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="px-5 pb-5 space-y-2">
                        {reasonBreakdown.map(d => (
                            <div key={d.name} className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                                    <span className="text-slate-500 dark:text-slate-400">{d.name}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-14 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <div className="h-full rounded-full" style={{ width: `${d.value}%`, backgroundColor: d.color }} />
                                    </div>
                                    <span className="font-semibold text-slate-700 dark:text-slate-300">{d.value}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </WCard>
            </div>

            {/* ── Charts Row 2 ─────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <WCard delay={0.24}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Geographic Risk Concentration</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Blacklisted cases by city</p>
                    </div>
                    <div className="px-5 pb-5 space-y-3">
                        {geoRisk.map((g, i) => {
                            const pct = Math.round((g.cases / geoRisk[0].cases) * 100);
                            const barCl = g.risk === 'Critical' ? 'bg-red-500' : g.risk === 'High' ? 'bg-orange-500' : g.risk === 'Medium' ? 'bg-amber-500' : 'bg-indigo-500';
                            return (
                                <div key={g.city}>
                                    <div className="flex items-center justify-between mb-1">
                                        <div className="flex items-center gap-2">
                                            <MapPin size={11} className="text-slate-400" />
                                            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{g.city}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{g.cases} cases</span>
                                            <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded-full',
                                                g.risk === 'Critical' ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400' :
                                                    g.risk === 'High' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400' :
                                                        g.risk === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-indigo-100 text-indigo-700')}>{g.risk}</span>
                                        </div>
                                    </div>
                                    <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <div className={cn('h-full rounded-full', barCl)} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </WCard>

                <WCard delay={0.26}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Resolution Trend</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Monthly cases cleared · avg. days to resolve</p>
                    </div>
                    <div className="px-3 pb-3 h-[150px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={resolutionTrend} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis yAxisId="left" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CTTP />} />
                                <Bar isAnimationActive={false} yAxisId="left" dataKey="resolved" name="Cleared" fill="#10b981" radius={[4, 4, 0, 0]} barSize={22} />
                                <Line isAnimationActive={false} yAxisId="right" type="monotone" dataKey="avgDays" name="Avg. Days" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3, fill: '#f59e0b' }} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="px-5 pb-5 pt-2 grid grid-cols-3 gap-3">
                        {[
                            { label: 'Avg. Resolution', value: '18 days', color: 'text-amber-600 dark:text-amber-400' },
                            { label: 'Fastest (Feb)', value: '9 days', color: 'text-emerald-600 dark:text-emerald-400' },
                            { label: 'Total Cleared', value: '39', color: 'text-indigo-600 dark:text-indigo-400' },
                        ].map(s => (
                            <div key={s.label} className="text-center p-2.5 rounded-xl bg-slate-50 dark:bg-neutral-800/50">
                                <p className={cn('text-sm font-bold', s.color)}>{s.value}</p>
                                <p className="text-[9px] text-slate-400 mt-0.5">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </WCard>
            </div>

            {/* ── Blacklist Registry Table ──────────────────────────────── */}
            <WCard delay={0.28}>
                <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-3 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex-1">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Blacklist Registry</h3>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} records · click row to inspect case</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-2.5 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Name, BL-ID, case ref…"
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-red-400/40 w-44" />
                        </div>
                        {[
                            { val: sevFil, onChange: (v: any) => { setSevFil(v); setPage(1); }, opts: ['All', 'Critical', 'High', 'Medium', 'Low'], label: 'Severity' },
                            { val: stFil, onChange: (v: any) => { setStFil(v); setPage(1); }, opts: ['All', 'Active', 'Under Review', 'Appealing', 'Cleared'], label: 'Status' },
                            { val: reaFil, onChange: (v: any) => { setReaFil(v); setPage(1); }, opts: ['All', 'Fraud', 'AML', 'Defaulter', 'Identity Theft', 'Court Order', 'Compliance'], label: 'Reason' },
                        ].map(f => (
                            <div key={f.label} className="relative">
                                <select value={f.val} onChange={e => f.onChange(e.target.value)}
                                    className="appearance-none pl-3 pr-7 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-red-400/40">
                                    {f.opts.map(o => <option key={o} value={o}>{o === 'All' ? `All ${f.label}` : o}</option>)}
                                </select>
                                <ChevronDown size={11} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1000px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[
                                    { k: 'id', l: 'BL-ID' },
                                    { k: 'name', l: 'Customer' },
                                    { k: 'reason', l: 'Reason' },
                                    { k: 'severity', l: 'Severity' },
                                    { k: 'status', l: 'Status' },
                                    { k: 'blacklistedOn', l: 'Blacklisted' },
                                    { k: 'reviewDate', l: 'Review Date' },
                                    { k: 'lossExposure', l: 'Exposure' },
                                    { k: 'flaggedBy', l: 'Flagged By' },
                                    { k: '', l: '' },
                                ].map(h => (
                                    <th key={h.l} onClick={() => h.k && handleSort(h.k as any)}
                                        className={cn('text-[10px] font-semibold text-slate-400 uppercase tracking-wide pb-3 pt-4 px-4 whitespace-nowrap',
                                            h.k && 'cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 transition-colors')}>
                                        <div className="flex items-center gap-1">
                                            {h.l}
                                            {sortKey === h.k && <span className="text-red-500">{sortDir === 'asc' ? '↑' : '↓'}</span>}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="wait">
                                {paged.map((r, i) => {
                                    const sm = stMeta[r.status];
                                    const sv = sevMeta[r.severity];
                                    return (
                                        <tr key={r.id}
                                            onClick={() => openDetail(r)}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-red-50/40 dark:hover:bg-red-900/10 transition-colors group cursor-pointer">
                                            <td className="py-3.5 px-4">
                                                <span className="text-[10px] font-mono text-red-600 dark:text-red-400">{r.id}</span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-7 h-7 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center flex-shrink-0">
                                                        <span className="text-[9px] font-bold text-red-600 dark:text-red-400">{r.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</span>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-semibold text-slate-800 dark:text-white">{r.name}</p>
                                                        <p className="text-[10px] text-slate-400">{r.customerId} · {r.city}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className={cn('text-xs font-semibold', reaColor[r.reason])}>{r.reason}</span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', sv.dot)} />
                                                    <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', sv.cls)}>{r.severity}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', sm.dot)} />
                                                    <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', sm.cls)}>{r.status}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <p className="text-[10px] text-slate-500 whitespace-nowrap">{r.blacklistedOn}</p>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <p className={cn('text-[10px] whitespace-nowrap font-medium',
                                                    r.status === 'Active' ? 'text-amber-600 dark:text-amber-400' : 'text-slate-400')}>{r.reviewDate}</p>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <p className={cn('text-xs font-bold', r.lossExposure > 500000 ? 'text-red-600 dark:text-red-400' : r.lossExposure > 100000 ? 'text-orange-600 dark:text-orange-400' : r.lossExposure === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400')}>
                                                    {r.lossExposure > 0 ? `₹${(r.lossExposure / 100000).toFixed(1)}L` : '—'}
                                                </p>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className="text-[10px] text-slate-500 dark:text-slate-400">{r.flaggedBy}</span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button onClick={e => { e.stopPropagation(); openDetail(r); }}
                                                        className="w-7 h-7 rounded-lg bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-red-600 hover:bg-red-100 transition-colors">
                                                        <Eye size={12} />
                                                    </button>
                                                    <button onClick={e => e.stopPropagation()}
                                                        className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:text-slate-700 transition-colors">
                                                        <MoreHorizontal size={12} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between px-4 py-4 border-t border-slate-100 dark:border-neutral-800">
                    <p className="text-xs text-slate-400">{filtered.length} records · page {page} of {totalPgs}</p>
                    <div className="flex items-center gap-1">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">← Prev</button>
                        {Array.from({ length: totalPgs }, (_, i) => i + 1).map(n => (
                            <button key={n} onClick={() => setPage(n)}
                                className={cn('w-7 h-7 text-xs rounded-lg transition-colors',
                                    n === page ? 'bg-red-600 text-white font-semibold' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800')}>
                                {n}
                            </button>
                        ))}
                        <button onClick={() => setPage(p => Math.min(totalPgs, p + 1))} disabled={page === totalPgs}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">Next →</button>
                    </div>
                </div>
            </WCard>
        </div>
    );
}
