import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Home, Search, Filter, Download, Plus, ChevronRight, ChevronDown, ChevronUp,
    AlertTriangle, Clock, TrendingUp, TrendingDown, Shield, DollarSign,
    Activity, Eye, AlertCircle, Building2, MapPin, Percent, BarChart3
} from 'lucide-react';
import {
    BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, LineChart, Line
} from 'recharts';
import LoanDetail, { type LoanProduct } from './LoanDetail';

type HLStatus = 'Active' | 'Overdue' | 'Closed' | 'NPA' | 'Under Review';
type HLSubType = 'Home Purchase' | 'Home Construction' | 'Home Improvement' | 'Home Extension' | 'Plot Purchase' | 'Balance Transfer' | 'NRI Home Loan';

interface HomeLoan {
    id: string; loanNumber: string; customer: string; customerId: string;
    subType: HLSubType; status: HLStatus; sanctionedAmount: number;
    outstanding: number; emi: number; rate: string; tenure: string;
    disbursedDate: string; nextDueDate: string; totalPaid: number;
    overdueDays: number; branch: string; cibil: number;
    propertyValue: number; ltv: number; propertyCity: string;
    disbursementMode: 'Full' | 'Tranche';
}

const HL_DATA: HomeLoan[] = [
    { id: 'HL001', loanNumber: 'FCB-HL-2022-0033', customer: 'Rajan Mehta', customerId: 'CUS-10018', subType: 'Home Purchase', status: 'Active', sanctionedAmount: 8500000, outstanding: 7210000, emi: 68400, rate: '8.9%', tenure: '240M', disbursedDate: 'Mar 2022', nextDueDate: '05 Mar 2025', totalPaid: 1290000, overdueDays: 0, branch: 'Andheri East', cibil: 801, propertyValue: 10000000, ltv: 85, propertyCity: 'Mumbai', disbursementMode: 'Full' },
    { id: 'HL002', loanNumber: 'FCB-HL-2020-0044', customer: 'Vijay Malhotra', customerId: 'CUS-10115', subType: 'Home Purchase', status: 'Active', sanctionedAmount: 6000000, outstanding: 4830000, emi: 53200, rate: '9.1%', tenure: '240M', disbursedDate: 'Sep 2020', nextDueDate: '03 Mar 2025', totalPaid: 1170000, overdueDays: 0, branch: 'Chembur', cibil: 789, propertyValue: 7200000, ltv: 83, propertyCity: 'Mumbai', disbursementMode: 'Full' },
    { id: 'HL003', loanNumber: 'FCB-HL-2019-0011', customer: 'Kamla Devi', customerId: 'CUS-10084', subType: 'Home Purchase', status: 'Closed', sanctionedAmount: 3500000, outstanding: 0, emi: 0, rate: '8.5%', tenure: '180M', disbursedDate: 'Mar 2019', nextDueDate: '—', totalPaid: 3500000, overdueDays: 0, branch: 'Thane', cibil: 812, propertyValue: 4500000, ltv: 78, propertyCity: 'Thane', disbursementMode: 'Full' },
    { id: 'HL004', loanNumber: 'FCB-HL-2023-0091', customer: 'Suresh Iyer', customerId: 'CUS-10201', subType: 'Home Construction', status: 'Active', sanctionedAmount: 5000000, outstanding: 4200000, emi: 44000, rate: '9.4%', tenure: '240M', disbursedDate: 'Jun 2023', nextDueDate: '18 Mar 2025', totalPaid: 800000, overdueDays: 0, branch: 'Powai', cibil: 771, propertyValue: 6000000, ltv: 83, propertyCity: 'Navi Mumbai', disbursementMode: 'Tranche' },
    { id: 'HL005', loanNumber: 'FCB-HL-2023-0145', customer: 'Ananya Reddy', customerId: 'CUS-10212', subType: 'NRI Home Loan', status: 'Active', sanctionedAmount: 12000000, outstanding: 11100000, emi: 98000, rate: '8.75%', tenure: '240M', disbursedDate: 'Nov 2023', nextDueDate: '28 Mar 2025', totalPaid: 900000, overdueDays: 0, branch: 'Fort', cibil: 818, propertyValue: 15000000, ltv: 80, propertyCity: 'Pune', disbursementMode: 'Full' },
    { id: 'HL006', loanNumber: 'FCB-HL-2022-0188', customer: 'Dinesh Jain', customerId: 'CUS-10223', subType: 'Home Improvement', status: 'Overdue', sanctionedAmount: 1500000, outstanding: 1280000, emi: 21500, rate: '10.5%', tenure: '84M', disbursedDate: 'Apr 2022', nextDueDate: '01 Feb 2025', totalPaid: 220000, overdueDays: 33, branch: 'Bandra West', cibil: 638, propertyValue: 4000000, ltv: 38, propertyCity: 'Mumbai', disbursementMode: 'Full' },
    { id: 'HL007', loanNumber: 'FCB-HL-2021-0067', customer: 'Preethi Nair', customerId: 'CUS-10234', subType: 'Balance Transfer', status: 'Active', sanctionedAmount: 4200000, outstanding: 3100000, emi: 38600, rate: '8.65%', tenure: '180M', disbursedDate: 'Jul 2021', nextDueDate: '22 Mar 2025', totalPaid: 1100000, overdueDays: 0, branch: 'Borivali', cibil: 795, propertyValue: 5500000, ltv: 76, propertyCity: 'Mumbai', disbursementMode: 'Full' },
    { id: 'HL008', loanNumber: 'FCB-HL-2024-0009', customer: 'Mohan Agarwal', customerId: 'CUS-10245', subType: 'Plot Purchase', status: 'Under Review', sanctionedAmount: 3000000, outstanding: 3000000, emi: 0, rate: '9.75%', tenure: '120M', disbursedDate: '—', nextDueDate: '—', totalPaid: 0, overdueDays: 0, branch: 'Nariman Point', cibil: 742, propertyValue: 4000000, ltv: 75, propertyCity: 'Navi Mumbai', disbursementMode: 'Full' },
    { id: 'HL009', loanNumber: 'FCB-HL-2021-0122', customer: 'Lakshmi Menon', customerId: 'CUS-10256', subType: 'Home Extension', status: 'Active', sanctionedAmount: 900000, outstanding: 540000, emi: 13200, rate: '10.0%', tenure: '84M', disbursedDate: 'Jan 2021', nextDueDate: '10 Mar 2025', totalPaid: 360000, overdueDays: 0, branch: 'Mulund', cibil: 762, propertyValue: 3500000, ltv: 26, propertyCity: 'Thane', disbursementMode: 'Full' },
    { id: 'HL010', loanNumber: 'FCB-HL-2023-0201', customer: 'Ashok Pandey', customerId: 'CUS-10267', subType: 'Home Construction', status: 'Active', sanctionedAmount: 7000000, outstanding: 6200000, emi: 58000, rate: '9.2%', tenure: '240M', disbursedDate: 'Sep 2023', nextDueDate: '14 Mar 2025', totalPaid: 800000, overdueDays: 0, branch: 'Dadar', cibil: 756, propertyValue: 9000000, ltv: 78, propertyCity: 'Mumbai', disbursementMode: 'Tranche' },
    { id: 'HL011', loanNumber: 'FCB-HL-2020-0089', customer: 'Santosh Rao', customerId: 'CUS-10278', subType: 'NRI Home Loan', status: 'NPA', sanctionedAmount: 5500000, outstanding: 5100000, emi: 48200, rate: '9.5%', tenure: '240M', disbursedDate: 'Aug 2020', nextDueDate: '15 Jul 2024', totalPaid: 400000, overdueDays: 121, branch: 'Fort', cibil: 528, propertyValue: 7000000, ltv: 79, propertyCity: 'Pune', disbursementMode: 'Full' },
    { id: 'HL012', loanNumber: 'FCB-HL-2022-0244', customer: 'Geeta Shah', customerId: 'CUS-10289', subType: 'Balance Transfer', status: 'Active', sanctionedAmount: 2800000, outstanding: 1950000, emi: 27400, rate: '8.8%', tenure: '180M', disbursedDate: 'Feb 2022', nextDueDate: '01 Apr 2025', totalPaid: 850000, overdueDays: 0, branch: 'Kurla', cibil: 783, propertyValue: 3800000, ltv: 74, propertyCity: 'Mumbai', disbursementMode: 'Full' },
];

