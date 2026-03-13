import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    UserPlus, CheckCircle2, Clock, XCircle, AlertCircle,
    Search, Download, ChevronDown, ArrowUpRight, ArrowDownRight,
    Eye, MoreHorizontal, Activity, FileText, Building2, Globe,
    Smartphone, Users, TrendingUp, Zap, Plus, Filter, RefreshCw,
    BarChart2, Shield, Star, ArrowRight, ChevronRight
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';
import OnboardCustomer from './OnboardCustomer';
import CustomerDetail, { type Customer } from './CustomerDetail';
import OnboardingProcessViewer from './OnboardingProcessViewer';

type AppStatus = 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected' | 'pending_docs';
type Channel = 'Branch' | 'Online' | 'Agent' | 'Mobile App';
type AcctType = 'Savings' | 'Current' | 'Fixed Deposit' | 'NRI' | 'Student' | 'Salary' | 'Joint';

interface OnboardApp {
    id: string; customerName: string; mobile: string;
    acctType: AcctType; channel: Channel; status: AppStatus;
    progress: number; branch: string; rm: string;
    startedOn: string; lastAction: string; depositAmt: number;
}

const dailyApps = [
    { d: '19 Feb', started: 22, approved: 17, rejected: 3 },
    { d: '20 Feb', started: 28, approved: 22, rejected: 2 },
    { d: '21 Feb', started: 19, approved: 14, rejected: 4 },
    { d: '22 Feb', started: 34, approved: 26, rejected: 3 },
    { d: '23 Feb', started: 31, approved: 24, rejected: 2 },
    { d: '24 Feb', started: 25, approved: 20, rejected: 3 },
    { d: '25 Feb', started: 38, approved: 30, rejected: 4 },
    { d: '26 Feb', started: 42, approved: 33, rejected: 3 },
    { d: '27 Feb', started: 36, approved: 28, rejected: 5 },
    { d: '28 Feb', started: 14, approved: 0, rejected: 0 },
];
const weeklyTAT = [
    { d: 'Mon', tat: 2.8, target: 2.5 }, { d: 'Tue', tat: 2.5, target: 2.5 },
    { d: 'Wed', tat: 3.1, target: 2.5 }, { d: 'Thu', tat: 2.2, target: 2.5 },
    { d: 'Fri', tat: 2.4, target: 2.5 }, { d: 'Sat', tat: 1.9, target: 2.5 }, { d: 'Sun', tat: 1.7, target: 2.5 },
];
const channelMix = [
    { name: 'Branch', value: 38, color: '#6366f1' },
    { name: 'Online', value: 31, color: '#10b981' },
    { name: 'Mobile App', value: 22, color: '#f59e0b' },
    { name: 'Agent', value: 9, color: '#3b82f6' },
];
const acctMix = [
    { name: 'Savings', value: 42, color: '#6366f1' },
    { name: 'Current', value: 18, color: '#10b981' },
    { name: 'Salary', value: 16, color: '#f59e0b' },
    { name: 'Fixed Dep.', value: 12, color: '#3b82f6' },
    { name: 'NRI', value: 6, color: '#8b5cf6' },
    { name: 'Student', value: 4, color: '#06b6d4' },
    { name: 'Joint', value: 2, color: '#f97316' },
];
const funnelSteps = [
    { label: 'Form Started', val: 8241, pct: 100, color: '#6366f1' },
    { label: 'Docs Uploaded', val: 7614, pct: 92, color: '#818cf8' },
    { label: 'KYC Verified', val: 6890, pct: 84, color: '#a5b4fc' },
    { label: 'Credit Check', val: 6410, pct: 78, color: '#10b981' },
    { label: 'Acct Opened', val: 5981, pct: 73, color: '#34d399' },
];
const branchData = [
    { branch: 'Main Br.', apps: 124, approved: 108, tat: 2.1 },
    { branch: 'Pune Br.', apps: 98, approved: 84, tat: 2.8 },
    { branch: 'Bangalore', apps: 112, approved: 95, tat: 2.3 },
    { branch: 'Delhi Br.', apps: 87, approved: 77, tat: 3.1 },
    { branch: 'Chennai', apps: 64, approved: 54, tat: 2.6 },
];

