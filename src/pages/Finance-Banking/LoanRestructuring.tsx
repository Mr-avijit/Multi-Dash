import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    RefreshCw, Search, Filter, Download, ChevronRight, ChevronDown, ChevronUp,
    Clock, TrendingUp, TrendingDown, CheckCircle2, AlertCircle,
    Layers, DollarSign, FileText, Gavel, Shield, Users, ArrowRight,
    Calendar, Percent, BarChart3
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, LineChart, Line
} from 'recharts';

type RStatus = 'Under Review' | 'Approved' | 'Ongoing' | 'Closed' | 'Failed';
type RType = 'Rescheduling' | 'Moratorium' | 'OTS' | 'ECLGS' | 'Rate Reduction' | 'DRT/NCLAT';
type LoanCat = 'Personal' | 'Home' | 'Auto' | 'Gold' | 'Business' | 'Education';

interface RestructuredLoan {
    id: string; loanNo: string; borrower: string; customerId: string;
    category: LoanCat; restructureType: RType; status: RStatus;
    originalEmi: number; revisedEmi: number;
    originalTenure: number; revisedTenure: number;
    outstanding: number; haircut: number;
    approvalDate: string; reviewDate: string;
    overdueBefore: number; assignedOfficer: string; branch: string;
    creditScore: number; collateral: string;
}