const TREND_DATA = [
    { month: 'Oct', disbursed: 185, collected: 162, tranche: 2 },
    { month: 'Nov', disbursed: 220, collected: 198, tranche: 3 },
    { month: 'Dec', disbursed: 160, collected: 175, tranche: 1 },
    { month: 'Jan', disbursed: 310, collected: 285, tranche: 4 },
    { month: 'Feb', disbursed: 275, collected: 248, tranche: 2 },
    { month: 'Mar', disbursed: 120, collected: 110, tranche: 1 },
];
const LTV_BANDS = [
    { band: '>85%', label: 'High LTV', count: 2, color: '#ef4444' },
    { band: '75–85%', label: 'Moderate', count: 6, color: '#f59e0b' },
    { band: '<75%', label: 'Low LTV', count: 4, color: '#10b981' },
];
const SUBTYPE_PIE = [
    { name: 'Home Purchase', value: 3, color: '#0ea5e9' },
    { name: 'Construction', value: 2, color: '#6366f1' },
    { name: 'NRI Loan', value: 2, color: '#8b5cf6' },
    { name: 'Balance Trf.', value: 2, color: '#10b981' },
    { name: 'Improvement', value: 1, color: '#f59e0b' },
    { name: 'Home Extn.', value: 1, color: '#f43f5e' },
    { name: 'Plot', value: 1, color: '#64748b' },
];
const RATE_TREND = [
    { month: 'Oct', rate: 9.1 }, { month: 'Nov', rate: 9.0 }, { month: 'Dec', rate: 8.9 },
    { month: 'Jan', rate: 8.85 }, { month: 'Feb', rate: 8.8 }, { month: 'Mar', rate: 8.75 },
];
const CITY_DATA = [
    { city: 'Mumbai', count: 7, color: '#6366f1' },
    { city: 'Pune', count: 2, color: '#0ea5e9' },
    { city: 'Navi Mumbai', count: 2, color: '#10b981' },
    { city: 'Thane', count: 2, color: '#f59e0b' },
];

