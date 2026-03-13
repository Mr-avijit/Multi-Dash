import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Gem, Search, Filter, Download, Plus, ChevronRight, ChevronDown, ChevronUp,
    AlertTriangle, Clock, TrendingUp, TrendingDown, Shield, DollarSign,
    Activity, Eye, AlertCircle, RefreshCw, Zap, BarChart3, Percent
} from 'lucide-react';
import {
    BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, LineChart, Line
} from 'recharts';
import LoanDetail, { type LoanProduct } from './LoanDetail';

type GLStatus = 'Active' | 'Overdue' | 'Closed' | 'Auctioned' | 'Under Review' | 'Due for Renewal';
type GLScheme = 'EMI' | 'Bullet' | 'Overdraft' | 'Agri Gold';
type Purity = '24K' | '22K' | '18K';

interface GoldLoan {
    id: string; loanNumber: string; customer: string; customerId: string;
    scheme: GLScheme; purity: Purity; weightGm: number; goldValue: number;
    status: GLStatus; sanctionedAmount: number; outstanding: number;
    emi: number; rate: string; tenure: string; disbursedDate: string;
    nextDueDate: string; dueDate: string; totalPaid: number; overdueDays: number;
    branch: string; cibil: number; ltv: number; renewals: number;
}

const GL_DATA: GoldLoan[] = [
    { id: 'GL001', loanNumber: 'FCB-GL-2024-0031', customer: 'Savita Bai', customerId: 'CUS-20011', scheme: 'Bullet', purity: '22K', weightGm: 45, goldValue: 315000, status: 'Active', sanctionedAmount: 220000, outstanding: 220000, emi: 0, rate: '9.5%', tenure: '12M', disbursedDate: 'Mar 2024', nextDueDate: '01 Mar 2025', dueDate: '01 Mar 2025', totalPaid: 0, overdueDays: 0, branch: 'Dadar', cibil: 0, ltv: 70, renewals: 1 },
    { id: 'GL002', loanNumber: 'FCB-GL-2024-0089', customer: 'Rajamma D.', customerId: 'CUS-20022', scheme: 'EMI', purity: '22K', weightGm: 30, goldValue: 210000, status: 'Active', sanctionedAmount: 150000, outstanding: 112000, emi: 4200, rate: '10.0%', tenure: '36M', disbursedDate: 'Jun 2024', nextDueDate: '10 Mar 2025', dueDate: '10 Mar 2025', totalPaid: 38000, overdueDays: 0, branch: 'Kurla', cibil: 0, ltv: 71, renewals: 0 },
    { id: 'GL003', loanNumber: 'FCB-GL-2023-0212', customer: 'Meerabai J.', customerId: 'CUS-20033', scheme: 'Bullet', purity: '24K', weightGm: 25, goldValue: 200000, status: 'Due for Renewal', sanctionedAmount: 140000, outstanding: 140000, emi: 0, rate: '9.0%', tenure: '12M', disbursedDate: 'Mar 2023', nextDueDate: '28 Feb 2025', dueDate: '28 Feb 2025', totalPaid: 0, overdueDays: 0, branch: 'Borivali', cibil: 0, ltv: 70, renewals: 2 },
    { id: 'GL004', loanNumber: 'FCB-GL-2024-0145', customer: 'Parveen Banu', customerId: 'CUS-20044', scheme: 'Overdraft', purity: '22K', weightGm: 60, goldValue: 420000, status: 'Active', sanctionedAmount: 300000, outstanding: 248000, emi: 0, rate: '11.5%', tenure: '12M', disbursedDate: 'Aug 2024', nextDueDate: '—', dueDate: '01 Aug 2025', totalPaid: 52000, overdueDays: 0, branch: 'Andheri East', cibil: 0, ltv: 71, renewals: 0 },
    { id: 'GL005', loanNumber: 'FCB-GL-2023-0088', customer: 'Suresh Patil', customerId: 'CUS-20055', scheme: 'Agri Gold', purity: '22K', weightGm: 80, goldValue: 560000, status: 'Active', sanctionedAmount: 420000, outstanding: 380000, emi: 0, rate: '7.0%', tenure: '12M', disbursedDate: 'Oct 2023', nextDueDate: '—', dueDate: '01 Oct 2024', totalPaid: 40000, overdueDays: 0, branch: 'Fort', cibil: 0, ltv: 75, renewals: 1 },
    { id: 'GL006', loanNumber: 'FCB-GL-2024-0017', customer: 'Kamakshi R.', customerId: 'CUS-20066', scheme: 'Bullet', purity: '18K', weightGm: 55, goldValue: 308000, status: 'Overdue', sanctionedAmount: 200000, outstanding: 200000, emi: 0, rate: '10.5%', tenure: '12M', disbursedDate: 'Jan 2024', nextDueDate: '01 Jan 2025', dueDate: '01 Jan 2025', totalPaid: 0, overdueDays: 58, branch: 'Thane', cibil: 0, ltv: 65, renewals: 0 },
    { id: 'GL007', loanNumber: 'FCB-GL-2022-0301', customer: 'Dharma D.', customerId: 'CUS-20077', scheme: 'EMI', purity: '22K', weightGm: 20, goldValue: 140000, status: 'Closed', sanctionedAmount: 98000, outstanding: 0, emi: 0, rate: '10.0%', tenure: '24M', disbursedDate: 'Feb 2022', nextDueDate: '—', dueDate: '—', totalPaid: 98000, overdueDays: 0, branch: 'Mulund', cibil: 0, ltv: 70, renewals: 0 },
    { id: 'GL008', loanNumber: 'FCB-GL-2023-0177', customer: 'Vimala K.', customerId: 'CUS-20088', scheme: 'Bullet', purity: '24K', weightGm: 35, goldValue: 280000, status: 'Auctioned', sanctionedAmount: 196000, outstanding: 196000, emi: 0, rate: '9.5%', tenure: '12M', disbursedDate: 'Sep 2023', nextDueDate: '—', dueDate: '01 Sep 2024', totalPaid: 0, overdueDays: 185, branch: 'Chembur', cibil: 0, ltv: 70, renewals: 0 },
    { id: 'GL009', loanNumber: 'FCB-GL-2024-0221', customer: 'Geetha S.', customerId: 'CUS-20099', scheme: 'EMI', purity: '22K', weightGm: 40, goldValue: 280000, status: 'Active', sanctionedAmount: 196000, outstanding: 168000, emi: 5600, rate: '10.0%', tenure: '36M', disbursedDate: 'Nov 2024', nextDueDate: '15 Mar 2025', dueDate: '15 Mar 2025', totalPaid: 28000, overdueDays: 0, branch: 'Powai', cibil: 0, ltv: 70, renewals: 0 },
    { id: 'GL010', loanNumber: 'FCB-GL-2024-0199', customer: 'Annamalai P.', customerId: 'CUS-20110', scheme: 'Agri Gold', purity: '22K', weightGm: 100, goldValue: 700000, status: 'Active', sanctionedAmount: 525000, outstanding: 490000, emi: 0, rate: '7.0%', tenure: '12M', disbursedDate: 'Dec 2024', nextDueDate: '—', dueDate: '01 Dec 2025', totalPaid: 35000, overdueDays: 0, branch: 'Nariman Point', cibil: 0, ltv: 75, renewals: 0 },
    { id: 'GL011', loanNumber: 'FCB-GL-2023-0155', customer: 'Shobha N.', customerId: 'CUS-20121', scheme: 'Overdraft', purity: '24K', weightGm: 50, goldValue: 400000, status: 'Due for Renewal', sanctionedAmount: 280000, outstanding: 265000, emi: 0, rate: '11.5%', tenure: '12M', disbursedDate: 'Feb 2024', nextDueDate: '—', dueDate: '01 Feb 2025', totalPaid: 15000, overdueDays: 0, branch: 'Bandra West', cibil: 0, ltv: 70, renewals: 1 },
    { id: 'GL012', loanNumber: 'FCB-GL-2025-0007', customer: 'Lakshmi T.', customerId: 'CUS-20132', scheme: 'Bullet', purity: '22K', weightGm: 28, goldValue: 196000, status: 'Under Review', sanctionedAmount: 137000, outstanding: 137000, emi: 0, rate: '9.5%', tenure: '12M', disbursedDate: '—', nextDueDate: '—', dueDate: '—', totalPaid: 0, overdueDays: 0, branch: 'Dadar', cibil: 0, ltv: 70, renewals: 0 },
];

