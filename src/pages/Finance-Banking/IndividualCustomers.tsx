import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Users, TrendingUp, TrendingDown, CreditCard, Banknote,
    Shield, MapPin, Search, Filter, Download, ChevronDown,
    ArrowUpRight, ArrowDownRight, Eye, MoreHorizontal,
    UserCheck, UserX, Clock, Star, Circle, BarChart2,
    Wallet, Activity, RefreshCw, Calendar, Hash, Globe
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import CustomerDetail from './CustomerDetail';
import OnboardCustomer from './OnboardCustomer';

// ─── Types ───────────────────────────────────────────────────────────────────
type Status = 'active' | 'dormant' | 'new' | 'suspended';
type Segment = 'Mass Retail' | 'Emerging' | 'Mid-Premium' | 'Preferred' | 'NRI';
type RiskTier = 'Low' | 'Medium' | 'High';

interface RetailCustomer {
    id: string; name: string; city: string; state: string;
    segment: Segment; status: Status; risk: RiskTier;
    balance: number; loans: number; cards: number;
    kycStatus: 'Verified' | 'Pending' | 'Expired';
    joinDate: string; ltv: number; manager: string;
    cibil: number; occupation: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const monthly = [
    { m: 'Sep', new: 142, churned: 18, active: 3810 },
    { m: 'Oct', new: 168, churned: 22, active: 3956 },
    { m: 'Nov', new: 156, churned: 14, active: 4098 },
    { m: 'Dec', new: 204, churned: 31, active: 4271 },
    { m: 'Jan', new: 189, churned: 19, active: 4441 },
    { m: 'Feb', new: 221, churned: 16, active: 4646 },
];

const segmentData = [
    { name: 'Mass Retail', value: 2180, color: '#6366f1' },
    { name: 'Emerging', value: 1240, color: '#10b981' },
    { name: 'Mid-Premium', value: 680, color: '#f59e0b' },
    { name: 'Preferred', value: 340, color: '#3b82f6' },
    { name: 'NRI', value: 206, color: '#8b5cf6' },
];

const cityData = [
    { city: 'Mumbai', count: 1142 }, { city: 'Delhi', count: 896 },
    { city: 'Bangalore', count: 742 }, { city: 'Hyderabad', count: 521 },
    { city: 'Pune', count: 398 }, { city: 'Chennai', count: 317 },
    { city: 'Kolkata', count: 230 },
];

const ageProfile = [
    { range: '18–25', count: 620 }, { range: '26–35', count: 1480 },
    { range: '36–45', count: 1210 }, { range: '46–55', count: 740 },
    { range: '56–65', count: 380 }, { range: '65+', count: 216 },
];

const kpiTrend = [
    { m: 'Sep', cibil: 712, ltv: 124 }, { m: 'Oct', cibil: 718, ltv: 131 },
    { m: 'Nov', cibil: 721, ltv: 138 }, { m: 'Dec', cibil: 715, ltv: 142 },
    { m: 'Jan', cibil: 724, ltv: 149 }, { m: 'Feb', cibil: 729, ltv: 158 },
];

const CUSTOMERS: RetailCustomer[] = [
    { id: 'IND-00841', name: 'Aarav Sharma', city: 'Mumbai', state: 'MH', segment: 'Preferred', status: 'active', risk: 'Low', balance: 842000, loans: 2, cards: 3, kycStatus: 'Verified', joinDate: 'Jan 2020', ltv: 284000, manager: 'Priya N.', cibil: 784, occupation: 'IT Manager' },
    { id: 'IND-00892', name: 'Priya Mehta', city: 'Pune', state: 'MH', segment: 'Mid-Premium', status: 'active', risk: 'Low', balance: 621000, loans: 1, cards: 2, kycStatus: 'Verified', joinDate: 'Apr 2021', ltv: 198000, manager: 'Kiran M.', cibil: 762, occupation: 'Doctor' },
    { id: 'IND-00903', name: 'Rahul Joshi', city: 'Delhi', state: 'DL', segment: 'Mass Retail', status: 'dormant', risk: 'Medium', balance: 48200, loans: 1, cards: 1, kycStatus: 'Pending', joinDate: 'Aug 2019', ltv: 42000, manager: 'Amit S.', cibil: 641, occupation: 'Sales Executive' },
    { id: 'IND-00914', name: 'Sunita Reddy', city: 'Hyderabad', state: 'TG', segment: 'Emerging', status: 'active', risk: 'Low', balance: 312000, loans: 2, cards: 2, kycStatus: 'Verified', joinDate: 'Jun 2022', ltv: 124000, manager: 'Deepa R.', cibil: 731, occupation: 'Architect' },
    { id: 'IND-00921', name: 'Vikram Patel', city: 'Ahmedabad', state: 'GJ', segment: 'NRI', status: 'active', risk: 'Low', balance: 1240000, loans: 0, cards: 2, kycStatus: 'Verified', joinDate: 'Mar 2018', ltv: 412000, manager: 'Rajan P.', cibil: 801, occupation: 'NRI – Engineer' },
    { id: 'IND-00935', name: 'Kavya Nair', city: 'Bangalore', state: 'KA', segment: 'Emerging', status: 'active', risk: 'Low', balance: 218000, loans: 1, cards: 2, kycStatus: 'Verified', joinDate: 'Nov 2022', ltv: 84000, manager: 'Kiran M.', cibil: 718, occupation: 'Software Dev.' },
    { id: 'IND-00942', name: 'Mohan Das', city: 'Kolkata', state: 'WB', segment: 'Mass Retail', status: 'suspended', risk: 'High', balance: 12400, loans: 2, cards: 1, kycStatus: 'Expired', joinDate: 'Feb 2017', ltv: 18000, manager: 'Amit S.', cibil: 582, occupation: 'Shopkeeper' },
    { id: 'IND-00958', name: 'Anjali Kapoor', city: 'Delhi', state: 'DL', segment: 'Mid-Premium', status: 'active', risk: 'Low', balance: 492000, loans: 1, cards: 2, kycStatus: 'Verified', joinDate: 'Sep 2021', ltv: 162000, manager: 'Priya N.', cibil: 748, occupation: 'CA' },
    { id: 'IND-00964', name: 'Siddharth Kumar', city: 'Chennai', state: 'TN', segment: 'Mass Retail', status: 'new', risk: 'Low', balance: 24800, loans: 0, cards: 1, kycStatus: 'Pending', joinDate: 'Feb 2025', ltv: 8400, manager: 'Sundar P.', cibil: 692, occupation: 'Teacher' },
    { id: 'IND-00971', name: 'Nisha Gupta', city: 'Mumbai', state: 'MH', segment: 'Preferred', status: 'active', risk: 'Low', balance: 1840000, loans: 1, cards: 3, kycStatus: 'Verified', joinDate: 'Jul 2016', ltv: 621000, manager: 'Priya N.', cibil: 812, occupation: 'CFO' },
    { id: 'IND-00982', name: 'Arjun Singh', city: 'Jaipur', state: 'RJ', segment: 'Mass Retail', status: 'active', risk: 'Medium', balance: 68400, loans: 2, cards: 1, kycStatus: 'Verified', joinDate: 'May 2020', ltv: 38000, manager: 'Kiran M.', cibil: 664, occupation: 'Farmer' },
    { id: 'IND-00994', name: 'Divya Thomas', city: 'Kochi', state: 'KL', segment: 'Emerging', status: 'active', risk: 'Low', balance: 184000, loans: 1, cards: 2, kycStatus: 'Verified', joinDate: 'Oct 2023', ltv: 62000, manager: 'Deepa R.', cibil: 709, occupation: 'Nurse' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (v: number) => v >= 10_000_000 ? `₹${(v / 10_000_000).toFixed(2)}Cr`
    : v >= 100_000 ? `₹${(v / 100_000).toFixed(2)}L`
        : `₹${v.toLocaleString('en-IN')}`;

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay, ease: [0.25, 0.46, 0.45, 0.94] as any },
});

