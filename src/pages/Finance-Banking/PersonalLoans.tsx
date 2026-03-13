import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Users, Search, Filter, Download, Plus, ChevronRight, ChevronDown, ChevronUp,
    AlertTriangle, Clock, TrendingUp, TrendingDown, Shield, DollarSign,
    Activity, Eye, ArrowLeft, CheckCircle2, AlertCircle, RefreshCw,
    Wallet, CreditCard, Star, Zap, BarChart3, FileText
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, RadialBarChart, RadialBar
} from 'recharts';
import LoanDetail, { type LoanProduct } from './LoanDetail';

// ─── Types ────────────────────────────────────────────────────────────────────
type PLStatus = 'Active' | 'Overdue' | 'Closed' | 'NPA' | 'Under Review';
type PLSubType = 'Secured' | 'Unsecured' | 'Salary Advance' | 'Consumer Durable' | 'Medical Emergency' | 'Wedding / Travel';

interface PersonalLoan {
    id: string; loanNumber: string; customer: string; customerId: string;
    subType: PLSubType; status: PLStatus; sanctionedAmount: number;
    outstanding: number; emi: number; rate: string; tenure: string;
    disbursedDate: string; nextDueDate: string; totalPaid: number;
    overdueDays: number; branch: string; cibil: number; riskBand: 'Low' | 'Medium' | 'High';
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const PL_DATA: PersonalLoan[] = [
    { id: 'PL001', loanNumber: 'FCB-PL-2024-0081', customer: 'Priya Mehta', customerId: 'CUS-10012', subType: 'Unsecured', status: 'Active', sanctionedAmount: 500000, outstanding: 342800, emi: 11200, rate: '12.5%', tenure: '48M', disbursedDate: 'Jan 2023', nextDueDate: '10 Mar 2025', totalPaid: 157200, overdueDays: 0, branch: 'Bandra West', cibil: 762, riskBand: 'Low' },
    { id: 'PL002', loanNumber: 'FCB-PL-2023-0145', customer: 'Arjun Sharma', customerId: 'CUS-10021', subType: 'Salary Advance', status: 'Active', sanctionedAmount: 150000, outstanding: 72000, emi: 6800, rate: '11.0%', tenure: '24M', disbursedDate: 'Aug 2023', nextDueDate: '05 Mar 2025', totalPaid: 78000, overdueDays: 0, branch: 'Andheri East', cibil: 731, riskBand: 'Low' },
    { id: 'PL003', loanNumber: 'FCB-PL-2022-0067', customer: 'Sunita Rao', customerId: 'CUS-10063', subType: 'Unsecured', status: 'NPA', sanctionedAmount: 300000, outstanding: 268000, emi: 9200, rate: '15.5%', tenure: '36M', disbursedDate: 'Feb 2022', nextDueDate: '01 Dec 2024', totalPaid: 32000, overdueDays: 97, branch: 'Vile Parle', cibil: 520, riskBand: 'High' },
    { id: 'PL004', loanNumber: 'FCB-PL-2023-0312', customer: 'Ramesh Kumar', customerId: 'CUS-10091', subType: 'Consumer Durable', status: 'Active', sanctionedAmount: 250000, outstanding: 87000, emi: 7800, rate: '13.0%', tenure: '36M', disbursedDate: 'Nov 2022', nextDueDate: '08 Mar 2025', totalPaid: 163000, overdueDays: 0, branch: 'Borivali', cibil: 723, riskBand: 'Low' },
    { id: 'PL005', loanNumber: 'FCB-PL-2024-0219', customer: 'Kavitha Pillai', customerId: 'CUS-10104', subType: 'Medical Emergency', status: 'Active', sanctionedAmount: 200000, outstanding: 178000, emi: 6200, rate: '12.0%', tenure: '36M', disbursedDate: 'Oct 2024', nextDueDate: '15 Mar 2025', totalPaid: 22000, overdueDays: 0, branch: 'Dadar', cibil: 748, riskBand: 'Low' },
    { id: 'PL006', loanNumber: 'FCB-PL-2023-0088', customer: 'Vikram Singh', customerId: 'CUS-10116', subType: 'Wedding / Travel', status: 'Overdue', sanctionedAmount: 350000, outstanding: 290000, emi: 9800, rate: '14.0%', tenure: '48M', disbursedDate: 'May 2023', nextDueDate: '01 Feb 2025', totalPaid: 60000, overdueDays: 31, branch: 'Kurla', cibil: 641, riskBand: 'High' },
    { id: 'PL007', loanNumber: 'FCB-PL-2021-0033', customer: 'Meena Joshi', customerId: 'CUS-10127', subType: 'Secured', status: 'Active', sanctionedAmount: 800000, outstanding: 310000, emi: 18400, rate: '10.5%', tenure: '60M', disbursedDate: 'Jan 2021', nextDueDate: '20 Mar 2025', totalPaid: 490000, overdueDays: 0, branch: 'Fort', cibil: 792, riskBand: 'Low' },
    { id: 'PL008', loanNumber: 'FCB-PL-2020-0011', customer: 'Raj Patel', customerId: 'CUS-10138', subType: 'Unsecured', status: 'Closed', sanctionedAmount: 400000, outstanding: 0, emi: 0, rate: '13.5%', tenure: '48M', disbursedDate: 'Mar 2020', nextDueDate: '—', totalPaid: 400000, overdueDays: 0, branch: 'Thane', cibil: 810, riskBand: 'Low' },
    { id: 'PL009', loanNumber: 'FCB-PL-2024-0301', customer: 'Sneha Kulkarni', customerId: 'CUS-10149', subType: 'Salary Advance', status: 'Under Review', sanctionedAmount: 100000, outstanding: 100000, emi: 0, rate: '11.5%', tenure: '12M', disbursedDate: '—', nextDueDate: '—', totalPaid: 0, overdueDays: 0, branch: 'Mulund', cibil: 705, riskBand: 'Medium' },
    { id: 'PL010', loanNumber: 'FCB-PL-2023-0177', customer: 'Deepak Nair', customerId: 'CUS-10160', subType: 'Consumer Durable', status: 'Active', sanctionedAmount: 120000, outstanding: 45000, emi: 4200, rate: '12.8%', tenure: '36M', disbursedDate: 'Jun 2023', nextDueDate: '12 Mar 2025', totalPaid: 75000, overdueDays: 0, branch: 'Powai', cibil: 756, riskBand: 'Low' },
    { id: 'PL011', loanNumber: 'FCB-PL-2024-0099', customer: 'Poonam Desai', customerId: 'CUS-10171', subType: 'Medical Emergency', status: 'Overdue', sanctionedAmount: 180000, outstanding: 158000, emi: 5600, rate: '13.5%', tenure: '36M', disbursedDate: 'Sep 2024', nextDueDate: '20 Jan 2025', totalPaid: 22000, overdueDays: 44, branch: 'Chembur', cibil: 618, riskBand: 'High' },
    { id: 'PL012', loanNumber: 'FCB-PL-2022-0211', customer: 'Anil Verma', customerId: 'CUS-10182', subType: 'Wedding / Travel', status: 'Active', sanctionedAmount: 500000, outstanding: 215000, emi: 12600, rate: '13.0%', tenure: '48M', disbursedDate: 'Feb 2022', nextDueDate: '25 Mar 2025', totalPaid: 285000, overdueDays: 0, branch: 'Nariman Point', cibil: 774, riskBand: 'Medium' },
];

// ─── Chart Data ───────────────────────────────────────────────────────────────
const MONTHLY_TREND = [
    { month: 'Oct', disbursed: 18, collected: 15, new: 4 },
    { month: 'Nov', disbursed: 22, collected: 19, new: 6 },
    { month: 'Dec', disbursed: 16, collected: 18, new: 3 },
    { month: 'Jan', disbursed: 28, collected: 24, new: 7 },
    { month: 'Feb', disbursed: 31, collected: 26, new: 9 },
    { month: 'Mar', disbursed: 14, collected: 12, new: 4 },
];
const SUBTYPE_PIE = [
    { name: 'Unsecured', value: 4, color: '#6366f1' },
    { name: 'Secured', value: 1, color: '#0ea5e9' },
    { name: 'Salary Adv.', value: 2, color: '#10b981' },
    { name: 'Consumer', value: 2, color: '#f59e0b' },
    { name: 'Medical', value: 2, color: '#f43f5e' },
    { name: 'Wedding', value: 2, color: '#8b5cf6' },
];
const RISK_BAR = [
    { label: 'Low', count: 7, color: '#10b981' },
    { label: 'Medium', count: 2, color: '#f59e0b' },
    { label: 'High', count: 3, color: '#ef4444' },
];
const CIBIL_BANDS = [
    { band: '750–900', label: 'Excellent', count: 4, fill: '#10b981' },
    { band: '700–749', label: 'Good', count: 4, fill: '#0ea5e9' },
    { band: '650–699', label: 'Fair', count: 2, fill: '#f59e0b' },
    { band: '<650', label: 'Poor', count: 2, fill: '#ef4444' },
];
const EMI_RATE_TREND = [
    { month: 'Oct', rate: 92 }, { month: 'Nov', rate: 90 }, { month: 'Dec', rate: 88 },
    { month: 'Jan', rate: 91 }, { month: 'Feb', rate: 93 }, { month: 'Mar', rate: 94 },
];

// ─── Config ───────────────────────────────────────────────────────────────────
const ST_CFG: Record<PLSubType, { color: string; bg: string; dk: string }> = {
    'Secured': { color: '#0ea5e9', bg: 'bg-sky-50 text-sky-700', dk: 'dark:bg-sky-900/20 dark:text-sky-400' },
    'Unsecured': { color: '#6366f1', bg: 'bg-indigo-50 text-indigo-700', dk: 'dark:bg-indigo-900/20 dark:text-indigo-400' },
    'Salary Advance': { color: '#10b981', bg: 'bg-emerald-50 text-emerald-700', dk: 'dark:bg-emerald-900/20 dark:text-emerald-400' },
    'Consumer Durable': { color: '#f59e0b', bg: 'bg-amber-50 text-amber-700', dk: 'dark:bg-amber-900/20 dark:text-amber-400' },
    'Medical Emergency': { color: '#f43f5e', bg: 'bg-rose-50 text-rose-700', dk: 'dark:bg-rose-900/20 dark:text-rose-400' },
    'Wedding / Travel': { color: '#8b5cf6', bg: 'bg-violet-50 text-violet-700', dk: 'dark:bg-violet-900/20 dark:text-violet-400' },
};
const STATUS_CFG: Record<PLStatus, { badge: string; dot: string }> = {
    Active: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Overdue: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500' },
    Closed: { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
    NPA: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-600' },
    'Under Review': { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', dot: 'bg-blue-500' },
};
const RISK_CFG: Record<string, string> = {
    Low: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400',
    Medium: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400',
    High: 'text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400',
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmtL = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const PAGE = 8;

const Tip = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => <div key={p.name} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{p.value}{p.name === 'EMI Rate' ? '%' : 'L'}</span></div>)}
    </div>
);

// ─── Sub-type Summary Card ────────────────────────────────────────────────────
function SubTypeCard({ label, count, amount, color, bg, dk }: { label: string; count: number; amount: number; color: string; bg: string; dk: string }) {
    return (
        <div
            className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 transition-all duration-300 cursor-pointer">
            <div className="flex items-center justify-between mb-3">
                <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded-full', bg, dk)}>{label}</span>
                <span className="text-lg font-black text-slate-800 dark:text-white">{count}</span>
            </div>
            <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden mb-2">
                <div className="h-full rounded-full" style={{ background: color }} />
            </div>
            <p className="text-[10px] text-slate-400 font-medium">{fmtL(amount)} outstanding</p>
        </div>
    );
}

const PAGE_SIZE = PAGE;

// ─── Main Component ───────────────────────────────────────────────────────────
export default function PersonalLoans({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [stFilter, setStFilter] = useState<PLSubType | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<PLStatus | 'All'>('All');
    const [riskFilter, setRiskFilter] = useState<'All' | 'Low' | 'Medium' | 'High'>('All');
    const [sortKey, setSortKey] = useState<keyof PersonalLoan>('id');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
    const [page, setPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [selected, setSelected] = useState<PersonalLoan | null>(null);

    const filtered = useMemo(() => {
        let d = [...PL_DATA];
        if (search) { const q = search.toLowerCase(); d = d.filter(l => l.customer.toLowerCase().includes(q) || l.loanNumber.toLowerCase().includes(q) || l.branch.toLowerCase().includes(q)); }
        if (stFilter !== 'All') d = d.filter(l => l.subType === stFilter);
        if (statusFilter !== 'All') d = d.filter(l => l.status === statusFilter);
        if (riskFilter !== 'All') d = d.filter(l => l.riskBand === riskFilter);
        d.sort((a, b) => { const av = a[sortKey], bv = b[sortKey]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return sortDir === 'asc' ? c : -c; });
        return d;
    }, [search, stFilter, statusFilter, riskFilter, sortKey, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const doSort = (k: keyof PersonalLoan) => { if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSortKey(k); setSortDir('asc'); } setPage(1); };
    const SI = ({ k }: { k: keyof PersonalLoan }) => sortKey === k ? (sortDir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;

    // KPIs
    const active = PL_DATA.filter(l => l.status === 'Active');
    const overdue = PL_DATA.filter(l => l.status === 'Overdue');
    const npa = PL_DATA.filter(l => l.status === 'NPA');
    const totalPort = PL_DATA.reduce((s, l) => s + l.outstanding, 0);
    const totalDis = PL_DATA.reduce((s, l) => s + l.sanctionedAmount, 0);
    const totalPaid = PL_DATA.reduce((s, l) => s + l.totalPaid, 0);
    const collRate = Math.round((totalPaid / totalDis) * 100);
    const avgCibil = Math.round(PL_DATA.filter(l => l.cibil > 0).reduce((s, l) => s + l.cibil, 0) / PL_DATA.filter(l => l.cibil > 0).length);

    // Sub-type aggregates
    const subtypeStats = (Object.keys(ST_CFG) as PLSubType[]).map(st => ({
        label: st, count: PL_DATA.filter(l => l.subType === st).length,
        amount: PL_DATA.filter(l => l.subType === st).reduce((s, l) => s + l.outstanding, 0),
        ...ST_CFG[st]
    }));

    // Convert to LoanDetail's LoanProduct shape
    const toProduct = (l: PersonalLoan): LoanProduct => ({
        type: `Personal Loan — ${l.subType}`, outstanding: l.outstanding, emi: l.emi,
        tenure: l.tenure, rate: l.rate, icon: <Users size={18} />, color: '#6366f1',
        loanNumber: l.loanNumber, sanctionedAmount: l.sanctionedAmount,
        disbursedDate: l.disbursedDate, nextDueDate: l.nextDueDate,
        totalPaid: l.totalPaid, overdueDays: l.overdueDays,
    });

    if (selected) return (
        <AnimatePresence mode="wait">
            <LoanDetail key={selected.id} loan={toProduct(selected)} onBack={() => setSelected(null)} />
        </AnimatePresence>
    );

    return (
        <div className="space-y-6 pb-10">

            {/* ── Header ──────────────────────────────────────────────────────── */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={() => onNavigate?.('All Loans')} className="hover:text-indigo-600 transition-colors">All Loans</button>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">Personal Loans</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none">
                            <Users size={16} className="text-white" />
                        </div>
                        Personal Loans
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{PL_DATA.length} loans · Portfolio {fmtL(totalPort)} · EMI Collection {collRate}%</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => onNavigate?.('Loan Applications')}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors">
                        <Plus size={13} /> New Application
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* ── KPI Row 1 ────────────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Total Portfolio', val: fmtL(totalPort), sub: 'Outstanding principal', icon: <DollarSign size={18} />, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', trend: '+3.8%', up: true },
                    { label: 'Active Loans', val: `${active.length}`, sub: `of ${PL_DATA.length} total`, icon: <Activity size={18} />, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', trend: '+2 this month', up: true },
                    { label: 'Overdue / NPA', val: `${overdue.length + npa.length}`, sub: `₹${((overdue.reduce((s, l) => s + l.outstanding, 0) + npa.reduce((s, l) => s + l.outstanding, 0)) / 100000).toFixed(1)}L at risk`, icon: <AlertTriangle size={18} />, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20', trend: '−1 resolved', up: false },
                    { label: 'Collection Rate', val: `${collRate}%`, sub: `${fmtL(totalPaid)} recovered`, icon: <Shield size={18} />, color: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20', trend: '+1.1% MoM', up: true },
                ].map((k, i) => (
                    <div key={k.label} {...fd(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex items-start gap-4">
                        <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', k.bg)}>
                            <span className={k.color}>{k.icon}</span>
                        </div>
                        <div className="min-w-0">
                            <p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p>
                            <p className="text-xl font-bold text-slate-800 dark:text-white mt-0.5 leading-tight">{k.val}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                            <div className={cn('flex items-center gap-1 mt-1.5 text-[10px] font-semibold', k.up ? 'text-emerald-600' : 'text-rose-500')}>
                                {k.up ? <TrendingUp size={10} /> : <TrendingDown size={10} />} {k.trend}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* ── KPI Row 2 ────────────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Avg. Interest Rate', val: '12.8%', color: 'text-amber-600' },
                    { label: 'Avg. CIBIL Score', val: `${avgCibil}`, color: 'text-teal-600' },
                    { label: 'NPA Ratio', val: `${((npa.reduce((s, l) => s + l.outstanding, 0) / totalPort) * 100).toFixed(1)}%`, color: 'text-red-600' },
                    { label: 'Under Review', val: `${PL_DATA.filter(l => l.status === 'Under Review').length}`, color: 'text-blue-600' },
                ].map((k, i) => (
                    <div key={k.label} {...fd(0.12 + i * 0.05)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p>
                        <p className={cn('text-2xl font-black mt-1', k.color)}>{k.val}</p>
                    </div>
                ))}
            </div>

            {/* ── Charts Row 1 ─────────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* Disbursement vs Collection trend */}
                <div {...fd(0.14)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Disbursement vs Collection (₹L)</h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">Last 6 months · Personal Loans only</p>
                        </div>
                        <div className="flex gap-3 text-[10px] text-slate-500">
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-indigo-500 inline-block" />Disbursed</span>
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />Collected</span>
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-amber-400 inline-block" />New Loans</span>
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={MONTHLY_TREND} margin={{ top: 5, right: 5, left: -12, bottom: 0 }} barGap={3}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}L`} />
                                <Tooltip content={<Tip />} />
                                <Bar isAnimationActive={false} dataKey="disbursed" name="Disbursed" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={14} />
                                <Bar isAnimationActive={false} dataKey="collected" name="Collected" fill="#10b981" radius={[4, 4, 0, 0]} barSize={14} />
                                <Bar isAnimationActive={false} dataKey="new" name="New Loans" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={14} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Sub-type distribution pie */}
                <div {...fd(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Sub-Type Split</h3>
                    <p className="text-[11px] text-slate-400 mb-3">By loan count</p>
                    <div className="h-[130px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={SUBTYPE_PIE} cx="50%" cy="50%" innerRadius={35} outerRadius={58} paddingAngle={3} dataKey="value">
                                    {SUBTYPE_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v, n) => [`${v} loans`, n]} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1 mt-1">
                        {SUBTYPE_PIE.map(e => (
                            <div key={e.name} className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: e.color }} />
                                <span className="text-[10px] text-slate-400 truncate">{e.name}</span>
                                <span className="text-[10px] font-bold ml-auto text-slate-700 dark:text-slate-200">{e.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Charts Row 2 ─────────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* EMI Collection Rate Trend */}
                <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">EMI Collection Rate</h3>
                    <p className="text-[11px] text-slate-400 mb-3">% of EMIs paid on time</p>
                    <div className="h-[140px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={EMI_RATE_TREND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="emiGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[84, 97]} tickFormatter={v => `${v}%`} />
                                <Tooltip formatter={(v) => [`${v}%`, 'EMI Rate']} />
                                <Area isAnimationActive={false} type="monotone" dataKey="rate" stroke="#6366f1" strokeWidth={2.5} fill="url(#emiGrad)" dot={{ r: 3, fill: '#6366f1' }} activeDot={{ r: 5 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Risk band bar */}
                <div {...fd(0.2)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Risk Band Distribution</h3>
                    <p className="text-[11px] text-slate-400 mb-4">By borrower risk classification</p>
                    <div className="space-y-4">
                        {RISK_BAR.map((r) => (
                            <div key={r.label}>
                                <div className="flex justify-between mb-1.5">
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{r.label} Risk</span>
                                    <span className="text-xs font-bold" style={{ color: r.color }}>{r.count} loans</span>
                                </div>
                                <div className="h-2.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ background: r.color }} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-neutral-800">
                        {RISK_BAR.map(r => (
                            <div key={r.label} className="text-center">
                                <p className="text-lg font-black" style={{ color: r.color }}>{r.count}</p>
                                <p className="text-[10px] text-slate-400">{r.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CIBIL score bands */}
                <div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">CIBIL Score Bands</h3>
                    <p className="text-[11px] text-slate-400 mb-3">Borrower credit quality</p>
                    <div className="space-y-3">
                        {CIBIL_BANDS.map(cb => (
                            <div key={cb.band} className="flex items-center gap-3">
                                <div className="w-16 text-[10px] font-bold text-slate-500 dark:text-slate-400 flex-shrink-0">{cb.band}</div>
                                <div className="flex-1 h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ background: cb.fill }} />
                                </div>
                                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 w-5 text-right">{cb.count}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 p-3 bg-indigo-50 dark:bg-indigo-900/10 rounded-xl border border-indigo-100 dark:border-indigo-900/30">
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">Portfolio Avg CIBIL</p>
                        <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400">{avgCibil}</p>
                        <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">Good quality portfolio</p>
                    </div>
                </div>
            </div>

            {/* ── Sub-type Cards ────────────────────────────────────────────────── */}
            <div {...fd(0.24)}>
                <h2 className="text-sm font-bold text-slate-800 dark:text-white mb-3">Sub-Type Breakdown</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
                    {subtypeStats.map(st => <SubTypeCard key={st.label} {...st} />)}
                </div>
            </div>

            {/* ── Alerts ───────────────────────────────────────────────────────── */}
            <div {...fd(0.26)} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { msg: `${npa.length} NPA loan(s) — ₹${((npa.reduce((s, l) => s + l.outstanding, 0)) / 100000).toFixed(0)}L at risk`, color: 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800', icon: <AlertCircle size={14} className="text-red-500 flex-shrink-0" /> },
                    { msg: `${overdue.length} overdue EMI(s) — immediate follow-up needed`, color: 'bg-amber-50 border-amber-200 dark:bg-amber-900/10 dark:border-amber-800', icon: <Clock size={14} className="text-amber-500 flex-shrink-0" /> },
                    { msg: `${PL_DATA.filter(l => l.status === 'Under Review').length} application(s) pending sanction`, color: 'bg-blue-50 border-blue-200 dark:bg-blue-900/10 dark:border-blue-800', icon: <Eye size={14} className="text-blue-500 flex-shrink-0" /> },
                    { msg: 'Collection rate improved +1.1% this month', color: 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/10 dark:border-emerald-800', icon: <TrendingUp size={14} className="text-emerald-500 flex-shrink-0" /> },
                ].map((a, i) => (
                    <div key={i} className={cn('flex items-start gap-2.5 p-3 rounded-xl border text-xs text-slate-600 dark:text-slate-400', a.color)}>
                        {a.icon}<span>{a.msg}</span>
                    </div>
                ))}
            </div>

            {/* ── Loan Table ────────────────────────────────────────────────────── */}
            <div {...fd(0.28)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">

                {/* Table toolbar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 pt-5 pb-4 border-b border-slate-100 dark:border-neutral-800">
                    <div>
                        <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Personal Loans Register</h2>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} of {PL_DATA.length} loans · click row to view details</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                                placeholder="Search..." className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 w-40 transition-all" />
                        </div>
                        <button onClick={() => setShowFilters(f => !f)}
                            className={cn('flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border transition-all', showFilters ? 'border-indigo-300 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50')}>
                            <Filter size={12} /> Filter
                        </button>
                    </div>
                </div>

                {/* Filter bar */}
                <AnimatePresence>
                    {showFilters && (
                        <div className="overflow-hidden border-b border-slate-100 dark:border-neutral-800">
                            <div className="px-5 py-4 flex flex-wrap gap-3">
                                <div>
                                    <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">Sub-Type</label>
                                    <select value={stFilter} onChange={e => { setStFilter(e.target.value as any); setPage(1); }}
                                        className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/50">
                                        <option value="All">All Types</option>
                                        {(Object.keys(ST_CFG) as PLSubType[]).map(t => <option key={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">Status</label>
                                    <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value as any); setPage(1); }}
                                        className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/50">
                                        <option value="All">All Statuses</option>
                                        {(['Active', 'Overdue', 'NPA', 'Closed', 'Under Review'] as PLStatus[]).map(s => <option key={s}>{s}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">Risk Band</label>
                                    <select value={riskFilter} onChange={e => { setRiskFilter(e.target.value as any); setPage(1); }}
                                        className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/50">
                                        <option value="All">All Risk</option>
                                        {['Low', 'Medium', 'High'].map(r => <option key={r}>{r}</option>)}
                                    </select>
                                </div>
                                <button onClick={() => { setStFilter('All'); setStatusFilter('All'); setRiskFilter('All'); setSearch(''); setPage(1); }}
                                    className="self-end px-3 py-2 text-xs text-slate-500 hover:text-rose-600 transition-colors">Clear</button>
                            </div>
                        </div>
                    )}
                </AnimatePresence>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[920px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[
                                    { label: 'Loan No.', k: 'loanNumber' as keyof PersonalLoan },
                                    { label: 'Customer', k: 'customer' as keyof PersonalLoan },
                                    { label: 'Sub-Type', k: 'subType' as keyof PersonalLoan },
                                    { label: 'Status', k: 'status' as keyof PersonalLoan },
                                    { label: 'Outstanding', k: 'outstanding' as keyof PersonalLoan },
                                    { label: 'EMI', k: 'emi' as keyof PersonalLoan },
                                    { label: 'Rate', k: 'rate' as keyof PersonalLoan },
                                    { label: 'Next Due', k: 'nextDueDate' as keyof PersonalLoan },
                                    { label: 'Risk', k: 'riskBand' as keyof PersonalLoan },
                                    { label: 'CIBIL', k: 'cibil' as keyof PersonalLoan },
                                    { label: '', k: null },
                                ].map(h => (
                                    <th key={h.label} onClick={() => h.k && doSort(h.k)}
                                        className={cn('text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap', h.k && 'cursor-pointer hover:text-slate-600 transition-colors select-none')}>
                                        <span className="flex items-center gap-1">{h.label}{h.k && <SI k={h.k} />}</span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((loan, i) => {
                                const stc = ST_CFG[loan.subType];
                                const sc = STATUS_CFG[loan.status];
                                return (
                                    <tr key={loan.id}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/5 group transition-colors cursor-pointer"
                                        onClick={() => setSelected(loan)}>

                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{loan.loanNumber}</span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-semibold text-slate-800 dark:text-white">{loan.customer}</p>
                                            <p className="text-[10px] text-slate-400">{loan.customerId} · {loan.branch}</p>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap', stc.bg, stc.dk)}>
                                                {loan.subType}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 w-fit', sc.badge)}>
                                                <span className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />{loan.status}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-bold text-slate-800 dark:text-white">{fmtL(loan.outstanding)}</p>
                                            <div className="w-20 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full mt-1 overflow-hidden">
                                                <div className="h-full rounded-full" style={{ background: stc.color }} />
                                            </div>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{loan.emi > 0 ? fmtL(loan.emi) : '—'}</span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className="text-xs text-slate-500 dark:text-slate-400">{loan.rate}</span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-xs', loan.overdueDays > 0 ? 'text-rose-600 font-semibold' : 'text-slate-500 dark:text-slate-400')}>
                                                {loan.nextDueDate}{loan.overdueDays > 0 && <span className="ml-1 text-[10px]">({loan.overdueDays}d late)</span>}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', RISK_CFG[loan.riskBand])}>{loan.riskBand}</span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            {loan.cibil > 0
                                                ? <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full tabular-nums', loan.cibil >= 750 ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20' : loan.cibil >= 650 ? 'text-amber-600 bg-amber-50 dark:bg-amber-900/20' : 'text-red-600 bg-red-50 dark:bg-red-900/20')}>{loan.cibil}</span>
                                                : <span className="text-[10px] text-slate-400">—</span>}
                                        </td>
                                        <td className="py-3.5 pl-5 pr-5">
                                            <button onClick={e => { e.stopPropagation(); setSelected(loan); }}
                                                className="opacity-0 group-hover:opacity-100 flex items-center gap-1.5 text-[11px] font-medium text-indigo-600 dark:text-indigo-400 hover:underline transition-opacity">
                                                View <ChevronRight size={12} />
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100 dark:border-neutral-800">
                        <p className="text-[11px] text-slate-400">Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}</p>
                        <div className="flex items-center gap-1">
                            <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
                                className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed">← Prev</button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                                <button key={p} onClick={() => setPage(p)}
                                    className={cn('w-8 h-8 text-xs rounded-lg transition-all', p === page ? 'bg-indigo-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800')}>
                                    {p}
                                </button>
                            ))}
                            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}
                                className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed">Next →</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
