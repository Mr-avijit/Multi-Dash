import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Users, UserPlus, UserCheck, UserX, TrendingUp, TrendingDown,
    Search, Filter, Download, MoreHorizontal, ChevronUp, ChevronDown,
    ArrowUpRight, ArrowDownRight, Star, MapPin, Phone, Mail,
    CreditCard, Wallet, Eye, Edit2, Shield, BadgeCheck,
    AlertCircle, Clock, Calendar, BarChart3, SlidersHorizontal, RefreshCw
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line,
    PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import CustomerDetail from './CustomerDetail';
import OnboardCustomer from './OnboardCustomer';

// ─── Mock Data ────────────────────────────────────────────────────────────────
const acquisitionData = [
    { month: 'Jan', new: 4200, churned: 820, net: 3380 },
    { month: 'Feb', new: 4850, churned: 740, net: 4110 },
    { month: 'Mar', new: 5100, churned: 890, net: 4210 },
    { month: 'Apr', new: 4700, churned: 680, net: 4020 },
    { month: 'May', new: 5400, churned: 720, net: 4680 },
    { month: 'Jun', new: 6200, churned: 810, net: 5390 },
    { month: 'Jul', new: 5800, churned: 760, net: 5040 },
    { month: 'Aug', new: 6500, churned: 840, net: 5660 },
    { month: 'Sep', new: 6100, churned: 780, net: 5320 },
    { month: 'Oct', new: 7000, churned: 900, net: 6100 },
    { month: 'Nov', new: 6800, churned: 860, net: 5940 },
    { month: 'Dec', new: 7400, churned: 920, net: 6480 },
];

const segmentData = [
    { name: 'Retail', value: 58, color: '#6366f1' },
    { name: 'HNI', value: 14, color: '#8b5cf6' },
    { name: 'Corporate', value: 12, color: '#10b981' },
    { name: 'SME', value: 10, color: '#f59e0b' },
    { name: 'NRI', value: 6, color: '#3b82f6' },
];

const ageData = [
    { range: '18–24', count: 148 },
    { range: '25–34', count: 382 },
    { range: '35–44', count: 310 },
    { range: '45–54', count: 218 },
    { range: '55–64', count: 124 },
    { range: '65+', count: 58 },
];

const ltv12m = [
    { month: 'Jan', avg: 12400 }, { month: 'Feb', avg: 12800 },
    { month: 'Mar', avg: 13100 }, { month: 'Apr', avg: 12700 },
    { month: 'May', avg: 13500 }, { month: 'Jun', avg: 14200 },
    { month: 'Jul', avg: 13800 }, { month: 'Aug', avg: 14700 },
    { month: 'Sep', avg: 14400 }, { month: 'Oct', avg: 15300 },
    { month: 'Nov', avg: 15100 }, { month: 'Dec', avg: 16100 },
];

