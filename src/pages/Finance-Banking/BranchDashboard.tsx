import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    MapPin, Users, TrendingUp, TrendingDown, Wifi, WifiOff,
    AlertTriangle, CheckCircle2, Clock, Star, DollarSign,
    BarChart3, Activity, ChevronUp, ChevronDown, MoreHorizontal,
    Download, RefreshCw, Building2, CreditCard, Landmark,
    ArrowUpRight, ArrowDownRight, Zap, Search, Filter,
    CircleDot, ShieldAlert, Banknote, UserCheck
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    RadialBarChart, RadialBar, Cell, ComposedChart, Legend
} from 'recharts';

// ─── Mock Data ─────────────────────────────────────────────────────────────
const branches = [
    { id: 'BR-001', name: 'Head Office – Main Branch', city: 'Mumbai', region: 'West', manager: 'Amit Shah', staff: 84, customers: 24800, deposits: 482, loans: 312, revenue: 9.8, target: 9.2, growth: 14.2, npa: 1.2, atmCount: 6, atmOnline: 6, rating: 4.9, status: 'excellent' },
    { id: 'BR-002', name: 'Connaught Place Branch', city: 'New Delhi', region: 'North', manager: 'Priya Nair', staff: 62, customers: 19400, deposits: 364, loans: 241, revenue: 7.4, target: 7.0, growth: 11.8, npa: 1.4, atmCount: 4, atmOnline: 4, rating: 4.7, status: 'excellent' },
    { id: 'BR-003', name: 'Koramangala Branch', city: 'Bengaluru', region: 'South', manager: 'Rajan Pillai', staff: 58, customers: 17200, deposits: 298, loans: 196, revenue: 6.2, target: 6.5, growth: 9.3, npa: 1.9, atmCount: 4, atmOnline: 3, rating: 4.3, status: 'good' },
    { id: 'BR-004', name: 'Salt Lake Branch', city: 'Kolkata', region: 'East', manager: 'Debashis Roy', staff: 51, customers: 14100, deposits: 241, loans: 158, revenue: 5.1, target: 5.8, growth: 7.1, npa: 2.3, atmCount: 3, atmOnline: 2, rating: 3.9, status: 'needs-attention' },
    { id: 'BR-005', name: 'Banjara Hills Branch', city: 'Hyderabad', region: 'South', manager: 'Sunita Rao', staff: 47, customers: 13600, deposits: 218, loans: 138, revenue: 4.8, target: 4.5, growth: 12.4, npa: 1.6, atmCount: 3, atmOnline: 3, rating: 4.6, status: 'excellent' },
    { id: 'BR-006', name: 'SG Highway Branch', city: 'Ahmedabad', region: 'West', manager: 'Viral Mehta', staff: 44, customers: 12200, deposits: 196, loans: 124, revenue: 4.2, target: 4.4, growth: 8.9, npa: 1.8, atmCount: 3, atmOnline: 3, rating: 4.2, status: 'good' },
    { id: 'BR-007', name: 'Alwarpet Branch', city: 'Chennai', region: 'South', manager: 'Karthik Iyer', staff: 41, customers: 11800, deposits: 184, loans: 119, revenue: 3.9, target: 4.1, growth: 6.4, npa: 2.1, atmCount: 2, atmOnline: 1, rating: 3.7, status: 'needs-attention' },
    { id: 'BR-008', name: 'Airport Road Branch', city: 'Pune', region: 'West', manager: 'Sanjay Desai', staff: 38, customers: 10400, deposits: 162, loans: 104, revenue: 3.5, target: 3.3, growth: 15.6, npa: 1.1, atmCount: 2, atmOnline: 2, rating: 4.8, status: 'excellent' },
];