const APPS: OnboardApp[] = [
    { id: 'OB-20481', customerName: 'Aarav Sharma', mobile: '+91 98765 4821', acctType: 'Savings', channel: 'Online', status: 'approved', progress: 100, branch: 'Main Branch', rm: 'Rahul M.', startedOn: '27 Feb 10:22', lastAction: '28 Feb 09:10', depositAmt: 25000 },
    { id: 'OB-20482', customerName: 'Priya Mehta', mobile: '+91 87654 3219', acctType: 'Salary', channel: 'Branch', status: 'under_review', progress: 85, branch: 'Pune Branch', rm: 'Priya S.', startedOn: '27 Feb 14:40', lastAction: '28 Feb 08:30', depositAmt: 10000 },
    { id: 'OB-20483', customerName: 'Vikram Patel', mobile: '+91 76543 2108', acctType: 'NRI', channel: 'Online', status: 'pending_docs', progress: 70, branch: 'NRI Desk', rm: 'Sunita R.', startedOn: '27 Feb 11:00', lastAction: '27 Feb 18:00', depositAmt: 50000 },
    { id: 'OB-20484', customerName: 'Anjali Kapoor', mobile: '+91 65432 1097', acctType: 'Savings', channel: 'Mobile App', status: 'submitted', progress: 95, branch: 'Delhi Branch', rm: 'Kiran N.', startedOn: '28 Feb 07:30', lastAction: '28 Feb 07:45', depositAmt: 15000 },
    { id: 'OB-20485', customerName: 'Mohan Das', mobile: '+91 54321 0986', acctType: 'Current', channel: 'Branch', status: 'rejected', progress: 100, branch: 'Kolkata Br.', rm: 'Rahul M.', startedOn: '26 Feb 09:30', lastAction: '27 Feb 15:20', depositAmt: 5000 },
    { id: 'OB-20486', customerName: 'Nisha Gupta', mobile: '+91 43210 9875', acctType: 'Fixed Deposit', channel: 'Branch', status: 'approved', progress: 100, branch: 'Main Branch', rm: 'Priya S.', startedOn: '25 Feb 11:00', lastAction: '26 Feb 10:00', depositAmt: 100000 },
    { id: 'OB-20487', customerName: 'Siddharth Kumar', mobile: '+91 32109 8764', acctType: 'Student', channel: 'Online', status: 'draft', progress: 40, branch: 'Chennai Br.', rm: 'Unassigned', startedOn: '28 Feb 08:00', lastAction: '28 Feb 08:10', depositAmt: 2000 },
    { id: 'OB-20488', customerName: 'Fatima Khan', mobile: '+91 21098 7653', acctType: 'Savings', channel: 'Agent', status: 'under_review', progress: 80, branch: 'Bangalore HQ', rm: 'Amit T.', startedOn: '27 Feb 16:00', lastAction: '28 Feb 07:00', depositAmt: 8000 },
    { id: 'OB-20489', customerName: 'Arjun Singh', mobile: '+91 10987 6542', acctType: 'Joint', channel: 'Branch', status: 'pending_docs', progress: 65, branch: 'Jaipur Br.', rm: 'Deepak R.', startedOn: '27 Feb 13:00', lastAction: '27 Feb 17:30', depositAmt: 20000 },
    { id: 'OB-20490', customerName: 'Meera Iyer', mobile: '+91 90876 5431', acctType: 'Savings', channel: 'Mobile App', status: 'submitted', progress: 90, branch: 'Bangalore HQ', rm: 'Kiran N.', startedOn: '28 Feb 06:45', lastAction: '28 Feb 06:50', depositAmt: 12000 },
];

const up = (d = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });

