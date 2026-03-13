import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Car, Search, Filter, Download, Plus, ChevronRight, ChevronDown, ChevronUp,
    AlertTriangle, Clock, TrendingUp, TrendingDown, Shield, DollarSign,
    Activity, Eye, AlertCircle, CheckCircle2, Zap, MapPin, Percent
} from 'lucide-react';
import {
    BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, LineChart, Line
} from 'recharts';
import LoanDetail, { type LoanProduct } from './LoanDetail';

type ALStatus = 'Active' | 'Overdue' | 'Closed' | 'NPA' | 'Under Review';
type VehicleType = 'New Car' | 'Used Car' | 'Two Wheeler' | 'Commercial Vehicle' | 'Electric Vehicle' | 'Tractor';

interface AutoLoan {
    id: string; loanNumber: string; customer: string; customerId: string;
    vehicleType: VehicleType; vehicleMake: string; vehicleModel: string;
    status: ALStatus; sanctionedAmount: number; outstanding: number;
    emi: number; rate: string; tenure: string; disbursedDate: string;
    nextDueDate: string; totalPaid: number; overdueDays: number;
    branch: string; cibil: number; vehicleValue: number; ltv: number;
    insuranceValid: boolean; hypothecation: boolean;
}

const AL_DATA: AutoLoan[] = [
    { id: 'AL001', loanNumber: 'FCB-AL-2023-0145', customer: 'Deepak Kulkarni', customerId: 'CUS-10034', vehicleType: 'New Car', vehicleMake: 'Maruti', vehicleModel: 'Swift Dzire', status: 'Overdue', sanctionedAmount: 750000, outstanding: 580000, emi: 16800, rate: '10.2%', tenure: '60M', disbursedDate: 'Jul 2023', nextDueDate: '01 Feb 2025', totalPaid: 170000, overdueDays: 28, branch: 'Dadar', cibil: 634, vehicleValue: 900000, ltv: 83, insuranceValid: true, hypothecation: true },
    { id: 'AL002', loanNumber: 'FCB-AL-2023-0087', customer: 'Mohan Patel', customerId: 'CUS-10072', vehicleType: 'New Car', vehicleMake: 'Hyundai', vehicleModel: 'Creta', status: 'Active', sanctionedAmount: 600000, outstanding: 412000, emi: 13200, rate: '9.9%', tenure: '60M', disbursedDate: 'Apr 2023', nextDueDate: '12 Mar 2025', totalPaid: 188000, overdueDays: 0, branch: 'Mulund', cibil: 755, vehicleValue: 1200000, ltv: 50, insuranceValid: true, hypothecation: true },
    { id: 'AL003', loanNumber: 'FCB-AL-2022-0031', customer: 'Rekha Singh', customerId: 'CUS-10093', vehicleType: 'Used Car', vehicleMake: 'Honda', vehicleModel: 'City', status: 'Active', sanctionedAmount: 380000, outstanding: 190000, emi: 9800, rate: '12.5%', tenure: '48M', disbursedDate: 'Mar 2022', nextDueDate: '22 Mar 2025', totalPaid: 190000, overdueDays: 0, branch: 'Bandra West', cibil: 712, vehicleValue: 550000, ltv: 69, insuranceValid: false, hypothecation: true },
    { id: 'AL004', loanNumber: 'FCB-AL-2024-0201', customer: 'Faraz Khan', customerId: 'CUS-10104', vehicleType: 'Electric Vehicle', vehicleMake: 'Tata', vehicleModel: 'Nexon EV', status: 'Active', sanctionedAmount: 1200000, outstanding: 1050000, emi: 22400, rate: '8.5%', tenure: '72M', disbursedDate: 'Sep 2024', nextDueDate: '28 Mar 2025', totalPaid: 150000, overdueDays: 0, branch: 'Powai', cibil: 791, vehicleValue: 1500000, ltv: 80, insuranceValid: true, hypothecation: true },
    { id: 'AL005', loanNumber: 'FCB-AL-2021-0068', customer: 'Bhavna Joshi', customerId: 'CUS-10115', vehicleType: 'Two Wheeler', vehicleMake: 'Honda', vehicleModel: 'Activa 6G', status: 'Active', sanctionedAmount: 95000, outstanding: 32000, emi: 3200, rate: '14.5%', tenure: '36M', disbursedDate: 'Jun 2021', nextDueDate: '18 Mar 2025', totalPaid: 63000, overdueDays: 0, branch: 'Borivali', cibil: 698, vehicleValue: 80000, ltv: 40, insuranceValid: true, hypothecation: true },
    { id: 'AL006', loanNumber: 'FCB-AL-2022-0189', customer: 'Sunil Tiwari', customerId: 'CUS-10126', vehicleType: 'Commercial Vehicle', vehicleMake: 'Mahindra', vehicleModel: 'Bolero Pickup', status: 'NPA', sanctionedAmount: 850000, outstanding: 740000, emi: 21000, rate: '13.5%', tenure: '60M', disbursedDate: 'Jan 2022', nextDueDate: '15 Sep 2024', totalPaid: 110000, overdueDays: 168, branch: 'Kurla', cibil: 512, vehicleValue: 950000, ltv: 89, insuranceValid: false, hypothecation: false },
    { id: 'AL007', loanNumber: 'FCB-AL-2023-0312', customer: 'Priyanka Shah', customerId: 'CUS-10137', vehicleType: 'New Car', vehicleMake: 'Toyota', vehicleModel: 'Fortuner', status: 'Active', sanctionedAmount: 2800000, outstanding: 2310000, emi: 56000, rate: '9.5%', tenure: '72M', disbursedDate: 'Dec 2023', nextDueDate: '10 Mar 2025', totalPaid: 490000, overdueDays: 0, branch: 'Fort', cibil: 808, vehicleValue: 3400000, ltv: 82, insuranceValid: true, hypothecation: true },
    { id: 'AL008', loanNumber: 'FCB-AL-2020-0044', customer: 'Arun Menon', customerId: 'CUS-10148', vehicleType: 'Used Car', vehicleMake: 'Maruti', vehicleModel: 'Ertiga', status: 'Closed', sanctionedAmount: 420000, outstanding: 0, emi: 0, rate: '11.0%', tenure: '48M', disbursedDate: 'Feb 2020', nextDueDate: '—', totalPaid: 420000, overdueDays: 0, branch: 'Thane', cibil: 785, vehicleValue: 600000, ltv: 70, insuranceValid: true, hypothecation: false },
    { id: 'AL009', loanNumber: 'FCB-AL-2024-0089', customer: 'Kiran Reddy', customerId: 'CUS-10159', vehicleType: 'Electric Vehicle', vehicleMake: 'MG', vehicleModel: 'ZS EV', status: 'Under Review', sanctionedAmount: 1500000, outstanding: 1500000, emi: 0, rate: '8.75%', tenure: '72M', disbursedDate: '—', nextDueDate: '—', totalPaid: 0, overdueDays: 0, branch: 'Andheri East', cibil: 762, vehicleValue: 2200000, ltv: 68, insuranceValid: false, hypothecation: false },
    { id: 'AL010', loanNumber: 'FCB-AL-2022-0211', customer: 'Santosh Gupta', customerId: 'CUS-10170', vehicleType: 'Tractor', vehicleMake: 'Mahindra', vehicleModel: '575 DI', status: 'Active', sanctionedAmount: 650000, outstanding: 380000, emi: 14200, rate: '10.8%', tenure: '60M', disbursedDate: 'May 2022', nextDueDate: '05 Mar 2025', totalPaid: 270000, overdueDays: 0, branch: 'Nariman Point', cibil: 731, vehicleValue: 850000, ltv: 76, insuranceValid: true, hypothecation: true },
    { id: 'AL011', loanNumber: 'FCB-AL-2023-0178', customer: 'Divya Nair', customerId: 'CUS-10181', vehicleType: 'Two Wheeler', vehicleMake: 'Royal Enfield', vehicleModel: 'Classic 350', status: 'Overdue', sanctionedAmount: 165000, outstanding: 138000, emi: 4800, rate: '15.0%', tenure: '48M', disbursedDate: 'Aug 2023', nextDueDate: '20 Jan 2025', totalPaid: 27000, overdueDays: 42, branch: 'Chembur', cibil: 621, vehicleValue: 185000, ltv: 89, insuranceValid: true, hypothecation: true },
    { id: 'AL012', loanNumber: 'FCB-AL-2021-0299', customer: 'Ashok Bansal', customerId: 'CUS-10192', vehicleType: 'Commercial Vehicle', vehicleMake: 'Tata', vehicleModel: 'Ace Gold', status: 'Active', sanctionedAmount: 520000, outstanding: 270000, emi: 12600, rate: '12.0%', tenure: '60M', disbursedDate: 'Nov 2021', nextDueDate: '02 Mar 2025', totalPaid: 250000, overdueDays: 0, branch: 'Dadar', cibil: 718, vehicleValue: 700000, ltv: 74, insuranceValid: true, hypothecation: true },
];