const statusStyle: Record<Status, string> = {
    active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
    dormant: 'bg-amber-50   text-amber-700   dark:bg-amber-900/20   dark:text-amber-400',
    new: 'bg-sky-50     text-sky-700     dark:bg-sky-900/20     dark:text-sky-400',
    suspended: 'bg-red-50     text-red-700     dark:bg-red-900/20     dark:text-red-400',
};
const riskStyle: Record<RiskTier, string> = {
    Low: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
    Medium: 'bg-amber-50   text-amber-700   dark:bg-amber-900/20   dark:text-amber-400',
    High: 'bg-red-50     text-red-700     dark:bg-red-900/20     dark:text-red-400',
};
const kycStyle: Record<string, string> = {
    Verified: 'text-emerald-600 dark:text-emerald-400',
    Pending: 'text-amber-600   dark:text-amber-400',
    Expired: 'text-red-600     dark:text-red-400',
};
const segColors: Record<Segment, string> = {
    'Mass Retail': '#6366f1', 'Emerging': '#10b981',
    'Mid-Premium': '#f59e0b', 'Preferred': '#3b82f6', 'NRI': '#8b5cf6',
};

function WCard({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
    return (
        <div {...fadeUp(delay)} className={cn(
            'bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm',
            className
        )}>{children}</div>
    );
}

const CTTP = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-semibold text-slate-700 dark:text-white mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                    <span className="text-slate-500">{p.name}:</span>
                    <span className="font-bold text-slate-800 dark:text-white">{typeof p.value === 'number' && p.value > 1000 ? p.value.toLocaleString('en-IN') : p.value}</span>
                </div>
            ))}
        </div>
    );
};