const footfallData = [
    { hour: '8AM', mon: 120, tue: 98, wed: 145, thu: 132, fri: 188, sat: 210, sun: 64 },
    { hour: '10AM', mon: 280, tue: 312, wed: 296, thu: 325, fri: 410, sat: 380, sun: 142 },
    { hour: '12PM', mon: 390, tue: 420, wed: 380, thu: 445, fri: 520, sat: 490, sun: 220 },
    { hour: '2PM', mon: 310, tue: 298, wed: 340, thu: 368, fri: 445, sat: 412, sun: 180 },
    { hour: '4PM', mon: 420, tue: 460, wed: 398, thu: 480, fri: 560, sat: 510, sun: 240 },
    { hour: '6PM', mon: 380, tue: 410, wed: 360, thu: 395, fri: 490, sat: 470, sun: 196 },
];

const branchRevenueMonthly = [
    { month: 'Aug', hq: 8.2, delhi: 6.4, blr: 5.6, kol: 4.8 },
    { month: 'Sep', hq: 8.6, delhi: 6.7, blr: 5.8, kol: 4.6 },
    { month: 'Oct', hq: 9.1, delhi: 7.0, blr: 5.9, kol: 4.9 },
    { month: 'Nov', hq: 9.4, delhi: 7.2, blr: 6.0, kol: 5.0 },
    { month: 'Dec', hq: 9.6, delhi: 7.3, blr: 6.1, kol: 5.0 },
    { month: 'Jan', hq: 9.8, delhi: 7.4, blr: 6.2, kol: 5.1 },
];

const atmStatusData = [
    { id: 'ATM-HQ-01', branch: 'Head Office', location: 'Main Lobby', cash: 88, status: 'online', lastDispense: '2 min ago', transactions: 148 },
    { id: 'ATM-HQ-02', branch: 'Head Office', location: 'Parking Lot', cash: 62, status: 'online', lastDispense: '5 min ago', transactions: 96 },
    { id: 'ATM-HQ-03', branch: 'Head Office', location: 'Annex Bldg', cash: 19, status: 'low-cash', lastDispense: '1 min ago', transactions: 212 },
    { id: 'ATM-DEL-01', branch: 'Delhi CP', location: 'Entrance', cash: 75, status: 'online', lastDispense: '3 min ago', transactions: 124 },
    { id: 'ATM-DEL-02', branch: 'Delhi CP', location: 'Metro Exit', cash: 0, status: 'offline', lastDispense: '2 hr ago', transactions: 0 },
    { id: 'ATM-BLR-01', branch: 'Koramangala', location: 'Branch Door', cash: 48, status: 'online', lastDispense: '8 min ago', transactions: 88 },
    { id: 'ATM-BLR-02', branch: 'Koramangala', location: 'Mall Kiosk', cash: 0, status: 'maintenance', lastDispense: '6 hr ago', transactions: 0 },
    { id: 'ATM-KOL-01', branch: 'Salt Lake', location: 'Front Counter', cash: 34, status: 'online', lastDispense: '11 min ago', transactions: 72 },
    { id: 'ATM-KOL-02', branch: 'Salt Lake', location: 'Street Kiosk', cash: 0, status: 'offline', lastDispense: '4 hr ago', transactions: 0 },
    { id: 'ATM-HYD-01', branch: 'Hyderabad', location: 'Main Hall', cash: 92, status: 'online', lastDispense: '4 min ago', transactions: 104 },
    { id: 'ATM-PUN-01', branch: 'Pune Airport', location: 'Terminal 1', cash: 81, status: 'online', lastDispense: '7 min ago', transactions: 136 },
    { id: 'ATM-CHN-01', branch: 'Chennai', location: 'Ground Floor', cash: 0, status: 'maintenance', lastDispense: '3 hr ago', transactions: 0 },
];

