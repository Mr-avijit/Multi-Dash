import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Briefcase, Search, Filter, Download, Plus, ChevronRight, ChevronDown, ChevronUp,
    AlertTriangle, Clock, TrendingUp, TrendingDown, Shield, DollarSign,
    Activity, Eye, AlertCircle, Building2, BarChart3, Percent, Users, Zap
} from 'lucide-react';
import {
    BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, LineChart, Line
} from 'recharts';
import LoanDetail, { type LoanProduct } from './LoanDetail';

type BLStatus = 'Active' | 'Overdue' | 'Closed' | 'NPA' | 'Under Review';
type BLType = 'Term Loan' | 'Working Capital' | 'CC / OD' | 'MSME Loan' | 'Equipment Finance' | 'Trade Finance';
type Sector = 'Manufacturing' | 'Trading' | 'Services' | 'Retail' | 'IT & Tech' | 'Healthcare' | 'Agri-Business';

interface BusinessLoan {
    id: string; loanNumber: string; entity: string; promoter: string; customerId: string;
    loanType: BLType; sector: Sector; status: BLStatus;
    sanctionedAmount: number; outstanding: number; emi: number;
    rate: string; tenure: string; disbursedDate: string; nextDueDate: string;
    totalPaid: number; overdueDays: number; branch: string;
    cibilCommercial: number; annualTurnover: number; gstRegistered: boolean; msme: boolean;
    collateral: string;
}