const customers = [
    { id: 'CX-10821', name: 'Arjun Mehra', type: 'Individual', segment: 'HNI', city: 'Mumbai', accounts: 4, balance: 24800000, loans: 2, cards: 3, kycStatus: 'verified', risk: 'low', joinDate: '2018-03-12', ltv: 48200, status: 'active', manager: 'Priya N.' },
    { id: 'CX-10822', name: 'Sunita Reddy', type: 'Individual', segment: 'Retail', city: 'Hyderabad', accounts: 1, balance: 180000, loans: 1, cards: 1, kycStatus: 'verified', risk: 'low', joinDate: '2021-07-19', ltv: 6400, status: 'active', manager: 'Kiran M.' },
    { id: 'CX-10823', name: 'Global Trade Ltd', type: 'Corporate', segment: 'Corporate', city: 'Delhi', accounts: 6, balance: 82000000, loans: 3, cards: 8, kycStatus: 'verified', risk: 'medium', joinDate: '2015-01-08', ltv: 184000, status: 'active', manager: 'Amit S.' },
    { id: 'CX-10824', name: 'Kavita Sharma', type: 'Individual', segment: 'Retail', city: 'Pune', accounts: 2, balance: 340000, loans: 0, cards: 2, kycStatus: 'pending', risk: 'low', joinDate: '2023-04-22', ltv: 2100, status: 'active', manager: 'Sundar P.' },
    { id: 'CX-10825', name: 'NextGen Ventures', type: 'Corporate', segment: 'SME', city: 'Bengaluru', accounts: 3, balance: 12400000, loans: 2, cards: 4, kycStatus: 'verified', risk: 'high', joinDate: '2020-09-14', ltv: 38000, status: 'active', manager: 'Priya N.' },
    { id: 'CX-10826', name: 'Rajesh Kumar', type: 'Individual', segment: 'Retail', city: 'Chennai', accounts: 1, balance: 85000, loans: 1, cards: 1, kycStatus: 'rejected', risk: 'high', joinDate: '2022-11-30', ltv: 1800, status: 'dormant', manager: 'Karthik I.' },
    { id: 'CX-10827', name: 'Meera Krishnasamy', type: 'Individual', segment: 'NRI', city: 'London', accounts: 3, balance: 9800000, loans: 0, cards: 2, kycStatus: 'verified', risk: 'low', joinDate: '2019-05-04', ltv: 29400, status: 'active', manager: 'Amit S.' },
    { id: 'CX-10828', name: 'Bharat Textiles', type: 'Corporate', segment: 'SME', city: 'Ahmedabad', accounts: 4, balance: 6200000, loans: 3, cards: 5, kycStatus: 'verified', risk: 'medium', joinDate: '2017-08-25', ltv: 52800, status: 'active', manager: 'Viral M.' },
    { id: 'CX-10829', name: 'Pooja Pillai', type: 'Individual', segment: 'Retail', city: 'Kochi', accounts: 1, balance: 120000, loans: 0, cards: 1, kycStatus: 'pending', risk: 'low', joinDate: '2024-01-10', ltv: 800, status: 'new', manager: 'Rajan P.' },
    { id: 'CX-10830', name: 'Sunrise Hotels Pvt', type: 'Corporate', segment: 'Corporate', city: 'Mumbai', accounts: 8, balance: 48000000, loans: 4, cards: 12, kycStatus: 'verified', risk: 'medium', joinDate: '2013-06-18', ltv: 240000, status: 'active', manager: 'Priya N.' },
    { id: 'CX-10831', name: 'Dinesh Patel', type: 'Individual', segment: 'HNI', city: 'Surat', accounts: 5, balance: 18200000, loans: 1, cards: 3, kycStatus: 'verified', risk: 'low', joinDate: '2016-03-29', ltv: 64000, status: 'active', manager: 'Viral M.' },
    { id: 'CX-10832', name: 'Ananya Singh', type: 'Individual', segment: 'Retail', city: 'Jaipur', accounts: 1, balance: 62000, loans: 1, cards: 1, kycStatus: 'verified', risk: 'medium', joinDate: '2022-08-14', ltv: 3200, status: 'active', manager: 'Amit S.' },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45, delay, ease: [0.25, 0.46, 0.45, 0.94] as any },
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

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl shadow-xl px-3 py-2.5 text-xs">
            <p className="font-semibold text-slate-800 dark:text-white mb-1.5">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex items-center gap-2 py-0.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                    <span className="text-slate-500 dark:text-slate-400 capitalize">{p.name}:</span>
                    <span className="font-semibold text-slate-800 dark:text-white">{Number(p.value).toLocaleString()}</span>
                </div>
            ))}
        </div>
    );
};

const kycBadge = (s: string) => ({
    verified: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
    pending: 'bg-amber-50  text-amber-700  dark:bg-amber-900/20  dark:text-amber-400',
    rejected: 'bg-red-50    text-red-700    dark:bg-red-900/20    dark:text-red-400',
}[s] ?? '');

const riskBadge = (r: string) => ({
    low: 'bg-sky-50    text-sky-700    dark:bg-sky-900/20    dark:text-sky-400',
    medium: 'bg-amber-50  text-amber-700  dark:bg-amber-900/20  dark:text-amber-400',
    high: 'bg-red-50    text-red-700    dark:bg-red-900/20    dark:text-red-400',
}[r] ?? '');

const statusBadge = (s: string) => ({
    active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
    dormant: 'bg-slate-100  text-slate-600  dark:bg-neutral-800    dark:text-slate-400',
    new: 'bg-indigo-50  text-indigo-700 dark:bg-indigo-900/20  dark:text-indigo-400',
}[s] ?? '');

const segmentColor: Record<string, string> = {
    HNI: '#8b5cf6', Corporate: '#10b981', SME: '#f59e0b', Retail: '#6366f1', NRI: '#3b82f6',
};