const RESTRUCTURED: RestructuredLoan[] = [
    { id: 'R001', loanNo: 'FCB-BL-2021-0177', borrower: 'Horizon Exports Ltd.', customerId: 'CUS-20066', category: 'Business', restructureType: 'Rescheduling', status: 'Ongoing', originalEmi: 82000, revisedEmi: 55000, originalTenure: 60, revisedTenure: 84, outstanding: 3600000, haircut: 0, approvalDate: '15 Jan 2025', reviewDate: '15 Jul 2025', overdueBefore: 145, assignedOfficer: 'Anjali Rao', branch: 'Fort', creditScore: 510, collateral: 'Property' },
    { id: 'R002', loanNo: 'FCB-BL-2023-0099', borrower: 'Deepak Jain', customerId: 'CUS-10223', category: 'Business', restructureType: 'Moratorium', status: 'Approved', originalEmi: 68000, revisedEmi: 0, originalTenure: 48, revisedTenure: 54, outstanding: 2800000, haircut: 0, approvalDate: '20 Feb 2025', reviewDate: '20 May 2025', overdueBefore: 42, assignedOfficer: 'Arun Mehta', branch: 'Fort', creditScore: 580, collateral: 'Stock + Debtors' },
    { id: 'R003', loanNo: 'FCB-HL-OLD-0002', borrower: 'Ganesh Patkar', customerId: 'CUS-10300', category: 'Home', restructureType: 'OTS', status: 'Under Review', originalEmi: 44000, revisedEmi: 0, originalTenure: 240, revisedTenure: 0, outstanding: 2100000, haircut: 300000, approvalDate: '—', reviewDate: '31 Mar 2025', overdueBefore: 420, assignedOfficer: 'Suresh Patil', branch: 'Dadar', creditScore: 420, collateral: 'Property' },
    { id: 'R004', loanNo: 'FCB-PL-2023-0187', borrower: 'Smita Kulkarni', customerId: 'CUS-10034', category: 'Personal', restructureType: 'Rate Reduction', status: 'Approved', originalEmi: 14500, revisedEmi: 12800, originalTenure: 60, revisedTenure: 60, outstanding: 226800, haircut: 0, approvalDate: '01 Mar 2025', reviewDate: '01 Sep 2025', overdueBefore: 58, assignedOfficer: 'Priya Desai', branch: 'Borivali', creditScore: 620, collateral: 'None' },
    { id: 'R005', loanNo: 'FCB-BL-2022-0144', borrower: 'Suresh Tiwari', customerId: 'CUS-10126', category: 'Business', restructureType: 'ECLGS', status: 'Closed', originalEmi: 44000, revisedEmi: 44000, originalTenure: 48, revisedTenure: 60, outstanding: 0, haircut: 0, approvalDate: '10 Sep 2024', reviewDate: '10 Mar 2025', overdueBefore: 30, assignedOfficer: 'Anjali Rao', branch: 'Kurla', creditScore: 660, collateral: 'Stock' },
    { id: 'R006', loanNo: 'FCB-AL-OLD-0014', borrower: 'Rakesh Verma', customerId: 'CUS-10311', category: 'Auto', restructureType: 'Rescheduling', status: 'Ongoing', originalEmi: 22000, revisedEmi: 15500, originalTenure: 60, revisedTenure: 72, outstanding: 680000, haircut: 0, approvalDate: '01 Feb 2025', reviewDate: '01 Feb 2026', overdueBefore: 180, assignedOfficer: 'Meera Joshi', branch: 'Mulund', creditScore: 548, collateral: 'Vehicle' },
    { id: 'R007', loanNo: 'FCB-BL-OLD-0033', borrower: 'Dinesh Pawar', customerId: 'CUS-10344', category: 'Business', restructureType: 'DRT/NCLAT', status: 'Under Review', originalEmi: 52000, revisedEmi: 0, originalTenure: 48, revisedTenure: 0, outstanding: 1400000, haircut: 500000, approvalDate: '—', reviewDate: '01 Jun 2025', overdueBefore: 120, assignedOfficer: 'Arun Mehta', branch: 'Kurla', creditScore: 380, collateral: 'Machinery' },
    { id: 'R008', loanNo: 'FCB-EL-2021-0099', borrower: 'Farhan Khan', customerId: 'CUS-30088', category: 'Education', restructureType: 'Moratorium', status: 'Approved', originalEmi: 22000, revisedEmi: 0, originalTenure: 84, revisedTenure: 90, outstanding: 3200000, haircut: 0, approvalDate: '10 Feb 2025', reviewDate: '10 Aug 2025', overdueBefore: 210, assignedOfficer: 'Ramesh Iyer', branch: 'Bandra West', creditScore: 590, collateral: 'Property' },
    { id: 'R009', loanNo: 'FCB-HL-2022-0201', borrower: 'Nisha Singh', customerId: 'CUS-10388', category: 'Home', restructureType: 'Rate Reduction', status: 'Closed', originalEmi: 38000, revisedEmi: 34000, originalTenure: 240, revisedTenure: 240, outstanding: 0, haircut: 0, approvalDate: '01 Aug 2024', reviewDate: '01 Feb 2025', overdueBefore: 28, assignedOfficer: 'Sonal Rao', branch: 'Powai', creditScore: 720, collateral: 'Property' },
    { id: 'R010', loanNo: 'FCB-PL-2022-0399', borrower: 'Arjun Khanna', customerId: 'CUS-10411', category: 'Personal', restructureType: 'Rescheduling', status: 'Failed', originalEmi: 18000, revisedEmi: 0, originalTenure: 60, revisedTenure: 0, outstanding: 480000, haircut: 0, approvalDate: '—', reviewDate: '—', overdueBefore: 95, assignedOfficer: 'Priya Desai', branch: 'Andheri East', creditScore: 445, collateral: 'None' },
];

