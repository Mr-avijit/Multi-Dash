import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    GraduationCap, Search, Filter, Download, Plus, ChevronRight, ChevronDown, ChevronUp,
    AlertTriangle, Clock, TrendingUp, TrendingDown, Shield, DollarSign,
    Activity, Eye, AlertCircle, Globe, BookOpen, Users, Percent, RefreshCw
} from 'lucide-react';
import {
    BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import LoanDetail, { type LoanProduct } from './LoanDetail';

type ELStatus = 'Moratorium' | 'Repayment' | 'Overdue' | 'Closed' | 'NPA' | 'Under Review';
type ELType = 'Domestic UG' | 'Domestic PG' | 'Study Abroad' | 'Vocational' | 'Skill Loan';

interface EduLoan {
    id: string; loanNumber: string; student: string; coBorrower: string; customerId: string;
    loanType: ELType; institution: string; course: string; status: ELStatus;
    sanctionedAmount: number; outstanding: number; emi: number;
    rate: string; studyPeriod: string; repaymentTenure: string;
    disbursedDate: string; moratoriumEnd: string; nextDueDate: string;
    totalPaid: number; overdueDays: number; branch: string;
    cibil: number; subsidyScheme: string; abroad: boolean; collateral: string;
}

const EL_DATA: EduLoan[] = [
    { id: 'EL001', loanNumber: 'FCB-EL-2021-0034', student: 'Arjun Sharma', coBorrower: 'Rakesh Sharma', customerId: 'CUS-30011', loanType: 'Domestic PG', institution: 'IIM Ahmedabad', course: 'MBA', status: 'Repayment', sanctionedAmount: 1500000, outstanding: 920000, emi: 22000, rate: '9.5%', studyPeriod: '24M', repaymentTenure: '84M', disbursedDate: 'Jul 2021', moratoriumEnd: 'Dec 2023', nextDueDate: '10 Mar 2025', totalPaid: 580000, overdueDays: 0, branch: 'Andheri East', cibil: 0, subsidyScheme: 'None', abroad: false, collateral: 'None' },
    { id: 'EL002', loanNumber: 'FCB-EL-2023-0088', student: 'Priya Menon', coBorrower: 'Suresh Menon', customerId: 'CUS-30022', loanType: 'Study Abroad', institution: 'Univ. of Toronto', course: 'MS Computer Science', status: 'Moratorium', sanctionedAmount: 4500000, outstanding: 4500000, emi: 0, rate: '11.0%', studyPeriod: '24M', repaymentTenure: '120M', disbursedDate: 'Sep 2023', moratoriumEnd: 'Mar 2026', nextDueDate: '—', totalPaid: 0, overdueDays: 0, branch: 'Fort', cibil: 0, subsidyScheme: 'Padho Pradesh', abroad: true, collateral: 'Property' },
    { id: 'EL003', loanNumber: 'FCB-EL-2022-0056', student: 'Kavita Nair', coBorrower: 'Ramesh Nair', customerId: 'CUS-30033', loanType: 'Domestic UG', institution: 'BITS Pilani', course: 'B.Tech CSE', status: 'Repayment', sanctionedAmount: 800000, outstanding: 520000, emi: 11200, rate: '9.0%', studyPeriod: '48M', repaymentTenure: '84M', disbursedDate: 'Aug 2022', moratoriumEnd: 'Oct 2026', nextDueDate: '15 Mar 2025', totalPaid: 280000, overdueDays: 0, branch: 'Borivali', cibil: 0, subsidyScheme: 'CSIS', abroad: false, collateral: 'None' },
    { id: 'EL004', loanNumber: 'FCB-EL-2022-0177', student: 'Rohit Gupta', coBorrower: 'Mohan Gupta', customerId: 'CUS-30044', loanType: 'Study Abroad', institution: 'Univ. of Melbourne', course: 'MBA Finance', status: 'Moratorium', sanctionedAmount: 5500000, outstanding: 5500000, emi: 0, rate: '11.5%', studyPeriod: '24M', repaymentTenure: '120M', disbursedDate: 'Jan 2023', moratoriumEnd: 'Jul 2025', nextDueDate: '—', totalPaid: 0, overdueDays: 0, branch: 'Nariman Point', cibil: 0, subsidyScheme: 'Padho Pradesh', abroad: true, collateral: 'FD' },
    { id: 'EL005', loanNumber: 'FCB-EL-2020-0012', student: 'Smita Patil', coBorrower: 'Vijay Patil', customerId: 'CUS-30055', loanType: 'Domestic PG', institution: 'Mumbai Univ.', course: 'M.Sc Biotech', status: 'Overdue', sanctionedAmount: 600000, outstanding: 480000, emi: 9800, rate: '10.0%', studyPeriod: '24M', repaymentTenure: '84M', disbursedDate: 'Sep 2020', moratoriumEnd: 'Mar 2023', nextDueDate: '01 Jan 2025', totalPaid: 120000, overdueDays: 58, branch: 'Dadar', cibil: 0, subsidyScheme: 'CSIS', abroad: false, collateral: 'None' },
    { id: 'EL006', loanNumber: 'FCB-EL-2023-0211', student: 'Deepak Iyer', coBorrower: 'Srinivas Iyer', customerId: 'CUS-30066', loanType: 'Domestic UG', institution: 'NIT Trichy', course: 'B.Tech Mech.', status: 'Moratorium', sanctionedAmount: 700000, outstanding: 700000, emi: 0, rate: '9.0%', studyPeriod: '48M', repaymentTenure: '84M', disbursedDate: 'Aug 2023', moratoriumEnd: 'Aug 2027', nextDueDate: '—', totalPaid: 0, overdueDays: 0, branch: 'Kurla', cibil: 0, subsidyScheme: 'CSIS', abroad: false, collateral: 'None' },
    { id: 'EL007', loanNumber: 'FCB-EL-2019-0009', student: 'Anjali Das', coBorrower: 'Tapas Das', customerId: 'CUS-30077', loanType: 'Domestic PG', institution: 'AIIMS Delhi', course: 'MBBS + MS', status: 'Closed', sanctionedAmount: 1800000, outstanding: 0, emi: 0, rate: '9.5%', studyPeriod: '60M', repaymentTenure: '84M', disbursedDate: 'May 2019', moratoriumEnd: 'Nov 2024', nextDueDate: '—', totalPaid: 1800000, overdueDays: 0, branch: 'Powai', cibil: 0, subsidyScheme: 'None', abroad: false, collateral: 'None' },
    { id: 'EL008', loanNumber: 'FCB-EL-2021-0099', student: 'Farhan Khan', coBorrower: 'Irfan Khan', customerId: 'CUS-30088', loanType: 'Study Abroad', institution: 'TU Munich', course: 'MS Electrical Engg.', status: 'NPA', sanctionedAmount: 3500000, outstanding: 3200000, emi: 58000, rate: '11.0%', studyPeriod: '24M', repaymentTenure: '120M', disbursedDate: 'Oct 2021', moratoriumEnd: 'Apr 2024', nextDueDate: '01 Feb 2024', totalPaid: 300000, overdueDays: 210, branch: 'Bandra West', cibil: 0, subsidyScheme: 'Padho Pradesh', abroad: true, collateral: 'Property' },
    { id: 'EL009', loanNumber: 'FCB-EL-2024-0044', student: 'Meera Joshi', coBorrower: 'Dinesh Joshi', customerId: 'CUS-30099', loanType: 'Skill Loan', institution: 'NIIT', course: 'Full Stack Dev.', status: 'Repayment', sanctionedAmount: 150000, outstanding: 88000, emi: 3200, rate: '9.0%', studyPeriod: '12M', repaymentTenure: '36M', disbursedDate: 'Mar 2024', moratoriumEnd: 'May 2025', nextDueDate: '20 Mar 2025', totalPaid: 62000, overdueDays: 0, branch: 'Mulund', cibil: 0, subsidyScheme: 'None', abroad: false, collateral: 'None' },
    { id: 'EL010', loanNumber: 'FCB-EL-2022-0133', student: 'Ravi Shankar', coBorrower: 'Gopal Shankar', customerId: 'CUS-30110', loanType: 'Domestic PG', institution: 'Law school Delhi', course: 'LLB', status: 'Repayment', sanctionedAmount: 400000, outstanding: 210000, emi: 7400, rate: '9.5%', studyPeriod: '36M', repaymentTenure: '60M', disbursedDate: 'Nov 2022', moratoriumEnd: 'Feb 2026', nextDueDate: '05 Mar 2025', totalPaid: 190000, overdueDays: 0, branch: 'Fort', cibil: 0, subsidyScheme: 'None', abroad: false, collateral: 'None' },
    { id: 'EL011', loanNumber: 'FCB-EL-2023-0300', student: 'Nisha Reddy', coBorrower: 'Suresh Reddy', customerId: 'CUS-30121', loanType: 'Vocational', institution: 'ITI Mumbai', course: 'Diploma Electrical', status: 'Repayment', sanctionedAmount: 80000, outstanding: 44000, emi: 2100, rate: '8.5%', studyPeriod: '12M', repaymentTenure: '36M', disbursedDate: 'Jun 2023', moratoriumEnd: 'Aug 2024', nextDueDate: '25 Mar 2025', totalPaid: 36000, overdueDays: 0, branch: 'Thane', cibil: 0, subsidyScheme: 'None', abroad: false, collateral: 'None' },
    { id: 'EL012', loanNumber: 'FCB-EL-2024-0188', student: 'Gaurav Khanna', coBorrower: 'Ajay Khanna', customerId: 'CUS-30132', loanType: 'Study Abroad', institution: 'Univ. of Queensland', course: 'PhD Biomedical', status: 'Under Review', sanctionedAmount: 6000000, outstanding: 6000000, emi: 0, rate: '11.0%', studyPeriod: '48M', repaymentTenure: '120M', disbursedDate: '—', moratoriumEnd: '—', nextDueDate: '—', totalPaid: 0, overdueDays: 0, branch: 'Nariman Point', cibil: 0, subsidyScheme: 'Padho Pradesh', abroad: true, collateral: 'Property' },
];

const TREND = [
    { month: 'Oct', disbursed: 8, collected: 4, moratorium: 5 },
    { month: 'Nov', disbursed: 12, collected: 6, moratorium: 6 },
    { month: 'Dec', disbursed: 7, collected: 5, moratorium: 4 },
    { month: 'Jan', disbursed: 15, collected: 8, moratorium: 7 },
    { month: 'Feb', disbursed: 18, collected: 10, moratorium: 9 },
    { month: 'Mar', disbursed: 6, collected: 4, moratorium: 3 },
];
const TYPE_PIE = [
    { name: 'Study Abroad', value: 4, color: '#6366f1' },
    { name: 'Domestic PG', value: 4, color: '#0ea5e9' },
    { name: 'Domestic UG', value: 2, color: '#10b981' },
    { name: 'Skill Loan', value: 1, color: '#f59e0b' },
    { name: 'Vocational', value: 1, color: '#8b5cf6' },
];
const SUBSIDY = [
    { scheme: 'CSIS', count: 3, color: '#10b981', desc: 'Central Scheme / Domestic' },
    { scheme: 'Padho Pradesh', count: 4, color: '#6366f1', desc: 'Minority abroad loans' },
    { scheme: 'None', count: 5, color: '#94a3b8', desc: 'Market rate loans' },
];
const MORATORIUM_DATA = [
    { status: 'Moratorium', count: EL_DATA.filter(l => l.status === 'Moratorium').length, color: '#8b5cf6' },
    { status: 'Repayment', count: EL_DATA.filter(l => l.status === 'Repayment').length, color: '#10b981' },
    { status: 'Overdue', count: EL_DATA.filter(l => l.status === 'Overdue').length, color: '#f59e0b' },
    { status: 'NPA', count: EL_DATA.filter(l => l.status === 'NPA').length, color: '#ef4444' },
    { status: 'Closed', count: EL_DATA.filter(l => l.status === 'Closed').length, color: '#94a3b8' },
    { status: 'Under Review', count: EL_DATA.filter(l => l.status === 'Under Review').length, color: '#3b82f6' },
];

const TYPE_CFG: Record<ELType, { color: string; bg: string; dk: string }> = {
    'Domestic UG': { color: '#10b981', bg: 'bg-emerald-50 text-emerald-700', dk: 'dark:bg-emerald-900/20 dark:text-emerald-400' },
    'Domestic PG': { color: '#0ea5e9', bg: 'bg-sky-50 text-sky-700', dk: 'dark:bg-sky-900/20 dark:text-sky-400' },
    'Study Abroad': { color: '#6366f1', bg: 'bg-indigo-50 text-indigo-700', dk: 'dark:bg-indigo-900/20 dark:text-indigo-400' },
    'Vocational': { color: '#8b5cf6', bg: 'bg-violet-50 text-violet-700', dk: 'dark:bg-violet-900/20 dark:text-violet-400' },
    'Skill Loan': { color: '#f59e0b', bg: 'bg-amber-50 text-amber-700', dk: 'dark:bg-amber-900/20 dark:text-amber-400' },
};
const STATUS_CFG: Record<ELStatus, { badge: string; dot: string }> = {
    Moratorium: { badge: 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400', dot: 'bg-violet-500' },
    Repayment: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Overdue: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500' },
    Closed: { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
    NPA: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-600' },
    'Under Review': { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', dot: 'bg-blue-500' },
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

export default function EducationLoans({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState<ELType | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<ELStatus | 'All'>('All');
    const [sortKey, setSortKey] = useState<keyof EduLoan>('id');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
    const [page, setPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [selected, setSelected] = useState<EduLoan | null>(null);

    const filtered = useMemo(() => {
        let d = [...EL_DATA];
        if (search) { const q = search.toLowerCase(); d = d.filter(l => l.student.toLowerCase().includes(q) || l.loanNumber.toLowerCase().includes(q) || l.institution.toLowerCase().includes(q)); }
        if (typeFilter !== 'All') d = d.filter(l => l.loanType === typeFilter);
        if (statusFilter !== 'All') d = d.filter(l => l.status === statusFilter);
        d.sort((a, b) => { const av = a[sortKey], bv = b[sortKey]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return sortDir === 'asc' ? c : -c; });
        return d;
    }, [search, typeFilter, statusFilter, sortKey, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const doSort = (k: keyof EduLoan) => { if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSortKey(k); setSortDir('asc'); } setPage(1); };
    const SI = ({ k }: { k: keyof EduLoan }) => sortKey === k ? (sortDir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;

    const inMoratorium = EL_DATA.filter(l => l.status === 'Moratorium');
    const inRepayment = EL_DATA.filter(l => l.status === 'Repayment');
    const overdue = EL_DATA.filter(l => l.status === 'Overdue');
    const npa = EL_DATA.filter(l => l.status === 'NPA');
    const abroad = EL_DATA.filter(l => l.abroad);
    const withSubsidy = EL_DATA.filter(l => l.subsidyScheme !== 'None');
    const totalPort = EL_DATA.reduce((s, l) => s + l.outstanding, 0);
    const totalDis = EL_DATA.reduce((s, l) => s + l.sanctionedAmount, 0);
    const totalPaid = EL_DATA.reduce((s, l) => s + l.totalPaid, 0);
    const collRate = Math.round((totalPaid / totalDis) * 100);

    const toProduct = (l: EduLoan): LoanProduct => ({
        type: `Education Loan — ${l.loanType}`, outstanding: l.outstanding, emi: l.emi,
        tenure: `${l.studyPeriod} study + ${l.repaymentTenure} repayment`,
        rate: l.rate, icon: <GraduationCap size={18} />, color: '#6366f1',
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
                        <button onClick={() => onNavigate?.('All Loans')} className="hover:text-indigo-600 transition-colors">All Loans</button>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">Education Loans</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none">
                            <GraduationCap size={16} className="text-white" />
                        </div>
                        Education Loans
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{EL_DATA.length} loans · Portfolio {fmtL(totalPort)} · {abroad.length} study-abroad · {withSubsidy.length} subsidy-linked</p>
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

            {/* KPI Row 1 */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Total Portfolio', val: fmtL(totalPort), sub: 'Outstanding disbursed', icon: <DollarSign size={18} />, c: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', trend: '+11.2%', up: true },
                    { label: 'In Moratorium', val: `${inMoratorium.length}`, sub: 'Study period · EMI waived', icon: <BookOpen size={18} />, c: 'text-violet-600', bg: 'bg-violet-50 dark:bg-violet-900/20', trend: `${fmtL(inMoratorium.reduce((s, l) => s + l.outstanding, 0))} deferred`, up: true },
                    { label: 'Overdue / NPA', val: `${overdue.length + npa.length}`, sub: `${fmtL(npa.reduce((s, l) => s + l.outstanding, 0))} NPA exposure`, icon: <AlertTriangle size={18} />, c: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20', trend: 'Monitor closely', up: false },
                    { label: 'Collection Rate', val: `${collRate}%`, sub: `${fmtL(totalPaid)} collected`, icon: <Shield size={18} />, c: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20', trend: '+1.1% MoM', up: true },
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

            {/* KPI Row 2 */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Study Abroad', val: `${abroad.length}`, sub: `${fmtL(abroad.reduce((s, l) => s + l.outstanding, 0))} outstanding`, color: 'text-indigo-600' },
                    { label: 'Subsidy Linked', val: `${withSubsidy.length}`, sub: 'CSIS + Padho Pradesh', color: 'text-emerald-600' },
                    { label: 'In Repayment', val: `${inRepayment.length}`, sub: 'EMI active accounts', color: 'text-sky-600' },
                    { label: 'NPA Ratio', val: `${((npa.reduce((s, l) => s + l.outstanding, 0) / totalPort) * 100).toFixed(1)}%`, sub: 'Education NPA %', color: npa.length > 0 ? 'text-red-600' : 'text-emerald-600' },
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
                            <p className="text-[11px] text-slate-400 mt-0.5">Last 6 months · edu loans</p>
                        </div>
                        <div className="flex gap-3 text-[10px] text-slate-500">
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-indigo-500 inline-block" />Disbursed</span>
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />Collected</span>
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-violet-400 inline-block" />Moratorium</span>
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={TREND} margin={{ top: 5, right: 5, left: -12, bottom: 0 }} barGap={3}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}L`} />
                                <Tooltip content={<Tip />} />
                                <Bar isAnimationActive={false} dataKey="disbursed" name="Disbursed" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={14} />
                                <Bar isAnimationActive={false} dataKey="collected" name="Collected" fill="#10b981" radius={[4, 4, 0, 0]} barSize={14} />
                                <Bar isAnimationActive={false} dataKey="moratorium" name="Moratorium" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={14} />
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

                {/* Portfolio Status Breakdown */}
                <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Portfolio Status Breakdown</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Lifecycle stage of each loan</p>
                    <div className="space-y-3">
                        {MORATORIUM_DATA.map(r => (
                            <div key={r.status} className="flex items-center gap-3">
                                <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400 w-24 flex-shrink-0">{r.status}</span>
                                <div className="flex-1 h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ background: r.color }} />
                                </div>
                                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 w-4 text-right">{r.count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Subsidy Scheme Breakdown */}
                <div {...fd(0.20)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Subsidy / Scheme</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Govt. interest subvention tracking</p>
                    <div className="space-y-4">
                        {SUBSIDY.map(s => (
                            <div key={s.scheme}>
                                <div className="flex justify-between mb-1.5">
                                    <div>
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{s.scheme}</p>
                                        <p className="text-[10px] text-slate-400">{s.desc}</p>
                                    </div>
                                    <span className="text-xs font-black" style={{ color: s.color }}>{s.count}</span>
                                </div>
                                <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ background: s.color }} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 p-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30">
                        <p className="text-[10px] text-slate-500 font-medium">Subsidy Claim Status</p>
                        <p className="text-lg font-black text-indigo-600 mt-0.5">{withSubsidy.length} loans</p>
                        <p className="text-[10px] text-slate-400">eligible for interest subvention claims</p>
                    </div>
                </div>

                {/* Domestic vs Abroad */}
                <div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Domestic vs Study Abroad</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Portfolio exposure split</p>
                    <div className="flex gap-4 mb-4">
                        {[
                            { label: 'Domestic', count: EL_DATA.filter(l => !l.abroad).length, val: EL_DATA.filter(l => !l.abroad).reduce((s, l) => s + l.outstanding, 0), color: '#10b981', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
                            { label: 'Abroad', count: abroad.length, val: abroad.reduce((s, l) => s + l.outstanding, 0), color: '#6366f1', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
                        ].map(s => (
                            <div key={s.label} className={cn('flex-1 p-3 rounded-xl', s.bg)}>
                                <div className="flex items-center gap-1.5 mb-1">
                                    {s.label === 'Abroad' ? <Globe size={13} style={{ color: s.color }} /> : <BookOpen size={13} style={{ color: s.color }} />}
                                    <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400">{s.label}</span>
                                </div>
                                <p className="text-xl font-black" style={{ color: s.color }}>{s.count}</p>
                                <p className="text-[10px] text-slate-500 mt-0.5">{fmtL(s.val)}</p>
                            </div>
                        ))}
                    </div>
                    <div className="space-y-2">
                        <p className="text-[10px] text-slate-400 font-medium">Avg Loan Size</p>
                        {[
                            { label: 'Study Abroad', val: fmtL(Math.round(abroad.reduce((s, l) => s + l.sanctionedAmount, 0) / (abroad.length || 1))), color: '#6366f1' },
                            { label: 'Domestic', val: fmtL(Math.round(EL_DATA.filter(l => !l.abroad).reduce((s, l) => s + l.sanctionedAmount, 0) / (EL_DATA.filter(l => !l.abroad).length || 1))), color: '#10b981' },
                        ].map(a => (
                            <div key={a.label} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-neutral-800">
                                <span className="text-[10px] text-slate-500">{a.label}</span>
                                <span className="text-xs font-black" style={{ color: a.color }}>{a.val}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Alerts */}
            <div {...fd(0.24)} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { msg: `${npa.length} NPA · ${fmtL(npa.reduce((s, l) => s + l.outstanding, 0))} · co-borrower recall initiated`, color: 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800', icon: <AlertCircle size={14} className="text-red-500 flex-shrink-0" /> },
                    { msg: `${overdue.length} overdue · max ${Math.max(...overdue.map(l => l.overdueDays), 0)}d · contact co-borrower`, color: 'bg-amber-50 border-amber-200 dark:bg-amber-900/10 dark:border-amber-800', icon: <Clock size={14} className="text-amber-500 flex-shrink-0" /> },
                    { msg: `${inMoratorium.length} in moratorium — interest accruing, no EMI yet`, color: 'bg-violet-50 border-violet-200 dark:bg-violet-900/10 dark:border-violet-800', icon: <BookOpen size={14} className="text-violet-500 flex-shrink-0" /> },
                    { msg: `${withSubsidy.length} subsidy-linked loans — file quarterly interest claims`, color: 'bg-indigo-50 border-indigo-200 dark:bg-indigo-900/10 dark:border-indigo-800', icon: <RefreshCw size={14} className="text-indigo-500 flex-shrink-0" /> },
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
                        <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Education Loans Register</h2>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} of {EL_DATA.length} loans · click row to view details</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Student / institution..."
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 w-44" />
                        </div>
                        <button onClick={() => setShowFilters(f => !f)}
                            className={cn('flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border transition-all', showFilters ? 'border-indigo-300 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}>
                            <Filter size={12} /> Filter
                        </button>
                    </div>
                </div>

                <AnimatePresence>
                    {showFilters && (
                        <div className="overflow-hidden border-b border-slate-100 dark:border-neutral-800">
                            <div className="px-5 py-4 flex flex-wrap gap-3">
                                {[
                                    { label: 'Type', val: typeFilter, set: setTypeFilter, opts: ['All', 'Domestic UG', 'Domestic PG', 'Study Abroad', 'Vocational', 'Skill Loan'] },
                                    { label: 'Status', val: statusFilter, set: setStatusFilter, opts: ['All', 'Moratorium', 'Repayment', 'Overdue', 'NPA', 'Closed', 'Under Review'] },
                                ].map(f => (
                                    <div key={f.label}>
                                        <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">{f.label}</label>
                                        <select value={f.val} onChange={e => { f.set(e.target.value as any); setPage(1); }}
                                            className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/50">
                                            {f.opts.map(o => <option key={o}>{o}</option>)}
                                        </select>
                                    </div>
                                ))}
                                <button onClick={() => { setTypeFilter('All'); setStatusFilter('All'); setSearch(''); setPage(1); }}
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
                                    { label: 'Loan No.', k: 'loanNumber' as keyof EduLoan },
                                    { label: 'Student / Co-Borrower', k: 'student' as keyof EduLoan },
                                    { label: 'Institution', k: 'institution' as keyof EduLoan },
                                    { label: 'Type', k: 'loanType' as keyof EduLoan },
                                    { label: 'Status', k: 'status' as keyof EduLoan },
                                    { label: 'Outstanding', k: 'outstanding' as keyof EduLoan },
                                    { label: 'EMI', k: 'emi' as keyof EduLoan },
                                    { label: 'Rate', k: 'rate' as keyof EduLoan },
                                    { label: 'Moratorium End', k: 'moratoriumEnd' as keyof EduLoan },
                                    { label: 'Abroad', k: null },
                                    { label: 'Subsidy', k: 'subsidyScheme' as keyof EduLoan },
                                    { label: '', k: null },
                                ].map(h => (
                                    <th key={h.label} onClick={() => h.k && doSort(h.k)}
                                        className={cn('text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap', h.k && 'cursor-pointer hover:text-slate-600 transition-colors select-none')}>
                                        <span className="flex items-center gap-1">{h.label}{h.k && <SI k={h.k as keyof EduLoan} />}</span>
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
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/5 group transition-colors cursor-pointer"
                                        onClick={() => setSelected(loan)}>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{loan.loanNumber}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-semibold text-slate-800 dark:text-white">{loan.student}</p>
                                            <p className="text-[10px] text-slate-400"><Users size={9} className="inline mr-0.5" />{loan.coBorrower} · {loan.branch}</p>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{loan.institution}</p>
                                            <p className="text-[10px] text-slate-400">{loan.course}</p>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap', tc.bg, tc.dk)}>{loan.loanType}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 w-fit', sc.badge)}>
                                                <span className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />{loan.status}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-bold text-slate-800 dark:text-white">{loan.outstanding > 0 ? fmtL(loan.outstanding) : '—'}</p>
                                            {loan.outstanding > 0 && (
                                                <div className="w-16 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full mt-1 overflow-hidden">
                                                    <div className="h-full rounded-full" style={{ background: tc.color }} />
                                                </div>
                                            )}
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{loan.emi > 0 ? fmtL(loan.emi) : '—'}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs text-slate-500 dark:text-slate-400">{loan.rate}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-xs', loan.status === 'Moratorium' ? 'text-violet-600 font-semibold' : 'text-slate-500 dark:text-slate-400')}>{loan.moratoriumEnd}</span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            {loan.abroad
                                                ? <span className="flex items-center gap-1 text-[10px] font-bold text-indigo-600 dark:text-indigo-400"><Globe size={10} />Abroad</span>
                                                : <span className="text-[10px] text-slate-400">Domestic</span>}
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            {loan.subsidyScheme !== 'None'
                                                ? <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-emerald-700 bg-emerald-50 dark:bg-emerald-900/20">{loan.subsidyScheme}</span>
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

                {totalPages > 1 && (
                    <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100 dark:border-neutral-800">
                        <p className="text-[11px] text-slate-400">Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}</p>
                        <div className="flex items-center gap-1">
                            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">← Prev</button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                                <button key={p} onClick={() => setPage(p)} className={cn('w-8 h-8 text-xs rounded-lg transition-all', p === page ? 'bg-indigo-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}>{p}</button>
                            ))}
                            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">Next →</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