const BL_DATA: BusinessLoan[] = [
    { id: 'BL001', loanNumber: 'FCB-BL-2021-0022', entity: 'TechStar Solutions Pvt. Ltd.', promoter: 'Arun Mehta', customerId: 'CUS-20011', loanType: 'Term Loan', sector: 'IT & Tech', status: 'Active', sanctionedAmount: 5000000, outstanding: 3120000, emi: 98000, rate: '14.0%', tenure: '60M', disbursedDate: 'May 2021', nextDueDate: '15 Mar 2025', totalPaid: 1880000, overdueDays: 0, branch: 'Fort', cibilCommercial: 740, annualTurnover: 25000000, gstRegistered: true, msme: true, collateral: 'Property' },
    { id: 'BL002', loanNumber: 'FCB-BL-2023-0198', entity: 'Global Traders Ltd.', promoter: 'Rajesh Sharma', customerId: 'CUS-20022', loanType: 'Term Loan', sector: 'Trading', status: 'Under Review', sanctionedAmount: 10000000, outstanding: 10000000, emi: 0, rate: '13.5%', tenure: '84M', disbursedDate: '—', nextDueDate: '—', totalPaid: 0, overdueDays: 0, branch: 'Nariman Point', cibilCommercial: 710, annualTurnover: 80000000, gstRegistered: true, msme: false, collateral: 'FD + Property' },
    { id: 'BL003', loanNumber: 'FCB-BL-2022-0089', entity: 'Sunrise Pharma Works', promoter: 'Kavita Nair', customerId: 'CUS-20033', loanType: 'MSME Loan', sector: 'Healthcare', status: 'Active', sanctionedAmount: 2000000, outstanding: 1340000, emi: 42000, rate: '11.0%', tenure: '60M', disbursedDate: 'Apr 2022', nextDueDate: '10 Mar 2025', totalPaid: 660000, overdueDays: 0, branch: 'Andheri East', cibilCommercial: 768, annualTurnover: 15000000, gstRegistered: true, msme: true, collateral: 'Equipment' },
    { id: 'BL004', loanNumber: 'FCB-BL-2023-0311', entity: 'Krishna Mills Pvt. Ltd.', promoter: 'Suresh Patil', customerId: 'CUS-20044', loanType: 'Working Capital', sector: 'Manufacturing', status: 'Active', sanctionedAmount: 3500000, outstanding: 2800000, emi: 68000, rate: '13.0%', tenure: '48M', disbursedDate: 'Feb 2023', nextDueDate: '20 Mar 2025', totalPaid: 700000, overdueDays: 0, branch: 'Kurla', cibilCommercial: 722, annualTurnover: 40000000, gstRegistered: true, msme: true, collateral: 'Stock + Debtors' },
    { id: 'BL005', loanNumber: 'FCB-BL-2024-0044', entity: 'Quick Retail Chain', promoter: 'Deepak Jain', customerId: 'CUS-20055', loanType: 'CC / OD', sector: 'Retail', status: 'Active', sanctionedAmount: 1500000, outstanding: 960000, emi: 0, rate: '15.5%', tenure: '12M', disbursedDate: 'Jan 2024', nextDueDate: '—', totalPaid: 540000, overdueDays: 0, branch: 'Borivali', cibilCommercial: 698, annualTurnover: 12000000, gstRegistered: true, msme: true, collateral: 'Book Debts' },
    { id: 'BL006', loanNumber: 'FCB-BL-2021-0177', entity: 'Horizon Exports Ltd.', promoter: 'Priya Agarwal', customerId: 'CUS-20066', loanType: 'Trade Finance', sector: 'Trading', status: 'NPA', sanctionedAmount: 4000000, outstanding: 3600000, emi: 88000, rate: '14.5%', tenure: '60M', disbursedDate: 'Aug 2021', nextDueDate: '01 Jul 2024', totalPaid: 400000, overdueDays: 145, branch: 'Fort', cibilCommercial: 521, annualTurnover: 30000000, gstRegistered: true, msme: false, collateral: 'Property' },
    { id: 'BL007', loanNumber: 'FCB-BL-2022-0233', entity: 'Agro Fresh Processors', promoter: 'Santosh Rao', customerId: 'CUS-20077', loanType: 'MSME Loan', sector: 'Agri-Business', status: 'Active', sanctionedAmount: 1800000, outstanding: 980000, emi: 36000, rate: '10.5%', tenure: '60M', disbursedDate: 'Jun 2022', nextDueDate: '08 Mar 2025', totalPaid: 820000, overdueDays: 0, branch: 'Nariman Point', cibilCommercial: 751, annualTurnover: 18000000, gstRegistered: true, msme: true, collateral: 'Warehouse Receipt' },
    { id: 'BL008', loanNumber: 'FCB-BL-2023-0099', entity: 'Vertex Engineering Co.', promoter: 'Mohan Singh', customerId: 'CUS-20088', loanType: 'Equipment Finance', sector: 'Manufacturing', status: 'Overdue', sanctionedAmount: 2500000, outstanding: 2100000, emi: 52000, rate: '12.5%', tenure: '60M', disbursedDate: 'Mar 2023', nextDueDate: '01 Feb 2025', totalPaid: 400000, overdueDays: 36, branch: 'Dadar', cibilCommercial: 638, annualTurnover: 22000000, gstRegistered: true, msme: true, collateral: 'Machinery' },
    { id: 'BL009', loanNumber: 'FCB-BL-2020-0011', entity: 'Metro Services Pvt. Ltd.', promoter: 'Ananya Roy', customerId: 'CUS-20099', loanType: 'Term Loan', sector: 'Services', status: 'Closed', sanctionedAmount: 3000000, outstanding: 0, emi: 0, rate: '13.0%', tenure: '60M', disbursedDate: 'Jan 2020', nextDueDate: '—', totalPaid: 3000000, overdueDays: 0, branch: 'Bandra West', cibilCommercial: 792, annualTurnover: 35000000, gstRegistered: true, msme: false, collateral: 'Property' },
    { id: 'BL010', loanNumber: 'FCB-BL-2024-0188', entity: 'NovaTech Solutions', promoter: 'Farhan Ahmed', customerId: 'CUS-20110', loanType: 'Working Capital', sector: 'IT & Tech', status: 'Active', sanctionedAmount: 2000000, outstanding: 1780000, emi: 44000, rate: '13.5%', tenure: '48M', disbursedDate: 'Oct 2024', nextDueDate: '25 Mar 2025', totalPaid: 220000, overdueDays: 0, branch: 'Powai', cibilCommercial: 734, annualTurnover: 20000000, gstRegistered: true, msme: true, collateral: 'Debtors' },
    { id: 'BL011', loanNumber: 'FCB-BL-2022-0144', entity: 'Shree Textiles Ltd.', promoter: 'Vijay Malhotra', customerId: 'CUS-20121', loanType: 'CC / OD', sector: 'Manufacturing', status: 'Overdue', sanctionedAmount: 2000000, outstanding: 1900000, emi: 0, rate: '15.0%', tenure: '12M', disbursedDate: 'Mar 2022', nextDueDate: '01 Mar 2025', totalPaid: 100000, overdueDays: 18, branch: 'Thane', cibilCommercial: 621, annualTurnover: 28000000, gstRegistered: true, msme: true, collateral: 'Stock' },
    { id: 'BL012', loanNumber: 'FCB-BL-2023-0277', entity: 'Coastal Fisheries Co.', promoter: 'Ravi Kumar', customerId: 'CUS-20132', loanType: 'MSME Loan', sector: 'Agri-Business', status: 'Active', sanctionedAmount: 800000, outstanding: 520000, emi: 18000, rate: '10.0%', tenure: '60M', disbursedDate: 'Aug 2023', nextDueDate: '18 Mar 2025', totalPaid: 280000, overdueDays: 0, branch: 'Fort', cibilCommercial: 714, annualTurnover: 8000000, gstRegistered: false, msme: true, collateral: 'Boat + Equipment' },
];