// ─── Map RetailCustomer → CustomerDetail's Customer type ─────────────────────
function toCustomer(c: RetailCustomer) {
    return {
        id: c.id, name: c.name, type: 'Individual',
        segment: c.segment, city: c.city,
        accounts: Math.max(1, Math.floor(c.balance / 200000) + 1),
        balance: c.balance, loans: c.loans, cards: c.cards,
        kycStatus: c.kycStatus === 'Verified' ? 'verified' : c.kycStatus === 'Pending' ? 'pending' : 'expired',
        risk: c.risk.toLowerCase() as 'low' | 'medium' | 'high',
        joinDate: c.joinDate, ltv: c.ltv, status: c.status,
        manager: c.manager,
    };
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function IndividualCustomers() {
    const [view, setView] = useState<'list' | 'detail' | 'onboard'>('list');
    const [selectedCustomer, setSelectedCustomer] = useState<RetailCustomer | null>(null);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<'All' | Status>('All');
    const [segFilter, setSegFilter] = useState<'All' | Segment>('All');
    const [sortKey, setSortKey] = useState<keyof RetailCustomer>('ltv');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const PAGE_SIZE = 8;


    /* ── Derived state ── */
    const filtered = useMemo(() => {
        let rows = CUSTOMERS.filter(c => {
            const q = search.toLowerCase();
            const ms = statusFilter === 'All' || c.status === statusFilter;
            const mg = segFilter === 'All' || c.segment === segFilter;
            const mq = !q || c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q) || c.city.toLowerCase().includes(q);
            return ms && mg && mq;
        });
        rows = [...rows].sort((a, b) => {
            const av = a[sortKey] as any, bv = b[sortKey] as any;
            return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
        return rows;
    }, [search, statusFilter, segFilter, sortKey, sortDir]);

    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPgs = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

    /* Aggregate KPIs */
    const totalCustomers = CUSTOMERS.length;
    const activeCount = CUSTOMERS.filter(c => c.status === 'active').length;
    const newThisMonth = 221;
    const avgCibil = Math.round(CUSTOMERS.reduce((s, c) => s + c.cibil, 0) / CUSTOMERS.length);
    const totalDeposits = CUSTOMERS.reduce((s, c) => s + c.balance, 0);
    const totalLTV = CUSTOMERS.reduce((s, c) => s + c.ltv, 0);

    const handleSort = (key: keyof RetailCustomer) => {
        if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortKey(key); setSortDir('desc'); }
    };

    // ── Sub-views — MUST be after all hooks ────────────────────────────────────
    if (view === 'onboard') {
        return <OnboardCustomer onBack={() => setView('list')} />;
    }
    if (view === 'detail' && selectedCustomer) {
        return <CustomerDetail customer={toCustomer(selectedCustomer) as any}
            onBack={() => { setView('list'); setSelectedCustomer(null); }} />;
    }

    return (
        <div className="space-y-6 pb-10">

            {/* ── Page Header ──────────────────────────────────────────────── */}
            <div {...fadeUp(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">Customer Management</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Individual Customers</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Retail segment · personal banking portfolio</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-700 transition-colors shadow-sm">
                        <Download size={13} /> Export Report
                    </button>
                    <button onClick={() => setView('onboard')}
                        className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm shadow-indigo-200 dark:shadow-none">
                        <Users size={13} /> + Onboard Customer
                    </button>
                </div>
            </div>

            {/* ── KPI Row ──────────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                    { label: 'Total Customers', value: totalCustomers.toLocaleString('en-IN'), delta: '+12.4%', up: true, icon: <Users size={18} />, color: 'indigo' },
                    { label: 'Active Accounts', value: activeCount.toLocaleString('en-IN'), delta: '+8.2%', up: true, icon: <UserCheck size={18} />, color: 'emerald' },
                    { label: 'New This Month', value: newThisMonth.toLocaleString('en-IN'), delta: '+17%', up: true, icon: <TrendingUp size={18} />, color: 'sky' },
                    { label: 'Avg. CIBIL Score', value: avgCibil.toString(), delta: '+5pts', up: true, icon: <BarChart2 size={18} />, color: 'amber' },
                    { label: 'Total Deposits', value: fmt(totalDeposits), delta: '+9.1%', up: true, icon: <Wallet size={18} />, color: 'rose' },
                    { label: 'Portfolio LTV', value: fmt(totalLTV), delta: '+22.3%', up: true, icon: <Activity size={18} />, color: 'purple' },
                ].map((k, i) => {
                    const bg: Record<string, string> = {
                        indigo: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400',
                        emerald: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
                        sky: 'bg-sky-50 dark:bg-sky-900/20 text-sky-600 dark:text-sky-400',
                        amber: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400',
                        rose: 'bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400',
                        purple: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
                    };
                    return (
                        <WCard key={k.label} delay={0.05 + i * 0.04} className="p-4">
                            <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center mb-3', bg[k.color])}>
                                {k.icon}
                            </div>
                            <p className="text-xl font-bold text-slate-900 dark:text-white">{k.value}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">{k.label}</p>
                            <div className={cn('flex items-center gap-0.5 mt-1.5 text-[10px] font-semibold',
                                k.up ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500')}>
                                {k.up ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                                {k.delta} <span className="text-slate-400 font-normal ml-0.5">vs last mo.</span>
                            </div>
                        </WCard>
                    );
                })}
            </div>

            {/* ── Charts Row 1 ─────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Customer Growth */}
                <WCard delay={0.12} className="xl:col-span-2">
                    <div className="px-5 pt-5 pb-3 flex items-center justify-between">
                        <div>
                            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Customer Growth</h3>
                            <p className="text-xs text-slate-400 mt-0.5">New acquisitions, churns & active base (6 months)</p>
                        </div>
                        <button className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 border border-slate-200 dark:border-neutral-700 px-2.5 py-1.5 rounded-lg">
                            <RefreshCw size={11} /> Refresh
                        </button>
                    </div>
                    <div className="px-3 pb-5 h-[240px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={monthly} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gNew" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                                        <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="gAct" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
                                        <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis yAxisId="left" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CTTP />} />
                                <Area isAnimationActive={false} yAxisId="right" type="monotone" dataKey="active" name="Active Base" stroke="#10b981" strokeWidth={2} fill="url(#gAct)" dot={false} />
                                <Area isAnimationActive={false} yAxisId="left" type="monotone" dataKey="new" name="New" stroke="#6366f1" strokeWidth={2.5} fill="url(#gNew)" dot={{ r: 3, fill: '#6366f1' }} activeDot={{ r: 5 }} />
                                <Area isAnimationActive={false} yAxisId="left" type="monotone" dataKey="churned" name="Churned" stroke="#f87171" strokeWidth={2} fill="none" strokeDasharray="4 2" dot={{ r: 2, fill: '#f87171' }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>

                {/* Segment Mix */}
                <WCard delay={0.14}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Segment Mix</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Distribution of retail portfolio</p>
                    </div>
                    <div className="px-3 pb-1 h-[170px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={segmentData} cx="50%" cy="50%" innerRadius={50} outerRadius={78}
                                    dataKey="value" stroke="none" paddingAngle={2}>
                                    {segmentData.map((s, i) => <Cell key={i} fill={s.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any, n: any) => [v.toLocaleString('en-IN'), n]} contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, fontSize: 11 }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="px-5 pb-5 space-y-1.5">
                        {segmentData.map(s => (
                            <div key={s.name} className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                                    <span className="text-slate-500 dark:text-slate-400">{s.name}</span>
                                </div>
                                <span className="font-semibold text-slate-700 dark:text-slate-300">{s.value.toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </WCard>
            </div>

            {/* ── Charts Row 2 ─────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* City Distribution */}
                <WCard delay={0.18}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Top Cities</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Customer concentration by metro</p>
                    </div>
                    <div className="px-3 pb-5 h-[210px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={cityData} layout="vertical" margin={{ top: 0, right: 10, left: -10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" horizontal={false} />
                                <XAxis type="number" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis type="category" dataKey="city" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={64} />
                                <Tooltip content={<CTTP />} />
                                <Bar isAnimationActive={false} dataKey="count" name="Customers" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={12} opacity={0.85} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>

                {/* Age Profile */}
                <WCard delay={0.2}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Age Profile</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Customer base by age bracket</p>
                    </div>
                    <div className="px-3 pb-5 h-[210px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={ageProfile} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="range" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CTTP />} />
                                <Bar isAnimationActive={false} dataKey="count" name="Customers" fill="#10b981" radius={[4, 4, 0, 0]} barSize={22} opacity={0.85} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>

                {/* CIBIL & LTV Trend */}
                <WCard delay={0.22}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">CIBIL & LTV Trend</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Avg. credit score & lifetime value</p>
                    </div>
                    <div className="px-3 pb-5 h-[210px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={kpiTrend} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis yAxisId="l" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[680, 830]} />
                                <YAxis yAxisId="r" orientation="right" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CTTP />} />
                                <Line isAnimationActive={false} yAxisId="l" type="monotone" dataKey="cibil" name="Avg CIBIL" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 3, fill: '#6366f1' }} activeDot={{ r: 5 }} />
                                <Line isAnimationActive={false} yAxisId="r" type="monotone" dataKey="ltv" name="Avg LTV (₹K)" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3, fill: '#f59e0b' }} strokeDasharray="4 2" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>
            </div>

            {/* ── Status Quick Stats ───────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {([
                    { label: 'Active', count: CUSTOMERS.filter(c => c.status === 'active').length, icon: <UserCheck size={16} />, color: 'emerald' },
                    { label: 'New', count: CUSTOMERS.filter(c => c.status === 'new').length, icon: <Star size={16} />, color: 'sky' },
                    { label: 'Dormant', count: CUSTOMERS.filter(c => c.status === 'dormant').length, icon: <Clock size={16} />, color: 'amber' },
                    { label: 'Suspended', count: CUSTOMERS.filter(c => c.status === 'suspended').length, icon: <UserX size={16} />, color: 'rose' },
                ] as const).map((s, i) => {
                    const bg: Record<string, string> = {
                        emerald: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
                        sky: 'bg-sky-50 dark:bg-sky-900/20 text-sky-600 dark:text-sky-400',
                        amber: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400',
                        rose: 'bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400',
                    };
                    const pct = Math.round((s.count / totalCustomers) * 100);
                    return (
                        <WCard key={s.label} delay={0.26 + i * 0.03} className="p-4">
                            <div className="flex items-center justify-between mb-3">
                                <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', bg[s.color])}>
                                    {s.icon}
                                </div>
                                <span className="text-xs font-bold text-slate-400">{pct}%</span>
                            </div>
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">{s.count}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{s.label} accounts</p>
                            <div className="mt-2 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                <div className={cn('h-full rounded-full', {
                                    emerald: 'bg-emerald-500', sky: 'bg-sky-500',
                                    amber: 'bg-amber-500', rose: 'bg-rose-500',
                                }[s.color])} />
                            </div>
                        </WCard>
                    );
                })}
            </div>

            {/* ── Customer Table ───────────────────────────────────────────── */}
            <WCard delay={0.3}>
                {/* Table toolbar */}
                <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-3 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex-1">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Customer Registry</h3>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} records  · showing {paged.length}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        {/* Search */}
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-2.5 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Name, ID, city…"
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 w-44" />
                        </div>
                        {/* Status filter */}
                        <div className="relative">
                            <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value as any); setPage(1); }}
                                className="appearance-none pl-3 pr-7 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/40">
                                <option value="All">All Status</option>
                                {(['active', 'dormant', 'new', 'suspended'] as Status[]).map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                            <ChevronDown size={11} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
                        </div>
                        {/* Segment filter */}
                        <div className="relative">
                            <select value={segFilter} onChange={e => { setSegFilter(e.target.value as any); setPage(1); }}
                                className="appearance-none pl-3 pr-7 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/40">
                                <option value="All">All Segments</option>
                                {(['Mass Retail', 'Emerging', 'Mid-Premium', 'Preferred', 'NRI'] as Segment[]).map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                            <ChevronDown size={11} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
                        </div>
                        <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 transition-colors">
                            <Download size={12} /> Export
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[900px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[
                                    { k: 'id', l: 'Customer ID' },
                                    { k: 'name', l: 'Name & City' },
                                    { k: 'segment', l: 'Segment' },
                                    { k: 'status', l: 'Status' },
                                    { k: 'cibil', l: 'CIBIL' },
                                    { k: 'balance', l: 'Balance / Deposits' },
                                    { k: 'ltv', l: 'Lifetime Value' },
                                    { k: 'loans', l: 'Loans' },
                                    { k: 'kycStatus', l: 'KYC' },
                                    { k: '', l: '' },
                                ].map(h => (
                                    <th key={h.l} onClick={() => h.k && handleSort(h.k as any)}
                                        className={cn('text-[10px] font-semibold text-slate-400 uppercase tracking-wide pb-3 pt-4 px-4 whitespace-nowrap',
                                            h.k && 'cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 transition-colors')}>
                                        <div className="flex items-center gap-1">
                                            {h.l}
                                            {sortKey === h.k && <span className="text-indigo-500">{sortDir === 'asc' ? '↑' : '↓'}</span>}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="wait">
                                {paged.map((c, i) => (
                                    <tr key={c.id}
                                        onClick={() => { setSelectedCustomer(c); setView('detail'); }}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-indigo-50/40 dark:hover:bg-indigo-900/10 transition-colors group cursor-pointer">
                                        <td className="py-3.5 px-4">
                                            <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400">{c.id}</span>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <div>
                                                <p className="text-xs font-semibold text-slate-800 dark:text-white">{c.name}</p>
                                                <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                                                    <MapPin size={9} />{c.city}, {c.state} · {c.occupation}
                                                </p>
                                            </div>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: segColors[c.segment] }} />
                                                <span className="text-[10px] font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">{c.segment}</span>
                                            </div>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize', statusStyle[c.status])}>
                                                {c.status}
                                            </span>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <div>
                                                <p className={cn('text-xs font-bold',
                                                    c.cibil >= 750 ? 'text-emerald-600 dark:text-emerald-400' : c.cibil >= 700 ? 'text-amber-600 dark:text-amber-400' : 'text-red-500 dark:text-red-400')}>{c.cibil}</p>
                                                <p className="text-[9px] text-slate-400">{c.cibil >= 750 ? 'Excellent' : c.cibil >= 700 ? 'Good' : 'Fair'}</p>
                                            </div>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <p className="text-xs font-bold text-slate-800 dark:text-white">{fmt(c.balance)}</p>
                                            <p className="text-[10px] text-slate-400">Since {c.joinDate}</p>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">{fmt(c.ltv)}</p>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{c.loans}</span>
                                                <span className="text-[10px] text-slate-400">• {c.cards} cards</span>
                                            </div>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <span className={cn('text-[10px] font-semibold', kycStyle[c.kycStatus])}>
                                                {c.kycStatus === 'Verified' ? '✓ ' : c.kycStatus === 'Pending' ? '⏳ ' : '⚠ '}
                                                {c.kycStatus}
                                            </span>
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button onClick={e => { e.stopPropagation(); setSelectedCustomer(c); setView('detail'); }}
                                                    className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors">
                                                    <Eye size={12} />
                                                </button>
                                                <button onClick={e => e.stopPropagation()}
                                                    className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors">
                                                    <MoreHorizontal size={12} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between px-4 py-4 border-t border-slate-100 dark:border-neutral-800">
                    <p className="text-xs text-slate-400">{filtered.length} total · page {page} of {totalPgs}</p>
                    <div className="flex items-center gap-1">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">← Prev</button>
                        {Array.from({ length: totalPgs }, (_, i) => i + 1).map(n => (
                            <button key={n} onClick={() => setPage(n)}
                                className={cn('w-7 h-7 text-xs rounded-lg transition-colors',
                                    n === page ? 'bg-indigo-600 text-white font-semibold' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800')}>
                                {n}
                            </button>
                        ))}
                        <button onClick={() => setPage(p => Math.min(totalPgs, p + 1))} disabled={page === totalPgs}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">Next →</button>
                    </div>
                </div>
            </WCard>
        </div>
    );
}
