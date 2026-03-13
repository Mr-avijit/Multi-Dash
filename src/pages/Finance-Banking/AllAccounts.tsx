import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Landmark, Search, ChevronDown, Eye, MoreHorizontal, Download,
    RefreshCw, Plus, TrendingUp, TrendingDown, AlertTriangle,
    CheckCircle2, Lock, ArrowUpRight, BadgeIndianRupee, Wallet,
    PiggyBank, CreditCard, Building2, Users, Activity, FileText
} from 'lucide-react';
import CustomerDetail, { type Customer } from './CustomerDetail';
import OnboardCustomer from './OnboardCustomer';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';

// ─── Types ─────────────────────────────────────────────────────────────────
type AccStatus = 'Active' | 'Dormant' | 'Frozen' | 'Closed' | 'NPA';
type AccType = 'Savings' | 'Current' | 'Fixed Deposit' | 'Loan' | 'Salary' | 'NRI' | 'Student';

interface Account {
    id: string; holder: string; cif: string; type: AccType; status: AccStatus;
    branch: string; balance: number; od: number; interestRate: number;
    opened: string; lastTxn: string; ifsc: string; currency: string;
}

// ─── Mock Data ──────────────────────────────────────────────────────────────
const ACCOUNTS: Account[] = [
    { id: 'ACC-8843001', holder: 'Ramesh Gupta', cif: 'CIF-00291', type: 'Savings', status: 'Active', branch: 'Mumbai Main', balance: 284500, od: 0, interestRate: 3.5, opened: '12 Jan 2020', lastTxn: '28 Feb 2026', ifsc: 'SBIN0001234', currency: 'INR' },
    { id: 'ACC-8843002', holder: 'Sunita Verma', cif: 'CIF-00342', type: 'Current', status: 'Active', branch: 'Pune Camp', balance: 1245000, od: 50000, interestRate: 0, opened: '05 Mar 2018', lastTxn: '27 Feb 2026', ifsc: 'SBIN0001235', currency: 'INR' },
    { id: 'ACC-8843003', holder: 'Vikram Nair', cif: 'CIF-00481', type: 'NRI', status: 'Active', branch: 'Delhi Connaught', balance: 4820000, od: 0, interestRate: 4.0, opened: '22 Jun 2021', lastTxn: '28 Feb 2026', ifsc: 'SBIN0001236', currency: 'USD' },
    { id: 'ACC-8843004', holder: 'Anita Shah', cif: 'CIF-00519', type: 'Fixed Deposit', status: 'Active', branch: 'Ahmedabad', balance: 1000000, od: 0, interestRate: 7.1, opened: '10 Sep 2023', lastTxn: '10 Sep 2023', ifsc: 'SBIN0001237', currency: 'INR' },
    { id: 'ACC-8843005', holder: 'Mohit Sharma', cif: 'CIF-00624', type: 'Loan', status: 'NPA', branch: 'Kolkata Park', balance: -480000, od: 480000, interestRate: 11.5, opened: '15 Apr 2022', lastTxn: '01 Jan 2026', ifsc: 'SBIN0001238', currency: 'INR' },
    { id: 'ACC-8843006', holder: 'Preet Kaur', cif: 'CIF-00711', type: 'Salary', status: 'Active', branch: 'Chandigarh', balance: 62000, od: 0, interestRate: 3.0, opened: '01 Feb 2023', lastTxn: '28 Feb 2026', ifsc: 'SBIN0001239', currency: 'INR' },
    { id: 'ACC-8843007', holder: 'Dinesh Rao', cif: 'CIF-00398', type: 'Savings', status: 'Dormant', branch: 'Hyderabad', balance: 12400, od: 0, interestRate: 3.5, opened: '08 Aug 2017', lastTxn: '14 Oct 2024', ifsc: 'SBIN0001240', currency: 'INR' },
    { id: 'ACC-8843008', holder: 'Fatima Mirza', cif: 'CIF-00822', type: 'Current', status: 'Frozen', branch: 'Chennai Anna', balance: 345000, od: 100000, interestRate: 0, opened: '30 Nov 2019', lastTxn: '10 Feb 2026', ifsc: 'SBIN0001241', currency: 'INR' },
    { id: 'ACC-8843009', holder: 'Suresh Pillai', cif: 'CIF-00164', type: 'Loan', status: 'NPA', branch: 'Kochi', balance: -1200000, od: 1200000, interestRate: 9.75, opened: '03 Jul 2021', lastTxn: '01 Dec 2025', ifsc: 'SBIN0001242', currency: 'INR' },
    { id: 'ACC-8843010', holder: 'Kavitha Nair', cif: 'CIF-00937', type: 'Fixed Deposit', status: 'Active', branch: 'Bangalore', balance: 500000, od: 0, interestRate: 6.8, opened: '20 Jan 2024', lastTxn: '20 Jan 2024', ifsc: 'SBIN0001243', currency: 'INR' },
    { id: 'ACC-8843011', holder: 'Arun Joshi', cif: 'CIF-00483', type: 'NRI', status: 'Active', branch: 'Delhi Lajpat', balance: 2100000, od: 0, interestRate: 4.5, opened: '12 Dec 2020', lastTxn: '25 Feb 2026', ifsc: 'SBIN0001244', currency: 'GBP' },
    { id: 'ACC-8843012', holder: 'Riya Bose', cif: 'CIF-01042', type: 'Student', status: 'Active', branch: 'Kolkata Park', balance: 8400, od: 0, interestRate: 4.0, opened: '01 Aug 2024', lastTxn: '28 Feb 2026', ifsc: 'SBIN0001245', currency: 'INR' },
    { id: 'ACC-8843013', holder: 'Manish Patel', cif: 'CIF-00553', type: 'Current', status: 'Active', branch: 'Ahmedabad', balance: 3240000, od: 200000, interestRate: 0, opened: '14 May 2016', lastTxn: '28 Feb 2026', ifsc: 'SBIN0001246', currency: 'INR' },
    { id: 'ACC-8843014', holder: 'Leena Desai', cif: 'CIF-00678', type: 'Savings', status: 'Dormant', branch: 'Surat', balance: 4200, od: 0, interestRate: 3.5, opened: '22 Feb 2019', lastTxn: '03 May 2024', ifsc: 'SBIN0001247', currency: 'INR' },
    { id: 'ACC-8843015', holder: 'Kiran Kumar', cif: 'CIF-00891', type: 'Salary', status: 'Closed', branch: 'Pune IT Park', balance: 0, od: 0, interestRate: 0, opened: '10 Jun 2022', lastTxn: '15 Aug 2025', ifsc: 'SBIN0001248', currency: 'INR' },
];