// Gold price trend (per gram ₹)
const GOLD_PRICE = [
    { month: 'Oct', price: 6200 }, { month: 'Nov', price: 6400 }, { month: 'Dec', price: 6550 },
    { month: 'Jan', price: 6800 }, { month: 'Feb', price: 7000 }, { month: 'Mar', price: 7050 },
];
const DISBURSEMENT_TREND = [
    { month: 'Oct', disbursed: 12, collected: 8, renewed: 3 },
    { month: 'Nov', disbursed: 18, collected: 12, renewed: 4 },
    { month: 'Dec', disbursed: 14, collected: 10, renewed: 2 },
    { month: 'Jan', disbursed: 22, collected: 16, renewed: 5 },
    { month: 'Feb', disbursed: 26, collected: 18, renewed: 6 },
    { month: 'Mar', disbursed: 10, collected: 8, renewed: 2 },
];
const SCHEME_PIE = [
    { name: 'Bullet', value: 5, color: '#d97706' },
    { name: 'EMI', value: 3, color: '#6366f1' },
    { name: 'Overdraft', value: 2, color: '#0ea5e9' },
    { name: 'Agri Gold', value: 2, color: '#10b981' },
];
const PURITY_DATA = [
    { purity: '24K', count: GL_DATA.filter(l => l.purity === '24K').length, color: '#d97706', weight: GL_DATA.filter(l => l.purity === '24K').reduce((s, l) => s + l.weightGm, 0) },
    { purity: '22K', count: GL_DATA.filter(l => l.purity === '22K').length, color: '#f59e0b', weight: GL_DATA.filter(l => l.purity === '22K').reduce((s, l) => s + l.weightGm, 0) },
    { purity: '18K', count: GL_DATA.filter(l => l.purity === '18K').length, color: '#fbbf24', weight: GL_DATA.filter(l => l.purity === '18K').reduce((s, l) => s + l.weightGm, 0) },
];