const statusMeta: Record<AppStatus, { label: string; cls: string; dot: string }> = {
    draft: { label: 'Draft', cls: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
    submitted: { label: 'Submitted', cls: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', dot: 'bg-sky-500' },
    under_review: { label: 'Under Review', cls: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500' },
    approved: { label: 'Approved', cls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    rejected: { label: 'Rejected', cls: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-500' },
    pending_docs: { label: 'Pending Docs', cls: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400', dot: 'bg-orange-500' },
};

const chanIcon: Record<Channel, React.ReactNode> = {
    Branch: <Building2 size={11} />, Online: <Globe size={11} />,
    'Mobile App': <Smartphone size={11} />, Agent: <Users size={11} />,
};

function Card({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
    return (
        <div {...up(delay)} className={cn('bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm', className)}>
            {children}
        </div>
    );
}

const TT = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-semibold text-slate-700 dark:text-white mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex items-center gap-2 mt-0.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color ?? p.fill }} />
                    <span className="text-slate-500">{p.name}:</span>
                    <span className="font-bold text-slate-800 dark:text-white">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

export default function CustomerOnboarding() {
    const [view, setView] = useState<'overview' | 'wizard' | 'detail' | 'process'>('overview');
    const [search, setSearch] = useState('');
    const [statusFil, setStatusFil] = useState<'All' | AppStatus>('All');
    const [channelFil, setChannelFil] = useState<'All' | Channel>('All');
    const [sortKey, setSortKey] = useState<keyof OnboardApp>('startedOn');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
    const PAGE_SIZE = 6;

    const toCustomer = (a: OnboardApp): Customer => ({
        id: a.id, name: a.customerName, type: a.acctType === 'NRI' ? 'NRI' : 'Individual',
        segment: a.depositAmt >= 100000 ? 'HNI' : a.depositAmt >= 50000 ? 'Prime' : 'Regular',
        city: a.branch.replace(/ Branch| HQ| Br\.| Desk/g, ''),
        accounts: 1, balance: a.depositAmt, loans: 0,
        cards: (a.acctType === 'Current' || a.acctType === 'Salary') ? 1 : 0,
        kycStatus: a.status === 'approved' ? 'Verified' : a.status === 'pending_docs' ? 'Pending' : 'In Review',
        risk: a.depositAmt >= 100000 ? 'Medium' : 'Low',
        joinDate: a.startedOn, ltv: Math.round(a.progress * 0.8),
        status: a.status === 'approved' ? 'Active' : 'Onboarding',
        manager: a.rm === 'Unassigned' ? 'TBD' : a.rm,
    });

    const filtered = useMemo(() => {
        let rows = APPS.filter(a => {
            const q = search.toLowerCase();
            return (statusFil === 'All' || a.status === statusFil)
                && (channelFil === 'All' || a.channel === channelFil)
                && (!q || a.customerName.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) || a.mobile.includes(q));
        });
        return [...rows].sort((a, b) => {
            const av = a[sortKey] as any, bv = b[sortKey] as any;
            return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
    }, [search, statusFil, channelFil, sortKey, sortDir]);

    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPgs = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const total = APPS.length;
    const approved = APPS.filter(a => a.status === 'approved').length;
    const rejected = APPS.filter(a => a.status === 'rejected').length;
    const pending = APPS.filter(a => ['pending_docs', 'draft'].includes(a.status)).length;
    const inReview = APPS.filter(a => ['under_review', 'submitted'].includes(a.status)).length;
    const approvalRate = Math.round((approved / (approved + rejected)) * 100);
    const avgProgress = Math.round(APPS.reduce((s, a) => s + a.progress, 0) / total);
    const totalDeposit = APPS.filter(a => a.status === 'approved').reduce((s, a) => s + a.depositAmt, 0);

    if (view === 'wizard') return <OnboardCustomer onBack={() => setView('overview')} />;
    if (view === 'process') return <OnboardingProcessViewer onBack={() => setView('overview')} onStartOnboarding={() => setView('wizard')} />;
    if (view === 'detail' && selectedCustomer) return <CustomerDetail customer={selectedCustomer} onBack={() => { setView('overview'); setSelectedCustomer(null); }} />;

    const kpis = [
        { label: 'Total Applications', value: total, delta: '+12 today', up: true, icon: <FileText size={18} />, color: 'indigo', sub: 'All time' },
        { label: 'Pending / Draft', value: pending, delta: 'Needs action', up: false, icon: <Clock size={18} />, color: 'amber', sub: 'Awaiting' },
        { label: 'Under Review', value: inReview, delta: 'Processing', up: true, icon: <Eye size={18} />, color: 'sky', sub: 'In pipeline' },
        { label: 'Approved Today', value: approved, delta: `${approvalRate}% rate`, up: true, icon: <CheckCircle2 size={18} />, color: 'emerald', sub: 'Successful' },
        { label: 'Rejected', value: rejected, delta: 'Review req.', up: false, icon: <XCircle size={18} />, color: 'rose', sub: 'Declined' },
        { label: 'Avg. Completion', value: `${avgProgress}%`, delta: 'of all steps', up: true, icon: <Activity size={18} />, color: 'violet', sub: 'Progress' },
    ];

    const colorMap: Record<string, { icon: string; ring: string; text: string }> = {
        indigo: { icon: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400', ring: 'ring-indigo-100 dark:ring-indigo-900/30', text: 'text-indigo-600 dark:text-indigo-400' },
        amber: { icon: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400', ring: 'ring-amber-100 dark:ring-amber-900/30', text: 'text-amber-600 dark:text-amber-400' },
        sky: { icon: 'bg-sky-50 dark:bg-sky-900/20 text-sky-600 dark:text-sky-400', ring: 'ring-sky-100 dark:ring-sky-900/30', text: 'text-sky-600 dark:text-sky-400' },
        emerald: { icon: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400', ring: 'ring-emerald-100 dark:ring-emerald-900/30', text: 'text-emerald-600 dark:text-emerald-400' },
        rose: { icon: 'bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400', ring: 'ring-rose-100 dark:ring-rose-900/30', text: 'text-rose-600 dark:text-rose-400' },
        violet: { icon: 'bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400', ring: 'ring-violet-100 dark:ring-violet-900/30', text: 'text-violet-600 dark:text-violet-400' },
    };

    return (
        <div className="space-y-6 pb-10">

            {/* Header */}
            <div {...up(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 px-2 py-0.5 rounded-full">Account Management</span>
                        <ChevronRight size={12} className="text-slate-400" />
                        <span className="text-[10px] text-slate-500">Account Opening Requests</span>
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Account Opening Requests</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Real-time pipeline · KYC · Compliance · Activation</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <button className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-700 transition-all shadow-sm">
                        <RefreshCw size={13} /> Refresh
                    </button>
                    <button className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-all shadow-sm">
                        <Download size={13} /> Export
                    </button>
                    <button onClick={() => setView('process')} className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl border border-indigo-200 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 transition-all shadow-sm">
                        <FileText size={13} /> Process Guide
                    </button>
                    <button onClick={() => setView('wizard')} className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-all shadow-md shadow-indigo-200 dark:shadow-none">
                        <Plus size={14} /> New Application
                    </button>
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {kpis.map((k, i) => {
                    const c = colorMap[k.color];
                    return (
                        <Card key={k.label} delay={0.05 + i * 0.04} className="p-4 hover:shadow-md transition-shadow group">
                            <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110', c.icon)}>
                                {k.icon}
                            </div>
                            <p className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">{k.value}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">{k.label}</p>
                            <div className={cn('flex items-center gap-1 mt-2 text-[10px] font-semibold', k.up ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500')}>
                                {k.up ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}{k.delta}
                            </div>
                        </Card>
                    );
                })}
            </div>

            {/* Status Filter Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {(['draft', 'submitted', 'under_review', 'approved', 'rejected', 'pending_docs'] as AppStatus[]).map((s, i) => {
                    const m = statusMeta[s];
                    const n = APPS.filter(a => a.status === s).length;
                    const isActive = statusFil === s;
                    return (
                        <motion.button key={s} {...up(0.14 + i * 0.03)}
                            onClick={() => { setStatusFil(isActive ? 'All' : s); setPage(1); }}
                            className={cn('p-3.5 rounded-xl border text-left transition-all hover:shadow-md',
                                isActive ? 'bg-indigo-600 border-indigo-600 shadow-sm' : 'bg-white dark:bg-neutral-900 border-slate-100 dark:border-neutral-800')}>
                            <div className={cn('w-1.5 h-1.5 rounded-full mb-2', isActive ? 'bg-white' : m.dot)} />
                            <p className={cn('text-lg font-bold', isActive ? 'text-white' : 'text-slate-800 dark:text-white')}>{n}</p>
                            <p className={cn('text-[10px] font-medium mt-0.5', isActive ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400')}>{m.label}</p>
                            <p className={cn('text-[9px] mt-1', isActive ? 'text-indigo-200' : 'text-slate-400')}>{Math.round((n / total) * 100)}% of total</p>
                        </motion.button>
                    );
                })}
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <Card delay={0.18} className="xl:col-span-2">
                    <div className="px-5 pt-5 pb-3 flex items-start justify-between">
                        <div>
                            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Daily Application Volume</h3>
                            <p className="text-xs text-slate-400 mt-0.5">Started, approved & rejected — 10 days</p>
                        </div>
                        <div className="flex items-center gap-3 text-[10px] text-slate-400">
                            {[['#6366f1', 'Started'], ['#10b981', 'Approved'], ['#f87171', 'Rejected']].map(([c, n]) => (
                                <span key={n} className="flex items-center gap-1"><span className="w-2 h-2 rounded-full inline-block" style={{ background: c }} />{n}</span>
                            ))}
                        </div>
                    </div>
                    <div className="px-3 pb-5 h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={dailyApps} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gS" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6366f1" stopOpacity={0.25} /><stop offset="100%" stopColor="#6366f1" stopOpacity={0} /></linearGradient>
                                    <linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity={0.2} /><stop offset="100%" stopColor="#10b981" stopOpacity={0} /></linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="d" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<TT />} />
                                <Area isAnimationActive={false} type="monotone" dataKey="started" name="Started" stroke="#6366f1" strokeWidth={2.5} fill="url(#gS)" dot={false} />
                                <Area isAnimationActive={false} type="monotone" dataKey="approved" name="Approved" stroke="#10b981" strokeWidth={2} fill="url(#gA)" dot={{ r: 3, fill: '#10b981' }} />
                                <Area isAnimationActive={false} type="monotone" dataKey="rejected" name="Rejected" stroke="#f87171" strokeWidth={2} fill="none" strokeDasharray="4 2" dot={{ r: 2, fill: '#f87171' }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <Card delay={0.20}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Channel Mix</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Applications by channel</p>
                    </div>
                    <div className="px-3 pb-2 h-[140px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={channelMix} cx="50%" cy="50%" innerRadius={42} outerRadius={65} dataKey="value" stroke="none" paddingAngle={3}>
                                    {channelMix.map((d, i) => <Cell key={i} fill={d.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any, n: any) => [`${v}%`, n]} contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 11 }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="px-5 pb-5 space-y-1.5">
                        {channelMix.map(d => (
                            <div key={d.name} className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} /><span className="text-slate-500 dark:text-slate-400">{d.name}</span></div>
                                <div className="flex items-center gap-2">
                                    <div className="w-14 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <div className="h-full rounded-full" style={{ width: `${d.value}%`, backgroundColor: d.color }} />
                                    </div>
                                    <span className="font-semibold text-slate-700 dark:text-slate-300 w-8 text-right">{d.value}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Conversion Funnel */}
                <Card delay={0.22}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Conversion Funnel</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Lifecycle drop-off analysis</p>
                    </div>
                    <div className="px-5 pb-5 space-y-2">
                        {funnelSteps.map((s, i) => (
                            <div key={s.label}>
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-[10px] text-slate-500 dark:text-slate-400">{s.label}</span>
                                    <span className="text-[10px] font-bold" style={{ color: s.color }}>{s.val.toLocaleString()}</span>
                                </div>
                                <div className="h-5 bg-slate-50 dark:bg-neutral-800 rounded-lg overflow-hidden">
                                    <div className="h-full rounded-lg flex items-center pl-2" style={{ backgroundColor: s.color + '22', width: `${s.pct}%` }}>
                                        <div className="h-2 rounded-full w-full" style={{ backgroundColor: s.color }} />
                                    </div>
                                </div>
                                <p className="text-[9px] text-slate-400 mt-0.5 text-right">{s.pct}% conversion</p>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Account Type Distribution */}
                <Card delay={0.24}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Account Type Mix</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Applications by product</p>
                    </div>
                    <div className="px-3 pb-5 h-[210px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={acctMix} layout="vertical" margin={{ top: 0, right: 10, left: 14, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" horizontal={false} />
                                <XAxis type="number" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                                <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={75} />
                                <Tooltip formatter={(v: any) => [`${v}%`]} contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 11 }} />
                                {acctMix.map((d, i) => <Bar isAnimationActive={false} key={i} dataKey="value" name={d.name} fill={d.color} radius={[0, 4, 4, 0]} barSize={11} />)}
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* TAT + Branch */}
                <Card delay={0.26}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Processing TAT</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Days to approve — vs 2.5d target</p>
                    </div>
                    <div className="px-3 pb-3 h-[120px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={weeklyTAT} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="d" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<TT />} />
                                <Line isAnimationActive={false} type="monotone" dataKey="tat" name="TAT (days)" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 3, fill: '#6366f1' }} />
                                <Line isAnimationActive={false} type="monotone" dataKey="target" name="Target" stroke="#10b981" strokeWidth={1.5} strokeDasharray="4 2" dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="px-5 pb-4 border-t border-slate-100 dark:border-neutral-800 pt-3 space-y-1.5">
                        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Branch Leaderboard</p>
                        {branchData.map((b, i) => (
                            <div key={b.branch} className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-bold text-slate-300 dark:text-neutral-600 w-4">{i + 1}</span>
                                    <span className="text-slate-600 dark:text-slate-400 truncate">{b.branch}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] text-slate-400">{b.approved}/{b.apps}</span>
                                    <span className={cn('text-[10px] font-bold', b.tat > 2.8 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400')}>{b.tat}d</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* CTA Banner */}
            <div {...up(0.28)} className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 p-5 shadow-lg shadow-indigo-200 dark:shadow-none">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-56 h-56 bg-white rounded-full -translate-y-28 translate-x-28" />
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-white rounded-full translate-y-20 -translate-x-20" />
                </div>
                <div className="relative flex items-center justify-between gap-4 flex-wrap">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <Star size={14} className="text-yellow-300" />
                            <span className="text-xs font-semibold text-indigo-200">8 Account Types · Full KYC Pipeline</span>
                        </div>
                        <h3 className="text-base font-bold text-white">Ready to Onboard a New Customer?</h3>
                        <p className="text-xs text-indigo-200 mt-0.5">Digital KYC · AML Screening · Instant Activation · All 8 account types supported</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={() => setView('process')} className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl bg-white/10 border border-white/30 text-white hover:bg-white/20 transition-colors">
                            <FileText size={13} /> View Process Guide
                        </button>
                        <button onClick={() => setView('wizard')} className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 transition-colors shadow-sm">
                            <Plus size={14} /> Start Onboarding
                        </button>
                    </div>
                </div>
            </div>

            {/* Application Table */}
            <Card delay={0.30}>
                <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-3 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex-1">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Application Registry</h3>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} applications · showing {paged.length}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-2.5 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search name, ID…"
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 w-40" />
                        </div>
                        {[
                            { val: statusFil, set: (v: any) => { setStatusFil(v); setPage(1); }, options: [['All', 'All Status'], ...(['draft', 'submitted', 'under_review', 'approved', 'rejected', 'pending_docs'] as AppStatus[]).map(s => [s, statusMeta[s].label])] },
                            { val: channelFil, set: (v: any) => { setChannelFil(v); setPage(1); }, options: [['All', 'All Channels'], ...(['Branch', 'Online', 'Mobile App', 'Agent'] as Channel[]).map(c => [c, c])] },
                        ].map((f, fi) => (
                            <div key={fi} className="relative">
                                <select value={f.val} onChange={e => f.set(e.target.value)}
                                    className="appearance-none pl-3 pr-7 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/40">
                                    {f.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                                </select>
                                <ChevronDown size={11} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
                            </div>
                        ))}
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[820px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[['id', 'App ID'], ['customerName', 'Applicant'], ['acctType', 'Type'], ['channel', 'Channel'], ['status', 'Status'], ['progress', 'Progress'], ['rm', 'RM'], ['startedOn', 'Started'], ['depositAmt', 'Deposit'], ['', '']].map(([k, l]) => (
                                    <th key={l} onClick={() => k && (sortKey === k ? setSortDir(d => d === 'asc' ? 'desc' : 'asc') : (setSortKey(k as any), setSortDir('desc')))}
                                        className={cn('text-[10px] font-semibold text-slate-400 uppercase tracking-wide pb-3 pt-4 px-4 whitespace-nowrap', k && 'cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 transition-colors')}>
                                        <div className="flex items-center gap-1">{l}{sortKey === k && <span className="text-indigo-500">{sortDir === 'asc' ? '↑' : '↓'}</span>}</div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="wait">
                                {paged.map((a, i) => {
                                    const sm = statusMeta[a.status];
                                    return (
                                        <tr key={a.id}
                                            onClick={() => { setSelectedCustomer(toCustomer(a)); setView('detail'); }}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-indigo-50/40 dark:hover:bg-indigo-900/10 transition-colors group cursor-pointer">
                                            <td className="py-3.5 px-4"><span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400">{a.id}</span></td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-2.5">
                                                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0">
                                                        {a.customerName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-semibold text-slate-800 dark:text-white">{a.customerName}</p>
                                                        <p className="text-[10px] text-slate-400">{a.mobile}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4"><span className="text-xs text-slate-600 dark:text-slate-400">{a.acctType}</span></td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-1.5 text-slate-400">
                                                    {chanIcon[a.channel]}<span className="text-[10px] text-slate-500 dark:text-slate-400">{a.channel}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', sm.dot)} />
                                                    <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', sm.cls)}>{sm.label}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div className="w-20">
                                                    <div className="flex items-center justify-between mb-1"><span className="text-[10px] text-slate-400">{a.progress}%</span></div>
                                                    <div className="w-full h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                        <div className={cn('h-full rounded-full', a.status === 'approved' ? 'bg-emerald-500' : a.status === 'rejected' ? 'bg-red-500' : 'bg-indigo-500')} />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4"><span className={cn('text-[10px] font-medium', a.rm === 'Unassigned' ? 'text-amber-600' : 'text-slate-600 dark:text-slate-400')}>{a.rm}</span></td>
                                            <td className="py-3.5 px-4"><p className="text-[10px] text-slate-500 whitespace-nowrap">{a.startedOn}</p></td>
                                            <td className="py-3.5 px-4"><p className="text-xs font-semibold text-slate-700 dark:text-slate-300">₹{a.depositAmt.toLocaleString('en-IN')}</p></td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button onClick={e => { e.stopPropagation(); setSelectedCustomer(toCustomer(a)); setView('detail'); }}
                                                        className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors">
                                                        <Eye size={12} />
                                                    </button>
                                                    <button onClick={e => { e.stopPropagation(); setView('wizard'); }}
                                                        className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-600 hover:bg-indigo-100 transition-colors">
                                                        <Plus size={12} />
                                                    </button>
                                                    <button onClick={e => e.stopPropagation()}
                                                        className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:text-slate-700 transition-colors">
                                                        <MoreHorizontal size={12} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
                <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100 dark:border-neutral-800">
                    <p className="text-xs text-slate-400">{filtered.length} total · page {page} of {totalPgs}</p>
                    <div className="flex items-center gap-1">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">← Prev</button>
                        {Array.from({ length: totalPgs }, (_, i) => i + 1).map(n => (
                            <button key={n} onClick={() => setPage(n)}
                                className={cn('w-7 h-7 text-xs rounded-lg transition-colors', n === page ? 'bg-indigo-600 text-white font-semibold' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800')}>
                                {n}
                            </button>
                        ))}
                        <button onClick={() => setPage(p => Math.min(totalPgs, p + 1))} disabled={page === totalPgs}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">Next →</button>
                    </div>
                </div>
            </Card>
        </div>
    );
}