const TREND = [
    { month: 'Oct', disbursed: 24, collected: 21, new: 5 },
    { month: 'Nov', disbursed: 31, collected: 27, new: 7 },
    { month: 'Dec', disbursed: 19, collected: 22, new: 4 },
    { month: 'Jan', disbursed: 38, collected: 33, new: 9 },
    { month: 'Feb', disbursed: 42, collected: 36, new: 10 },
    { month: 'Mar', disbursed: 18, collected: 16, new: 4 },
];
const VEHICLE_PIE = [
    { name: 'New Car', value: 3, color: '#6366f1' },
    { name: 'Used Car', value: 2, color: '#0ea5e9' },
    { name: 'EV', value: 2, color: '#10b981' },
    { name: 'Two Wheeler', value: 2, color: '#f59e0b' },
    { name: 'Commercial', value: 2, color: '#f43f5e' },
    { name: 'Tractor', value: 1, color: '#64748b' },
];
const LTV_TREND = [
    { month: 'Oct', ltv: 76 }, { month: 'Nov', ltv: 74 }, { month: 'Dec', ltv: 78 },
    { month: 'Jan', ltv: 75 }, { month: 'Feb', ltv: 72 }, { month: 'Mar', ltv: 71 },
];
const MAKE_DATA = [
    { make: 'Maruti', count: 2, color: '#6366f1' },
    { make: 'Hyundai', count: 1, color: '#0ea5e9' },
    { make: 'Tata', count: 2, color: '#10b981' },
    { make: 'Honda', count: 2, color: '#f59e0b' },
    { make: 'Toyota', count: 1, color: '#8b5cf6' },
    { make: 'Mahindra', count: 2, color: '#f43f5e' },
    { make: 'MG / RE', count: 2, color: '#64748b' },
];