const SCHEME_CFG: Record<GLScheme, { color: string; bg: string; dk: string }> = {
    'EMI': { color: '#6366f1', bg: 'bg-indigo-50 text-indigo-700', dk: 'dark:bg-indigo-900/20 dark:text-indigo-400' },
    'Bullet': { color: '#d97706', bg: 'bg-amber-50 text-amber-700', dk: 'dark:bg-amber-900/20 dark:text-amber-400' },
    'Overdraft': { color: '#0ea5e9', bg: 'bg-sky-50 text-sky-700', dk: 'dark:bg-sky-900/20 dark:text-sky-400' },
    'Agri Gold': { color: '#10b981', bg: 'bg-emerald-50 text-emerald-700', dk: 'dark:bg-emerald-900/20 dark:text-emerald-400' },
};
const STATUS_CFG: Record<GLStatus, { badge: string; dot: string }> = {
    Active: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Overdue: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500' },
    Closed: { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
    Auctioned: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-600' },
    'Under Review': { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', dot: 'bg-blue-500' },
    'Due for Renewal': { badge: 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400', dot: 'bg-violet-500' },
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

export default function GoldLoans({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [schemeFilter, setSchemeFilter] = useState<GLScheme | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<GLStatus | 'All'>('All');
    const [purityFilter, setPurityFilter] = useState<Purity | 'All'>('All');
    const [sortKey, setSortKey] = useState<keyof GoldLoan>('id');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
    const [page, setPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [selected, setSelected] = useState<GoldLoan | null>(null);

    const filtered = useMemo(() => {
        let d = [...GL_DATA];
        if (search) { const q = search.toLowerCase(); d = d.filter(l => l.customer.toLowerCase().includes(q) || l.loanNumber.toLowerCase().includes(q) || l.branch.toLowerCase().includes(q)); }
        if (schemeFilter !== 'All') d = d.filter(l => l.scheme === schemeFilter);
        if (statusFilter !== 'All') d = d.filter(l => l.status === statusFilter);
        if (purityFilter !== 'All') d = d.filter(l => l.purity === purityFilter);
        d.sort((a, b) => { const av = a[sortKey], bv = b[sortKey]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return sortDir === 'asc' ? c : -c; });
        return d;
    }, [search, schemeFilter, statusFilter, purityFilter, sortKey, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const doSort = (k: keyof GoldLoan) => { if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSortKey(k); setSortDir('asc'); } setPage(1); };
    const SI = ({ k }: { k: keyof GoldLoan }) => sortKey === k ? (sortDir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;

    const active = GL_DATA.filter(l => l.status === 'Active');
    const overdue = GL_DATA.filter(l => l.status === 'Overdue');
    const renewal = GL_DATA.filter(l => l.status === 'Due for Renewal');
    const auctioned = GL_DATA.filter(l => l.status === 'Auctioned');
    const totalPort = GL_DATA.reduce((s, l) => s + l.outstanding, 0);
    const totalDis = GL_DATA.reduce((s, l) => s + l.sanctionedAmount, 0);
    const totalPaid = GL_DATA.reduce((s, l) => s + l.totalPaid, 0);
    const collRate = Math.round((totalPaid / totalDis) * 100);
    const totalWeight = GL_DATA.filter(l => l.status !== 'Closed' && l.status !== 'Auctioned').reduce((s, l) => s + l.weightGm, 0);
    const totalGoldVal = GL_DATA.filter(l => l.status !== 'Closed' && l.status !== 'Auctioned').reduce((s, l) => s + l.goldValue, 0);
    const avgLtv = Math.round(GL_DATA.filter(l => l.ltv > 0 && l.status !== 'Closed').reduce((s, l) => s + l.ltv, 0) / GL_DATA.filter(l => l.ltv > 0 && l.status !== 'Closed').length);
    const liveGoldPrice = 7050;

    const toProduct = (l: GoldLoan): LoanProduct => ({
        type: `Gold Loan — ${l.scheme}`, outstanding: l.outstanding, emi: l.emi,
        tenure: l.tenure, rate: l.rate, icon: <Gem size={18} />, color: '#d97706',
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

            {/* Header */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={() => onNavigate?.('All Loans')} className="hover:text-amber-600 transition-colors">All Loans</button>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">Gold Loans</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center shadow-lg shadow-amber-200 dark:shadow-none">
                            <Gem size={16} className="text-white" />
                        </div>
                        Gold Loans
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{GL_DATA.length} loans · Portfolio {fmtL(totalPort)} · {totalWeight}g gold in custody · Live rate ₹{liveGoldPrice.toLocaleString()}/g</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => onNavigate?.('Loan Applications')}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl text-white shadow-sm transition-colors"
                        style={{ background: 'linear-gradient(135deg,#d97706,#f59e0b)' }}>
                        <Plus size={13} /> New Application
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* Live Gold Price Banner */}
            <div {...fd(0.05)}
                className="relative overflow-hidden rounded-2xl border border-amber-200 dark:border-amber-800/50 shadow-sm"
                style={{ background: 'linear-gradient(135deg, #78350f 0%, #d97706 50%, #f59e0b 100%)' }}>
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, rgba(255,255,255,0.4) 0%, transparent 60%)' }} />
                <div className="relative px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-6">
                        <div>
                            <p className="text-xs text-amber-200 font-medium">Live Gold Rate (22K/g)</p>
                            <p className="text-3xl font-black text-white mt-0.5">₹{liveGoldPrice.toLocaleString()}</p>
                        </div>
                        <div className="flex items-center gap-1.5 bg-white/20 px-3 py-1.5 rounded-full">
                            <TrendingUp size={14} className="text-white" />
                            <span className="text-xs font-bold text-white">+₹50 today</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-6">
                        {[
                            { label: 'Gold in Custody', val: `${totalWeight}g` },
                            { label: 'Collateral Value', val: fmtL(totalGoldVal) },
                            { label: 'Avg LTV', val: `${avgLtv}%` },
                        ].map(m => (
                            <div key={m.label} className="text-center">
                                <p className="text-[10px] text-amber-200">{m.label}</p>
                                <p className="text-lg font-black text-white">{m.val}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* KPI Row 1 */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Total Portfolio', val: fmtL(totalPort), sub: 'Outstanding principal', icon: <DollarSign size={18} />, c: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20', trend: '+8.2%', up: true },
                    { label: 'Active Loans', val: `${active.length}`, sub: `${GL_DATA.length} total loans`, icon: <Activity size={18} />, c: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', trend: '+4 this month', up: true },
                    { label: 'Due for Renewal', val: `${renewal.length}`, sub: 'Bullet loans maturing soon', icon: <RefreshCw size={18} />, c: 'text-violet-600', bg: 'bg-violet-50 dark:bg-violet-900/20', trend: 'Action needed', up: false },
                    { label: 'Collection Rate', val: `${collRate}%`, sub: `${fmtL(totalPaid)} recovered`, icon: <Shield size={18} />, c: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20', trend: '+1.4% MoM', up: true },
                ].map((k, i) => (
                    <div key={k.label} {...fd(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex items-start gap-4">
                        <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', k.bg)}><span className={k.c}>{k.icon}</span></div>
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

            {/* KPI Row 2 — gold-specific */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Overdue Loans', val: `${overdue.length}`, sub: `${overdue.length > 0 ? Math.max(...overdue.map(l => l.overdueDays)) + 'd max overdue' : 'None overdue'}`, color: 'text-amber-600' },
                    { label: 'Auctioned', val: `${auctioned.length}`, sub: `${fmtL(auctioned.reduce((s, l) => s + l.sanctionedAmount, 0))} recovered`, color: 'text-red-600' },
                    { label: 'Agri Gold Loans', val: `${GL_DATA.filter(l => l.scheme === 'Agri Gold').length}`, sub: '7% concessional rate', color: 'text-emerald-600' },
                    { label: 'Avg. LTV', val: `${avgLtv}%`, sub: 'RBI cap: 75%', color: avgLtv >= 73 ? 'text-red-600' : 'text-teal-600' },
                ].map((k, i) => (
                    <div key={k.label} {...fd(0.12 + i * 0.05)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p>
                        <p className={cn('text-2xl font-black mt-1', k.color)}>{k.val}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* Disbursement Trend */}
                <div {...fd(0.14)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Disbursement vs Collection (₹L)</h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">Last 6 months · inc. renewals</p>
                        </div>
                        <div className="flex gap-3 text-[10px] text-slate-500">
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-amber-500 inline-block" />Disbursed</span>
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />Collected</span>
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-violet-400 inline-block" />Renewed</span>
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={DISBURSEMENT_TREND} margin={{ top: 5, right: 5, left: -12, bottom: 0 }} barGap={3}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}L`} />
                                <Tooltip content={<Tip />} />
                                <Bar isAnimationActive={false} dataKey="disbursed" name="Disbursed" fill="#d97706" radius={[4, 4, 0, 0]} barSize={14} />
                                <Bar isAnimationActive={false} dataKey="collected" name="Collected" fill="#10b981" radius={[4, 4, 0, 0]} barSize={14} />
                                <Bar isAnimationActive={false} dataKey="renewed" name="Renewed" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={14} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Scheme split */}
                <div {...fd(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Scheme Split</h3>
                    <p className="text-[11px] text-slate-400 mb-2">By loan count</p>
                    <div className="h-[120px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={SCHEME_PIE} cx="50%" cy="50%" innerRadius={30} outerRadius={54} paddingAngle={3} dataKey="value">
                                    {SCHEME_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v, n) => [`${v} loans`, n]} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 mt-2">
                        {SCHEME_PIE.map(e => (
                            <div key={e.name} className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: e.color }} />
                                <span className="text-[10px] text-slate-400">{e.name}</span>
                                <span className="text-[10px] font-bold ml-auto text-slate-700 dark:text-slate-200">{e.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* Gold Price Trend */}
                <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Gold Price Trend (₹/g)</h3>
                    <p className="text-[11px] text-slate-400 mb-3">Market rate · LTV impact monitor</p>
                    <div className="h-[140px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={GOLD_PRICE} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#d97706" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#d97706" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[6000, 7200]} tickFormatter={v => `₹${v}`} />
                                <Tooltip formatter={v => [`₹${v}/g`, 'Gold Rate']} />
                                <Area isAnimationActive={false} type="monotone" dataKey="price" stroke="#d97706" strokeWidth={2.5} fill="url(#goldGrad)" dot={{ r: 3, fill: '#d97706' }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-2 text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                        <TrendingUp size={10} /> Rising gold price → lower effective LTV → safer portfolio
                    </div>
                </div>

                {/* Purity breakdown */}
                <div {...fd(0.20)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Gold Purity Breakdown</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Custody weight & loan count</p>
                    <div className="space-y-4">
                        {PURITY_DATA.map(p => (
                            <div key={p.purity}>
                                <div className="flex justify-between mb-1.5">
                                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                                        <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: p.color }} />
                                        {p.purity} · {p.count} loans
                                    </span>
                                    <span className="text-xs font-bold" style={{ color: p.color }}>{p.weight}g</span>
                                </div>
                                <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ background: p.color }} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 dark:border-neutral-800">
                        <div className="text-center p-2 rounded-xl" style={{ background: 'linear-gradient(135deg,#fef3c7,#fde68a)' }}>
                            <p className="text-lg font-black text-amber-700">{totalWeight}g</p>
                            <p className="text-[10px] text-amber-600">Total Custody</p>
                        </div>
                        <div className="text-center p-2 rounded-xl bg-emerald-50 dark:bg-emerald-900/20">
                            <p className="text-lg font-black text-emerald-600">{fmtL(totalGoldVal)}</p>
                            <p className="text-[10px] text-slate-400">Collateral Value</p>
                        </div>
                    </div>
                </div>

                {/* Renewal & Auction Risk */}
                <div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Renewal & Auction Risk</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Loan maturity watchlist</p>
                    <div className="space-y-2.5">
                        {[
                            { label: 'Active (healthy)', count: active.length, color: '#10b981', bg: 'bg-emerald-50 dark:bg-emerald-900/10' },
                            { label: 'Due for Renewal', count: renewal.length, color: '#8b5cf6', bg: 'bg-violet-50 dark:bg-violet-900/10' },
                            { label: 'Overdue', count: overdue.length, color: '#f59e0b', bg: 'bg-amber-50 dark:bg-amber-900/10' },
                            { label: 'Auctioned', count: auctioned.length, color: '#ef4444', bg: 'bg-red-50 dark:bg-red-900/10' },
                        ].map(r => (
                            <div key={r.label} className={cn('flex items-center justify-between p-2.5 rounded-xl', r.bg)}>
                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{r.label}</span>
                                <span className="text-sm font-black" style={{ color: r.color }}>{r.count}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 p-3 rounded-xl border border-amber-200 dark:border-amber-900/40 bg-amber-50 dark:bg-amber-900/10">
                        <p className="text-[10px] text-slate-500 font-medium">⚠️ Auction Notice Requirement</p>
                        <p className="text-[10px] text-slate-500 mt-1">RBI mandates 14-day notice before auction. {overdue.length} loan(s) may require notice dispatch.</p>
                    </div>
                </div>
            </div>

            {/* Alerts */}
            <div {...fd(0.24)} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { msg: `${overdue.length} bullet loan(s) overdue — auction notice period may apply`, color: 'bg-amber-50 border-amber-200 dark:bg-amber-900/10 dark:border-amber-800', icon: <AlertTriangle size={14} className="text-amber-500 flex-shrink-0" /> },
                    { msg: `${renewal.length} loans due for renewal — contact customers immediately`, color: 'bg-violet-50 border-violet-200 dark:bg-violet-900/10 dark:border-violet-800', icon: <RefreshCw size={14} className="text-violet-500 flex-shrink-0" /> },
                    { msg: `${auctioned.length} loan(s) auctioned — update ledger & close accounts`, color: 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800', icon: <AlertCircle size={14} className="text-red-500 flex-shrink-0" /> },
                    { msg: `Avg LTV ${avgLtv}% — ${avgLtv >= 73 ? 'approaching RBI 75% cap' : 'within RBI 75% limit'}`, color: avgLtv >= 73 ? 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800' : 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/10 dark:border-emerald-800', icon: <Percent size={14} className={cn('flex-shrink-0', avgLtv >= 73 ? 'text-red-500' : 'text-emerald-500')} /> },
                ].map((a, i) => (
                    <div key={i} className={cn('flex items-start gap-2.5 p-3 rounded-xl border text-xs text-slate-600 dark:text-slate-400', a.color)}>
                        {a.icon}<span>{a.msg}</span>
                    </div>
                ))}
            </div>

            {/* Table */}
            <div {...fd(0.26)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 pt-5 pb-4 border-b border-slate-100 dark:border-neutral-800">
                    <div>
                        <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Gold Loans Register</h2>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} of {GL_DATA.length} loans · click row to view details</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search..."
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50 w-40" />
                        </div>
                        <button onClick={() => setShowFilters(f => !f)}
                            className={cn('flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border transition-all', showFilters ? 'border-amber-300 bg-amber-50 dark:bg-amber-900/20 text-amber-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}>
                            <Filter size={12} /> Filter
                        </button>
                    </div>
                </div>

                <AnimatePresence>
                    {showFilters && (
                        <div className="overflow-hidden border-b border-slate-100 dark:border-neutral-800">
                            <div className="px-5 py-4 flex flex-wrap gap-3">
                                {[
                                    { label: 'Scheme', val: schemeFilter, set: setSchemeFilter, opts: ['All', 'Bullet', 'EMI', 'Overdraft', 'Agri Gold'] },
                                    { label: 'Status', val: statusFilter, set: setStatusFilter, opts: ['All', 'Active', 'Overdue', 'Auctioned', 'Due for Renewal', 'Closed', 'Under Review'] },
                                    { label: 'Purity', val: purityFilter, set: setPurityFilter, opts: ['All', '24K', '22K', '18K'] },
                                ].map(f => (
                                    <div key={f.label}>
                                        <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">{f.label}</label>
                                        <select value={f.val} onChange={e => { f.set(e.target.value as any); setPage(1); }}
                                            className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-400/50">
                                            {f.opts.map(o => <option key={o}>{o}</option>)}
                                        </select>
                                    </div>
                                ))}
                                <button onClick={() => { setSchemeFilter('All'); setStatusFilter('All'); setPurityFilter('All'); setSearch(''); setPage(1); }}
                                    className="self-end px-3 py-2 text-xs text-slate-500 hover:text-rose-600 transition-colors">Clear</button>
                            </div>
                        </div>
                    )}
                </AnimatePresence>

                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1000px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[
                                    { label: 'Loan No.', k: 'loanNumber' as keyof GoldLoan },
                                    { label: 'Customer', k: 'customer' as keyof GoldLoan },
                                    { label: 'Scheme', k: 'scheme' as keyof GoldLoan },
                                    { label: 'Status', k: 'status' as keyof GoldLoan },
                                    { label: 'Purity', k: 'purity' as keyof GoldLoan },
                                    { label: 'Weight', k: 'weightGm' as keyof GoldLoan },
                                    { label: 'Gold Value', k: 'goldValue' as keyof GoldLoan },
                                    { label: 'Outstanding', k: 'outstanding' as keyof GoldLoan },
                                    { label: 'LTV', k: 'ltv' as keyof GoldLoan },
                                    { label: 'Rate', k: 'rate' as keyof GoldLoan },
                                    { label: 'Due Date', k: 'dueDate' as keyof GoldLoan },
                                    { label: 'Renewals', k: 'renewals' as keyof GoldLoan },
                                    { label: '', k: null },
                                ].map(h => (
                                    <th key={h.label} onClick={() => h.k && doSort(h.k)}
                                        className={cn('text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap', h.k && 'cursor-pointer hover:text-slate-600 transition-colors select-none')}>
                                        <span className="flex items-center gap-1">{h.label}{h.k && <SI k={h.k as keyof GoldLoan} />}</span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((loan, i) => {
                                const sc = SCHEME_CFG[loan.scheme];
                                const st = STATUS_CFG[loan.status];
                                const ltvColor = loan.ltv >= 74 ? '#ef4444' : loan.ltv >= 71 ? '#f59e0b' : '#10b981';
                                const purityColor = loan.purity === '24K' ? '#d97706' : loan.purity === '22K' ? '#f59e0b' : '#fbbf24';
                                return (
                                    <tr key={loan.id}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-amber-50/30 dark:hover:bg-amber-900/5 group transition-colors cursor-pointer"
                                        onClick={() => setSelected(loan)}>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{loan.loanNumber}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-semibold text-slate-800 dark:text-white">{loan.customer}</p>
                                            <p className="text-[10px] text-slate-400">{loan.customerId} · {loan.branch}</p>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap', sc.bg, sc.dk)}>{loan.scheme}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 w-fit', st.badge)}>
                                                <span className={cn('w-1.5 h-1.5 rounded-full', st.dot)} />{loan.status}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold" style={{ color: purityColor }}>{loan.purity}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{loan.weightGm}g</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs text-slate-600 dark:text-slate-400">{fmtL(loan.goldValue)}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-bold text-slate-800 dark:text-white">{loan.outstanding > 0 ? fmtL(loan.outstanding) : '—'}</p>
                                            {loan.outstanding > 0 && (
                                                <div className="w-16 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full mt-1 overflow-hidden">
                                                    <div className="h-full rounded-full bg-amber-500" />
                                                </div>
                                            )}
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold tabular-nums" style={{ color: ltvColor }}>{loan.ltv}%</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs text-slate-500 dark:text-slate-400">{loan.rate}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-xs', loan.overdueDays > 0 ? 'text-rose-600 font-semibold' : loan.status === 'Due for Renewal' ? 'text-violet-600 font-semibold' : 'text-slate-500 dark:text-slate-400')}>
                                                {loan.dueDate}{loan.overdueDays > 0 && <span className="ml-1 text-[10px]">({loan.overdueDays}d late)</span>}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', loan.renewals > 0 ? 'text-violet-600 bg-violet-50 dark:bg-violet-900/20' : 'text-slate-400 bg-slate-100 dark:bg-neutral-800')}>
                                                {loan.renewals}×
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-5">
                                            <button onClick={e => { e.stopPropagation(); setSelected(loan); }}
                                                className="opacity-0 group-hover:opacity-100 flex items-center gap-1.5 text-[11px] font-medium text-amber-600 dark:text-amber-400 hover:underline transition-opacity">
                                                View <ChevronRight size={12} />
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {totalPages > 1 && (
                    <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100 dark:border-neutral-800">
                        <p className="text-[11px] text-slate-400">Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}</p>
                        <div className="flex items-center gap-1">
                            <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
                                className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">← Prev</button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                                <button key={p} onClick={() => setPage(p)}
                                    className={cn('w-8 h-8 text-xs rounded-lg transition-all', p === page ? 'text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}
                                    style={p === page ? { background: 'linear-gradient(135deg,#d97706,#f59e0b)' } : {}}>
                                    {p}
                                </button>
                            ))}
                            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}
                                className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">Next →</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
