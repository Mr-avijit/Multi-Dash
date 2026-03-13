import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Shield, CheckCircle2, XCircle, Clock, AlertTriangle,
    Search, Download, ChevronDown, ArrowUpRight, ArrowDownRight,
    Eye, MoreHorizontal, RefreshCw, UserCheck, User,
    FileText, Fingerprint, Camera, Globe, Flag,
    Activity, BarChart2, TrendingUp, Filter, Zap,
    AlertCircle, Check, X, Calendar, Timer, Star
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line,
    PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer
} from 'recharts';
import KYCCaseDetail from './KYCCaseDetail';

// ─── Types ────────────────────────────────────────────────────────────────────
type KYCStatus = 'pending' | 'in_review' | 'verified' | 'rejected' | 'expired' | 're_kyc';
type DocType = 'Aadhaar' | 'PAN' | 'Passport' | 'Voter ID' | 'Driver\'s License';
type RiskClass = 'Low' | 'Medium' | 'High' | 'PEP';
type Priority = 'Critical' | 'High' | 'Normal' | 'Low';
type CustType = 'Individual' | 'Corporate' | 'NRI' | 'Minor';

interface KYCCase {
    id: string;
    customerId: string;
    customerName: string;
    custType: CustType;
    docType: DocType;
    docNumber: string;
    status: KYCStatus;
    riskClass: RiskClass;
    priority: Priority;
    submittedOn: string;
    lastUpdated: string;
    assignedTo: string;
    tat: number;           // hours since submission
    tatLimit: number;      // SLA hours
    flags: string[];
    branch: string;
    country: string;
}

// ─── Mock Data ─────────────────────────────────────────────────────────────────
const dailyVolume = [
    { d: '19 Feb', submitted: 48, verified: 41, rejected: 7 },
    { d: '20 Feb', submitted: 52, verified: 44, rejected: 5 },
    { d: '21 Feb', submitted: 39, verified: 33, rejected: 6 },
    { d: '22 Feb', submitted: 61, verified: 53, rejected: 8 },
    { d: '23 Feb', submitted: 55, verified: 49, rejected: 4 },
    { d: '24 Feb', submitted: 43, verified: 38, rejected: 5 },
    { d: '25 Feb', submitted: 67, verified: 58, rejected: 9 },
    { d: '26 Feb', submitted: 71, verified: 62, rejected: 7 },
    { d: '27 Feb', submitted: 58, verified: 51, rejected: 6 },
    { d: '28 Feb', submitted: 44, verified: 0, rejected: 0 }, // today — in progress
];

const funnelData = [
    { name: 'Submitted', value: 4646, fill: '#6366f1' },
    { name: 'Docs Received', value: 4212, fill: '#818cf8' },
    { name: 'Under Review', value: 3841, fill: '#a5b4fc' },
    { name: 'Verified', value: 3598, fill: '#10b981' },
    { name: 'Rejected', value: 244, fill: '#f87171' },
];

const docTypeMix = [
    { name: 'Aadhaar', value: 42, color: '#6366f1' },
    { name: 'PAN', value: 28, color: '#10b981' },
    { name: 'Passport', value: 14, color: '#f59e0b' },
    { name: 'Voter ID', value: 10, color: '#3b82f6' },
    { name: "Driver's License", value: 6, color: '#8b5cf6' },
];

const riskTrend = [
    { m: 'Sep', low: 198, medium: 62, high: 18, pep: 4 },
    { m: 'Oct', low: 214, medium: 58, high: 22, pep: 3 },
    { m: 'Nov', low: 231, medium: 71, high: 17, pep: 5 },
    { m: 'Dec', low: 248, medium: 68, high: 24, pep: 6 },
    { m: 'Jan', low: 266, medium: 74, high: 19, pep: 4 },
    { m: 'Feb', low: 281, medium: 79, high: 21, pep: 5 },
];

const officerStats = [
    { officer: 'Rahul M.', reviewed: 142, approved: 134, rejected: 8, avgTat: 3.2 },
    { officer: 'Priya S.', reviewed: 128, approved: 119, rejected: 9, avgTat: 3.8 },
    { officer: 'Amit T.', reviewed: 114, approved: 108, rejected: 6, avgTat: 2.9 },
    { officer: 'Sunita R.', reviewed: 138, approved: 129, rejected: 9, avgTat: 4.1 },
    { officer: 'Kiran N.', reviewed: 101, approved: 95, rejected: 6, avgTat: 3.5 },
];