const liveActivity = [
    { type: 'transaction', branch: 'Head Office', message: 'NEFT ₹2.4L credited — Rajiv Enterprises', time: 'just now', icon: 'txn' },
    { type: 'alert', branch: 'Salt Lake', message: 'ATM-KOL-02 went offline', time: '2 min ago', icon: 'alert' },
    { type: 'kyc', branch: 'Koramangala', message: 'KYC approved — Meera Krishnamurthy', time: '4 min ago', icon: 'kyc' },
    { type: 'loan', branch: 'Delhi CP', message: 'Home loan ₹45L sanctioned', time: '7 min ago', icon: 'loan' },
    { type: 'transaction', branch: 'Hyderabad', message: 'Cash deposit ₹85,000 — counter 3', time: '9 min ago', icon: 'txn' },
    { type: 'alert', branch: 'Chennai', message: 'ATM-CHN-01 under maintenance', time: '11 min ago', icon: 'alert' },
    { type: 'kyc', branch: 'Pune Airport', message: 'New account opened — Siddharth Kulkarni', time: '14 min ago', icon: 'kyc' },
    { type: 'loan', branch: 'Head Office', message: 'Personal loan ₹8.5L disbursed', time: '18 min ago', icon: 'loan' },
];

const regionSummary = [
    { region: 'North', branches: 2, revenue: 11.2, deposits: 580, customers: 32400, color: '#6366f1', pct: 21 },
    { region: 'South', branches: 3, revenue: 14.9, deposits: 700, customers: 42600, color: '#10b981', pct: 28 },
    { region: 'East', branches: 1, revenue: 5.1, deposits: 241, customers: 14100, color: '#f59e0b', pct: 9 },
    { region: 'West', branches: 3, revenue: 17.5, deposits: 840, customers: 47400, color: '#3b82f6', pct: 33 },
    { region: 'Central', branches: 1, revenue: 4.2, deposits: 196, customers: 12200, color: '#ec4899', pct: 9 },
];

// ─── Helpers ────────────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] as any },
});