const TREND = [
    { month: 'Oct', disbursed: 82, collected: 74, new: 3 },
    { month: 'Nov', disbursed: 115, collected: 98, new: 4 },
    { month: 'Dec', disbursed: 68, collected: 82, new: 2 },
    { month: 'Jan', disbursed: 140, collected: 118, new: 5 },
    { month: 'Feb', disbursed: 168, collected: 142, new: 6 },
    { month: 'Mar', disbursed: 72, collected: 62, new: 2 },
];
const TYPE_PIE = [
    { name: 'Term Loan', value: 3, color: '#6366f1' },
    { name: 'MSME', value: 3, color: '#10b981' },
    { name: 'Working Cap.', value: 2, color: '#0ea5e9' },
    { name: 'CC / OD', value: 2, color: '#f59e0b' },
    { name: 'Equipment', value: 1, color: '#8b5cf6' },
    { name: 'Trade Fin.', value: 1, color: '#f43f5e' },
];
const SECTOR_DATA = [
    { sector: 'Manufacturing', count: 3, color: '#6366f1' },
    { sector: 'Trading', count: 2, color: '#0ea5e9' },
    { sector: 'IT & Tech', count: 2, color: '#10b981' },
    { sector: 'Agri-Business', count: 2, color: '#f59e0b' },
    { sector: 'Healthcare', count: 1, color: '#f43f5e' },
    { sector: 'Services', count: 1, color: '#8b5cf6' },
    { sector: 'Retail', count: 1, color: '#64748b' },
];
const NPA_TREND = [
    { month: 'Oct', rate: 3.2 }, { month: 'Nov', rate: 3.5 }, { month: 'Dec', rate: 4.1 },
    { month: 'Jan', rate: 3.8 }, { month: 'Feb', rate: 3.4 }, { month: 'Mar', rate: 3.1 },
];