const VT_CFG: Record<VehicleType, { color: string; bg: string; dk: string }> = {
    'New Car': { color: '#6366f1', bg: 'bg-indigo-50 text-indigo-700', dk: 'dark:bg-indigo-900/20 dark:text-indigo-400' },
    'Used Car': { color: '#0ea5e9', bg: 'bg-sky-50 text-sky-700', dk: 'dark:bg-sky-900/20 dark:text-sky-400' },
    'Two Wheeler': { color: '#f59e0b', bg: 'bg-amber-50 text-amber-700', dk: 'dark:bg-amber-900/20 dark:text-amber-400' },
    'Commercial Vehicle': { color: '#f43f5e', bg: 'bg-rose-50 text-rose-700', dk: 'dark:bg-rose-900/20 dark:text-rose-400' },
    'Electric Vehicle': { color: '#10b981', bg: 'bg-emerald-50 text-emerald-700', dk: 'dark:bg-emerald-900/20 dark:text-emerald-400' },
    'Tractor': { color: '#64748b', bg: 'bg-slate-100 text-slate-700', dk: 'dark:bg-neutral-800 dark:text-slate-400' },
};
const STATUS_CFG: Record<ALStatus, { badge: string; dot: string }> = {
    Active: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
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

export default function AutoLoans({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [vtFilter, setVtFilter] = useState<VehicleType | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<ALStatus | 'All'>('All');
    const [sortKey, setSortKey] = useState<keyof AutoLoan>('id');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
    const [page, setPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [selected, setSelected] = useState<AutoLoan | null>(null);

    const filtered = useMemo(() => {
        let d = [...AL_DATA];
        if (search) { const q = search.toLowerCase(); d = d.filter(l => l.customer.toLowerCase().includes(q) || l.loanNumber.toLowerCase().includes(q) || l.vehicleMake.toLowerCase().includes(q) || l.vehicleModel.toLowerCase().includes(q)); }
        if (vtFilter !== 'All') d = d.filter(l => l.vehicleType === vtFilter);
        if (statusFilter !== 'All') d = d.filter(l => l.status === statusFilter);
        d.sort((a, b) => { const av = a[sortKey], bv = b[sortKey]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return sortDir === 'asc' ? c : -c; });
        return d;
    }, [search, vtFilter, statusFilter, sortKey, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const doSort = (k: keyof AutoLoan) => { if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSortKey(k); setSortDir('asc'); } setPage(1); };
    const SI = ({ k }: { k: keyof AutoLoan }) => sortKey === k ? (sortDir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;

    const active = AL_DATA.filter(l => l.status === 'Active');
    const overdue = AL_DATA.filter(l => l.status === 'Overdue');
    const npa = AL_DATA.filter(l => l.status === 'NPA');
    const evLoans = AL_DATA.filter(l => l.vehicleType === 'Electric Vehicle');
    const totalPort = AL_DATA.reduce((s, l) => s + l.outstanding, 0);
    const totalDis = AL_DATA.reduce((s, l) => s + l.sanctionedAmount, 0);
    const totalPaid = AL_DATA.reduce((s, l) => s + l.totalPaid, 0);
    const collRate = Math.round((totalPaid / totalDis) * 100);
    const avgLtv = Math.round(AL_DATA.filter(l => l.ltv > 0).reduce((s, l) => s + l.ltv, 0) / AL_DATA.filter(l => l.ltv > 0).length);
    const avgCibil = Math.round(AL_DATA.filter(l => l.cibil > 0).reduce((s, l) => s + l.cibil, 0) / AL_DATA.filter(l => l.cibil > 0).length);
    const insuranceLapsed = AL_DATA.filter(l => !l.insuranceValid && l.status !== 'Closed').length;
    const hypothecation = AL_DATA.filter(l => l.hypothecation && l.status !== 'Closed').length;

    const toProduct = (l: AutoLoan): LoanProduct => ({
        type: `Auto Loan — ${l.vehicleType}`, outstanding: l.outstanding, emi: l.emi,
        tenure: l.tenure, rate: l.rate, icon: <Car size={18} />, color: '#f59e0b',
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
                        <span className="text-slate-700 dark:text-slate-300 font-medium">Auto Loans</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-200 dark:shadow-none">
                            <Car size={16} className="text-white" />
                        </div>
                        Auto Loans
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{AL_DATA.length} loans · Portfolio {fmtL(totalPort)} · {evLoans.length} EV loans · Avg LTV {avgLtv}%</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => onNavigate?.('Loan Applications')}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-amber-500 hover:bg-amber-600 text-white shadow-sm transition-colors">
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
                    { label: 'Total Portfolio', val: fmtL(totalPort), sub: 'Outstanding principal', icon: <DollarSign size={18} />, c: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20', trend: '+6.1%', up: true },
                    { label: 'Active Loans', val: `${active.length}`, sub: `${AL_DATA.length} total loans`, icon: <Activity size={18} />, c: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', trend: '+3 this month', up: true },
                    { label: 'Overdue / NPA', val: `${overdue.length + npa.length}`, sub: `${fmtL(npa.reduce((s, l) => s + l.outstanding, 0) + overdue.reduce((s, l) => s + l.outstanding, 0))} at risk`, icon: <AlertTriangle size={18} />, c: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20', trend: 'Action needed', up: false },
                    { label: 'Collection Rate', val: `${collRate}%`, sub: `${fmtL(totalPaid)} recovered`, icon: <Shield size={18} />, c: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20', trend: '+0.9% MoM', up: true },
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

            {/* KPI Row 2 — auto-specific */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'EV Loans', val: `${evLoans.length}`, sub: `${fmtL(evLoans.reduce((s, l) => s + l.outstanding, 0))} outstanding`, color: 'text-emerald-600', icon: <Zap size={15} className="text-emerald-500" /> },
                    { label: 'Avg LTV Ratio', val: `${avgLtv}%`, sub: 'Vehicle value coverage', color: 'text-amber-600', icon: <Percent size={15} className="text-amber-500" /> },
                    { label: 'Insurance Lapsed', val: `${insuranceLapsed}`, sub: 'Active loans, no coverage', color: 'text-red-600', icon: <AlertCircle size={15} className="text-red-500" /> },
                    { label: 'Hypothecated', val: `${hypothecation}`, sub: 'RC noting confirmed', color: 'text-indigo-600', icon: <CheckCircle2 size={15} className="text-indigo-500" /> },
                ].map((k, i) => (
                    <div key={k.label} {...fd(0.12 + i * 0.05)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 flex items-start gap-3">
                        <div className="mt-0.5">{k.icon}</div>
                        <div>
                            <p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p>
                            <p className={cn('text-2xl font-black mt-0.5', k.color)}>{k.val}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div {...fd(0.14)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Disbursement vs Collection (₹L)</h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">Last 6 months · Auto loans</p>
                        </div>
                        <div className="flex gap-3 text-[10px] text-slate-500">
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-amber-500 inline-block" />Disbursed</span>
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />Collected</span>
                            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-indigo-400 inline-block" />New Loans</span>
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={TREND} margin={{ top: 5, right: 5, left: -12, bottom: 0 }} barGap={3}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}L`} />
                                <Tooltip content={<Tip />} />
                                <Bar isAnimationActive={false} dataKey="disbursed" name="Disbursed" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={14} />
                                <Bar isAnimationActive={false} dataKey="collected" name="Collected" fill="#10b981" radius={[4, 4, 0, 0]} barSize={14} />
                                <Bar isAnimationActive={false} dataKey="new" name="New Loans" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={14} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div {...fd(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Vehicle Type Split</h3>
                    <p className="text-[11px] text-slate-400 mb-2">By loan count</p>
                    <div className="h-[120px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={VEHICLE_PIE} cx="50%" cy="50%" innerRadius={30} outerRadius={54} paddingAngle={3} dataKey="value">
                                    {VEHICLE_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v, n) => [`${v} loans`, n]} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-1 mt-1">
                        {VEHICLE_PIE.map(e => (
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
                {/* LTV Trend */}
                <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Avg LTV Trend</h3>
                    <p className="text-[11px] text-slate-400 mb-3">Vehicle depreciation impact</p>
                    <div className="h-[140px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={LTV_TREND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="ltvGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[65, 85]} tickFormatter={v => `${v}%`} />
                                <Tooltip formatter={v => [`${v}%`, 'Avg LTV']} />
                                <Area isAnimationActive={false} type="monotone" dataKey="ltv" stroke="#f59e0b" strokeWidth={2.5} fill="url(#ltvGrad)" dot={{ r: 3, fill: '#f59e0b' }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-3 p-2.5 bg-amber-50 dark:bg-amber-900/10 rounded-xl border border-amber-100 dark:border-amber-900/30 flex items-center justify-between">
                        <div><p className="text-[10px] text-slate-500">Current Avg LTV</p><p className="text-xl font-black text-amber-600">{avgLtv}%</p></div>
                        <div className="text-right"><p className="text-[10px] text-slate-500">Max Allowed</p><p className="text-xl font-black text-slate-400">85%</p></div>
                    </div>
                </div>

                {/* Vehicle Make Breakdown */}
                <div {...fd(0.20)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Popular Makes</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Manufacturer-wise portfolio</p>
                    <div className="space-y-3">
                        {MAKE_DATA.map(m => (
                            <div key={m.make} className="flex items-center gap-3">
                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 w-20 flex-shrink-0">{m.make}</span>
                                <div className="flex-1 h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ background: m.color }} />
                                </div>
                                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 w-4 text-right">{m.count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Compliance Summary */}
                <div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Compliance Status</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Insurance & hypothecation</p>
                    <div className="space-y-4">
                        {[
                            { label: 'Insurance Valid', count: AL_DATA.filter(l => l.insuranceValid && l.status !== 'Closed').length, total: AL_DATA.filter(l => l.status !== 'Closed').length, color: '#10b981' },
                            { label: 'Hypothecation Filed', count: hypothecation, total: AL_DATA.filter(l => l.status !== 'Closed').length, color: '#6366f1' },
                            { label: 'Full Disbursements', count: AL_DATA.filter(l => l.status !== 'Under Review').length, total: AL_DATA.length, color: '#0ea5e9' },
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
                        <div className="text-center p-2 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/20">
                            <p className="text-lg font-black text-red-500">{insuranceLapsed}</p>
                            <p className="text-[10px] text-slate-400">No Insurance</p>
                        </div>
                        <div className="text-center p-2 bg-emerald-50 dark:bg-emerald-900/10 rounded-xl border border-emerald-100 dark:border-emerald-900/20">
                            <p className="text-lg font-black text-emerald-600">{avgCibil}</p>
                            <p className="text-[10px] text-slate-400">Avg CIBIL</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Alerts */}
            <div {...fd(0.24)} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { msg: `${npa.length} NPA loan — ${fmtL(npa.reduce((s, l) => s + l.outstanding, 0))} · repossession may be needed`, color: 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800', icon: <AlertCircle size={14} className="text-red-500 flex-shrink-0" /> },
                    { msg: `${overdue.length} overdue EMIs · max ${Math.max(...overdue.map(l => l.overdueDays))}d late`, color: 'bg-amber-50 border-amber-200 dark:bg-amber-900/10 dark:border-amber-800', icon: <Clock size={14} className="text-amber-500 flex-shrink-0" /> },
                    { msg: `${insuranceLapsed} vehicle(s) with lapsed insurance — chase renewal`, color: 'bg-rose-50 border-rose-200 dark:bg-rose-900/10 dark:border-rose-800', icon: <Shield size={14} className="text-rose-500 flex-shrink-0" /> },
                    { msg: `${evLoans.length} EV loans at subsidised rate — FAME-II eligible`, color: 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/10 dark:border-emerald-800', icon: <Zap size={14} className="text-emerald-500 flex-shrink-0" /> },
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
                        <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Auto Loans Register</h2>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} of {AL_DATA.length} loans · click row to view details</p>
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
                                <div>
                                    <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">Vehicle Type</label>
                                    <select value={vtFilter} onChange={e => { setVtFilter(e.target.value as any); setPage(1); }}
                                        className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-400/50">
                                        <option value="All">All Types</option>
                                        {(Object.keys(VT_CFG) as VehicleType[]).map(t => <option key={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">Status</label>
                                    <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value as any); setPage(1); }}
                                        className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-400/50">
                                        <option value="All">All Statuses</option>
                                        {(['Active', 'Overdue', 'NPA', 'Closed', 'Under Review'] as ALStatus[]).map(s => <option key={s}>{s}</option>)}
                                    </select>
                                </div>
                                <button onClick={() => { setVtFilter('All'); setStatusFilter('All'); setSearch(''); setPage(1); }}
                                    className="self-end px-3 py-2 text-xs text-slate-500 hover:text-rose-600 transition-colors">Clear</button>
                            </div>
                        </div>
                    )}
                </AnimatePresence>

                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1020px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[
                                    { label: 'Loan No.', k: 'loanNumber' as keyof AutoLoan },
                                    { label: 'Customer', k: 'customer' as keyof AutoLoan },
                                    { label: 'Vehicle', k: 'vehicleMake' as keyof AutoLoan },
                                    { label: 'Type', k: 'vehicleType' as keyof AutoLoan },
                                    { label: 'Status', k: 'status' as keyof AutoLoan },
                                    { label: 'Outstanding', k: 'outstanding' as keyof AutoLoan },
                                    { label: 'LTV', k: 'ltv' as keyof AutoLoan },
                                    { label: 'EMI', k: 'emi' as keyof AutoLoan },
                                    { label: 'Rate', k: 'rate' as keyof AutoLoan },
                                    { label: 'CIBIL', k: 'cibil' as keyof AutoLoan },
                                    { label: 'Insured', k: null },
                                    { label: '', k: null },
                                ].map(h => (
                                    <th key={h.label} onClick={() => h.k && doSort(h.k)}
                                        className={cn('text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap', h.k && 'cursor-pointer hover:text-slate-600 transition-colors select-none')}>
                                        <span className="flex items-center gap-1">{h.label}{h.k && <SI k={h.k as keyof AutoLoan} />}</span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((loan, i) => {
                                const vtc = VT_CFG[loan.vehicleType];
                                const sc = STATUS_CFG[loan.status];
                                const ltvColor = loan.ltv > 85 ? '#ef4444' : loan.ltv > 75 ? '#f59e0b' : '#10b981';
                                return (
                                    <tr key={loan.id}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-amber-50/30 dark:hover:bg-amber-900/5 group transition-colors cursor-pointer"
                                        onClick={() => setSelected(loan)}>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{loan.loanNumber}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-semibold text-slate-800 dark:text-white">{loan.customer}</p>
                                            <p className="text-[10px] text-slate-400">{loan.customerId} · {loan.branch}</p>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-semibold text-slate-800 dark:text-white">{loan.vehicleMake}</p>
                                            <p className="text-[10px] text-slate-400">{loan.vehicleModel}</p>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap', vtc.bg, vtc.dk)}>{loan.vehicleType}</span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <span className={cn('text-[10px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 w-fit', sc.badge)}>
                                                <span className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />{loan.status}
                                            </span>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            <p className="text-xs font-bold text-slate-800 dark:text-white">{fmtL(loan.outstanding)}</p>
                                            <div className="w-20 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full mt-1 overflow-hidden">
                                                <div className="h-full rounded-full" style={{ background: vtc.color }} />
                                            </div>
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold tabular-nums" style={{ color: ltvColor }}>{loan.ltv}%</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{loan.emi > 0 ? fmtL(loan.emi) : '—'}</span></td>
                                        <td className="py-3.5 pl-5 pr-3"><span className="text-xs text-slate-500 dark:text-slate-400">{loan.rate}</span></td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            {loan.cibil > 0
                                                ? <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', loan.cibil >= 750 ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20' : loan.cibil >= 650 ? 'text-amber-600 bg-amber-50' : 'text-red-600 bg-red-50')}>{loan.cibil}</span>
                                                : <span className="text-[10px] text-slate-400">—</span>}
                                        </td>
                                        <td className="py-3.5 pl-5 pr-3">
                                            {loan.status === 'Closed'
                                                ? <span className="text-[10px] text-slate-400">—</span>
                                                : loan.insuranceValid
                                                    ? <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-semibold"><CheckCircle2 size={11} />Valid</span>
                                                    : <span className="flex items-center gap-1 text-[10px] text-red-500 font-semibold"><AlertCircle size={11} />Lapsed</span>}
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
                                    className={cn('w-8 h-8 text-xs rounded-lg transition-all', p === page ? 'bg-amber-500 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}>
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