const TYPE_TREND = [
    { month: 'Oct', rescheduling: 3, moratorium: 2, ots: 1 },
    { month: 'Nov', rescheduling: 4, moratorium: 3, ots: 1 },
    { month: 'Dec', rescheduling: 3, moratorium: 2, ots: 2 },
    { month: 'Jan', rescheduling: 5, moratorium: 3, ots: 2 },
    { month: 'Feb', rescheduling: 4, moratorium: 3, ots: 1 },
    { month: 'Mar', rescheduling: 3, moratorium: 2, ots: 1 },
];
const EMI_COMPARE = RESTRUCTURED.filter(r => r.revisedEmi > 0 && r.revisedEmi !== r.originalEmi).slice(0, 5).map(r => ({
    name: r.borrower.split(' ')[0],
    original: Math.round(r.originalEmi / 1000),
    revised: Math.round(r.revisedEmi / 1000),
}));
const STATUS_PIE = [
    { name: 'Ongoing', value: RESTRUCTURED.filter(r => r.status === 'Ongoing').length, color: '#6366f1' },
    { name: 'Approved', value: RESTRUCTURED.filter(r => r.status === 'Approved').length, color: '#10b981' },
    { name: 'Under Review', value: RESTRUCTURED.filter(r => r.status === 'Under Review').length, color: '#f59e0b' },
    { name: 'Closed', value: RESTRUCTURED.filter(r => r.status === 'Closed').length, color: '#0ea5e9' },
    { name: 'Failed', value: RESTRUCTURED.filter(r => r.status === 'Failed').length, color: '#ef4444' },
];
const TYPE_PIE = [
    { name: 'Rescheduling', value: RESTRUCTURED.filter(r => r.restructureType === 'Rescheduling').length, color: '#6366f1' },
    { name: 'Moratorium', value: RESTRUCTURED.filter(r => r.restructureType === 'Moratorium').length, color: '#0ea5e9' },
    { name: 'OTS', value: RESTRUCTURED.filter(r => r.restructureType === 'OTS').length, color: '#f59e0b' },
    { name: 'ECLGS', value: RESTRUCTURED.filter(r => r.restructureType === 'ECLGS').length, color: '#10b981' },
    { name: 'Rate Reduction', value: RESTRUCTURED.filter(r => r.restructureType === 'Rate Reduction').length, color: '#8b5cf6' },
    { name: 'DRT/NCLAT', value: RESTRUCTURED.filter(r => r.restructureType === 'DRT/NCLAT').length, color: '#ef4444' },
];