const TYPE_CFG: Record<BLType, { color: string; bg: string; dk: string }> = {
    'Term Loan': { color: '#6366f1', bg: 'bg-indigo-50 text-indigo-700', dk: 'dark:bg-indigo-900/20 dark:text-indigo-400' },
    'Working Capital': { color: '#0ea5e9', bg: 'bg-sky-50 text-sky-700', dk: 'dark:bg-sky-900/20 dark:text-sky-400' },
    'CC / OD': { color: '#f59e0b', bg: 'bg-amber-50 text-amber-700', dk: 'dark:bg-amber-900/20 dark:text-amber-400' },
    'MSME Loan': { color: '#10b981', bg: 'bg-emerald-50 text-emerald-700', dk: 'dark:bg-emerald-900/20 dark:text-emerald-400' },
    'Equipment Finance': { color: '#8b5cf6', bg: 'bg-violet-50 text-violet-700', dk: 'dark:bg-violet-900/20 dark:text-violet-400' },
    'Trade Finance': { color: '#f43f5e', bg: 'bg-rose-50 text-rose-700', dk: 'dark:bg-rose-900/20 dark:text-rose-400' },
};
const STATUS_CFG: Record<BLStatus, { badge: string; dot: string }> = {
    Active: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Overdue: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500' },
    Closed: { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
    NPA: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-600' },
    'Under Review': { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', dot: 'bg-blue-500' },
};

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmtCr = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const PAGE_SIZE = 8;

const Tip = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => <div key={p.name} className="flex items-center gap-1.5 mt-0.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{p.value}</span></div>)}
    </div>
);

export default function BusinessLoans({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState<BLType | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<BLStatus | 'All'>('All');
    const [sectorFilter, setSectorFilter] = useState<Sector | 'All'>('All');
    const [sortKey, setSortKey] = useState<keyof BusinessLoan>('id');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
    const [page, setPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [selected, setSelected] = useState<BusinessLoan | null>(null);

    const filtered = useMemo(() => {
        let d = [...BL_DATA];
        if (search) { const q = search.toLowerCase(); d = d.filter(l => l.entity.toLowerCase().includes(q) || l.promoter.toLowerCase().includes(q) || l.loanNumber.toLowerCase().includes(q)); }
        if (typeFilter !== 'All') d = d.filter(l => l.loanType === typeFilter);
        if (statusFilter !== 'All') d = d.filter(l => l.status === statusFilter);
        if (sectorFilter !== 'All') d = d.filter(l => l.sector === sectorFilter);
        d.sort((a, b) => { const av = a[sortKey], bv = b[sortKey]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return sortDir === 'asc' ? c : -c; });
        return d;
    }, [search, typeFilter, statusFilter, sectorFilter, sortKey, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const doSort = (k: keyof BusinessLoan) => { if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSortKey(k); setSortDir('asc'); } setPage(1); };
    const SI = ({ k }: { k: keyof BusinessLoan }) => sortKey === k ? (sortDir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;

    const active = BL_DATA.filter(l => l.status === 'Active');
    const overdue = BL_DATA.filter(l => l.status === 'Overdue');
    const npa = BL_DATA.filter(l => l.status === 'NPA');
    const msme = BL_DATA.filter(l => l.msme);
    const totalPort = BL_DATA.reduce((s, l) => s + l.outstanding, 0);
    const totalDis = BL_DATA.reduce((s, l) => s + l.sanctionedAmount, 0);
    const totalPaid = BL_DATA.reduce((s, l) => s + l.totalPaid, 0);
    const collRate = Math.round((totalPaid / totalDis) * 100);
    const totalTurnover = BL_DATA.filter(l => l.status !== 'Closed').reduce((s, l) => s + l.annualTurnover, 0);
    const avgCibil = Math.round(BL_DATA.filter(l => l.cibilCommercial > 0).reduce((s, l) => s + l.cibilCommercial, 0) / BL_DATA.filter(l => l.cibilCommercial > 0).length);

    const toProduct = (l: BusinessLoan): LoanProduct => ({
        type: `Business Loan — ${l.loanType}`, outstanding: l.outstanding, emi: l.emi,
        tenure: l.tenure, rate: l.rate, icon: <Briefcase size={18} />, color: '#10b981',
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
                        <button onClick={() => onNavigate?.('All Loans')} className="hover:text-emerald-600 transition-colors">All Loans</button>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">Business Loans</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-200 dark:shadow-none">
                            <Briefcase size={16} className="text-white" />
                        </div>
                        Business Loans
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{BL_DATA.length} loans · Portfolio {fmtCr(totalPort)} · {msme.length} MSME · Borrower turnover {fmtCr(totalTurnover)}</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => onNavigate?.('Loan Applications')}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors">
                        <Plus size={13} /> New Application
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* KPI Row 1 */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Total Portfolio', val: fmtCr(totalPort), sub: 'Outstanding principal', icon: <DollarSign size={18} />, c: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', trend: '+7.4%', up: true },
                    { label: 'Active Loans', val: `${active.length}`, sub: `${BL_DATA.length} total loans`, icon: <Activity size={18} />, c: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20', trend: '+2 this month', up: true },
                    { label: 'Overdue / NPA', val: `${overdue.length + npa.length}`, sub: `${fmtCr(npa.reduce((s, l) => s + l.outstanding, 0))} NPA exposure`, icon: <AlertTriangle size={18} />, c: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20', trend: 'SARFAESI alert', up: false },
                    { label: 'Collection Rate', val: `${collRate}%`, sub: `${fmtCr(totalPaid)} recovered`, icon: <Shield size={18} />, c: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', trend: '+0.6% MoM', up: true },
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

            {/* KPI Row 2 — business-specific */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'MSME Loans', val: `${msme.length}`, sub: 'Priority sector lending', color: 'text-emerald-600' },
                    { label: 'Avg CIBIL Rank', val: `${avgCibil}`, sub: 'Commercial credit score', color: 'text-teal-600' },
                    { label: 'NPA Ratio', val: `${((npa.reduce((s, l) => s + l.outstanding, 0) / totalPort) * 100).toFixed(1)}%`, sub: 'Business loan NPA', color: 'text-red-600' },
                    { label: 'Borrower Turnover', val: fmtCr(totalTurnover), sub: 'Active loans aggregate', color: 'text-indigo-600' },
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
                <div {...fd(0.14)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Disbursement vs Collection (₹L)</h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">Last 6 months · Business credit</p>
                        </div>
                        <div className="flex gap-3 text-[10px] text-slate-500">
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />Disbursed</span>
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-indigo-500 inline-block" />Collected</span>
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={TREND} margin={{ top: 5, right: 5, left: -12, bottom: 0 }} barGap={4}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}L`} />
                                <Tooltip content={<Tip />} />
                                <Bar isAnimationActive={false} dataKey="disbursed" name="Disbursed" fill="#10b981" radius={[4, 4, 0, 0]} barSize={18} />
                                <Bar isAnimationActive={false} dataKey="collected" name="Collected" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={18} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div {...fd(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Loan Type Split</h3>
                    <p className="text-[11px] text-slate-400 mb-2">By count</p>
                    <div className="h-[120px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={TYPE_PIE} cx="50%" cy="50%" innerRadius={30} outerRadius={54} paddingAngle={3} dataKey="value">
                                    {TYPE_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v, n) => [`${v} loans`, n]} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 mt-2">
                        {TYPE_PIE.map(e => (
                            <div key={e.name} className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: e.color }} />
                                <span className="text-[10px] text-slate-400 truncate">{e.name}</span>
                                <span className="text-[10px] font-bold ml-auto text-slate-700 dark:text-slate-200">{e.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* NPA Trend */}
                <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">NPA Rate Trend</h3>
                    <p className="text-[11px] text-slate-400 mb-3">% of business loan portfolio</p>
                    <div className="h-[140px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={NPA_TREND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="npaGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[2.5, 4.5]} tickFormatter={v => `${v}%`} />
                                <Tooltip formatter={v => [`${v}%`, 'NPA Rate']} />
                                <Area isAnimationActive={false} type="monotone" dataKey="rate" stroke="#ef4444" strokeWidth={2.5} fill="url(#npaGrad)" dot={{ r: 3, fill: '#ef4444' }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-2 text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                        <TrendingDown size={10} /> Improving — down from 4.1% peak in Dec
                    </div>
                </div>

                {/* Sector Distribution */}
                <div {...fd(0.20)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Sector Exposure</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Portfolio by industry</p>
                    <div className="space-y-3">
                        {SECTOR_DATA.map(s => (
                            <div key={s.sector} className="flex items-center gap-3">
                                <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400 w-24 flex-shrink-0 truncate">{s.sector}</span>
                                <div className="flex-1 h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ background: s.color }} />
                                </div>
                                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 w-4 text-right">{s.count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Priority Sector & Compliance */}
                <div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Priority & Compliance</h3>
                    <p className="text-[11px] text-slate-400 mb-4">PSL & regulatory metrics</p>
                    <div className="space-y-3">
                        {[
                            { label: 'MSME Classified', count: msme.length, total: BL_DATA.filter(l => l.status !== 'Closed').length, color: '#10b981' },
                            { label: 'GST Registered', count: BL_DATA.filter(l => l.gstRegistered).length, total: BL_DATA.length, color: '#6366f1' },
                            { label: 'Collateral Secured', count: BL_DATA.filter(l => l.collateral !== '—').length, total: BL_DATA.length, color: '#0ea5e9' },
                        ].map(r => (
                            <div key={r.label}>
                                <div className="flex justify-between mb-1.5">
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{r.label}</span>
                                    <span className="text-xs font-bold" style={{ color: r.color }}>{r.count}/{r.total}</span>
                                </div>
                                <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ background: r.color }} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 dark:border-neutral-800">
                        <div className="text-center p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                            <p className="text-lg font-black text-emerald-600">{msme.length}</p>
                            <p className="text-[10px] text-slate-400">MSME Count</p>
                        </div>
                        <div className="text-center p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl">
                            <p className="text-lg font-black text-indigo-600">{avgCibil}</p>
                            <p className="text-[10px] text-slate-400">Avg CIBIL</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Alerts */}
            <div {...fd(0.24)} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { msg: `${npa.length} NPA — ${fmtCr(npa.reduce((s, l) => s + l.outstanding, 0))} · SARFAESI action may be initiated`, color: 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800', icon: <AlertCircle size={14} className="text-red-500 flex-shrink-0" /> },
                    { msg: `${overdue.length} overdue · max ${Math.max(...overdue.map(l => l.overdueDays))}d · send demand notices`, color: 'bg-amber-50 border-amber-200 dark:bg-amber-900/10 dark:border-amber-800', icon: <Clock size={14} className="text-amber-500 flex-shrink-0" /> },
                    { msg: `${BL_DATA.filter(l => l.status === 'Under Review').length} large loan(s) under sanction — credit committee review pending`, color: 'bg-blue-50 border-blue-200 dark:bg-blue-900/10 dark:border-blue-800', icon: <Eye size={14} className="text-blue-500 flex-shrink-0" /> },
                    { msg: `${msme.length} MSME loans qualify for PSL target · RBI compliance met`, color: 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/10 dark:border-emerald-800', icon: <Building2 size={14} className="text-emerald-500 flex-shrink-0" /> },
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
                        <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Business Loans Register</h2>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} of {BL_DATA.length} loans · click row to view details</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search entity..."
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 w-44" />
                        </div>
                        <button onClick={() => setShowFilters(f => !f)}
                            className={cn('flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border transition-all', showFilters ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}>
                            <Filter size={12} /> Filter
                        </button>
                    </div>
                </div>

                <AnimatePresence>
                    {showFilters && (
                        <div className="overflow-hidden border-b border-slate-100 dark:border-neutral-800">
                            <div className="px-5 py-4 flex flex-wrap gap-3">
                                {[
                                    { label: 'Loan Type', val: typeFilter, set: setTypeFilter, opts: ['All', 'Term Loan', 'Working Capital', 'CC / OD', 'MSME Loan', 'Equipment Finance', 'Trade Finance'] },
                                    { label: 'Status', val: statusFilter, set: setStatusFilter, opts: ['All', 'Active', 'Overdue', 'NPA', 'Closed', 'Under Review'] },
                                    { label: 'Sector', val: sectorFilter, set: setSectorFilter, opts: ['All', 'Manufacturing', 'Trading', 'Services', 'Retail', 'IT & Tech', 'Healthcare', 'Agri-Business'] },
                                ].map(f => (
                                    <div key={f.label}>
                                        <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">{f.label}</label>
                                        <select value={f.val} onChange={e => { f.set(e.target.value as any); setPage(1); }}
                                            className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/50">
                                            {f.opts.map(o => <option key={o}>{o}</option>)}
                                        </select>
                                    </div>
                                ))}
                                <button onClick={() => { setTypeFilter('All'); setStatusFilter('All'); setSectorFilter('All'); setSearch(''); setPage(1); }}
                                    className="self-end px-3 py-2 text-xs text-slate-500 hover:text-rose-600 transition-colors">Clear</button>
                            </div>
                        </div>
                    )}
                </AnimatePresence>

                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1100px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[
                                    { label: 'Loan No.', k: 'loanNumber' as keyof BusinessLoan },
                                    { label: 'Entity / Promoter', k: 'entity' as keyof BusinessLoan },
                                    { label: 'Type', k: 'loanType' as keyof BusinessLoan },
                                    { label: 'Sector', k: 'sector' as keyof BusinessLoan },
                                    { label: 'Status', k: 'status' as keyof BusinessLoan },
                                    { label: 'Outstanding', k: 'outstanding' as keyof BusinessLoan },
                                    { label: 'EMI/Mo.', k: 'emi' as keyof BusinessLoan },
                                    { label: 'Rate', k: 'rate' as keyof BusinessLoan },
                                    { label: 'Turnover', k: 'annualTurnover' as keyof BusinessLoan },
                                    { label: 'CIBIL', k: 'cibilCommercial' as keyof BusinessLoan },
                                    { label: 'MSME', k: null },
                                    { label: 'Collateral', k: 'collateral' as keyof BusinessLoan },
                                    { label: '', k: null },
                                ].map(h => (
                                    <th key={h.label} onClick={() => h.k && doSort(h.k)}
                                        className={cn('text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap', h.k && 'cursor-pointer hover:text-slate-600 transition-colors select-none')}>
                                        <span className="flex items-center gap-1">{h.label}{h.k && <SI k={h.k as keyof BusinessLoan} />}</span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((loan, i) => {
                                const tc = TYPE_CFG[loan.loanType];
                                const sc = STATUS_CFG[loan.status];
                                return (
                                    <tr key={loan.id}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-emerald-50/30 dark:hover:bg-emerald-900/5 group transition-colors cursor-pointer"
                                        onClick={() => setSelected(loan)}>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{loan.loanNumber}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-semibold text-slate-800 dark:text-white">{loan.entity}</p>
                                            <p className="text-[10px] text-slate-400">{loan.promoter} · {loan.branch}</p>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap', tc.bg, tc.dk)}>{loan.loanType}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] text-slate-500 dark:text-slate-400">{loan.sector}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 w-fit', sc.badge)}>
                                                <span className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />{loan.status}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-bold text-slate-800 dark:text-white">{loan.outstanding > 0 ? fmtCr(loan.outstanding) : '—'}</p>
                                            {loan.outstanding > 0 && (
                                                <div className="w-20 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full mt-1 overflow-hidden">
                                                    <div className="h-full rounded-full" style={{ background: tc.color }} />
                                                </div>
                                            )}
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{loan.emi > 0 ? fmtCr(loan.emi) : '—'}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs text-slate-500 dark:text-slate-400">{loan.rate}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs text-slate-600 dark:text-slate-400">{fmtCr(loan.annualTurnover)}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full tabular-nums', loan.cibilCommercial >= 740 ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20' : loan.cibilCommercial >= 650 ? 'text-amber-600 bg-amber-50' : 'text-red-600 bg-red-50')}>
                                                {loan.cibilCommercial}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            {loan.msme
                                                ? <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-emerald-700 bg-emerald-50 dark:bg-emerald-900/20">MSME</span>
                                                : <span className="text-[10px] text-slate-400">—</span>}
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] text-slate-500 dark:text-slate-400">{loan.collateral}</span></td>
                                        <td className="py-3.5 pl-5 pr-5">
                                            <button onClick={e => { e.stopPropagation(); setSelected(loan); }}
                                                className="opacity-0 group-hover:opacity-100 flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 hover:underline transition-opacity">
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
                                    className={cn('w-8 h-8 text-xs rounded-lg transition-all', p === page ? 'bg-emerald-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}>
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
