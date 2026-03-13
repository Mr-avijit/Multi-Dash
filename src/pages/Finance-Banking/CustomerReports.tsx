import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Users, ChevronRight, Download, RefreshCw, Search, BarChart2,
    TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight,
    CheckCircle2, AlertTriangle, Shield, Zap, FileText,
    CreditCard, Banknote, Activity, Star, UserCheck, UserX, Globe
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, ComposedChart
} from 'recharts';
import CustomerDetailView from './CustomerDetailView';
import type { Customer as CustomerType } from './CustomerDetailView';
import GenerateCustomerReport from './GenerateCustomerReport';

/* ── Types ── */
type SegmentType = 'Retail' | 'HNI' | 'Corporate' | 'MSME' | 'NRI';
type KycStatus = 'Verified' | 'Pending' | 'Expired' | 'Rejected';
type CustomerStatus = 'Active' | 'Dormant' | 'Blocked' | 'Closed';

interface Customer {
    id: string; cif: string; name: string; segment: SegmentType;
    kyc: KycStatus; status: CustomerStatus; since: string;
    aum: number; products: number; city: string; rm: string; risk: 'Low' | 'Medium' | 'High';
}

const CUSTOMERS: Customer[] = [
    { id: 'C01', cif: 'CIF-10042381', name: 'Priya Menon', segment: 'HNI', kyc: 'Verified', status: 'Active', since: 'Mar 2018', aum: 42000000, products: 6, city: 'Mumbai', rm: 'Arjun Nair', risk: 'Low' },
    { id: 'C02', cif: 'CIF-10058294', name: 'Apex Industries Ltd', segment: 'Corporate', kyc: 'Verified', status: 'Active', since: 'Jan 2015', aum: 185000000, products: 11, city: 'Delhi', rm: 'Rahul Verma', risk: 'Medium' },
    { id: 'C03', cif: 'CIF-10063847', name: 'Suresh Kumar M', segment: 'Retail', kyc: 'Expired', status: 'Dormant', since: 'Jun 2019', aum: 125000, products: 2, city: 'Chennai', rm: 'Meera Iyer', risk: 'Medium' },
    { id: 'C04', cif: 'CIF-10071920', name: 'Vishal Exports Pvt Ltd', segment: 'MSME', kyc: 'Verified', status: 'Active', since: 'Sep 2020', aum: 8500000, products: 5, city: 'Surat', rm: 'Karan Shah', risk: 'Low' },
    { id: 'C05', cif: 'CIF-10083614', name: 'Meera Iyer', segment: 'NRI', kyc: 'Verified', status: 'Active', since: 'Feb 2021', aum: 15000000, products: 4, city: 'Dubai / Kochi', rm: 'Priya Menon', risk: 'Low' },
    { id: 'C06', cif: 'CIF-10094720', name: 'Rohit Mehta', segment: 'Retail', kyc: 'Pending', status: 'Active', since: 'Nov 2022', aum: 85000, products: 1, city: 'Pune', rm: 'Meera Iyer', risk: 'High' },
    { id: 'C07', cif: 'CIF-10102831', name: 'GreenTech Solutions Ltd', segment: 'Corporate', kyc: 'Verified', status: 'Active', since: 'Apr 2017', aum: 320000000, products: 14, city: 'Bangalore', rm: 'Arjun Nair', risk: 'Low' },
    { id: 'C08', cif: 'CIF-10118394', name: 'Anjali Sharma', segment: 'HNI', kyc: 'Verified', status: 'Active', since: 'Jul 2016', aum: 68000000, products: 8, city: 'Hyderabad', rm: 'Rahul Verma', risk: 'Low' },
    { id: 'C09', cif: 'CIF-10129045', name: 'Mohanlal Builders', segment: 'MSME', kyc: 'Rejected', status: 'Blocked', since: 'Oct 2023', aum: 0, products: 0, city: 'Kochi', rm: 'Karan Shah', risk: 'High' },
    { id: 'C10', cif: 'CIF-10137261', name: 'Ravi Krishnan', segment: 'NRI', kyc: 'Verified', status: 'Active', since: 'Mar 2020', aum: 22000000, products: 5, city: 'US / Chennai', rm: 'Priya Menon', risk: 'Low' },
    { id: 'C11', cif: 'CIF-10148392', name: 'FastGrow MSME Hub', segment: 'MSME', kyc: 'Verified', status: 'Active', since: 'Jan 2022', aum: 4200000, products: 3, city: 'Ahmedabad', rm: 'Karan Shah', risk: 'Medium' },
    { id: 'C12', cif: 'CIF-10159482', name: 'Deepa Nambiar', segment: 'Retail', kyc: 'Verified', status: 'Active', since: 'Aug 2023', aum: 42000, products: 1, city: 'Trivandrum', rm: 'Meera Iyer', risk: 'Low' },
];