const tatTrend = [
    { d: 'Mon', tat: 4.2 }, { d: 'Tue', tat: 3.9 }, { d: 'Wed', tat: 4.8 },
    { d: 'Thu', tat: 3.4 }, { d: 'Fri', tat: 3.1 }, { d: 'Sat', tat: 2.8 }, { d: 'Sun', tat: 2.1 },
];

const CASES: KYCCase[] = [
    { id: 'KYC-98421', customerId: 'IND-00841', customerName: 'Aarav Sharma', custType: 'Individual', docType: 'Aadhaar', docNumber: 'XXXX XXXX 4821', status: 'pending', riskClass: 'Low', priority: 'Normal', submittedOn: '28 Feb 09:12', lastUpdated: '28 Feb 09:12', assignedTo: 'Rahul M.', tat: 2, tatLimit: 24, flags: [], branch: 'Main Branch', country: 'India' },
    { id: 'KYC-98422', customerId: 'IND-00892', customerName: 'Priya Mehta', custType: 'Individual', docType: 'PAN', docNumber: 'ABCPM1234F', status: 'in_review', riskClass: 'Low', priority: 'Normal', submittedOn: '27 Feb 16:40', lastUpdated: '28 Feb 08:30', assignedTo: 'Priya S.', tat: 17, tatLimit: 24, flags: [], branch: 'Pune Branch', country: 'India' },
    { id: 'KYC-98423', customerId: 'CORP-00052', customerName: 'BlueChip Tech Ltd', custType: 'Corporate', docType: 'PAN', docNumber: 'AACCB6789C', status: 'in_review', riskClass: 'Low', priority: 'High', submittedOn: '27 Feb 14:20', lastUpdated: '28 Feb 07:45', assignedTo: 'Amit T.', tat: 19, tatLimit: 12, flags: ['Large Corp'], branch: 'Bangalore HQ', country: 'India' },
    { id: 'KYC-98424', customerId: 'IND-00921', customerName: 'Vikram Patel', custType: 'NRI', docType: 'Passport', docNumber: 'P7823941', status: 'pending', riskClass: 'Medium', priority: 'High', submittedOn: '27 Feb 11:00', lastUpdated: '27 Feb 11:00', assignedTo: 'Sunita R.', tat: 22, tatLimit: 24, flags: ['NRI', 'FEMA'], branch: 'NRI Desk', country: 'UAE' },
    { id: 'KYC-98425', customerId: 'IND-00942', customerName: 'Mohan Das', custType: 'Individual', docType: 'Voter ID', docNumber: 'ABC1234567', status: 'rejected', riskClass: 'High', priority: 'Critical', submittedOn: '26 Feb 09:30', lastUpdated: '27 Feb 15:20', assignedTo: 'Rahul M.', tat: 30, tatLimit: 24, flags: ['AML Hit', 'Watchlist'], branch: 'Kolkata Br.', country: 'India' },
    { id: 'KYC-98426', customerId: 'IND-00958', customerName: 'Anjali Kapoor', custType: 'Individual', docType: 'Aadhaar', docNumber: 'XXXX XXXX 2341', status: 'verified', riskClass: 'Low', priority: 'Normal', submittedOn: '25 Feb 10:00', lastUpdated: '26 Feb 11:30', assignedTo: 'Kiran N.', tat: 25, tatLimit: 48, flags: [], branch: 'Delhi Branch', country: 'India' },
    { id: 'KYC-98427', customerId: 'CORP-00096', customerName: 'PrimePack Industries', custType: 'Corporate', docType: 'PAN', docNumber: 'AACFP9012F', status: 're_kyc', riskClass: 'High', priority: 'Critical', submittedOn: '20 Feb 09:00', lastUpdated: '27 Feb 16:00', assignedTo: 'Sunita R.', tat: 72, tatLimit: 24, flags: ['NPA Account', 'EDD'], branch: 'Surat Branch', country: 'India' },
    { id: 'KYC-98428', customerId: 'IND-00971', customerName: 'Nisha Gupta', custType: 'Individual', docType: 'PAN', docNumber: 'ABCNG9012G', status: 'verified', riskClass: 'Low', priority: 'Normal', submittedOn: '24 Feb 14:20', lastUpdated: '25 Feb 09:10', assignedTo: 'Priya S.', tat: 19, tatLimit: 48, flags: [], branch: 'Main Branch', country: 'India' },
    { id: 'KYC-98429', customerId: 'IND-00964', customerName: 'Siddharth Kumar', custType: 'Individual', docType: 'Aadhaar', docNumber: 'XXXX XXXX 1122', status: 'pending', riskClass: 'Low', priority: 'Normal', submittedOn: '28 Feb 08:00', lastUpdated: '28 Feb 08:00', assignedTo: 'Unassigned', tat: 3, tatLimit: 24, flags: [], branch: 'Chennai Br.', country: 'India' },
    { id: 'KYC-98430', customerId: 'CORP-00129', customerName: 'BuildFast Construction', custType: 'Corporate', docType: "Driver's License", docNumber: 'TN-0820-XXXX', status: 'in_review', riskClass: 'Medium', priority: 'High', submittedOn: '27 Feb 10:00', lastUpdated: '28 Feb 06:30', assignedTo: 'Amit T.', tat: 23, tatLimit: 24, flags: ['PEP Adjacent'], branch: 'Chennai Br.', country: 'India' },
    { id: 'KYC-98431', customerId: 'IND-00903', customerName: 'Rahul Joshi', custType: 'Individual', docType: 'Aadhaar', docNumber: 'XXXX XXXX 3310', status: 'expired', riskClass: 'Medium', priority: 'High', submittedOn: '01 Feb 00:00', lastUpdated: '01 Feb 00:00', assignedTo: 'Kiran N.', tat: 672, tatLimit: 24, flags: ['Dormant Acct'], branch: 'Delhi Branch', country: 'India' },
    { id: 'KYC-98432', customerId: 'IND-00982', customerName: 'Arjun Singh', custType: 'Individual', docType: 'Voter ID', docNumber: 'RJ-K-08-112-123', status: 'pending', riskClass: 'Medium', priority: 'Normal', submittedOn: '28 Feb 07:30', lastUpdated: '28 Feb 07:30', assignedTo: 'Rahul M.', tat: 3, tatLimit: 24, flags: [], branch: 'Jaipur Br.', country: 'India' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay, ease: [0.25, 0.46, 0.45, 0.94] as any },
});