const STATUS_CFG: Record<RStatus, { badge: string; dot: string }> = {
    'Under Review': { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500' },
    'Approved': { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    'Ongoing': { badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400', dot: 'bg-indigo-500' },
    'Closed': { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', dot: 'bg-sky-400' },
    'Failed': { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-500' },
};
const TYPE_CFG: Record<RType, { badge: string; icon: React.ReactNode }> = {
    'Rescheduling': { badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400', icon: <Calendar size={10} /> },
    'Moratorium': { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', icon: <Clock size={10} /> },
    'OTS': { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', icon: <DollarSign size={10} /> },
    'ECLGS': { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', icon: <Shield size={10} /> },
    'Rate Reduction': { badge: 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400', icon: <Percent size={10} /> },
    'DRT/NCLAT': { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', icon: <Gavel size={10} /> },
};
const CAT_COLOR: Record<LoanCat, string> = {
    Personal: '#6366f1', Home: '#0ea5e9', Auto: '#f59e0b',
    Gold: '#d97706', Business: '#10b981', Education: '#8b5cf6',
};

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmtL = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const PAGE_SIZE = 8;

const Tip = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => <div key={p.name} className="flex items-center gap-1.5 mt-0.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{p.value}</span></div>)}
    </div>
);

export default function LoanRestructuring({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [catFilter, setCatFilter] = useState<LoanCat | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<RStatus | 'All'>('All');
    const [typeFilter, setTypeFilter] = useState<RType | 'All'>('All');
    const [sortKey, setSortKey] = useState<keyof RestructuredLoan>('outstanding');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const filtered = useMemo(() => {
        let d = [...RESTRUCTURED];
        if (search) { const q = search.toLowerCase(); d = d.filter(r => r.borrower.toLowerCase().includes(q) || r.loanNo.toLowerCase().includes(q)); }
        if (catFilter !== 'All') d = d.filter(r => r.category === catFilter);
        if (statusFilter !== 'All') d = d.filter(r => r.status === statusFilter);
        if (typeFilter !== 'All') d = d.filter(r => r.restructureType === typeFilter);
        d.sort((a, b) => { const av = a[sortKey], bv = b[sortKey]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return sortDir === 'asc' ? c : -c; });
        return d;
    }, [search, catFilter, statusFilter, typeFilter, sortKey, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const doSort = (k: keyof RestructuredLoan) => { if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSortKey(k); setSortDir('desc'); } setPage(1); };
    const SI = ({ k }: { k: keyof RestructuredLoan }) => sortKey === k ? (sortDir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;

    const totalOs = RESTRUCTURED.filter(r => r.status !== 'Closed').reduce((s, r) => s + r.outstanding, 0);
    const totalHaircut = RESTRUCTURED.reduce((s, r) => s + r.haircut, 0);
    const totalEmiRelief = RESTRUCTURED.filter(r => r.revisedEmi < r.originalEmi).reduce((s, r) => s + (r.originalEmi - r.revisedEmi), 0);
    const activeCount = RESTRUCTURED.filter(r => ['Ongoing', 'Approved', 'Under Review'].includes(r.status)).length;
    const successRate = Math.round((RESTRUCTURED.filter(r => r.status === 'Closed').length / RESTRUCTURED.filter(r => r.status !== 'Under Review' && r.status !== 'Failed').length) * 100);

    return (
        <div className="space-y-6 pb-10">

            {/* Header */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={() => onNavigate?.('All Loans')} className="hover:text-indigo-600 transition-colors">All Loans</button>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">Loan Restructuring</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-700 flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none">
                            <RefreshCw size={16} className="text-white" />
                        </div>
                        Loan Restructuring
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{RESTRUCTURED.length} accounts · {activeCount} active · {fmtL(totalOs)} outstanding · {fmtL(totalHaircut)} haircut approved</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors">
                        <FileText size={13} /> New Proposal
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* Type Classification Strip */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {(['Rescheduling', 'Moratorium', 'OTS', 'ECLGS', 'Rate Reduction', 'DRT/NCLAT'] as RType[]).map((t, i) => {
                    const count = RESTRUCTURED.filter(r => r.restructureType === t).length;
                    const cfg = TYPE_CFG[t];
                    const tdata = TYPE_PIE.find(p => p.name === t);
                    return (
                        <div key={t} {...fd(i * 0.05)}
                            className={cn('rounded-2xl border border-slate-100 dark:border-neutral-800 p-3.5 cursor-pointer hover:shadow-md transition-all bg-white dark:bg-neutral-900/80', typeFilter === t && 'ring-2 ring-indigo-400 ring-offset-1')}
                            onClick={() => { setTypeFilter(typeFilter === t ? 'All' : t); setPage(1); }}>
                            <div className={cn('w-6 h-6 rounded-lg flex items-center justify-center mb-2', cfg.badge)}>{cfg.icon}</div>
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{t}</p>
                            <p className="text-2xl font-black mt-0.5" style={{ color: tdata?.color }}>{count}</p>
                            <p className="text-[9px] text-slate-400 mt-0.5">{fmtL(RESTRUCTURED.filter(r => r.restructureType === t).reduce((s, r) => s + r.outstanding, 0))}</p>
                        </div>
                    );
                })}
            </div>

            {/* KPI Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Active Restructures', val: `${activeCount}`, sub: 'Cases in pipeline', icon: <RefreshCw size={18} />, c: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', trend: `${successRate}% success rate`, up: true },
                    { label: 'Total Outstanding', val: fmtL(totalOs), sub: 'Post-restructure exposure', icon: <DollarSign size={18} />, c: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20', trend: 'Under restructure watchlist', up: false },
                    { label: 'Total Haircut Approved', val: fmtL(totalHaircut), sub: `OTS + DRT concessions`, icon: <TrendingDown size={18} />, c: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20', trend: 'Board sanctioned loss', up: false },
                    { label: 'Monthly EMI Relief', val: fmtL(totalEmiRelief), sub: 'Total EMI reduction granted', icon: <TrendingDown size={18} />, c: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', trend: 'vs pre-restructure EMI', up: true },
                ].map((k, i) => (
                    <div key={k.label} {...fd(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex items-start gap-4">
                        <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', k.bg)}><span className={k.c}>{k.icon}</span></div>
                        <div className="min-w-0">
                            <p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p>
                            <p className="text-xl font-bold text-slate-800 dark:text-white mt-0.5 leading-tight">{k.val}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                            <div className={cn('flex items-center gap-1 mt-1.5 text-[10px] font-semibold', k.up ? 'text-emerald-600' : 'text-red-500')}>
                                {k.up ? <TrendingUp size={10} /> : <TrendingDown size={10} />} {k.trend}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Status Quick Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {STATUS_PIE.map((s, i) => (
                    <div key={s.name} {...fd(0.12 + i * 0.04)}
                        className={cn('rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 p-4 flex items-center justify-between cursor-pointer hover:shadow-md transition-shadow', statusFilter === s.name && 'ring-2 ring-offset-1')}
                        style={statusFilter === s.name ? { '--tw-ring-color': s.color } as any : {}}
                        onClick={() => { setStatusFilter(statusFilter === s.name as RStatus ? 'All' : s.name as RStatus); setPage(1); }}>
                        <div>
                            <p className="text-2xl font-black" style={{ color: s.color }}>{s.value}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{s.name}</p>
                        </div>
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${s.color}15` }}>
                            {s.name === 'Ongoing' && <RefreshCw size={14} style={{ color: s.color }} />}
                            {s.name === 'Approved' && <CheckCircle2 size={14} style={{ color: s.color }} />}
                            {s.name === 'Under Review' && <Clock size={14} style={{ color: s.color }} />}
                            {s.name === 'Closed' && <Shield size={14} style={{ color: s.color }} />}
                            {s.name === 'Failed' && <AlertCircle size={14} style={{ color: s.color }} />}
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Restructure Cases Trend */}
                <div {...fd(0.14)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="mb-4">
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Restructure Case Volume — Monthly</h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">Cases initiated by restructure type</p>
                    </div>
                    <div className="h-[195px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={TYPE_TREND} margin={{ top: 5, right: 5, left: -12, bottom: 0 }} barGap={2}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<Tip />} />
                                <Bar isAnimationActive={false} dataKey="rescheduling" name="Rescheduling" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={16} />
                                <Bar isAnimationActive={false} dataKey="moratorium" name="Moratorium" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={16} />
                                <Bar isAnimationActive={false} dataKey="ots" name="OTS" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={16} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Type Pie */}
                <div {...fd(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">By Restructure Type</h3>
                    <p className="text-[11px] text-slate-400 mb-2">Count distribution</p>
                    <div className="h-[110px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={TYPE_PIE} cx="50%" cy="50%" innerRadius={28} outerRadius={50} paddingAngle={3} dataKey="value">
                                    {TYPE_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-1 mt-2">
                        {TYPE_PIE.filter(e => e.value > 0).map(e => (
                            <div key={e.name} className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: e.color }} />
                                <span className="text-[9px] text-slate-400 truncate">{e.name}</span>
                                <span className="text-[10px] font-bold ml-auto" style={{ color: e.color }}>{e.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* EMI Before vs After */}
                <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">EMI Before vs After Restructure (₹K)</h3>
                    <p className="text-[11px] text-slate-400 mb-3">Monthly EMI relief per borrower</p>
                    <div className="h-[170px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={EMI_COMPARE} margin={{ top: 5, right: 5, left: -12, bottom: 0 }} barGap={4}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}K`} />
                                <Tooltip formatter={(v: any, n: string) => [`₹${v}K`, n === 'original' ? 'Original EMI' : 'Revised EMI']} />
                                <Bar isAnimationActive={false} dataKey="original" name="Original" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={18} opacity={0.7} />
                                <Bar isAnimationActive={false} dataKey="revised" name="Revised" fill="#10b981" radius={[4, 4, 0, 0]} barSize={18} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex gap-4 mt-2 text-[10px] text-slate-400">
                        <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-red-400 inline-block opacity-70" />Original EMI</span>
                        <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />Revised EMI</span>
                    </div>
                </div>

                {/* Tenure Extension + Credit Score */}
                <div {...fd(0.20)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Tenure Extension & Credit Score</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Months extended per borrower (active cases)</p>
                    <div className="space-y-3 max-h-[180px] overflow-y-auto pr-1">
                        {RESTRUCTURED.filter(r => r.revisedTenure > r.originalTenure && r.status !== 'Closed').map((r, i) => {
                            const ext = r.revisedTenure - r.originalTenure;
                            const scoreColor = r.creditScore >= 650 ? '#10b981' : r.creditScore >= 550 ? '#f59e0b' : '#ef4444';
                            return (
                                <div key={r.id}
                                    className="flex items-center gap-3">
                                    <div className="min-w-0 flex-1">
                                        <div className="flex justify-between mb-1">
                                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{r.borrower.split(' ')[0]}</span>
                                            <div className="flex items-center gap-2 flex-shrink-0">
                                                <span className="text-[10px] font-bold text-indigo-600">+{ext}M</span>
                                                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full" style={{ color: scoreColor, background: `${scoreColor}15` }}>{r.creditScore}</span>
                                            </div>
                                        </div>
                                        <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                            <div className="h-full rounded-full bg-indigo-500" />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Alerts */}
            <div {...fd(0.22)} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { msg: `${RESTRUCTURED.filter(r => r.status === 'Under Review').length} cases pending board/credit committee approval — review deadline approaching`, color: 'bg-amber-50 border-amber-200 dark:bg-amber-900/10 dark:border-amber-800', icon: <Clock size={14} className="text-amber-500 flex-shrink-0" /> },
                    { msg: `${RESTRUCTURED.filter(r => r.restructureType === 'Moratorium').length} moratorium accounts — interest accruing; restructure expiry review due`, color: 'bg-sky-50 border-sky-200 dark:bg-sky-900/10 dark:border-sky-800', icon: <AlertCircle size={14} className="text-sky-500 flex-shrink-0" /> },
                    { msg: `${RESTRUCTURED.filter(r => r.restructureType === 'OTS' || r.restructureType === 'DRT/NCLAT').length} OTS / DRT cases — haircut ${fmtL(totalHaircut)} · board approval mandatory`, color: 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800', icon: <Gavel size={14} className="text-red-500 flex-shrink-0" /> },
                    { msg: `${RESTRUCTURED.filter(r => r.status === 'Failed').length} failed restructures — NPA downgrade likely · initiate SARFAESI`, color: 'bg-slate-100 border-slate-200 dark:bg-neutral-800 dark:border-neutral-700', icon: <AlertCircle size={14} className="text-slate-500 flex-shrink-0" /> },
                ].map((a, i) => (
                    <div key={i} className={cn('flex items-start gap-2.5 p-3 rounded-xl border text-xs text-slate-600 dark:text-slate-400', a.color)}>
                        {a.icon}<span>{a.msg}</span>
                    </div>
                ))}
            </div>

            {/* Table */}
            <div {...fd(0.24)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 pt-5 pb-4 border-b border-slate-100 dark:border-neutral-800">
                    <div>
                        <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Restructuring Register</h2>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} of {RESTRUCTURED.length} · click type/status chips to filter · row to expand</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Borrower / Loan No..."
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 w-44" />
                        </div>
                        <button onClick={() => setShowFilters(f => !f)}
                            className={cn('flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border transition-all', showFilters ? 'border-indigo-300 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}>
                            <Filter size={12} /> Filter
                        </button>
                        {typeFilter !== 'All' && <button onClick={() => { setTypeFilter('All'); setPage(1); }} className="text-xs text-slate-500 hover:text-rose-600 px-2">✕ {typeFilter}</button>}
                        {statusFilter !== 'All' && <button onClick={() => { setStatusFilter('All'); setPage(1); }} className="text-xs text-slate-500 hover:text-rose-600 px-2">✕ {statusFilter}</button>}
                    </div>
                </div>

                <AnimatePresence>
                    {showFilters && (
                        <div className="overflow-hidden border-b border-slate-100 dark:border-neutral-800">
                            <div className="px-5 py-4 flex flex-wrap gap-3">
                                {[
                                    { label: 'Category', val: catFilter, set: setCatFilter, opts: ['All', 'Personal', 'Home', 'Auto', 'Gold', 'Business', 'Education'] },
                                    { label: 'Status', val: statusFilter, set: setStatusFilter, opts: ['All', 'Under Review', 'Approved', 'Ongoing', 'Closed', 'Failed'] },
                                    { label: 'Type', val: typeFilter, set: setTypeFilter, opts: ['All', 'Rescheduling', 'Moratorium', 'OTS', 'ECLGS', 'Rate Reduction', 'DRT/NCLAT'] },
                                ].map(f => (
                                    <div key={f.label}>
                                        <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">{f.label}</label>
                                        <select value={f.val} onChange={e => { f.set(e.target.value as any); setPage(1); }}
                                            className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/50">
                                            {f.opts.map(o => <option key={o}>{o}</option>)}
                                        </select>
                                    </div>
                                ))}
                                <button onClick={() => { setCatFilter('All'); setStatusFilter('All'); setTypeFilter('All'); setSearch(''); setPage(1); }} className="self-end px-3 py-2 text-xs text-slate-500 hover:text-rose-600">Clear</button>
                            </div>
                        </div>
                    )}
                </AnimatePresence>

                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1100px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[
                                    { label: 'Loan No.', k: 'loanNo' as keyof RestructuredLoan },
                                    { label: 'Borrower', k: 'borrower' as keyof RestructuredLoan },
                                    { label: 'Category', k: 'category' as keyof RestructuredLoan },
                                    { label: 'Type', k: 'restructureType' as keyof RestructuredLoan },
                                    { label: 'Status', k: 'status' as keyof RestructuredLoan },
                                    { label: 'EMI Before → After', k: null },
                                    { label: 'Tenure (M)', k: null },
                                    { label: 'Outstanding', k: 'outstanding' as keyof RestructuredLoan },
                                    { label: 'Haircut', k: 'haircut' as keyof RestructuredLoan },
                                    { label: 'Approval Date', k: 'approvalDate' as keyof RestructuredLoan },
                                    { label: 'Review Date', k: 'reviewDate' as keyof RestructuredLoan },
                                    { label: 'CIBIL', k: 'creditScore' as keyof RestructuredLoan },
                                ].map(h => (
                                    <th key={h.label} onClick={() => h.k && doSort(h.k as keyof RestructuredLoan)}
                                        className={cn('text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap', h.k ? 'cursor-pointer hover:text-slate-600 transition-colors select-none' : '')}>
                                        <span className="flex items-center gap-1">{h.label}{h.k && <SI k={h.k as keyof RestructuredLoan} />}</span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((loan, i) => {
                                const sc = STATUS_CFG[loan.status];
                                const tc = TYPE_CFG[loan.restructureType];
                                const catColor = CAT_COLOR[loan.category];
                                const isExpanded = expandedId === loan.id;
                                const scoreColor = loan.creditScore >= 650 ? 'text-emerald-600' : loan.creditScore >= 550 ? 'text-amber-600' : 'text-red-600';
                                return (
                                    <React.Fragment key={loan.id}>
                                        <tr
                                            className="border-b border-slate-50 dark:border-neutral-800/50 hover:bg-indigo-50/20 dark:hover:bg-indigo-900/5 transition-colors cursor-pointer"
                                            onClick={() => setExpandedId(isExpanded ? null : loan.id)}>
                                            <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{loan.loanNo}</span></td>
                                            <td className="py-3.5 pl-5 pr-3">
                                                <p className="text-xs font-semibold text-slate-800 dark:text-white">{loan.borrower}</p>
                                                <p className="text-[10px] text-slate-400">{loan.branch}</p>
                                            </td>
                                            <td className="py-3.5 pl-5 pr-3">
                                                <span className="flex items-center gap-1.5">
                                                    <span className="w-2 h-2 rounded-full" style={{ background: catColor }} />
                                                    <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400">{loan.category}</span>
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-5 pr-3">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', tc.badge)}>
                                                    {tc.icon}{loan.restructureType}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-5 pr-3">
                                                <span className={cn('text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 w-fit', sc.badge)}>
                                                    <span className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />{loan.status}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-5 pr-3">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="text-[10px] font-semibold text-red-500">{fmtL(loan.originalEmi)}</span>
                                                    {loan.revisedEmi > 0 ? <>
                                                        <ArrowRight size={10} className="text-slate-400 flex-shrink-0" />
                                                        <span className="text-[10px] font-semibold text-emerald-600">{fmtL(loan.revisedEmi)}</span>
                                                    </> : <span className="text-[10px] text-slate-400">→ Deferred</span>}
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-5 pr-3">
                                                <span className="text-[10px] text-slate-600 dark:text-slate-400">
                                                    {loan.originalTenure}M
                                                    {loan.revisedTenure > 0 && loan.revisedTenure !== loan.originalTenure && (
                                                        <span className="text-indigo-600 font-bold ml-1">→ {loan.revisedTenure}M<span className="text-[9px] ml-0.5 font-semibold text-indigo-400">(+{loan.revisedTenure - loan.originalTenure})</span></span>
                                                    )}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-5 pr-3">
                                                <span className={cn('text-xs font-bold', loan.outstanding === 0 ? 'text-emerald-600' : 'text-slate-800 dark:text-white')}>
                                                    {loan.outstanding === 0 ? '✓ Closed' : fmtL(loan.outstanding)}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-5 pr-3">
                                                {loan.haircut > 0
                                                    ? <span className="text-xs font-bold text-red-600">{fmtL(loan.haircut)}</span>
                                                    : <span className="text-[10px] text-slate-400">—</span>}
                                            </td>
                                            <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] text-slate-500 dark:text-slate-400">{loan.approvalDate}</span></td>
                                            <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] text-slate-500 dark:text-slate-400">{loan.reviewDate}</span></td>
                                            <td className="py-3.5 pl-5 pr-5">
                                                <span className={cn('text-xs font-black', scoreColor)}>{loan.creditScore}</span>
                                            </td>
                                        </tr>
                                        <AnimatePresence>
                                            {isExpanded && (
                                                <tr key={`exp-${loan.id}`}>
                                                    <td colSpan={12} className="px-5 py-4 bg-indigo-50/40 dark:bg-indigo-900/10 border-b border-slate-100 dark:border-neutral-800">
                                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                                                            <div><p className="text-[10px] text-slate-400 mb-0.5">Assigned Officer</p><p className="font-semibold text-slate-700 dark:text-slate-300">{loan.assignedOfficer}</p></div>
                                                            <div><p className="text-[10px] text-slate-400 mb-0.5">Collateral</p><p className="font-semibold text-slate-700 dark:text-slate-300">{loan.collateral}</p></div>
                                                            <div><p className="text-[10px] text-slate-400 mb-0.5">Overdue Before</p><p className="font-bold text-red-600">{loan.overdueBefore} days</p></div>
                                                            <div><p className="text-[10px] text-slate-400 mb-0.5">EMI Relief / Month</p><p className="font-bold text-emerald-600">{loan.revisedEmi > 0 ? fmtL(loan.originalEmi - loan.revisedEmi) : 'Full Deferral'}</p></div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </AnimatePresence>
                                    </React.Fragment>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {totalPages > 1 && (
                    <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100 dark:border-neutral-800">
                        <p className="text-[11px] text-slate-400">Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}</p>
                        <div className="flex items-center gap-1">
                            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40">← Prev</button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                                <button key={p} onClick={() => setPage(p)} className={cn('w-8 h-8 text-xs rounded-lg transition-all', p === page ? 'bg-indigo-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}>{p}</button>
                            ))}
                            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40">Next →</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