// ─── Avatar ───────────────────────────────────────────────────────────────────
function Avatar({ name, size = 'sm' }: { name: string; size?: 'sm' | 'md' }) {
    const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    const colors = ['bg-indigo-100 text-indigo-600', 'bg-emerald-100 text-emerald-600', 'bg-amber-100 text-amber-600',
        'bg-purple-100 text-purple-600', 'bg-sky-100 text-sky-600', 'bg-rose-100 text-rose-600'];
    const color = colors[initials.charCodeAt(0) % colors.length];
    return (
        <div className={cn('rounded-full flex items-center justify-center font-bold flex-shrink-0 dark:opacity-90',
            size === 'sm' ? 'w-9 h-9 text-xs' : 'w-11 h-11 text-sm', color)}>
            {initials}
        </div>
    );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AllCustomers() {
    const [search, setSearch] = useState('');
    const [filterSegment, setFilterSegment] = useState('All');
    const [filterType, setFilterType] = useState('All');
    const [filterStatus, setFilterStatus] = useState('All');
    const [sortField, setSortField] = useState<'name' | 'balance' | 'ltv' | 'accounts'>('balance');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [selectedCustomer, setSelectedCustomer] = useState<typeof customers[0] | null>(null);
    const [page, setPage] = useState(1);
    const [view, setView] = useState<'list' | 'new'>('list');
    const pageSize = 8;

    const handleSort = (f: typeof sortField) => {
        if (sortField === f) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortField(f); setSortDir('desc'); }
    };

    const filtered = useMemo(() => customers
        .filter(c =>
            (filterSegment === 'All' || c.segment === filterSegment) &&
            (filterType === 'All' || c.type === filterType) &&
            (filterStatus === 'All' || c.status === filterStatus) &&
            (search === '' || c.name.toLowerCase().includes(search.toLowerCase()) || c.id.toLowerCase().includes(search.toLowerCase()) || c.city.toLowerCase().includes(search.toLowerCase()))
        )
        .sort((a, b) => {
            const av = a[sortField], bv = b[sortField];
            if (typeof av === 'string') return sortDir === 'asc' ? av.localeCompare(bv as string) : (bv as string).localeCompare(av);
            return sortDir === 'asc' ? (av as number) - (bv as number) : (bv as number) - (av as number);
        }),
        [search, filterSegment, filterType, filterStatus, sortField, sortDir]
    );
    const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
    const totalPages = Math.ceil(filtered.length / pageSize);

    const kpis = [
        { label: 'Total Customers', value: '1,24,218', change: '+5.7%', trend: 'up', icon: <Users size={18} />, color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
        { label: 'New This Month', value: '7,412', change: '+8.9%', trend: 'up', icon: <UserPlus size={18} />, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
        { label: 'Active Customers', value: '1,18,440', change: '95.3%', trend: 'up', icon: <UserCheck size={18} />, color: 'text-sky-600 dark:text-sky-400', bg: 'bg-sky-50 dark:bg-sky-900/20' },
        { label: 'Churned (YTD)', value: '920', change: '-12.4%', trend: 'down-good', icon: <UserX size={18} />, color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-900/20' },
        { label: 'Avg. LTV (₹)', value: '₹16,100', change: '+30.0%', trend: 'up', icon: <TrendingUp size={18} />, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20' },
        { label: 'HNI Customers', value: '17,380', change: '+6.1%', trend: 'up', icon: <Star size={18} />, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-900/20' },
        { label: 'KYC Pending', value: '1,248', change: '+112', trend: 'neutral', icon: <AlertCircle size={18} />, color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-900/20' },
        { label: 'Dormant Accounts', value: '3,290', change: '-4.2%', trend: 'down-good', icon: <Clock size={18} />, color: 'text-slate-500 dark:text-slate-400', bg: 'bg-slate-100 dark:bg-neutral-800' },
    ];

    const SortTh = ({ field, label }: { field: typeof sortField; label: string }) => (
        <th className="text-[10px] font-medium text-slate-400 dark:text-slate-500 pb-3 pr-3 cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 transition-colors whitespace-nowrap"
            onClick={() => handleSort(field)}>
            <span className="flex items-center gap-1">{label}
                {sortField === field ? (sortDir === 'desc' ? <ChevronDown size={10} /> : <ChevronUp size={10} />) : null}
            </span>
        </th>
    );

    // Guard: Open onboarding wizard
    if (view === 'new') return <OnboardCustomer onBack={() => setView('list')} />;

    return (
        <>
            {selectedCustomer ? (
                <CustomerDetail customer={selectedCustomer} onBack={() => setSelectedCustomer(null)} />
            ) : (
                <div className="space-y-6 pb-8">

                    {/* ── Header ─────────────────────────────────────────────────────────── */}
                    <div {...fadeUp(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 mb-1">Customer Management</p>
                            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">All Customers</h1>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Complete customer registry — {customers.length} records shown</p>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                            <button className="p-2 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-500 hover:text-indigo-600 transition-colors shadow-sm"><RefreshCw size={15} /></button>
                            <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-700 transition-colors shadow-sm">
                                <Download size={15} /> <span className="hidden sm:inline">Export</span>
                            </button>
                            <button onClick={() => setView('new')} className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200 dark:shadow-none">
                                <UserPlus size={15} /> Add Customer
                            </button>
                        </div>
                    </div>

                    {/* ── KPI Cards ──────────────────────────────────────────────────────── */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3">
                        {kpis.map((k, i) => (
                            <div key={k.label} {...fadeUp(0.04 * i)}
                                className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 p-4 shadow-sm shadow-slate-200/50 dark:shadow-none hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-neutral-900/50 transition-all duration-300">
                                <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center mb-3', k.bg)}>
                                    <span className={k.color}>{k.icon}</span>
                                </div>
                                <p className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{k.value}</p>
                                <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 leading-tight">{k.label}</p>
                                <span className={cn('inline-flex items-center gap-0.5 text-[10px] font-semibold mt-2 px-1.5 py-0.5 rounded-md',
                                    k.trend === 'up' && 'text-emerald-700 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-900/20',
                                    k.trend === 'down-good' && 'text-emerald-700 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-900/20',
                                    k.trend === 'down' && 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20',
                                    k.trend === 'neutral' && 'text-slate-500 bg-slate-100 dark:text-slate-400 dark:bg-neutral-800',
                                )}>
                                    {k.trend === 'up' && <ArrowUpRight size={10} />}
                                    {k.trend === 'down-good' && <ArrowDownRight size={10} />}
                                    {k.change}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* ── Row: Acquisition Trend + Segment Pie ───────────────────────────── */}
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                        {/* Acquisition Bar + Line */}
                        <Card className="xl:col-span-2" delay={0.1}>
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-5 pt-5 pb-3 gap-3">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Customer Acquisition & Churn</h3>
                                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Monthly new vs churned customers (last 12 months)</p>
                                </div>
                                <div className="flex items-center gap-4 text-xs">
                                    {[{ c: '#6366f1', l: 'New' }, { c: '#f87171', l: 'Churned' }, { c: '#10b981', l: 'Net' }].map(l => (
                                        <div key={l.l} className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                                            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.c }} />{l.l}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="px-3 pb-5 h-[280px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={acquisitionData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="netG" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#10b981" stopOpacity={0.15} />
                                                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                        <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <Tooltip content={<ChartTip />} />
                                        <Bar isAnimationActive={false} dataKey="new" name="New" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={18} opacity={0.85} />
                                        <Bar isAnimationActive={false} dataKey="churned" name="Churned" fill="#f87171" radius={[4, 4, 0, 0]} barSize={18} opacity={0.75} />
                                        <Line isAnimationActive={false} type="monotone" dataKey="net" name="Net" stroke="#10b981" strokeWidth={2.5} dot={{ r: 3, fill: '#10b981' }} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </Card>

                        {/* Segment Donut */}
                        <Card delay={0.15}>
                            <div className="px-5 pt-5 pb-3">
                                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Customer Segments</h3>
                                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Distribution by type</p>
                            </div>
                            <div className="px-3 h-[200px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie isAnimationActive={false} data={segmentData} cx="50%" cy="50%" innerRadius={55} outerRadius={80}
                                            paddingAngle={3} dataKey="value" strokeWidth={0}>
                                            {segmentData.map((e, i) => <Cell key={i} fill={e.color} />)}
                                        </Pie>
                                        <Tooltip formatter={(v: number, n: string) => [`${v}%`, n]} contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, fontSize: 11 }} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="px-5 pb-5 space-y-2">
                                {segmentData.map(s => (
                                    <div key={s.name} className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                                            <span className="text-xs text-slate-600 dark:text-slate-400">{s.name}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="h-1.5 w-20 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                <div className="h-full rounded-full" style={{ backgroundColor: s.color }} />
                                            </div>
                                            <span className="text-xs font-bold text-slate-800 dark:text-white w-8 text-right">{s.value}%</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* ── Row: Age Dist + LTV Trend ───────────────────────────────────────── */}
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                        {/* Age Distribution */}
                        <Card delay={0.2}>
                            <div className="px-5 pt-5 pb-3">
                                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Age Distribution</h3>
                                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Customer base breakdown by age group (thousands)</p>
                            </div>
                            <div className="px-3 pb-5 h-[220px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={ageData} margin={{ top: 5, right: 10, left: -15, bottom: 0 }} layout="vertical">
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" horizontal={false} />
                                        <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis type="category" dataKey="range" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <Tooltip content={<ChartTip />} />
                                        <Bar isAnimationActive={false} dataKey="count" name="Customers" radius={[0, 4, 4, 0]} barSize={20}>
                                            {ageData.map((_, i) => (
                                                <Cell key={i} fill={`hsl(${245 + i * 12}, 70%, ${60 - i * 4}%)`} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </Card>

                        {/* LTV Trend */}
                        <Card delay={0.25}>
                            <div className="px-5 pt-5 pb-3">
                                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Average Customer LTV Trend</h3>
                                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">12-month average lifetime value (₹)</p>
                            </div>
                            <div className="px-3 pb-5 h-[220px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={ltv12m} margin={{ top: 5, right: 10, left: -5, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="ltvG" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.2} />
                                                <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                        <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                                        <Tooltip content={<ChartTip />} />
                                        <Area isAnimationActive={false} type="monotone" dataKey="avg" name="Avg LTV" stroke="#6366f1" strokeWidth={2.5} fill="url(#ltvG)" dot={false} activeDot={{ r: 4, fill: '#6366f1' }} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </Card>
                    </div>

                    {/* ── Customer Table ──────────────────────────────────────────────────── */}
                    <Card delay={0.3}>
                        {/* Table Toolbar */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-5 pt-5 pb-4 gap-3">
                            <div>
                                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Customer Registry</h3>
                                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{filtered.length} customers • sorted by {sortField}</p>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                                {/* Search */}
                                <div className="relative">
                                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                                        placeholder="Search name, ID, city..."
                                        className="text-xs pl-8 pr-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-400 w-44" />
                                </div>
                                {/* Segment filter */}
                                <select value={filterSegment} onChange={e => { setFilterSegment(e.target.value); setPage(1); }}
                                    className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-400">
                                    {['All', 'HNI', 'Retail', 'Corporate', 'SME', 'NRI'].map(s => <option key={s}>{s}</option>)}
                                </select>
                                {/* Status filter */}
                                <select value={filterStatus} onChange={e => { setFilterStatus(e.target.value); setPage(1); }}
                                    className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-400">
                                    {['All', 'active', 'dormant', 'new'].map(s => <option key={s}>{s}</option>)}
                                </select>
                            </div>
                        </div>

                        {/* Table */}
                        <div className="overflow-x-auto px-5 pb-5">
                            <table className="w-full text-left min-w-[820px]">
                                <thead>
                                    <tr className="border-b border-slate-100 dark:border-neutral-800">
                                        <th className="text-[10px] font-medium text-slate-400 dark:text-slate-500 pb-3 pr-3">Customer</th>
                                        <th className="text-[10px] font-medium text-slate-400 dark:text-slate-500 pb-3 pr-3">Segment</th>
                                        <th className="text-[10px] font-medium text-slate-400 dark:text-slate-500 pb-3 pr-3">KYC</th>
                                        <SortTh field="accounts" label="Accounts" />
                                        <SortTh field="balance" label="Balance" />
                                        <SortTh field="ltv" label="LTV (₹)" />
                                        <th className="text-[10px] font-medium text-slate-400 dark:text-slate-500 pb-3 pr-3">Risk</th>
                                        <th className="text-[10px] font-medium text-slate-400 dark:text-slate-500 pb-3 pr-3">Status</th>
                                        <th className="text-[10px] font-medium text-slate-400 dark:text-slate-500 pb-3 pr-3">Manager</th>
                                        <th className="text-[10px] font-medium text-slate-400 dark:text-slate-500 pb-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <AnimatePresence>
                                        {paginated.map((c, i) => (
                                            <tr key={c.id}
                                                onClick={() => setSelectedCustomer(c)}
                                                className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-colors cursor-pointer group">

                                                {/* Customer cell */}
                                                <td className="py-3 pr-3">
                                                    <div className="flex items-center gap-3">
                                                        <Avatar name={c.name} />
                                                        <div className="min-w-0">
                                                            <p className="text-xs font-semibold text-slate-800 dark:text-white truncate max-w-[120px]">{c.name}</p>
                                                            <p className="text-[10px] text-slate-400 flex items-center gap-1">
                                                                <span className="font-mono">{c.id}</span>
                                                                <span>·</span>
                                                                <MapPin size={9} />{c.city}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* Segment */}
                                                <td className="py-3 pr-3">
                                                    <div className="flex items-center gap-1.5">
                                                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: segmentColor[c.segment] ?? '#94a3b8' }} />
                                                        <span className="text-xs text-slate-600 dark:text-slate-400">{c.segment}</span>
                                                    </div>
                                                    <p className="text-[10px] text-slate-400 mt-0.5">{c.type}</p>
                                                </td>

                                                {/* KYC */}
                                                <td className="py-3 pr-3">
                                                    <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize', kycBadge(c.kycStatus))}>
                                                        {c.kycStatus}
                                                    </span>
                                                </td>

                                                {/* Accounts */}
                                                <td className="py-3 pr-3 text-xs text-slate-700 dark:text-slate-300 font-medium">
                                                    <div className="flex items-center gap-1.5">
                                                        {c.accounts}
                                                        <span className="text-[10px] text-slate-400">accts</span>
                                                    </div>
                                                    <p className="text-[10px] text-slate-400">{c.cards} cards · {c.loans} loans</p>
                                                </td>

                                                {/* Balance */}
                                                <td className="py-3 pr-3">
                                                    <span className="text-xs font-bold text-slate-800 dark:text-white font-mono">
                                                        {c.balance >= 10000000
                                                            ? `₹${(c.balance / 10000000).toFixed(1)}Cr`
                                                            : c.balance >= 100000
                                                                ? `₹${(c.balance / 100000).toFixed(1)}L`
                                                                : `₹${c.balance.toLocaleString('en-IN')}`}
                                                    </span>
                                                </td>

                                                {/* LTV */}
                                                <td className="py-3 pr-3">
                                                    <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                                                        ₹{c.ltv.toLocaleString('en-IN')}
                                                    </span>
                                                </td>

                                                {/* Risk */}
                                                <td className="py-3 pr-3">
                                                    <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize', riskBadge(c.risk))}>
                                                        {c.risk}
                                                    </span>
                                                </td>

                                                {/* Status */}
                                                <td className="py-3 pr-3">
                                                    <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize', statusBadge(c.status))}>
                                                        {c.status}
                                                    </span>
                                                </td>

                                                {/* Manager */}
                                                <td className="py-3 pr-3 text-xs text-slate-500 dark:text-slate-400">{c.manager}</td>

                                                {/* Actions */}
                                                <td className="py-3">
                                                    <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <button className="p-1.5 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/30 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" title="View">
                                                            <Eye size={13} />
                                                        </button>
                                                        <button className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors" title="Edit">
                                                            <Edit2 size={13} />
                                                        </button>
                                                        <button className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors" title="More">
                                                            <MoreHorizontal size={13} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </AnimatePresence>
                                </tbody>
                            </table>

                            {/* Pagination */}
                            <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 dark:border-neutral-800">
                                <p className="text-xs text-slate-400 dark:text-slate-500">
                                    Showing {Math.min((page - 1) * pageSize + 1, filtered.length)}–{Math.min(page * pageSize, filtered.length)} of {filtered.length} customers
                                </p>
                                <div className="flex items-center gap-1.5">
                                    <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                                        className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                                        ← Prev
                                    </button>
                                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                                        <button key={p} onClick={() => setPage(p)}
                                            className={cn('w-7 h-7 text-xs rounded-lg transition-colors',
                                                page === p ? 'bg-indigo-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800'
                                            )}>
                                            {p}
                                        </button>
                                    ))}
                                    <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                                        className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                                        Next →
                                    </button>
                                </div>
                            </div>
                        </div>
                    </Card>



                </div>
            )}
        </>
    );
}