const statusMeta: Record<KYCStatus, { label: string; cls: string; dot: string }> = {
    pending: { label: 'Pending', cls: 'bg-amber-50   text-amber-700   dark:bg-amber-900/20   dark:text-amber-400', dot: 'bg-amber-500' },
    in_review: { label: 'In Review', cls: 'bg-sky-50     text-sky-700     dark:bg-sky-900/20     dark:text-sky-400', dot: 'bg-sky-500' },
    verified: { label: 'Verified', cls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    rejected: { label: 'Rejected', cls: 'bg-red-50     text-red-700     dark:bg-red-900/20     dark:text-red-400', dot: 'bg-red-500' },
    expired: { label: 'Expired', cls: 'bg-slate-100  text-slate-600   dark:bg-neutral-800    dark:text-slate-400', dot: 'bg-slate-400' },
    re_kyc: { label: 'Re-KYC Due', cls: 'bg-orange-50  text-orange-700  dark:bg-orange-900/20  dark:text-orange-400', dot: 'bg-orange-500' },
};

const priorityMeta: Record<Priority, string> = {
    Critical: 'bg-red-100    text-red-700    dark:bg-red-900/30    dark:text-red-300',
    High: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
    Normal: 'bg-slate-100  text-slate-600  dark:bg-neutral-800   dark:text-slate-400',
    Low: 'bg-slate-50   text-slate-400  dark:bg-neutral-800   dark:text-slate-500',
};

const riskMeta: Record<RiskClass, string> = {
    Low: 'text-emerald-600 dark:text-emerald-400',
    Medium: 'text-amber-600   dark:text-amber-400',
    High: 'text-red-600     dark:text-red-400',
    PEP: 'text-purple-600  dark:text-purple-400',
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
                <div key={i} className="flex items-center gap-2 mt-0.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color ?? p.fill }} />
                    <span className="text-slate-500">{p.name}:</span>
                    <span className="font-bold text-slate-800 dark:text-white">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function KYCVerification() {
    const [cases, setCases] = useState<KYCCase[]>(CASES);
    const [search, setSearch] = useState('');
    const [statusFil, setStatusFil] = useState<'All' | KYCStatus>('All');
    const [riskFil, setRiskFil] = useState<'All' | RiskClass>('All');
    const [prioFil, setPrioFil] = useState<'All' | Priority>('All');
    const [sortKey, setSortKey] = useState<keyof KYCCase>('tat');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [view, setView] = useState<'list' | 'detail'>('list');
    const [selectedCase, setSelectedCase] = useState<KYCCase | null>(null);
    const [refreshing, setRefreshing] = useState(false);
    const PAGE_SIZE = 8;

    // ── Refresh Queue ──────────────────────────────────────────────────────────
    const handleRefresh = useCallback(() => {
        setRefreshing(true);
        // Simulate API call — bump TATs by a random 0–2h, add one new pending
        setTimeout(() => {
            setCases(prev => [
                ...prev.map(c => ({
                    ...c,
                    tat: c.status !== 'verified' && c.status !== 'rejected'
                        ? c.tat + Math.floor(Math.random() * 2)
                        : c.tat,
                    lastUpdated: 'Just now',
                })),
                {
                    id: `KYC-${98433 + prev.filter(c => c.id.startsWith('KYC-984')).length}`,
                    customerId: `IND-${Math.floor(10000 + Math.random() * 90000)}`,
                    customerName: ['Kiran Raut', 'Fatima Khan', 'Ravi Sharma', 'Meera Iyer'][Math.floor(Math.random() * 4)],
                    custType: 'Individual',
                    docType: (['Aadhaar', 'PAN', 'Voter ID'] as any[])[Math.floor(Math.random() * 3)],
                    docNumber: 'XXXX XXXX ' + Math.floor(1000 + Math.random() * 9000),
                    status: 'pending' as KYCStatus,
                    riskClass: 'Low' as RiskClass,
                    priority: 'Normal' as Priority,
                    submittedOn: 'Just now',
                    lastUpdated: 'Just now',
                    assignedTo: 'Unassigned',
                    tat: 0, tatLimit: 24, flags: [],
                    branch: 'Main Branch', country: 'India',
                },
            ]);
            setRefreshing(false);
        }, 1400);
    }, []);

    // ── Status change callback (from KYCCaseDetail) ────────────────────────────
    const handleStatusChange = useCallback((id: string, status: KYCStatus) => {
        setCases(prev => prev.map(c => c.id === id
            ? { ...c, status, lastUpdated: 'Just now' }
            : c));
        if (selectedCase?.id === id) {
            setSelectedCase(prev => prev ? { ...prev, status, lastUpdated: 'Just now' } : prev);
        }
    }, [selectedCase]);

    const filtered = useMemo(() => {
        let rows = cases.filter(c => {
            const q = search.toLowerCase();
            const ms = statusFil === 'All' || c.status === statusFil;
            const mr = riskFil === 'All' || c.riskClass === riskFil;
            const mp = prioFil === 'All' || c.priority === prioFil;
            const mq = !q || c.customerName.toLowerCase().includes(q)
                || c.id.toLowerCase().includes(q)
                || c.customerId.toLowerCase().includes(q);
            return ms && mr && mp && mq;
        });
        return [...rows].sort((a, b) => {
            const av = a[sortKey] as any, bv = b[sortKey] as any;
            return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
    }, [cases, search, statusFil, riskFil, prioFil, sortKey, sortDir]);

    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPgs = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

    // KPI aggregates (from live state)
    const total = cases.length;
    const pending = cases.filter(c => c.status === 'pending').length;
    const inReview = cases.filter(c => c.status === 'in_review').length;
    const verified = cases.filter(c => c.status === 'verified').length;
    const rejected = cases.filter(c => c.status === 'rejected').length;
    const expired = cases.filter(c => c.status === 'expired').length;
    const reKYC = cases.filter(c => c.status === 're_kyc').length;
    const breached = cases.filter(c => c.tat > c.tatLimit).length;
    const avgTat = (cases.reduce((s, c) => s + c.tat, 0) / total).toFixed(1);
    const verRate = (verified + rejected) > 0 ? Math.round((verified / (verified + rejected)) * 100) : 0;

    const handleSort = (key: keyof KYCCase) => {
        if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortKey(key); setSortDir('desc'); }
    };

    // ── Sub-view — after all hooks ─────────────────────────────────────────────
    if (view === 'detail' && selectedCase) {
        return <KYCCaseDetail
            kyc={selectedCase}
            onBack={() => { setView('list'); setSelectedCase(null); }}
            onStatusChange={handleStatusChange}
        />;
    }

    return (
        <div className="space-y-6 pb-10">

            {/* ── Page Header ──────────────────────────────────────────── */}
            <div {...fadeUp(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">Customer Management</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">KYC Verification</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Know Your Customer · AML / Compliance queue</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-700 transition-colors shadow-sm">
                        <Download size={13} /> Export Queue
                    </button>
                    <button onClick={handleRefresh} disabled={refreshing}
                        className={cn('flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm shadow-indigo-200 dark:shadow-none disabled:opacity-70')}>
                        <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} />
                        {refreshing ? 'Refreshing…' : 'Refresh Queue'}
                    </button>
                </div>
            </div>

            {/* ── KPI Row ──────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                    { label: 'Total Cases', value: total.toString(), delta: '+24 today', up: true, icon: <FileText size={18} />, color: 'indigo' },
                    { label: 'Pending Review', value: pending.toString(), delta: 'Action req.', up: false, icon: <Clock size={18} />, color: 'amber' },
                    { label: 'In Review', value: inReview.toString(), delta: 'Being processed', up: true, icon: <Eye size={18} />, color: 'sky' },
                    { label: 'Verified Today', value: verified.toString(), delta: `${verRate}% pass rate`, up: true, icon: <CheckCircle2 size={18} />, color: 'emerald' },
                    { label: 'Rejected', value: rejected.toString(), delta: `${breached} SLA breached`, up: false, icon: <XCircle size={18} />, color: 'rose' },
                    { label: 'Avg. TAT (hrs)', value: avgTat, delta: 'SLA: 24h', up: true, icon: <Timer size={18} />, color: 'purple' },
                ].map((k, i) => {
                    const bg: Record<string, string> = {
                        indigo: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400',
                        amber: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400',
                        sky: 'bg-sky-50 dark:bg-sky-900/20 text-sky-600 dark:text-sky-400',
                        emerald: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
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
                            <p className={cn('text-[10px] font-semibold mt-1.5 flex items-center gap-0.5',
                                k.up ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500')}>
                                {k.up ? <ArrowUpRight size={11} /> : <AlertCircle size={9} />}
                                {k.delta}
                            </p>
                        </WCard>
                    );
                })}
            </div>

            {/* ── Status Summary Tiles ──────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {([
                    { s: 'pending' as KYCStatus, n: pending, icon: <Clock size={14} /> },
                    { s: 'in_review' as KYCStatus, n: inReview, icon: <Eye size={14} /> },
                    { s: 'verified' as KYCStatus, n: verified, icon: <CheckCircle2 size={14} /> },
                    { s: 'rejected' as KYCStatus, n: rejected, icon: <XCircle size={14} /> },
                    { s: 'expired' as KYCStatus, n: expired, icon: <AlertCircle size={14} /> },
                    { s: 're_kyc' as KYCStatus, n: reKYC, icon: <RefreshCw size={14} /> },
                ]).map((item, i) => {
                    const m = statusMeta[item.s];
                    const pct = Math.round((item.n / total) * 100);
                    return (
                        <motion.button key={item.s} {...fadeUp(0.14 + i * 0.03)}
                            onClick={() => { setStatusFil(item.s); setPage(1); }}
                            className={cn('p-3.5 rounded-xl border text-left transition-all hover:shadow-md',
                                statusFil === item.s
                                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm shadow-indigo-200 dark:shadow-none'
                                    : 'bg-white dark:bg-neutral-900 border-slate-100 dark:border-neutral-800')}>
                            <div className={cn('flex items-center gap-1.5 mb-2', statusFil === item.s ? 'text-indigo-100' : '')}>
                                <span className={statusFil === item.s ? 'text-indigo-200' : m.cls.split(' ')[1]}>{item.icon}</span>
                                <span className={cn('text-[10px] font-semibold', statusFil === item.s ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400')}>{m.label}</span>
                            </div>
                            <p className={cn('text-xl font-bold', statusFil === item.s ? 'text-white' : 'text-slate-800 dark:text-white')}>{item.n}</p>
                            <p className={cn('text-[10px] mt-0.5', statusFil === item.s ? 'text-indigo-200' : 'text-slate-400')}>{pct}% of total</p>
                        </motion.button>
                    );
                })}
            </div>

            {/* ── Charts Row 1 ─────────────────────────────────────────── */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Daily Volume Trend */}
                <WCard delay={0.18} className="xl:col-span-2">
                    <div className="px-5 pt-5 pb-3 flex items-center justify-between">
                        <div>
                            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Daily KYC Volume</h3>
                            <p className="text-xs text-slate-400 mt-0.5">Submitted, verified & rejected (10 days)</p>
                        </div>
                        <div className="flex items-center gap-3 text-[10px] text-slate-400">
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500 inline-block" />Submitted</span>
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />Verified</span>
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400 inline-block" />Rejected</span>
                        </div>
                    </div>
                    <div className="px-3 pb-5 h-[240px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={dailyVolume} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gSub" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#6366f1" stopOpacity={0.25} />
                                        <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="gVer" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
                                        <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="d" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CTTP />} />
                                <Area isAnimationActive={false} type="monotone" dataKey="submitted" name="Submitted" stroke="#6366f1" strokeWidth={2.5} fill="url(#gSub)" dot={false} />
                                <Area isAnimationActive={false} type="monotone" dataKey="verified" name="Verified" stroke="#10b981" strokeWidth={2} fill="url(#gVer)" dot={{ r: 3, fill: '#10b981' }} activeDot={{ r: 5 }} />
                                <Area isAnimationActive={false} type="monotone" dataKey="rejected" name="Rejected" stroke="#f87171" strokeWidth={2} fill="none" strokeDasharray="4 2" dot={{ r: 2, fill: '#f87171' }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>

                {/* Document Type Mix */}
                <WCard delay={0.2}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Document Type Mix</h3>
                        <p className="text-xs text-slate-400 mt-0.5">By primary KYC document</p>
                    </div>
                    <div className="px-3 pb-2 h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={docTypeMix} cx="50%" cy="50%" innerRadius={46} outerRadius={72}
                                    dataKey="value" stroke="none" paddingAngle={2}>
                                    {docTypeMix.map((d, i) => <Cell key={i} fill={d.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any, n: any) => [`${v}%`, n]} contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, fontSize: 11 }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="px-5 pb-5 space-y-1.5">
                        {docTypeMix.map(d => (
                            <div key={d.name} className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                                    <span className="text-slate-500 dark:text-slate-400">{d.name}</span>
                                </div>
                                <span className="font-semibold text-slate-700 dark:text-slate-300">{d.value}%</span>
                            </div>
                        ))}
                    </div>
                </WCard>
            </div>

            {/* ── Charts Row 2 ─────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Risk Profile Trend */}
                <WCard delay={0.22} className="lg:col-span-1">
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Risk Profile Trend</h3>
                        <p className="text-xs text-slate-400 mt-0.5">KYC cases by risk classification</p>
                    </div>
                    <div className="px-3 pb-5 h-[210px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={riskTrend} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CTTP />} />
                                <Bar isAnimationActive={false} dataKey="low" name="Low Risk" fill="#10b981" stackId="a" radius={[0, 0, 0, 0]} barSize={16} />
                                <Bar isAnimationActive={false} dataKey="medium" name="Medium Risk" fill="#f59e0b" stackId="a" barSize={16} />
                                <Bar isAnimationActive={false} dataKey="high" name="High Risk" fill="#f87171" stackId="a" barSize={16} />
                                <Bar isAnimationActive={false} dataKey="pep" name="PEP" fill="#8b5cf6" stackId="a" radius={[4, 4, 0, 0]} barSize={16} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>

                {/* Officer Performance */}
                <WCard delay={0.24}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Officer Performance</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Cases reviewed this month</p>
                    </div>
                    <div className="px-3 pb-5 h-[210px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={officerStats} layout="vertical" margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" horizontal={false} />
                                <XAxis type="number" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis type="category" dataKey="officer" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={64} />
                                <Tooltip content={<CTTP />} />
                                <Bar isAnimationActive={false} dataKey="approved" name="Approved" fill="#10b981" radius={[0, 0, 0, 0]} barSize={11} stackId="a" />
                                <Bar isAnimationActive={false} dataKey="rejected" name="Rejected" fill="#f87171" radius={[0, 4, 4, 0]} barSize={11} stackId="a" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>

                {/* TAT Trend */}
                <WCard delay={0.26}>
                    <div className="px-5 pt-5 pb-3">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white">Avg. Turnaround Time</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Daily average TAT (hours) — SLA: 24h</p>
                    </div>
                    <div className="px-3 pb-5 h-[210px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={tatTrend} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gTat" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#6366f1" stopOpacity={0.2} />
                                        <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 6]} tickFormatter={v => `${v}h`} />
                                <Tooltip formatter={(v: any) => [`${v}h`, 'Avg TAT']} contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, fontSize: 11 }} />
                                {/* SLA reference line at 24h would exceed scale — keeping 0-6h range for daily */}
                                <Area isAnimationActive={false} type="monotone" dataKey="tat" name="Avg TAT (h)" stroke="#6366f1" strokeWidth={2.5} fill="url(#gTat)" dot={{ r: 3, fill: '#6366f1' }} activeDot={{ r: 5 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    {/* Officer mini leaderboard */}
                    <div className="px-5 pb-5 border-t border-slate-100 dark:border-neutral-800 pt-3 space-y-1.5">
                        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Avg TAT by Officer</p>
                        {officerStats.map(o => (
                            <div key={o.officer} className="flex items-center justify-between text-xs">
                                <span className="text-slate-500 dark:text-slate-400">{o.officer}</span>
                                <span className={cn('font-bold', o.avgTat > 4 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400')}>{o.avgTat}h</span>
                            </div>
                        ))}
                    </div>
                </WCard>
            </div>

            {/* ── Verification Queue Table ──────────────────────────────── */}
            <WCard delay={0.3}>
                {/* Toolbar */}
                <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-3 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex-1">
                        <div className="flex items-center gap-2">
                            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Verification Queue</h3>
                            {breached > 0 && (
                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 animate-pulse">
                                    ⚠ {breached} SLA Breached
                                </span>
                            )}
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} cases · showing {paged.length}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-2.5 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Name, Case ID…"
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 w-40" />
                        </div>
                        <div className="relative">
                            <select value={statusFil} onChange={e => { setStatusFil(e.target.value as any); setPage(1); }}
                                className="appearance-none pl-3 pr-7 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/40">
                                <option value="All">All Status</option>
                                {(['pending', 'in_review', 'verified', 'rejected', 'expired', 're_kyc'] as KYCStatus[]).map(s => <option key={s} value={s}>{statusMeta[s].label}</option>)}
                            </select>
                            <ChevronDown size={11} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
                        </div>
                        <div className="relative">
                            <select value={riskFil} onChange={e => { setRiskFil(e.target.value as any); setPage(1); }}
                                className="appearance-none pl-3 pr-7 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/40">
                                <option value="All">All Risk</option>
                                {(['Low', 'Medium', 'High', 'PEP'] as RiskClass[]).map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                            <ChevronDown size={11} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
                        </div>
                        <div className="relative">
                            <select value={prioFil} onChange={e => { setPrioFil(e.target.value as any); setPage(1); }}
                                className="appearance-none pl-3 pr-7 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/40">
                                <option value="All">All Priority</option>
                                {(['Critical', 'High', 'Normal', 'Low'] as Priority[]).map(p => <option key={p} value={p}>{p}</option>)}
                            </select>
                            <ChevronDown size={11} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1020px]">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-neutral-800">
                                {[
                                    { k: 'id', l: 'Case ID' },
                                    { k: 'customerName', l: 'Customer' },
                                    { k: 'custType', l: 'Type' },
                                    { k: 'docType', l: 'Document' },
                                    { k: 'status', l: 'Status' },
                                    { k: 'priority', l: 'Priority' },
                                    { k: 'riskClass', l: 'Risk' },
                                    { k: 'tat', l: 'TAT / SLA' },
                                    { k: 'assignedTo', l: 'Officer' },
                                    { k: 'flags', l: 'Flags' },
                                    { k: 'submittedOn', l: 'Submitted' },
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
                                {paged.map((c, i) => {
                                    const breachSLA = c.tat > c.tatLimit;
                                    const tatPct = Math.min(100, Math.round((c.tat / c.tatLimit) * 100));
                                    const sm = statusMeta[c.status];
                                    return (
                                        <tr key={c.id}
                                            onClick={() => { setSelectedCase(c); setView('detail'); }}
                                            className={cn('border-b border-slate-50 dark:border-neutral-800/50 last:border-0 transition-colors group cursor-pointer',
                                                breachSLA ? 'hover:bg-red-50/30 dark:hover:bg-red-900/10' : 'hover:bg-indigo-50/40 dark:hover:bg-indigo-900/10')}>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-1.5">
                                                    {breachSLA && <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse flex-shrink-0" />}
                                                    <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400">{c.id}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <p className="text-xs font-semibold text-slate-800 dark:text-white">{c.customerName}</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5">{c.customerId}</p>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">{c.custType}</span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{c.docType}</p>
                                                    <p className="text-[9px] text-slate-400 font-mono mt-0.5">{c.docNumber}</p>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', sm.dot)} />
                                                    <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', sm.cls)}>
                                                        {sm.label}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', priorityMeta[c.priority])}>
                                                    {c.priority}
                                                </span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className={cn('text-xs font-bold', riskMeta[c.riskClass])}>{c.riskClass}</span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div>
                                                    <div className="flex items-center gap-1.5 mb-1">
                                                        <span className={cn('text-xs font-bold', breachSLA ? 'text-red-600 dark:text-red-400' : 'text-slate-700 dark:text-slate-300')}>
                                                            {c.tat}h
                                                        </span>
                                                        <span className="text-[9px] text-slate-400">/ {c.tatLimit}h SLA</span>
                                                    </div>
                                                    <div className="w-20 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                        <div className={cn('h-full rounded-full', breachSLA ? 'bg-red-500' : tatPct > 75 ? 'bg-amber-500' : 'bg-emerald-500')}
                                                            style={{ width: `${Math.min(100, tatPct)}%` }} />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className={cn('text-[10px] font-medium', c.assignedTo === 'Unassigned' ? 'text-amber-600 dark:text-amber-400' : 'text-slate-600 dark:text-slate-400')}>
                                                    {c.assignedTo}
                                                </span>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex flex-wrap gap-1">
                                                    {c.flags.length === 0
                                                        ? <span className="text-[9px] text-slate-300 dark:text-neutral-700">—</span>
                                                        : c.flags.map(f => (
                                                            <span key={f} className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 whitespace-nowrap">{f}</span>
                                                        ))
                                                    }
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <p className="text-[10px] text-slate-500 dark:text-slate-400 whitespace-nowrap">{c.submittedOn}</p>
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    {/* Verify */}
                                                    {(c.status === 'pending' || c.status === 'in_review') && (
                                                        <button title="Approve" onClick={e => e.stopPropagation()}
                                                            className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600 hover:bg-emerald-100 transition-colors">
                                                            <Check size={12} />
                                                        </button>
                                                    )}
                                                    {(c.status === 'pending' || c.status === 'in_review') && (
                                                        <button title="Reject" onClick={e => e.stopPropagation()}
                                                            className="w-7 h-7 rounded-lg bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-red-600 hover:bg-red-100 transition-colors">
                                                            <X size={12} />
                                                        </button>
                                                    )}
                                                    <button onClick={e => { e.stopPropagation(); setSelectedCase(c); setView('detail'); }}
                                                        className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors">
                                                        <Eye size={12} />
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