function Card({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
    return (
        <div {...fadeUp(delay)} className={cn(
            'bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm shadow-slate-200/50 dark:shadow-none transition-shadow duration-300 hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-neutral-900/50',
            className
        )}>
            {children}
        </div>
    );
}

function SectionHeader({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
    return (
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
            <div>
                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">{title}</h3>
                {sub && <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{sub}</p>}
            </div>
            {action ?? (
                <button className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-400 transition-colors">
                    <MoreHorizontal size={16} />
                </button>
            )}
        </div>
    );
}

const ChartTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl shadow-xl px-4 py-3 text-xs">
            <p className="font-semibold text-slate-800 dark:text-white mb-2">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex items-center gap-2 py-0.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                    <span className="text-slate-500 dark:text-slate-400 capitalize">{p.name}:</span>
                    <span className="font-semibold text-slate-800 dark:text-white">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

const atmStatusMeta: Record<string, { color: string; bg: string; darkBg: string; label: string; Icon: any }> = {
    online: { color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50', darkBg: 'dark:bg-emerald-900/20', label: 'Online', Icon: Wifi },
    offline: { color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50', darkBg: 'dark:bg-red-900/20', label: 'Offline', Icon: WifiOff },
    maintenance: { color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50', darkBg: 'dark:bg-amber-900/20', label: 'Maintenance', Icon: AlertTriangle },
    'low-cash': { color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50', darkBg: 'dark:bg-orange-900/20', label: 'Low Cash', Icon: AlertTriangle },
};

// ─── Main Component ──────────────────────────────────────────────────────────
export default function BranchDashboard() {
    const [selectedRegion, setSelectedRegion] = useState<string>('All');
    const [sortField, setSortField] = useState<'revenue' | 'customers' | 'growth' | 'npa'>('revenue');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [branchSearch, setBranchSearch] = useState('');

    const handleSort = (field: typeof sortField) => {
        if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortField(field); setSortDir('desc'); }
    };

    const filteredBranches = branches
        .filter(b => (selectedRegion === 'All' || b.region === selectedRegion) && b.name.toLowerCase().includes(branchSearch.toLowerCase()))
        .sort((a, b) => sortDir === 'desc' ? b[sortField] - a[sortField] : a[sortField] - b[sortField]);

    const totalAtms = atmStatusData.length;
    const onlineAtms = atmStatusData.filter(a => a.status === 'online').length;
    const lowCashAtms = atmStatusData.filter(a => a.status === 'low-cash').length;
    const offlineAtms = atmStatusData.filter(a => a.status === 'offline' || a.status === 'maintenance').length;

    const summaryKPIs = [
        { label: 'Total Branches', value: '8', sub: 'Across 5 regions', icon: <Building2 size={18} />, color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
        { label: 'Total Customers', value: '1.24L', sub: '+5.7% this quarter', icon: <Users size={18} />, color: 'text-sky-600 dark:text-sky-400', bg: 'bg-sky-50 dark:bg-sky-900/20' },
        { label: 'Branch Revenue', value: '₹52.9Cr', sub: '+12.4% vs last month', icon: <DollarSign size={18} />, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
        { label: 'Avg. Target Hit', value: '94.2%', sub: '6 of 8 branches on target', icon: <TrendingUp size={18} />, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20' },
        { label: 'ATMs Online', value: `${onlineAtms}/${totalAtms}`, sub: `${lowCashAtms} low cash`, icon: <CreditCard size={18} />, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-900/20' },
        { label: 'Staff Strength', value: '425', sub: '18 vacancies open', icon: <UserCheck size={18} />, color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-900/20' },
        { label: 'Avg. NPA Ratio', value: '1.68%', sub: '↓ improving trend', icon: <ShieldAlert size={18} />, color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-900/20' },
        { label: 'Loans Disbursed', value: '₹13.9Cr', sub: 'Today across all branches', icon: <Banknote size={18} />, color: 'text-teal-600 dark:text-teal-400', bg: 'bg-teal-50 dark:bg-teal-900/20' },
    ];

    const statusColors: Record<string, string> = {
        excellent: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
        good: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400',
        'needs-attention': 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
    };

    const activityIcon = (icon: string) => {
        const base = 'w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0';
        if (icon === 'txn') return <div className={`${base} bg-indigo-50 dark:bg-indigo-900/20`}><ArrowUpRight size={14} className="text-indigo-600 dark:text-indigo-400" /></div>;
        if (icon === 'alert') return <div className={`${base} bg-red-50 dark:bg-red-900/20`}><AlertTriangle size={14} className="text-red-600 dark:text-red-400" /></div>;
        if (icon === 'kyc') return <div className={`${base} bg-emerald-50 dark:bg-emerald-900/20`}><CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400" /></div>;
        if (icon === 'loan') return <div className={`${base} bg-amber-50 dark:bg-amber-900/20`}><Landmark size={14} className="text-amber-600 dark:text-amber-400" /></div>;
        return <div className={`${base} bg-slate-100 dark:bg-neutral-800`}><CircleDot size={14} className="text-slate-500" /></div>;
    };

    return (
        <div className="space-y-6 pb-8">

            {/* ── Page Header ──────────────────────────────────────────────────────── */}
            <div {...fadeUp(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                            <Zap size={11} />OPERATIONS CENTER
                        </span>
                        <span className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1"><Clock size={11} />Live · refreshed just now</span>
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Branch Dashboard</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Network performance across all 8 branches & 12 ATMs</p>
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                    {/* Region Filter */}
                    <div className="flex items-center bg-slate-100 dark:bg-neutral-800 rounded-xl p-0.5 gap-0.5">
                        {['All', 'North', 'South', 'East', 'West'].map(r => (
                            <button key={r} onClick={() => setSelectedRegion(r)}
                                className={cn('px-3 py-1.5 text-xs font-medium rounded-lg transition-all',
                                    selectedRegion === r ? 'bg-white dark:bg-neutral-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 dark:text-slate-400'
                                )}>
                                {r}
                            </button>
                        ))}
                    </div>
                    <button className="p-2 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-500 hover:text-indigo-600 transition-colors shadow-sm">
                        <RefreshCw size={15} />
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200 dark:shadow-none">
                        <Download size={15} />
                        <span className="hidden sm:inline">Export</span>
                    </button>
                </div>
            </div>

            {/* ── 8 KPI Cards ──────────────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3">
                {summaryKPIs.map((kpi, i) => (
                    <div key={kpi.label} {...fadeUp(0.04 * i)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 p-4 shadow-sm shadow-slate-200/50 dark:shadow-none hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-neutral-900/50 transition-all duration-300">
                        <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center mb-3', kpi.bg)}>
                            <span className={kpi.color}>{kpi.icon}</span>
                        </div>
                        <p className="text-lg font-bold text-slate-900 dark:text-white">{kpi.value}</p>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 leading-tight">{kpi.label}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{kpi.sub}</p>
                    </div>
                ))}
            </div>

            {/* ── Row: Revenue Trend + Region Breakdown ────────────────────────────── */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Top-4 Branch Revenue Trend */}
                <Card className="xl:col-span-2" delay={0.1}>
                    <SectionHeader title="Top Branch Revenue Trends" sub="Monthly comparison — top 4 branches (₹Cr)" />
                    <div className="px-3 pb-5 h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={branchRevenueMonthly} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                                <defs>
                                    {[
                                        { id: 'hq', color: '#6366f1' },
                                        { id: 'del', color: '#10b981' },
                                        { id: 'blr', color: '#f59e0b' },
                                        { id: 'kol', color: '#3b82f6' },
                                    ].map(g => (
                                        <linearGradient key={g.id} id={`grad-${g.id}`} x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor={g.color} stopOpacity={0.18} />
                                            <stop offset="100%" stopColor={g.color} stopOpacity={0} />
                                        </linearGradient>
                                    ))}
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}Cr`} />
                                <Tooltip content={<ChartTooltip />} />
                                <Area isAnimationActive={false} type="monotone" dataKey="hq" name="Head Office" stroke="#6366f1" strokeWidth={2.5} fill="url(#grad-hq)" />
                                <Area isAnimationActive={false} type="monotone" dataKey="del" name="Delhi CP" stroke="#10b981" strokeWidth={2.5} fill="url(#grad-del)" />
                                <Area isAnimationActive={false} type="monotone" dataKey="blr" name="Bengaluru" stroke="#f59e0b" strokeWidth={2.5} fill="url(#grad-blr)" />
                                <Area isAnimationActive={false} type="monotone" dataKey="kol" name="Kolkata" stroke="#3b82f6" strokeWidth={2.5} fill="url(#grad-kol)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 px-5 pb-4">
                        {[
                            { label: 'Head Office', color: '#6366f1' },
                            { label: 'Delhi CP', color: '#10b981' },
                            { label: 'Bengaluru', color: '#f59e0b' },
                            { label: 'Kolkata', color: '#3b82f6' },
                        ].map(l => (
                            <div key={l.label} className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
                                {l.label}
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Region Summary */}
                <Card delay={0.15}>
                    <SectionHeader title="Regional Summary" sub="Network spread by region" />
                    <div className="px-5 pb-5 space-y-3">
                        {regionSummary.map((r, i) => (
                            <div key={r.region}
                                className="flex items-center gap-3 p-3 rounded-xl bg-slate-50/60 dark:bg-neutral-800/30 border border-slate-100 dark:border-neutral-800 hover:bg-slate-100/60 dark:hover:bg-neutral-800/60 transition-colors cursor-pointer">
                                <div className="w-2.5 h-full min-h-[40px] rounded-full flex-shrink-0" style={{ backgroundColor: r.color, opacity: 0.7 }} />
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-xs font-semibold text-slate-800 dark:text-white">{r.region}</span>
                                        <span className="text-[10px] text-slate-400">{r.branches} branches</span>
                                    </div>
                                    <div className="h-1.5 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                                        <div className="h-full rounded-full" style={{ backgroundColor: r.color }}
                                        />
                                    </div>
                                    <div className="flex justify-between mt-1">
                                        <span className="text-[10px] text-slate-400">₹{r.revenue}Cr revenue</span>
                                        <span className="text-[10px] font-semibold" style={{ color: r.color }}>{r.pct}%</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* ── Row: Footfall + ATM Status ──────────────────────────────────────── */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                {/* Daily Footfall */}
                <Card delay={0.2}>
                    <SectionHeader title="Daily Branch Footfall" sub="Customer visits by hour (this week)" />
                    <div className="px-3 pb-5 h-[280px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={footfallData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="hour" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTooltip />} />
                                <Bar isAnimationActive={false} dataKey="mon" name="Mon" fill="#818cf8" radius={[3, 3, 0, 0]} barSize={12} />
                                <Bar isAnimationActive={false} dataKey="fri" name="Fri" fill="#6366f1" radius={[3, 3, 0, 0]} barSize={12} />
                                <Bar isAnimationActive={false} dataKey="sat" name="Sat" fill="#4338ca" radius={[3, 3, 0, 0]} barSize={12} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex items-center gap-4 px-5 pb-4">
                        {[{ color: '#818cf8', l: 'Mon' }, { color: '#6366f1', l: 'Fri' }, { color: '#4338ca', l: 'Sat' }].map(l => (
                            <div key={l.l} className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }} />
                                {l.l}
                            </div>
                        ))}
                        <span className="ml-auto text-xs text-slate-400 dark:text-slate-500">Peak: 4PM–6PM</span>
                    </div>
                </Card>

                {/* ATM Status Grid */}
                <Card delay={0.25}>
                    <div className="flex items-center justify-between px-5 pt-5 pb-3">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">ATM Network Status</h3>
                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Live status of all 12 ATMs</p>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-medium">
                            <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />{onlineAtms} Online
                            </span>
                            <span className="flex items-center gap-1 text-red-500 dark:text-red-400">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-500" />{offlineAtms} Issue
                            </span>
                        </div>
                    </div>
                    <div className="px-5 pb-5 grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[300px] overflow-y-auto [&::-webkit-scrollbar]:hidden">
                        {atmStatusData.map((atm, i) => {
                            const meta = atmStatusMeta[atm.status];
                            const Icon = meta.Icon;
                            return (
                                <div key={atm.id}
                                    className={cn('flex items-center gap-3 p-3 rounded-xl border transition-colors',
                                        atm.status === 'online' && 'bg-emerald-50/40 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-900/30',
                                        atm.status === 'offline' && 'bg-red-50/40 dark:bg-red-900/10 border-red-100 dark:border-red-900/30',
                                        atm.status === 'maintenance' && 'bg-amber-50/40 dark:bg-amber-900/10 border-amber-100 dark:border-amber-900/30',
                                        atm.status === 'low-cash' && 'bg-orange-50/40 dark:bg-orange-900/10 border-orange-100 dark:border-orange-900/30',
                                    )}>
                                    <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0', meta.bg, meta.darkBg)}>
                                        <Icon size={14} className={meta.color} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 truncate">{atm.id}</p>
                                        <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate">{atm.location}</p>
                                    </div>
                                    <div className="text-right flex-shrink-0">
                                        <p className={cn('text-[10px] font-bold', meta.color)}>{meta.label}</p>
                                        {atm.status === 'online' || atm.status === 'low-cash' ? (
                                            <div className="flex items-center gap-0.5 mt-0.5">
                                                <div className="h-1 w-10 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                                                    <div className={cn('h-full rounded-full', atm.cash > 40 ? 'bg-emerald-500' : 'bg-orange-500')}
                                                        style={{ width: `${atm.cash}%` }} />
                                                </div>
                                                <span className="text-[9px] text-slate-400">{atm.cash}%</span>
                                            </div>
                                        ) : (
                                            <p className="text-[9px] text-slate-400">{atm.lastDispense}</p>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </Card>
            </div>

            {/* ── Row: Branch Leaderboard + Live Activity ─────────────────────────── */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Branch Leaderboard Table (2/3) */}
                <Card className="xl:col-span-2" delay={0.3}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between px-5 pt-5 pb-3 gap-3">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Branch Leaderboard</h3>
                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Performance ranking across all branches</p>
                        </div>
                        <div className="relative">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={branchSearch} onChange={e => setBranchSearch(e.target.value)}
                                placeholder="Search branch..."
                                className="text-xs pl-8 pr-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-400 w-40" />
                        </div>
                    </div>
                    <div className="overflow-x-auto px-5 pb-5">
                        <table className="w-full text-left min-w-[600px]">
                            <thead>
                                <tr className="border-b border-slate-100 dark:border-neutral-800">
                                    <th className="text-xs font-medium text-slate-400 dark:text-slate-500 pb-3 pr-4">#</th>
                                    <th className="text-xs font-medium text-slate-400 dark:text-slate-500 pb-3 pr-4">Branch</th>
                                    {([['revenue', 'Revenue'], ['customers', 'Customers'], ['growth', 'Growth'], ['npa', 'NPA']] as [typeof sortField, string][]).map(([f, l]) => (
                                        <th key={f} className="text-xs font-medium text-slate-400 dark:text-slate-500 pb-3 pr-4 cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 transition-colors" onClick={() => handleSort(f)}>
                                            <span className="flex items-center gap-1">{l}{sortField === f ? (sortDir === 'desc' ? <ChevronDown size={11} /> : <ChevronUp size={11} />) : null}</span>
                                        </th>
                                    ))}
                                    <th className="text-xs font-medium text-slate-400 dark:text-slate-500 pb-3">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredBranches.map((b, i) => (
                                    <tr key={b.id}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors group">
                                        <td className="py-3 pr-4">
                                            <span className={cn('text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center',
                                                i === 0 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                                                    i === 1 ? 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300' :
                                                        i === 2 ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                                                            'text-slate-400 bg-slate-100 dark:bg-neutral-800'
                                            )}>{i + 1}</span>
                                        </td>
                                        <td className="py-3 pr-4">
                                            <div>
                                                <p className="text-xs font-semibold text-slate-800 dark:text-white truncate max-w-[140px]">{b.name}</p>
                                                <p className="text-[10px] text-slate-400 flex items-center gap-1"><MapPin size={9} />{b.city} · {b.manager}</p>
                                            </div>
                                        </td>
                                        <td className="py-3 pr-4">
                                            <div>
                                                <p className="text-xs font-semibold text-slate-800 dark:text-white">₹{b.revenue}Cr</p>
                                                <p className="text-[10px] text-slate-400">tgt ₹{b.target}Cr</p>
                                            </div>
                                        </td>
                                        <td className="py-3 pr-4 text-xs text-slate-600 dark:text-slate-400">{b.customers.toLocaleString()}</td>
                                        <td className="py-3 pr-4">
                                            <span className={cn('text-xs font-semibold flex items-center gap-0.5',
                                                b.growth > 12 ? 'text-emerald-600 dark:text-emerald-400' : b.growth > 8 ? 'text-sky-600 dark:text-sky-400' : 'text-amber-600 dark:text-amber-400'
                                            )}>
                                                <TrendingUp size={11} />+{b.growth}%
                                            </span>
                                        </td>
                                        <td className="py-3 pr-4 text-xs">
                                            <span className={cn('font-semibold', b.npa > 2 ? 'text-red-600 dark:text-red-400' : b.npa > 1.5 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400')}>
                                                {b.npa}%
                                            </span>
                                        </td>
                                        <td className="py-3">
                                            <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize', statusColors[b.status])}>
                                                {b.status.replace('-', ' ')}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>

                {/* Live Activity Feed (1/3) */}
                <Card delay={0.35}>
                    <div className="flex items-center justify-between px-5 pt-5 pb-3">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Live Branch Activity</h3>
                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Real-time network events</p>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">Live</span>
                        </div>
                    </div>
                    <div className="px-5 pb-5 space-y-2 max-h-[480px] overflow-y-auto [&::-webkit-scrollbar]:hidden">
                        {liveActivity.map((act, i) => (
                            <div key={i}
                                className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/60 dark:bg-neutral-800/30 border border-slate-100 dark:border-neutral-800 hover:bg-slate-100/60 dark:hover:bg-neutral-800/60 transition-colors cursor-pointer">
                                {activityIcon(act.icon)}
                                <div className="flex-1 min-w-0">
                                    <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 leading-snug">{act.message}</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-[10px] text-indigo-500 dark:text-indigo-400 font-medium">{act.branch}</span>
                                        <span className="text-[10px] text-slate-400">{act.time}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

        </div>
    );
}