const balanceTrend = [
    { m: 'Sep', deposits: 82, withdrawals: 61, net: 21 },
    { m: 'Oct', deposits: 95, withdrawals: 78, net: 17 },
    { m: 'Nov', deposits: 88, withdrawals: 70, net: 18 },
    { m: 'Dec', deposits: 110, withdrawals: 95, net: 15 },
    { m: 'Jan', deposits: 102, withdrawals: 83, net: 19 },
    { m: 'Feb', deposits: 118, withdrawals: 88, net: 30 },
];
const accGrowth = [
    { m: 'Sep', total: 12420 }, { m: 'Oct', total: 12850 }, { m: 'Nov', total: 13100 },
    { m: 'Dec', total: 13380 }, { m: 'Jan', total: 13710 }, { m: 'Feb', total: 14088 },
];
const typeData = [
    { n: 'Savings', v: 38, c: '#6366f1' }, { n: 'Current', v: 22, c: '#3b82f6' }, { n: 'Fixed Deposit', v: 16, c: '#f59e0b' },
    { n: 'Loan', v: 12, c: '#ef4444' }, { n: 'NRI', v: 7, c: '#10b981' }, { n: 'Salary', v: 4, c: '#8b5cf6' }, { n: 'Student', v: 1, c: '#06b6d4' },
];
const branchData = [
    { branch: 'Mumbai', bal: 48.2 }, { branch: 'Delhi', bal: 36.4 }, { branch: 'Bangalore', bal: 28.1 },
    { branch: 'Ahmedabad', bal: 22.8 }, { branch: 'Pune', bal: 19.5 }, { branch: 'Kolkata', bal: 15.2 },
];

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });

const stMeta: Record<AccStatus, { cls: string; dot: string; label: string }> = {
    Active: { cls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500', label: 'Active' },
    Dormant: { cls: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500', label: 'Dormant' },
    Frozen: { cls: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', dot: 'bg-sky-500', label: 'Frozen' },
    Closed: { cls: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-slate-500', dot: 'bg-slate-400', label: 'Closed' },
    NPA: { cls: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-500', label: 'NPA' },
};
const typeIcon: Record<AccType, React.ReactNode> = {
    Savings: <PiggyBank size={13} />,
    Current: <Building2 size={13} />,
    'Fixed Deposit': <Lock size={13} />,
    Loan: <Wallet size={13} />,
    Salary: <BadgeIndianRupee size={13} />,
    NRI: <ArrowUpRight size={13} />,
    Student: <Users size={13} />,
};

function WCard({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
    return <div {...fd(delay)} className={cn('bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm', className)}>{children}</div>;
}
const CT = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return <div className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl shadow-xl px-3 py-2 text-xs"><p className="font-semibold mb-1 text-slate-700 dark:text-white">{label}</p>{payload.map((p: any, i: number) => <div key={i} className="flex items-center gap-2 mt-0.5"><div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color ?? p.fill }} /><span className="text-slate-500">{p.name}:</span><span className="font-bold text-slate-800 dark:text-white">{p.value}</span></div>)}</div>;
};
const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : n >= 1000 ? `₹${(n / 1000).toFixed(0)}K` : `₹${n}`;

// ─── Account → Customer mapper for CustomerDetail ───────────────────────────
function toCustomer(a: Account): Customer {
    const statusMap: Record<AccStatus, string> = {
        Active: 'active', Dormant: 'dormant', Frozen: 'dormant', Closed: 'dormant', NPA: 'dormant',
    };
    const risk = a.status === 'NPA' ? 'high' : a.od > 100000 ? 'medium' : 'low';
    const typeMap: Record<AccType, string> = {
        Savings: 'Individual', Current: 'Corporate', 'Fixed Deposit': 'Individual',
        Loan: 'Individual', Salary: 'Individual', NRI: 'NRI', Student: 'Individual',
    };
    const segMap: Record<AccType, string> = {
        Savings: 'Retail', Current: 'SME', 'Fixed Deposit': 'HNI',
        Loan: 'Retail', Salary: 'Retail', NRI: 'NRI', Student: 'Retail',
    };
    return {
        id: a.id,
        name: a.holder,
        type: typeMap[a.type],
        segment: segMap[a.type],
        city: a.branch.split(' ')[0],
        accounts: 1,
        balance: Math.max(0, a.balance),
        loans: a.type === 'Loan' ? 1 : 0,
        cards: a.type === 'Current' || a.type === 'NRI' ? 2 : 1,
        kycStatus: a.status === 'Frozen' ? 'pending' : 'verified',
        risk,
        joinDate: a.opened,
        ltv: Math.abs(a.balance) * 1.4,
        status: statusMap[a.status],
        manager: 'Rajesh Kumar',
    };
}

// ─── Main Component ─────────────────────────────────────────────────────────
export default function AllAccounts() {
    const [search, setSearch] = useState('');
    const [typFil, setTypFil] = useState<'All' | AccType>('All');
    const [stFil, setStFil] = useState<'All' | AccStatus>('All');
    const [sort, setSort] = useState<keyof Account>('balance');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<Account | null>(null);
    const [view, setView] = useState<'list' | 'new'>('list');
    const [refreshing, setRefreshing] = useState(false);
    const PAGE = 10;

    const filtered = useMemo(() => {
        const q = search.toLowerCase();
        let r = ACCOUNTS.filter(a => (typFil === 'All' || a.type === typFil) && (stFil === 'All' || a.status === stFil) && (!q || a.holder.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) || a.cif.toLowerCase().includes(q) || a.branch.toLowerCase().includes(q)));
        return [...r].sort((a, b) => { const av = a[sort] as any, bv = b[sort] as any; return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1); });
    }, [search, typFil, stFil, sort, sortDir]);

    const paged = filtered.slice((page - 1) * PAGE, page * PAGE);
    const totalPgs = Math.max(1, Math.ceil(filtered.length / PAGE));
    const hs = (k: keyof Account) => { if (sort === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSort(k); setSortDir('desc'); } };
    const doRefresh = () => { setRefreshing(true); setSearch(''); setTypFil('All'); setStFil('All'); setPage(1); setTimeout(() => setRefreshing(false), 800); };

    const totalBal = ACCOUNTS.filter(a => a.balance > 0).reduce((s, a) => s + a.balance, 0);
    const totalNPA = ACCOUNTS.filter(a => a.status === 'NPA').reduce((s, a) => s + Math.abs(a.balance), 0);
    const active_n = ACCOUNTS.filter(a => a.status === 'Active').length;
    const dormant_n = ACCOUNTS.filter(a => a.status === 'Dormant').length;
    const frozen_n = ACCOUNTS.filter(a => a.status === 'Frozen').length;
    const npa_n = ACCOUNTS.filter(a => a.status === 'NPA').length;

    // ── Guard: New Account form ───────────────────────────────────────────────
    if (view === 'new') return <OnboardCustomer onBack={() => setView('list')} />;

    // ── Guard: full CustomerDetail when a row is clicked ──────────────────────
    if (selected) return (
        <CustomerDetail customer={toCustomer(selected)} onBack={() => setSelected(null)} />
    );


    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-400 mb-0.5">Account Management</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><Landmark size={22} className="text-indigo-500" />All Accounts</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Savings · Current · Fixed Deposit · Loan · NRI · Salary · Student</p>
                </div>
                <div className="flex items-center gap-3">
                    <button onClick={doRefresh} className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm"><RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} /> Refresh</button>
                    <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm"><Download size={13} /> Export</button>
                    <button onClick={() => setView('new')} className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm shadow-indigo-200 dark:shadow-none"><Plus size={13} /> New Account</button>
                </div>
            </div>

            {/* KPI Widgets */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                    { l: 'Total Accounts', v: ACCOUNTS.length.toString(), icon: <Landmark size={17} />, col: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400', sub: `As of Feb 2026` },
                    { l: 'Active', v: active_n.toString(), icon: <CheckCircle2 size={17} />, col: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400', sub: 'Operational' },
                    { l: 'Dormant', v: dormant_n.toString(), icon: <Activity size={17} />, col: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400', sub: 'No recent txn' },
                    { l: 'Frozen', v: frozen_n.toString(), icon: <Lock size={17} />, col: 'bg-sky-50 dark:bg-sky-900/20 text-sky-600 dark:text-sky-400', sub: 'Compliance hold' },
                    { l: 'NPA Accounts', v: npa_n.toString(), icon: <AlertTriangle size={17} />, col: 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400', sub: 'Non-performing' },
                    { l: 'Total AUM', v: `₹${(totalBal / 10000000).toFixed(1)}Cr`, icon: <BadgeIndianRupee size={17} />, col: 'bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-400', sub: 'Excluding NPA' },
                ].map((k, i) => (
                    <WCard key={k.l} delay={0.05 + i * 0.04} className="p-4">
                        <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center mb-3', k.col)}>{k.icon}</div>
                        <p className="text-xl font-bold text-slate-900 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">{k.l}</p>
                        <p className="text-[10px] text-slate-300 dark:text-neutral-600 mt-1">{k.sub}</p>
                    </WCard>
                ))}
            </div>

            {/* Status Filter Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {([
                    ['All Statuses', '#6366f1', ACCOUNTS.length],
                    ['Active', '#10b981', active_n],
                    ['Dormant', '#f59e0b', dormant_n],
                    ['Frozen', '#0ea5e9', frozen_n],
                    ['NPA', '#ef4444', npa_n],
                ] as const).map(([s, c, n]) => {
                    const key = s === 'All Statuses' ? 'All' : s;
                    const isA = stFil === key;
                    return (
                        <motion.button key={s} {...fd(0.18)} onClick={() => { setStFil(isA ? 'All' : key as any); setPage(1); }}
                            style={isA ? { background: c, borderColor: c } : {}} className={cn('p-3.5 rounded-xl border text-left transition-all hover:shadow-md', isA ? 'border-transparent shadow-md' : 'bg-white dark:bg-neutral-900 border-slate-100 dark:border-neutral-800')}>
                            <div className="flex items-center gap-2 mb-0.5"><div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: isA ? 'rgba(255,255,255,0.7)' : c }} /><span className={cn('text-[10px] font-bold uppercase tracking-wider', isA ? 'text-white/80' : 'text-slate-400')}>{s}</span></div>
                            <p className={cn('text-xl font-bold', isA ? 'text-white' : 'text-slate-800 dark:text-white')}>{n}</p>
                        </motion.button>
                    );
                })}
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Balance Trend */}
                <WCard delay={0.20} className="xl:col-span-2">
                    <div className="px-5 pt-5 pb-3 flex items-center justify-between">
                        <div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Deposit vs Withdrawal Trend</h3><p className="text-xs text-slate-400 mt-0.5">Monthly flow in ₹ Crores</p></div>
                        <div className="flex gap-3 text-[10px] text-slate-400">
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500 inline-block" />Deposits</span>
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400 inline-block" />Withdrawals</span>
                        </div>
                    </div>
                    <div className="px-3 pb-5 h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={balanceTrend} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                <defs>
                                    {[['gi', '#6366f1'], ['gr', '#ef4444']].map(([id, c]) => <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c} stopOpacity={0.18} /><stop offset="100%" stopColor={c} stopOpacity={0} /></linearGradient>)}
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CT />} />
                                <Area isAnimationActive={false} type="monotone" dataKey="deposits" name="Deposits (₹Cr)" stroke="#6366f1" strokeWidth={2} fill="url(#gi)" dot={{ r: 3, fill: '#6366f1' }} />
                                <Area isAnimationActive={false} type="monotone" dataKey="withdrawals" name="Withdrawals (₹Cr)" stroke="#ef4444" strokeWidth={2} fill="url(#gr)" dot={{ r: 3, fill: '#ef4444' }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>
                {/* Account Type Donut */}
                <WCard delay={0.22}>
                    <div className="px-5 pt-5 pb-2"><h3 className="text-sm font-bold text-slate-800 dark:text-white">Account Types</h3><p className="text-xs text-slate-400 mt-0.5">Distribution by type</p></div>
                    <div className="px-3 pb-1 h-[130px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart><Pie isAnimationActive={false} data={typeData} cx="50%" cy="50%" innerRadius={38} outerRadius={58} dataKey="v" stroke="none" paddingAngle={2}>{typeData.map((d, i) => <Cell key={i} fill={d.c} />)}</Pie><Tooltip formatter={(v: any) => [`${v}%`]} contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, fontSize: 11 }} /></PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="px-5 pb-5 space-y-1.5">
                        {typeData.map(d => (
                            <div key={d.n} className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: d.c }} /><span className="text-slate-500 dark:text-slate-400">{d.n}</span></div>
                                <div className="flex items-center gap-2"><div className="w-10 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${d.v}%`, backgroundColor: d.c }} /></div><span className="font-semibold text-slate-700 dark:text-slate-300">{d.v}%</span></div>
                            </div>
                        ))}
                    </div>
                </WCard>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Account Growth */}
                <WCard delay={0.24}>
                    <div className="px-5 pt-5 pb-3"><h3 className="text-sm font-bold text-slate-800 dark:text-white">Total Account Growth</h3><p className="text-xs text-slate-400 mt-0.5">Cumulative accounts opened</p></div>
                    <div className="px-3 pb-5 h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={accGrowth} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                                <defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity={0.15} /><stop offset="100%" stopColor="#10b981" stopOpacity={0} /></linearGradient></defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={['auto', 'auto']} />
                                <Tooltip content={<CT />} />
                                <Line isAnimationActive={false} type="monotone" dataKey="total" name="Total Accounts" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4, fill: '#10b981' }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>
                {/* Branch AUM */}
                <WCard delay={0.25}>
                    <div className="px-5 pt-5 pb-3"><h3 className="text-sm font-bold text-slate-800 dark:text-white">AUM by Branch</h3><p className="text-xs text-slate-400 mt-0.5">Balance in ₹ Crores</p></div>
                    <div className="px-3 pb-5 h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={branchData} layout="vertical" margin={{ top: 0, right: 10, left: 20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" horizontal={false} />
                                <XAxis type="number" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis dataKey="branch" type="category" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={62} />
                                <Tooltip content={<CT />} />
                                <Bar isAnimationActive={false} dataKey="bal" name="AUM (₹Cr)" fill="#6366f1" radius={[0, 6, 6, 0]} barSize={14} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>
            </div>

            {/* NPA Alert Banner */}
            {npa_n > 0 && (
                <div {...fd(0.26)} className="p-4 rounded-2xl bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800/40 flex items-center gap-3">
                    <AlertTriangle size={16} className="text-red-600 dark:text-red-400 flex-shrink-0" />
                    <div className="flex-1">
                        <p className="text-xs font-bold text-red-700 dark:text-red-400">{npa_n} Non-Performing Accounts detected</p>
                        <p className="text-[10px] text-red-500 dark:text-red-500 mt-0.5">Outstanding NPA exposure: ₹{(totalNPA / 100000).toFixed(1)}L — Immediate recovery action recommended</p>
                    </div>
                    <button className="text-[10px] font-bold px-3 py-1.5 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors flex-shrink-0">View NPAs</button>
                </div>
            )}

            {/* Account Registry Table */}
            <WCard delay={0.28}>
                <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-3 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex-1"><h3 className="text-sm font-bold text-slate-800 dark:text-white">Account Registry</h3><p className="text-xs text-slate-400 mt-0.5">{filtered.length} accounts · click row to view</p></div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative"><Search size={13} className="absolute left-3 top-2.5 text-slate-400" /><input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search accounts…" className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 w-40" /></div>
                        {[
                            { v: typFil, fn: (v: any) => { setTypFil(v); setPage(1); }, opts: ['All', 'Savings', 'Current', 'Fixed Deposit', 'Loan', 'Salary', 'NRI', 'Student'], l: 'Type' },
                            { v: stFil, fn: (v: any) => { setStFil(v); setPage(1); }, opts: ['All', 'Active', 'Dormant', 'Frozen', 'NPA', 'Closed'], l: 'Status' },
                        ].map(f => (
                            <div key={f.l} className="relative"><select value={f.v} onChange={e => f.fn(e.target.value)} className="appearance-none pl-3 pr-7 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/40"><option value="All">All {f.l}</option>{f.opts.slice(1).map(o => <option key={o} value={o}>{o}</option>)}</select><ChevronDown size={11} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" /></div>
                        ))}
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[900px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[{ k: 'id', l: 'Account ID' }, { k: 'holder', l: 'Account Holder' }, { k: 'type', l: 'Type' }, { k: 'branch', l: 'Branch' }, { k: 'status', l: 'Status' }, { k: 'balance', l: 'Balance' }, { k: 'interestRate', l: 'Rate' }, { k: 'lastTxn', l: 'Last Txn' }, { k: '', l: '' }].map(h => (
                                    <th key={h.l} onClick={() => h.k && hs(h.k as any)} className={cn('text-[10px] font-semibold text-slate-400 uppercase tracking-wide pb-3 pt-4 px-4 whitespace-nowrap', h.k && 'cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 transition-colors')}>
                                        <div className="flex items-center gap-1">{h.l}{sort === h.k && <span className="text-indigo-500">{sortDir === 'asc' ? '↑' : '↓'}</span>}</div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="wait">
                                {paged.map((a, i) => {
                                    const sm = stMeta[a.status];
                                    const isNeg = a.balance < 0;
                                    return (
                                        <tr key={a.id}
                                            onClick={() => setSelected(a)} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-colors group cursor-pointer">
                                            <td className="py-3.5 px-4"><span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400">{a.id}</span></td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-7 h-7 rounded-full bg-indigo-100 dark:bg-indigo-900/20 flex items-center justify-center flex-shrink-0"><span className="text-[9px] font-bold text-indigo-700 dark:text-indigo-400">{a.holder.split(' ').map(n => n[0]).join('').slice(0, 2)}</span></div>
                                                    <div><p className="text-xs font-semibold text-slate-800 dark:text-white">{a.holder}</p><p className="text-[10px] text-slate-400">{a.cif}</p></div>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4"><div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">{typeIcon[a.type]}<span className="text-xs">{a.type}</span></div></td>
                                            <td className="py-3.5 px-4"><p className="text-xs text-slate-600 dark:text-slate-400">{a.branch}</p></td>
                                            <td className="py-3.5 px-4"><div className="flex items-center gap-1.5"><div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', sm.dot)} /><span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', sm.cls)}>{a.status}</span></div></td>
                                            <td className="py-3.5 px-4"><p className={cn('text-xs font-bold', isNeg ? 'text-red-600 dark:text-red-400' : 'text-slate-800 dark:text-white')}>{fmt(Math.abs(a.balance))}{isNeg && <span className="text-[9px] ml-1 text-red-400">(OD)</span>}</p></td>
                                            <td className="py-3.5 px-4"><span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{a.interestRate > 0 ? `${a.interestRate}%` : '—'}</span></td>
                                            <td className="py-3.5 px-4"><p className="text-[10px] text-slate-400 whitespace-nowrap">{a.lastTxn}</p></td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button onClick={e => { e.stopPropagation(); setSelected(a); }} className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-600 hover:bg-indigo-100 transition-colors"><Eye size={12} /></button>
                                                    <button onClick={e => e.stopPropagation()} className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:text-slate-700 transition-colors"><MoreHorizontal size={12} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
                <div className="flex items-center justify-between px-4 py-4 border-t border-slate-100 dark:border-neutral-800">
                    <p className="text-xs text-slate-400">{filtered.length} accounts · page {page} of {totalPgs}</p>
                    <div className="flex items-center gap-1">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">← Prev</button>
                        {Array.from({ length: totalPgs }, (_, i) => i + 1).map(n => <button key={n} onClick={() => setPage(n)} className={cn('w-7 h-7 text-xs rounded-lg transition-colors', n === page ? 'bg-indigo-600 text-white font-semibold' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800')}>{n}</button>)}
                        <button onClick={() => setPage(p => Math.min(totalPgs, p + 1))} disabled={page === totalPgs} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">Next →</button>
                    </div>
                </div>
            </WCard>
        </div>
    );
}