/* ── Chart Data ── */
const GROWTH_TREND = [
    { m: 'Sep', new: 142, churned: 18, net: 124 }, { m: 'Oct', new: 158, churned: 22, net: 136 },
    { m: 'Nov', new: 168, churned: 15, net: 153 }, { m: 'Dec', new: 195, churned: 28, net: 167 },
    { m: 'Jan', new: 182, churned: 20, net: 162 }, { m: 'Feb', new: 214, churned: 24, net: 190 },
];
const SEG_MIX = [
    { name: 'Retail', value: 62.4, color: '#1d4ed8' }, { name: 'MSME', value: 18.2, color: '#059669' },
    { name: 'Corporate', value: 8.6, color: '#7c3aed' }, { name: 'HNI', value: 6.4, color: '#f59e0b' },
    { name: 'NRI', value: 4.4, color: '#0ea5e9' },
];
const AUM_TREND = [
    { m: 'Sep', retail: 1820, hni: 2640, corp: 5280, msme: 820, nri: 680 },
    { m: 'Oct', retail: 1890, hni: 2710, corp: 5380, msme: 850, nri: 720 },
    { m: 'Nov', retail: 1940, hni: 2780, corp: 5620, msme: 890, nri: 750 },
    { m: 'Dec', retail: 2020, hni: 2840, corp: 5810, msme: 940, nri: 780 },
    { m: 'Jan', retail: 2080, hni: 2920, corp: 5980, msme: 980, nri: 810 },
    { m: 'Feb', retail: 2140, hni: 2980, corp: 6240, msme: 1020, nri: 840 },
];
const PRODUCT_DIST = [
    { prod: 'Savings', cnt: 52400 }, { prod: 'FD/RD', cnt: 28100 }, { prod: 'Home Loan', cnt: 14200 },
    { prod: 'CC', cnt: 18400 }, { prod: 'MF', cnt: 9800 }, { prod: 'Insurance', cnt: 7200 },
];
const KYC_STATUS = [
    { name: 'Verified', value: 88.4, color: '#059669' }, { name: 'Pending', value: 6.8, color: '#f59e0b' },
    { name: 'Expired', value: 3.2, color: '#ef4444' }, { name: 'Rejected', value: 1.6, color: '#dc2626' },
];
const RISK_TREND = [
    { w: 'W1', low: 82, medium: 14, high: 4 }, { w: 'W2', low: 83, medium: 13, high: 4 },
    { w: 'W3', low: 81, medium: 15, high: 4 }, { w: 'W4', low: 80, medium: 16, high: 4 },
];