const ST_CFG: Record<HLSubType, { color: string; bg: string; dk: string }> = {
    'Home Purchase': { color: '#0ea5e9', bg: 'bg-sky-50 text-sky-700', dk: 'dark:bg-sky-900/20 dark:text-sky-400' },
    'Home Construction': { color: '#6366f1', bg: 'bg-indigo-50 text-indigo-700', dk: 'dark:bg-indigo-900/20 dark:text-indigo-400' },
    'Home Improvement': { color: '#f59e0b', bg: 'bg-amber-50 text-amber-700', dk: 'dark:bg-amber-900/20 dark:text-amber-400' },
    'Home Extension': { color: '#f43f5e', bg: 'bg-rose-50 text-rose-700', dk: 'dark:bg-rose-900/20 dark:text-rose-400' },
    'Plot Purchase': { color: '#64748b', bg: 'bg-slate-100 text-slate-700', dk: 'dark:bg-neutral-800 dark:text-slate-400' },
    'Balance Transfer': { color: '#10b981', bg: 'bg-emerald-50 text-emerald-700', dk: 'dark:bg-emerald-900/20 dark:text-emerald-400' },
    'NRI Home Loan': { color: '#8b5cf6', bg: 'bg-violet-50 text-violet-700', dk: 'dark:bg-violet-900/20 dark:text-violet-400' },
};
const STATUS_CFG: Record<HLStatus, { badge: string; dot: string }> = {
    Active: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Overdue: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500' },
    Closed: { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
    NPA: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-600' },
    'Under Review': { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', dot: 'bg-blue-500' },
};

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmtCr = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;

const Tip = ({ active, payload, label }: any) => !active || !payload?.length ? null : (
    <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
        <p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((p: any) => <div key={p.name} className="flex items-center gap-1.5 mt-0.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{p.value}</span></div>)}
    </div>
);

const PAGE_SIZE = 8;

export default function HomeMortgageLoans({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [stFilter, setStFilter] = useState<HLSubType | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<HLStatus | 'All'>('All');
    const [sortKey, setSortKey] = useState<keyof HomeLoan>('id');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
    const [page, setPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [selected, setSelected] = useState<HomeLoan | null>(null);

    const filtered = useMemo(() => {
        let d = [...HL_DATA];
        if (search) { const q = search.toLowerCase(); d = d.filter(l => l.customer.toLowerCase().includes(q) || l.loanNumber.toLowerCase().includes(q) || l.propertyCity.toLowerCase().includes(q)); }
        if (stFilter !== 'All') d = d.filter(l => l.subType === stFilter);
        if (statusFilter !== 'All') d = d.filter(l => l.status === statusFilter);
        d.sort((a, b) => { const av = a[sortKey], bv = b[sortKey]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return sortDir === 'asc' ? c : -c; });
        return d;
    }, [search, stFilter, statusFilter, sortKey, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const doSort = (k: keyof HomeLoan) => { if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSortKey(k); setSortDir('asc'); } setPage(1); };
    const SI = ({ k }: { k: keyof HomeLoan }) => sortKey === k ? (sortDir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;

    const active = HL_DATA.filter(l => l.status === 'Active');
    const overdue = HL_DATA.filter(l => l.status === 'Overdue');
    const npa = HL_DATA.filter(l => l.status === 'NPA');
    const totalPort = HL_DATA.reduce((s, l) => s + l.outstanding, 0);
    const totalDis = HL_DATA.reduce((s, l) => s + l.sanctionedAmount, 0);
    const totalPaid = HL_DATA.reduce((s, l) => s + l.totalPaid, 0);
    const collRate = Math.round((totalPaid / totalDis) * 100);
    const totalPropVal = HL_DATA.filter(l => l.propertyValue > 0).reduce((s, l) => s + l.propertyValue, 0);
    const avgLtv = Math.round(HL_DATA.filter(l => l.ltv > 0).reduce((s, l) => s + l.ltv, 0) / HL_DATA.filter(l => l.ltv > 0).length);
    const avgCibil = Math.round(HL_DATA.filter(l => l.cibil > 0).reduce((s, l) => s + l.cibil, 0) / HL_DATA.filter(l => l.cibil > 0).length);

    const toProduct = (l: HomeLoan): LoanProduct => ({
        type: `Home Loan — ${l.subType}`, outstanding: l.outstanding, emi: l.emi,
        tenure: l.tenure, rate: l.rate, icon: <Home size={18} />, color: '#0ea5e9',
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
                        <button onClick={() => onNavigate?.('All Loans')} className="hover:text-sky-600 transition-colors">All Loans</button>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">Home / Mortgage Loans</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-500 to-sky-700 flex items-center justify-center shadow-lg shadow-sky-200 dark:shadow-none">
                            <Home size={16} className="text-white" />
                        </div>
                        Home / Mortgage Loans
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{HL_DATA.length} loans · Portfolio {fmtCr(totalPort)} · Collateral {fmtCr(totalPropVal)}</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => onNavigate?.('Loan Applications')}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-sky-600 hover:bg-sky-700 text-white shadow-sm transition-colors">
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
                    { label: 'Total Portfolio', val: fmtCr(totalPort), sub: 'Outstanding principal', icon: <DollarSign size={18} />, color: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20', trend: '+5.2%', up: true },
                    { label: 'Active Loans', val: `${active.length}`, sub: `${HL_DATA.length} total loans`, icon: <Activity size={18} />, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', trend: '+1 this month', up: true },
                    { label: 'Overdue / NPA', val: `${overdue.length + npa.length}`, sub: `${fmtCr(npa.reduce((s, l) => s + l.outstanding, 0) + overdue.reduce((s, l) => s + l.outstanding, 0))} at risk`, icon: <AlertTriangle size={18} />, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20', trend: 'Monitor closely', up: false },
                    { label: 'Collection Rate', val: `${collRate}%`, sub: `${fmtCr(totalPaid)} recovered`, icon: <Shield size={18} />, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', trend: '+0.8% MoM', up: true },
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

            {/* KPI Row 2 */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Total Collateral Value', val: fmtCr(totalPropVal), color: 'text-sky-600' },
                    { label: 'Avg LTV Ratio', val: `${avgLtv}%`, color: 'text-amber-600' },
                    { label: 'Avg CIBIL Score', val: `${avgCibil}`, color: 'text-teal-600' },
                    { label: 'Tranche Disbursements', val: `${HL_DATA.filter(l => l.disbursementMode === 'Tranche').length}`, color: 'text-violet-600' },
                ].map((k, i) => (
                    <div key={k.label} {...fd(0.12 + i * 0.05)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p>
                        <p className={cn('text-2xl font-black mt-1', k.color)}>{k.val}</p>
                    </div>
                ))}
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* Disbursement vs Collection */}
                <div {...fd(0.14)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Disbursement vs Collection (₹L)</h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">Last 6 months · Mortgage loans</p>
                        </div>
                        <div className="flex gap-3 text-[10px] text-slate-500">
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-sky-500 inline-block" />Disbursed</span>
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />Collected</span>
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={TREND_DATA} margin={{ top: 5, right: 5, left: -12, bottom: 0 }} barGap={4}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}L`} />
                                <Tooltip content={<Tip />} />
                                <Bar isAnimationActive={false} dataKey="disbursed" name="Disbursed" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={16} />
                                <Bar isAnimationActive={false} dataKey="collected" name="Collected" fill="#10b981" radius={[4, 4, 0, 0]} barSize={16} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Sub-type pie */}
                <div {...fd(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Sub-Type Split</h3>
                    <p className="text-[11px] text-slate-400 mb-2">By loan count</p>
                    <div className="h-[120px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={SUBTYPE_PIE} cx="50%" cy="50%" innerRadius={30} outerRadius={54} paddingAngle={3} dataKey="value">
                                    {SUBTYPE_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v, n) => [`${v} loans`, n]} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-1 mt-1">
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

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* LTV Band */}
                <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">LTV Band Distribution</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Loan-to-Value risk segmentation</p>
                    <div className="space-y-4">
                        {LTV_BANDS.map(r => (
                            <div key={r.band}>
                                <div className="flex justify-between mb-1.5">
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{r.band} — {r.label}</span>
                                    <span className="text-xs font-bold" style={{ color: r.color }}>{r.count} loans</span>
                                </div>
                                <div className="h-2.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ background: r.color }} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30">
                        <p className="text-[10px] text-slate-500">Portfolio Avg. LTV</p>
                        <p className="text-2xl font-black text-amber-600 dark:text-amber-400">{avgLtv}%</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Within RBI norms (≤90%)</p>
                    </div>
                </div>

                {/* Avg Interest Rate Trend */}
                <div {...fd(0.20)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Avg. Interest Rate Trend</h3>
                    <p className="text-[11px] text-slate-400 mb-3">Portfolio weighted rate (% p.a.)</p>
                    <div className="h-[150px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={RATE_TREND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="rateGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[8.5, 9.5]} tickFormatter={v => `${v}%`} />
                                <Tooltip formatter={(v) => [`${v}%`, 'Avg Rate']} />
                                <Area isAnimationActive={false} type="monotone" dataKey="rate" stroke="#0ea5e9" strokeWidth={2.5} fill="url(#rateGrad)" dot={{ r: 3, fill: '#0ea5e9' }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* City Distribution */}
                <div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Portfolio by City</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Property location distribution</p>
                    <div className="space-y-3">
                        {CITY_DATA.map(c => (
                            <div key={c.city} className="flex items-center gap-3">
                                <div className="flex items-center gap-1.5 w-28 flex-shrink-0">
                                    <MapPin size={12} style={{ color: c.color }} />
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{c.city}</span>
                                </div>
                                <div className="flex-1 h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ background: c.color }} />
                                </div>
                                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 w-4 text-right">{c.count}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 dark:border-neutral-800 text-center">
                        <div>
                            <p className="text-lg font-black text-violet-600">{HL_DATA.filter(l => l.subType === 'NRI Home Loan').length}</p>
                            <p className="text-[10px] text-slate-400">NRI Loans</p>
                        </div>
                        <div>
                            <p className="text-lg font-black text-indigo-600">{HL_DATA.filter(l => l.disbursementMode === 'Tranche').length}</p>
                            <p className="text-[10px] text-slate-400">Tranche Disb.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Alerts */}
            <div {...fd(0.24)} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { msg: `${npa.length} NPA — ${fmtCr(npa.reduce((s, l) => s + l.outstanding, 0))} at risk`, color: 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800', icon: <AlertCircle size={14} className="text-red-500 flex-shrink-0" /> },
                    { msg: `${overdue.length} overdue EMI · max ${Math.max(...overdue.map(l => l.overdueDays))} days overdue`, color: 'bg-amber-50 border-amber-200 dark:bg-amber-900/10 dark:border-amber-800', icon: <Clock size={14} className="text-amber-500 flex-shrink-0" /> },
                    { msg: `${HL_DATA.filter(l => l.status === 'Under Review').length} pending sanction · quick processing needed`, color: 'bg-blue-50 border-blue-200 dark:bg-blue-900/10 dark:border-blue-800', icon: <Eye size={14} className="text-blue-500 flex-shrink-0" /> },
                    { msg: `Avg LTV ${avgLtv}% · ${LTV_BANDS[0].count} loans above 85%`, color: 'bg-violet-50 border-violet-200 dark:bg-violet-900/10 dark:border-violet-800', icon: <Percent size={14} className="text-violet-500 flex-shrink-0" /> },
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
                        <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Mortgage Loans Register</h2>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} of {HL_DATA.length} loans · click row to view details</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search..."
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50 w-40 transition-all" />
                        </div>
                        <button onClick={() => setShowFilters(f => !f)}
                            className={cn('flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border transition-all', showFilters ? 'border-sky-300 bg-sky-50 dark:bg-sky-900/20 text-sky-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50')}>
                            <Filter size={12} /> Filter
                        </button>
                    </div>
                </div>

                <AnimatePresence>
                    {showFilters && (
                        <div className="overflow-hidden border-b border-slate-100 dark:border-neutral-800">
                            <div className="px-5 py-4 flex flex-wrap gap-3">
                                <div>
                                    <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">Sub-Type</label>
                                    <select value={stFilter} onChange={e => { setStFilter(e.target.value as any); setPage(1); }}
                                        className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-400/50">
                                        <option value="All">All Types</option>
                                        {(Object.keys(ST_CFG) as HLSubType[]).map(t => <option key={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">Status</label>
                                    <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value as any); setPage(1); }}
                                        className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-400/50">
                                        <option value="All">All Statuses</option>
                                        {(['Active', 'Overdue', 'NPA', 'Closed', 'Under Review'] as HLStatus[]).map(s => <option key={s}>{s}</option>)}
                                    </select>
                                </div>
                                <button onClick={() => { setStFilter('All'); setStatusFilter('All'); setSearch(''); setPage(1); }}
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
                                    { label: 'Loan No.', k: 'loanNumber' as keyof HomeLoan },
                                    { label: 'Customer', k: 'customer' as keyof HomeLoan },
                                    { label: 'Sub-Type', k: 'subType' as keyof HomeLoan },
                                    { label: 'Status', k: 'status' as keyof HomeLoan },
                                    { label: 'Outstanding', k: 'outstanding' as keyof HomeLoan },
                                    { label: 'Property Value', k: 'propertyValue' as keyof HomeLoan },
                                    { label: 'LTV', k: 'ltv' as keyof HomeLoan },
                                    { label: 'EMI', k: 'emi' as keyof HomeLoan },
                                    { label: 'Rate', k: 'rate' as keyof HomeLoan },
                                    { label: 'City', k: 'propertyCity' as keyof HomeLoan },
                                    { label: 'CIBIL', k: 'cibil' as keyof HomeLoan },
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
                                const ltvColor = loan.ltv > 85 ? '#ef4444' : loan.ltv > 75 ? '#f59e0b' : '#10b981';
                                return (
                                    <tr key={loan.id}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-sky-50/30 dark:hover:bg-sky-900/5 group transition-colors cursor-pointer"
                                        onClick={() => setSelected(loan)}>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{loan.loanNumber}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-semibold text-slate-800 dark:text-white">{loan.customer}</p>
                                            <p className="text-[10px] text-slate-400">{loan.customerId} · {loan.branch}</p>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap', stc.bg, stc.dk)}>{loan.subType}</span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 w-fit', sc.badge)}>
                                                <span className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />{loan.status}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-bold text-slate-800 dark:text-white">{fmtCr(loan.outstanding)}</p>
                                            <div className="w-20 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full mt-1 overflow-hidden">
                                                <div className="h-full rounded-full" style={{ background: stc.color }} />
                                            </div>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs text-slate-600 dark:text-slate-400">{fmtCr(loan.propertyValue)}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className="text-xs font-bold tabular-nums" style={{ color: ltvColor }}>{loan.ltv}%</span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{loan.emi > 0 ? fmtCr(loan.emi) : '—'}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs text-slate-500 dark:text-slate-400">{loan.rate}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                                                <MapPin size={10} />{loan.propertyCity}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            {loan.cibil > 0
                                                ? <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full tabular-nums', loan.cibil >= 750 ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20' : loan.cibil >= 650 ? 'text-amber-600 bg-amber-50 dark:bg-amber-900/20' : 'text-red-600 bg-red-50 dark:bg-red-900/20')}>{loan.cibil}</span>
                                                : <span className="text-[10px] text-slate-400">—</span>}
                                        </td>
                                        <td className="py-3.5 pl-5 pr-5">
                                            <button onClick={e => { e.stopPropagation(); setSelected(loan); }}
                                                className="opacity-0 group-hover:opacity-100 flex items-center gap-1.5 text-[11px] font-medium text-sky-600 dark:text-sky-400 hover:underline transition-opacity">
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
                                className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed">← Prev</button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                                <button key={p} onClick={() => setPage(p)}
                                    className={cn('w-8 h-8 text-xs rounded-lg transition-all', p === page ? 'bg-sky-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800')}>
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