const SEG_CFG: Record<SegmentType, { bg: string; text: string; dot: string }> = {
    Retail: { bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-700 dark:text-blue-400', dot: 'bg-blue-500' },
    HNI: { bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-700 dark:text-amber-400', dot: 'bg-amber-500' },
    Corporate: { bg: 'bg-violet-50 dark:bg-violet-900/20', text: 'text-violet-700 dark:text-violet-400', dot: 'bg-violet-500' },
    MSME: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-400', dot: 'bg-emerald-500' },
    NRI: { bg: 'bg-sky-50 dark:bg-sky-900/20', text: 'text-sky-700 dark:text-sky-400', dot: 'bg-sky-500' },
};
const KYC_CFG: Record<KycStatus, { badge: string }> = {
    Verified: { badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400' },
    Pending: { badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-900/20 dark:text-amber-400' },
    Expired: { badge: 'bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-900/20 dark:text-red-400' },
    Rejected: { badge: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200 dark:bg-rose-900/20 dark:text-rose-400' },
};
const ST_CFG: Record<CustomerStatus, { badge: string; dot: string }> = {
    Active: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Dormant: { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
    Blocked: { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500 animate-pulse' },
    Closed: { badge: 'bg-slate-100 text-slate-400 dark:bg-neutral-800', dot: 'bg-slate-300' },
};
const RISK_CFG: Record<string, string> = { Low: 'text-emerald-600 bg-emerald-50', Medium: 'text-amber-600 bg-amber-50', High: 'text-rose-600 bg-rose-50 font-black' };

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : n === 0 ? '—' : `₹${n.toLocaleString('en-IN')}`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });
const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any) => (
                <div key={p.name} className="flex gap-1.5 items-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke ?? '#888' }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

const PAGE_SIZE = 8;

export default function CustomerReports() {
    const [search, setSearch] = useState('');
    const [segFilter, setSegFilter] = useState<SegmentType | 'All'>('All');
    const [stFilter, setStFilter] = useState<CustomerStatus | 'All'>('All');
    const [kycFilter, setKycFilter] = useState<KycStatus | 'All'>('All');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<Customer | null>(null);
    const [showWizard, setShowWizard] = useState(false);

    const filtered = useMemo(() => CUSTOMERS.filter(c =>
        (segFilter === 'All' || c.segment === segFilter) &&
        (stFilter === 'All' || c.status === stFilter) &&
        (kycFilter === 'All' || c.kyc === kycFilter) &&
        (!search || c.name.toLowerCase().includes(search.toLowerCase()) ||
            c.cif.toLowerCase().includes(search.toLowerCase()) ||
            c.city.toLowerCase().includes(search.toLowerCase()))
    ), [segFilter, stFilter, kycFilter, search]);

    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
    const totalAum = CUSTOMERS.reduce((s, c) => s + c.aum, 0);
    const active = CUSTOMERS.filter(c => c.status === 'Active').length;
    const kycIssues = CUSTOMERS.filter(c => c.kyc !== 'Verified').length;
    const highRisk = CUSTOMERS.filter(c => c.risk === 'High').length;

    const kpiCards = [
        { l: 'Total Customers', v: CUSTOMERS.length.toLocaleString(), delta: '+214 new', up: true, sub: 'Feb 2025', from: 'from-slate-700 to-slate-900', icon: <Users size={15} /> },
        { l: 'Total AUM', v: fmt(totalAum), delta: '+6.8%', up: true, sub: 'vs Jan 2025', from: 'from-blue-600 to-indigo-700', icon: <Banknote size={15} /> },
        { l: 'Active Customers', v: active.toString(), delta: `${((active / CUSTOMERS.length) * 100).toFixed(1)}%`, up: true, sub: 'of total base', from: 'from-emerald-500 to-teal-600', icon: <UserCheck size={15} /> },
        { l: 'KYC Issues', v: kycIssues.toString(), delta: '-2', up: false, sub: 'Pending/Expired/Rejected', from: 'from-amber-500 to-orange-600', icon: <AlertTriangle size={15} /> },
        { l: 'High-Risk Customers', v: highRisk.toString(), delta: 'Same', up: false, sub: 'RBI EDD applicable', from: 'from-rose-500 to-red-700', icon: <Shield size={15} /> },
        { l: 'Avg Products/Customer', v: '3.8', delta: '+0.2', up: true, sub: 'Cross-sell index', from: 'from-violet-500 to-purple-700', icon: <Star size={15} /> },
    ];

    /* ── Page Guards ── */
    if (showWizard) return <GenerateCustomerReport onClose={() => setShowWizard(false)} />;
    if (selected) return (
        <CustomerDetailView
            customer={selected as CustomerType}
            allCustomers={filtered as CustomerType[]}
            onBack={() => setSelected(null)}
            onSelect={(c) => setSelected(c as Customer)}
        />
    );

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <BarChart2 size={11} />
                        <span className="font-medium text-slate-500">Reports & Analytics</span>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Customer Reports</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                            <Users size={18} />
                        </div>
                        Customer Reports
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        <span className="text-slate-600 dark:text-slate-400 font-semibold">{CUSTOMERS.length} customers</span> ·
                        <span className="text-emerald-600 font-bold"> {active} active</span> ·
                        <span className="text-amber-500 font-bold"> {kycIssues} KYC issues</span> ·
                        <span className="text-rose-600 font-bold"> {highRisk} high-risk</span>
                        <span className="ml-2 text-[10px] bg-blue-50 dark:bg-blue-900/20 text-blue-600 px-2 py-0.5 rounded-full font-semibold">As of 05 Mar 2025</span>
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    {[{ l: 'Export', i: <Download size={13} /> }, { l: 'Refresh', i: <RefreshCw size={13} /> }].map(b => (
                        <motion.button key={b.l} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                            {b.i} {b.l}
                        </motion.button>
                    ))}
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        onClick={() => setShowWizard(true)}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                        <FileText size={13} /> Generate Report
                    </motion.button>
                </div>
            </motion.div>

            {/* KYC Alert */}
            {kycIssues > 0 && (
                <motion.div {...fd(0.04)} className="flex items-center gap-3 px-5 py-3.5 rounded-2xl border border-amber-200 dark:border-amber-900/40 bg-amber-50 dark:bg-amber-900/10">
                    <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse flex-shrink-0" />
                    <AlertTriangle size={14} className="text-amber-600 flex-shrink-0" />
                    <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 flex-1">
                        <span className="font-black">{kycIssues} KYC Compliance Issues:</span> {CUSTOMERS.filter(c => c.kyc === 'Expired').length} expired · {CUSTOMERS.filter(c => c.kyc === 'Pending').length} pending · {CUSTOMERS.filter(c => c.kyc === 'Rejected').length} rejected — RBI KYC Master Directions 2016 compliance required
                    </p>
                    <button className="text-[10px] font-bold px-3 py-1 rounded-lg bg-amber-600 text-white flex-shrink-0">Fix Now</button>
                </motion.div>
            )}

            {/* KPI Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {kpiCards.map((k, i) => (
                    <motion.div key={k.l} {...fd(0.06 + i * 0.04)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.from)}>{k.icon}</div>
                            <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5', k.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600')}>
                                {k.up ? <ArrowUpRight size={8} /> : <ArrowDownRight size={8} />} {k.delta}
                            </span>
                        </div>
                        <p className="text-xl font-black text-slate-800 dark:text-white leading-tight">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400">{k.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* Strip Cards */}
            <div className="grid sm:grid-cols-4 gap-3">
                {[
                    { label: 'HNI AUM', value: '₹2,980 Cr', sub: '6.4% of base → 41% of AUM', border: 'border-l-amber-500', text: 'text-amber-600' },
                    { label: 'Corporate AUM', value: '₹6,240 Cr', sub: '8.6% of base → 56% of AUM', border: 'border-l-violet-500', text: 'text-violet-600' },
                    { label: 'NRI Count', value: '4,820', sub: 'FCNR + NRO + NRE — FEMA applicable', border: 'border-l-sky-500', text: 'text-sky-600' },
                    { label: 'Churn Rate', value: '1.24%', sub: 'Feb 2025 — industry avg 2.1%', border: 'border-l-emerald-500', text: 'text-emerald-600' },
                ].map((s, i) => (
                    <motion.div key={s.label} {...fd(0.14 + i * 0.02)}
                        className={cn('border-l-4 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4', s.border)}>
                        <p className={cn('text-2xl font-black', s.text)}>{s.value}</p>
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{s.label}</p>
                        <p className="text-[11px] text-slate-400">{s.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* Charts Row 1: Growth + Segment Mix */}
            <div className="grid lg:grid-cols-3 gap-4">
                <motion.div {...fd(0.2)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white">Customer Growth — New vs Churned</p>
                            <p className="text-[11px] text-slate-400">Monthly new acquisitions · churn · net growth — Sep–Feb</p>
                        </div>
                        <div className="flex gap-3">
                            {[{ l: 'New', c: '#1d4ed8' }, { l: 'Churned', c: '#ef4444' }, { l: 'Net', c: '#059669' }].map(x => (
                                <div key={x.l} className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ background: x.c }} /><span className="text-[10px] text-slate-400">{x.l}</span></div>
                            ))}
                        </div>
                    </div>
                    <div className="h-[210px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={GROWTH_TREND} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gNew" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#1d4ed8" stopOpacity={0.15} />
                                        <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Area isAnimationActive dataKey="new" name="New" stroke="#1d4ed8" strokeWidth={2.5} fill="url(#gNew)" dot={{ fill: '#1d4ed8', r: 3. }} />
                                <Bar isAnimationActive dataKey="churned" name="Churned" fill="#ef4444" radius={[3, 3, 0, 0]} barSize={16} fillOpacity={0.8} />
                                <Line isAnimationActive dataKey="net" name="Net Growth" stroke="#059669" strokeWidth={2.5} dot={{ fill: '#059669', r: 3 }} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <motion.div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Segment Mix</p>
                    <p className="text-[11px] text-slate-400 mb-3">Customer count share — Total base</p>
                    <div className="h-[120px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive data={SEG_MIX} cx="50%" cy="50%" innerRadius={32} outerRadius={54} paddingAngle={2} dataKey="value">
                                    {SEG_MIX.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [`${v}%`, 'Share']} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-2 space-y-1.5">
                        {SEG_MIX.map(s => (
                            <div key={s.name} className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: s.color }} />
                                <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${s.value * 1.3}%` }} transition={{ duration: 0.9, ease: 'easeOut' }} style={{ background: s.color }} />
                                </div>
                                <span className="text-[10px] text-slate-500 w-12">{s.name}</span>
                                <span className="text-[10px] font-bold w-8 text-right" style={{ color: s.color }}>{s.value}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Charts Row 2: AUM by Segment + Product Dist + KYC Status + Risk */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* AUM by Segment */}
                <motion.div {...fd(0.24)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">AUM by Segment (₹ Cr) — Trend</p>
                    <p className="text-[11px] text-slate-400 mb-4">Retail · HNI · Corporate · MSME · NRI — Sep–Feb</p>
                    <div className="h-[190px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={AUM_TREND} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                <defs>
                                    {[['gC', '#7c3aed'], ['gH', '#f59e0b'], ['gR', '#1d4ed8'], ['gM', '#059669'], ['gN', '#0ea5e9']].map(([id, c]) => (
                                        <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={c} stopOpacity={0.25} />
                                            <stop offset="95%" stopColor={c} stopOpacity={0} />
                                        </linearGradient>
                                    ))}
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Area isAnimationActive dataKey="corp" name="Corporate" stroke="#7c3aed" strokeWidth={2} fill="url(#gC)" dot={false} />
                                <Area isAnimationActive dataKey="hni" name="HNI" stroke="#f59e0b" strokeWidth={2} fill="url(#gH)" dot={false} />
                                <Area isAnimationActive dataKey="retail" name="Retail" stroke="#1d4ed8" strokeWidth={2} fill="url(#gR)" dot={false} />
                                <Area isAnimationActive dataKey="msme" name="MSME" stroke="#059669" strokeWidth={1.5} fill="url(#gM)" dot={false} />
                                <Area isAnimationActive dataKey="nri" name="NRI" stroke="#0ea5e9" strokeWidth={1.5} fill="url(#gN)" dot={false} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex flex-wrap gap-4 mt-2">
                        {[{ l: 'Corporate', c: '#7c3aed' }, { l: 'HNI', c: '#f59e0b' }, { l: 'Retail', c: '#1d4ed8' }, { l: 'MSME', c: '#059669' }, { l: 'NRI', c: '#0ea5e9' }].map(m => (
                            <div key={m.l} className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full" style={{ background: m.c }} /><span className="text-[10px] text-slate-400">{m.l}</span></div>
                        ))}
                    </div>
                </motion.div>

                {/* KYC + Risk */}
                <motion.div {...fd(0.26)} className="space-y-4">
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <p className="text-xs font-bold text-slate-800 dark:text-white mb-0.5">KYC Status</p>
                        <p className="text-[10px] text-slate-400 mb-2">RBI KYC compliance breakdown</p>
                        <div className="flex items-center gap-3">
                            <div className="w-[80px] h-[80px] flex-shrink-0">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie isAnimationActive data={KYC_STATUS} cx="50%" cy="50%" innerRadius={22} outerRadius={38} paddingAngle={2} dataKey="value">
                                            {KYC_STATUS.map((e, i) => <Cell key={i} fill={e.color} />)}
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="space-y-1.5 flex-1">
                                {KYC_STATUS.map(s => (
                                    <div key={s.name} className="flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: s.color }} />
                                        <span className="text-[10px] text-slate-500 flex-1">{s.name}</span>
                                        <span className="text-[10px] font-bold" style={{ color: s.color }}>{s.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <p className="text-xs font-bold text-slate-800 dark:text-white mb-3">Risk Profile — 4 Weeks</p>
                        <div className="h-[100px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={RISK_TREND} margin={{ top: 2, right: 5, left: -25, bottom: 0 }} barGap={2}>
                                    <XAxis dataKey="w" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <Tooltip content={<ChartTip />} />
                                    <Bar isAnimationActive dataKey="low" name="Low" fill="#059669" stackId="a" radius={[0, 0, 0, 0]} barSize={14} />
                                    <Bar isAnimationActive dataKey="medium" name="Medium" fill="#f59e0b" stackId="a" barSize={14} />
                                    <Bar isAnimationActive dataKey="high" name="High Risk" fill="#ef4444" stackId="a" radius={[3, 3, 0, 0]} barSize={14} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="flex gap-3 mt-2">
                            {[{ l: 'Low', c: '#059669' }, { l: 'Medium', c: '#f59e0b' }, { l: 'High', c: '#ef4444' }].map(m => (
                                <div key={m.l} className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full" style={{ background: m.c }} /><span className="text-[9px] text-slate-400">{m.l}</span></div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Product Distribution */}
            <motion.div {...fd(0.28)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Product Holdings Distribution</p>
                <p className="text-[11px] text-slate-400 mb-4">Customer count per product category</p>
                <div className="h-[180px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={PRODUCT_DIST} margin={{ top: 5, right: 5, left: -18, bottom: 0 }} barGap={4}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                            <XAxis dataKey="prod" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}K`} />
                            <Tooltip content={<ChartTip />} />
                            <Bar isAnimationActive dataKey="cnt" name="Customers" radius={[4, 4, 0, 0]} barSize={30}>
                                {PRODUCT_DIST.map((_, i) => <Cell key={i} fill={['#1d4ed8', '#059669', '#7c3aed', '#f59e0b', '#0ea5e9', '#ef4444'][i]} />)}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>

            {/* High-Risk/KYC Issues Panel */}
            <motion.div {...fd(0.3)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-amber-100 dark:border-amber-900/30 shadow-sm p-5">
                <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle size={15} className="text-amber-600" />
                    <p className="text-sm font-bold text-slate-800 dark:text-white">KYC & High-Risk Attention List</p>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-600">{CUSTOMERS.filter(c => c.kyc !== 'Verified' || c.risk === 'High').length} flagged</span>
                </div>
                <div className="space-y-2.5">
                    {CUSTOMERS.filter(c => c.kyc !== 'Verified' || c.risk === 'High').map(c => (
                        <motion.div key={c.id} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-3 p-4 rounded-xl border border-amber-100 dark:border-amber-900/30 bg-amber-50/40 dark:bg-amber-900/10">
                            <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-black flex-shrink-0', SEG_CFG[c.segment].dot, 'bg-gradient-to-br from-slate-600 to-slate-800')}>
                                {c.name[0]}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <p className="text-xs font-bold text-slate-800 dark:text-white">{c.name}</p>
                                    <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded-full', SEG_CFG[c.segment].bg, SEG_CFG[c.segment].text)}>{c.segment}</span>
                                    <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded-full', KYC_CFG[c.kyc].badge)}>KYC: {c.kyc}</span>
                                    <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded-full', RISK_CFG[c.risk])}>{c.risk} Risk</span>
                                </div>
                                <p className="text-[10px] text-slate-400 mt-0.5 font-mono">{c.cif} · {c.city} · RM: {c.rm}</p>
                            </div>
                            <span className="text-[10px] font-black text-slate-700 dark:text-slate-300 flex-shrink-0">{fmt(c.aum)}</span>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Customer Register */}
            <motion.div {...fd(0.34)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <Users size={16} className="text-blue-600 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Customer Register</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 font-bold">{filtered.length} customers</span>
                    </div>
                    <div className="relative">
                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                            placeholder="Name / CIF / City..."
                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 w-44" />
                    </div>
                    {[
                        { val: segFilter, set: (v: any) => { setSegFilter(v); setPage(1); }, opts: ['All', 'Retail', 'HNI', 'Corporate', 'MSME', 'NRI'], ph: 'Segment' },
                        { val: stFilter, set: (v: any) => { setStFilter(v); setPage(1); }, opts: ['All', 'Active', 'Dormant', 'Blocked', 'Closed'], ph: 'Status' },
                        { val: kycFilter, set: (v: any) => { setKycFilter(v); setPage(1); }, opts: ['All', 'Verified', 'Pending', 'Expired', 'Rejected'], ph: 'KYC' },
                    ].map(f => (
                        <select key={f.ph} value={f.val} onChange={e => f.set(e.target.value)}
                            className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                            {f.opts.map(o => <option key={o}>{o}</option>)}
                        </select>
                    ))}
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1040px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['CIF', 'Customer Name', 'Segment', 'KYC', 'Status', 'AUM', 'Products', 'City', 'Since', 'Relationship Manager', 'Risk'].map(h => (
                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {paginated.map((c, i) => {
                                    const seg = SEG_CFG[c.segment];
                                    const kyc = KYC_CFG[c.kyc];
                                    const st = ST_CFG[c.status];
                                    return (
                                        <motion.tr key={c.id}
                                            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.04, duration: 0.2 }}
                                            onClick={() => setSelected(c)}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 cursor-pointer hover:bg-blue-50/20 dark:hover:bg-blue-900/5 transition-colors group">
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', st.dot)} />
                                                    <span className="text-[10px] font-mono text-slate-500">{c.cif}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 group-hover:text-blue-600 transition-colors">{c.name}</p>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', seg.bg, seg.text)}>{c.segment}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', kyc.badge)}>{c.kyc}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', st.badge)}>
                                                    <div className={cn('w-1 h-1 rounded-full', st.dot)} /> {c.status}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2 whitespace-nowrap">
                                                <span className="text-[11px] font-black text-slate-800 dark:text-white">{fmt(c.aum)}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">{c.products}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[10px] text-slate-500">{c.city}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[10px] text-slate-400">{c.since}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[10px] text-slate-500">{c.rm}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-4">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', RISK_CFG[c.risk])}>{c.risk}</span>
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
                        <Users size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                        <p className="text-sm font-semibold text-slate-400">No customers match your filters</p>
                    </div>
                )}

                {totalPages > 1 && (
                    <div className="p-4 border-t border-slate-100 dark:border-neutral-800 flex items-center gap-2 justify-center">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">← Prev</button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                            <button key={p} onClick={() => setPage(p)}
                                className={cn('w-7 h-7 text-xs rounded-lg font-semibold transition-all', p === page ? 'text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}
                                style={p === page ? { background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' } : {}}>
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
