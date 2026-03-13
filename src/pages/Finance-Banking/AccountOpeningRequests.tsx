import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Search, RefreshCw, Download, Eye,
    ChevronDown, ChevronUp, CheckCircle2, XCircle, Clock,
    AlertTriangle, User, Briefcase, ArrowUpRight, ArrowDownRight,
    FileSignature, ShieldCheck, AlertCircle, ChevronRight, Percent
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';
import AccountOpeningRequestProcess from './AccountOpeningRequestProcess';

// ─── Types ────────────────────────────────────────────────────────────────────
type AccountType = 'Savings' | 'Current' | 'Fixed Deposit' | 'Joint Account' | 'NRI Account' | 'Corporate' | 'Recurring Deposit' | 'Salary';
type RequestStatus = 'Pending' | 'Under Review' | 'Approved' | 'Rejected' | 'Action Required' | 'On Hold';
type RiskLevel = 'Low' | 'Medium' | 'High';
type KYCStatus = 'Verified' | 'Pending' | 'Failed' | 'Waived';

interface AccountRequest {
    id: string;
    applicantName: string;
    applicantType: 'Individual' | 'Corporate';
    accountType: AccountType;
    submittedDate: string;
    submittedTime: string;
    status: RequestStatus;
    risk: RiskLevel;
    kycStatus: KYCStatus;
    branch: string;
    rm: string;
    documentScore: number;
    estimatedBalance: number;
    rejectionReason?: string;
    daysOpen: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const REQUESTS: AccountRequest[] = [
    { id: 'REQ-00891', applicantName: 'Eleanor Vance', applicantType: 'Individual', accountType: 'Savings', submittedDate: '02 Mar 2026', submittedTime: '09:12 AM', status: 'Pending', risk: 'Low', kycStatus: 'Verified', branch: 'Mumbai Andheri', rm: 'Rohan Shah', documentScore: 94, estimatedBalance: 50000, daysOpen: 0 },
    { id: 'REQ-00890', applicantName: 'Summit Technologies Pvt Ltd', applicantType: 'Corporate', accountType: 'Corporate', submittedDate: '02 Mar 2026', submittedTime: '08:45 AM', status: 'Under Review', risk: 'Medium', kycStatus: 'Pending', branch: 'Pune Camp', rm: 'Anjali Mehta', documentScore: 78, estimatedBalance: 2500000, daysOpen: 0 },
    { id: 'REQ-00889', applicantName: 'Marcus Sterling', applicantType: 'Individual', accountType: 'Joint Account', submittedDate: '01 Mar 2026', submittedTime: '04:30 PM', status: 'Approved', risk: 'Low', kycStatus: 'Verified', branch: 'Delhi Connaught Place', rm: 'Priya Singh', documentScore: 98, estimatedBalance: 125000, daysOpen: 1 },
    { id: 'REQ-00888', applicantName: 'Elena Rostova', applicantType: 'Individual', accountType: 'NRI Account', submittedDate: '01 Mar 2026', submittedTime: '02:15 PM', status: 'Rejected', risk: 'High', kycStatus: 'Failed', branch: 'Hyderabad Banjara Hills', rm: 'Sanjay Reddy', documentScore: 42, estimatedBalance: 300000, rejectionReason: 'KYC Document Mismatch', daysOpen: 1 },
    { id: 'REQ-00887', applicantName: 'Nova Logistics Ltd', applicantType: 'Corporate', accountType: 'Current', submittedDate: '01 Mar 2026', submittedTime: '11:20 AM', status: 'Action Required', risk: 'Medium', kycStatus: 'Pending', branch: 'Chennai Anna Salai', rm: 'Kavitha Rajan', documentScore: 65, estimatedBalance: 750000, daysOpen: 1 },
    { id: 'REQ-00886', applicantName: 'Rajesh Kumar Sharma', applicantType: 'Individual', accountType: 'Salary', submittedDate: '28 Feb 2026', submittedTime: '03:00 PM', status: 'Approved', risk: 'Low', kycStatus: 'Verified', branch: 'Bengaluru Koramangala', rm: 'Arjun Nair', documentScore: 100, estimatedBalance: 30000, daysOpen: 2 },
    { id: 'REQ-00885', applicantName: 'Priya Patel', applicantType: 'Individual', accountType: 'Fixed Deposit', submittedDate: '28 Feb 2026', submittedTime: '10:45 AM', status: 'On Hold', risk: 'Low', kycStatus: 'Verified', branch: 'Ahmedabad CG Road', rm: 'Nisha Trivedi', documentScore: 88, estimatedBalance: 500000, daysOpen: 2 },
    { id: 'REQ-00884', applicantName: 'Arun & Meena Iyer', applicantType: 'Individual', accountType: 'Joint Account', submittedDate: '27 Feb 2026', submittedTime: '05:15 PM', status: 'Under Review', risk: 'Low', kycStatus: 'Pending', branch: 'Kochi MG Road', rm: 'Sreeja Pillai', documentScore: 82, estimatedBalance: 200000, daysOpen: 3 },
    { id: 'REQ-00883', applicantName: 'Bharat Exports LLC', applicantType: 'Corporate', accountType: 'Corporate', submittedDate: '27 Feb 2026', submittedTime: '02:00 PM', status: 'Rejected', risk: 'High', kycStatus: 'Failed', branch: 'Surat Ring Road', rm: 'Mohit Jain', documentScore: 35, estimatedBalance: 5000000, rejectionReason: 'AML Suspicion Flag', daysOpen: 3 },
    { id: 'REQ-00882', applicantName: 'Dr. Sunita Reddy', applicantType: 'Individual', accountType: 'Savings', submittedDate: '26 Feb 2026', submittedTime: '09:30 AM', status: 'Approved', risk: 'Low', kycStatus: 'Verified', branch: 'Hyderabad Jubilee Hills', rm: 'Ravi Teja', documentScore: 97, estimatedBalance: 80000, daysOpen: 4 },
    { id: 'REQ-00881', applicantName: 'Mohammed Al-Farsi', applicantType: 'Individual', accountType: 'NRI Account', submittedDate: '25 Feb 2026', submittedTime: '12:00 PM', status: 'Pending', risk: 'Medium', kycStatus: 'Pending', branch: 'Mumbai Fort', rm: 'Rohan Shah', documentScore: 70, estimatedBalance: 1000000, daysOpen: 5 },
    { id: 'REQ-00880', applicantName: 'Greenfield Agro Pvt Ltd', applicantType: 'Corporate', accountType: 'Current', submittedDate: '25 Feb 2026', submittedTime: '10:00 AM', status: 'Approved', risk: 'Low', kycStatus: 'Verified', branch: 'Nagpur Sitabuldi', rm: 'Priya Desai', documentScore: 91, estimatedBalance: 1500000, daysOpen: 5 },
];

// ─── Chart Data ───────────────────────────────────────────────────────────────
const volumeTrend = [
    { day: 'Mon', submitted: 38, approved: 24, rejected: 8 },
    { day: 'Tue', submitted: 52, approved: 35, rejected: 6 },
    { day: 'Wed', submitted: 45, approved: 28, rejected: 10 },
    { day: 'Thu', submitted: 62, approved: 48, rejected: 7 },
    { day: 'Fri', submitted: 71, approved: 55, rejected: 12 },
    { day: 'Sat', submitted: 30, approved: 18, rejected: 4 },
    { day: 'Sun', submitted: 18, approved: 10, rejected: 3 },
];

const accountTypeData = [
    { name: 'Savings', value: 38, color: '#6366f1' },
    { name: 'Current', value: 22, color: '#0ea5e9' },
    { name: 'Fixed Deposit', value: 15, color: '#f59e0b' },
    { name: 'Corporate', value: 12, color: '#10b981' },
    { name: 'NRI', value: 8, color: '#f97316' },
    { name: 'Others', value: 5, color: '#94a3b8' },
];

const rejectionReasons = [
    { reason: 'KYC Document Mismatch', count: 45 },
    { reason: 'Incomplete Form', count: 32 },
    { reason: 'AML / Fraud Flag', count: 18 },
    { reason: 'Low Credit Score', count: 14 },
    { reason: 'Address Verification Failed', count: 9 },
];

const processingTime = [
    { week: 'W1', avgDays: 3.2 }, { week: 'W2', avgDays: 2.8 },
    { week: 'W3', avgDays: 3.5 }, { week: 'W4', avgDays: 2.1 },
    { week: 'W5', avgDays: 2.4 }, { week: 'W6', avgDays: 1.9 },
];

const branchPerf = [
    { branch: 'Mumbai', approved: 48, rejected: 8 },
    { branch: 'Delhi', approved: 42, rejected: 5 },
    { branch: 'Bangalore', approved: 36, rejected: 7 },
    { branch: 'Chennai', approved: 30, rejected: 10 },
    { branch: 'Hyderabad', approved: 28, rejected: 6 },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fade = (delay = 0) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay, ease: [0.25, 0.46, 0.45, 0.94] }
});

function WCard({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
    return (
        <div
            {...fade(delay)}
            className={cn(
                'bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800',
                'shadow-sm shadow-slate-200/50 dark:shadow-none',
                'hover:shadow-md hover:shadow-slate-200/60 dark:hover:shadow-neutral-950/40',
                'transition-all duration-300',
                className
            )}
        >
            {children}
        </div>
    );
}

function fmt(n: number) {
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
    return `₹${n.toLocaleString('en-IN')}`;
}

const STATUS_CFG: Record<RequestStatus, { dot: string; badge: string; label: string }> = {
    'Pending': { dot: 'bg-amber-400', badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', label: 'Pending' },
    'Under Review': { dot: 'bg-sky-500', badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', label: 'Under Review' },
    'Approved': { dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', label: 'Approved' },
    'Rejected': { dot: 'bg-rose-500', badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', label: 'Rejected' },
    'Action Required': { dot: 'bg-orange-500', badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400', label: 'Action Required' },
    'On Hold': { dot: 'bg-slate-400', badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', label: 'On Hold' },
};

const RISK_CFG: Record<RiskLevel, string> = {
    'Low': 'text-emerald-600 dark:text-emerald-400',
    'Medium': 'text-amber-600 dark:text-amber-400',
    'High': 'text-rose-600 dark:text-rose-400',
};

const KYC_CFG: Record<KYCStatus, string> = {
    'Verified': 'text-emerald-600 dark:text-emerald-400',
    'Pending': 'text-amber-600 dark:text-amber-400',
    'Failed': 'text-rose-600 dark:text-rose-400',
    'Waived': 'text-slate-500 dark:text-slate-400',
};

const ACC_TYPE_BADGE: Record<AccountType, string> = {
    'Savings': 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400',
    'Current': 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400',
    'Fixed Deposit': 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
    'Joint Account': 'bg-teal-50 text-teal-700 dark:bg-teal-900/20 dark:text-teal-400',
    'NRI Account': 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400',
    'Corporate': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
    'Recurring Deposit': 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400',
    'Salary': 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400',
};

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-800 rounded-xl border border-slate-100 dark:border-neutral-700 p-3 shadow-lg text-xs">
            <p className="font-semibold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
            {payload.map((p: any) => (
                <p key={p.name} style={{ color: p.color ?? p.stroke }} className="font-medium">
                    {p.name}: {p.value}
                </p>
            ))}
        </div>
    );
};

const ScoreBar = ({ score }: { score: number }) => {
    const color = score >= 85 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444';
    return (
        <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                <div
                    className="h-full rounded-full"
                    style={{ width: `${score}%`, backgroundColor: color }}
                />
            </div>
            <span className="text-[10px] font-bold" style={{ color }}>{score}%</span>
        </div>
    );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AccountOpeningRequests() {
    const [view, setView] = useState<'overview' | 'process'>('overview');
    const [selectedRequest, setSelectedRequest] = useState<AccountRequest | null>(null);
    const [search, setSearch] = useState('');
    const [statusFil, setStatusFil] = useState<'All' | RequestStatus>('All');
    const [typeFil, setTypeFil] = useState<'All' | AccountType>('All');
    const [sort, setSort] = useState<keyof AccountRequest>('submittedDate');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [refreshing, setRefreshing] = useState(false);
    const [expandedRow, setExpandedRow] = useState<string | null>(null);
    const PAGE = 8;

    const filtered = useMemo(() => {
        const q = search.toLowerCase();
        let r = REQUESTS.filter(req =>
            (statusFil === 'All' || req.status === statusFil) &&
            (typeFil === 'All' || req.accountType === typeFil) &&
            (!q || req.applicantName.toLowerCase().includes(q) ||
                req.id.toLowerCase().includes(q) ||
                req.branch.toLowerCase().includes(q))
        );
        return [...r].sort((a, b) => {
            const av = a[sort] as any, bv = b[sort] as any;
            return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
        });
    }, [search, statusFil, typeFil, sort, sortDir]);

    const paged = filtered.slice((page - 1) * PAGE, page * PAGE);
    const totalPgs = Math.max(1, Math.ceil(filtered.length / PAGE));
    const hs = (k: keyof AccountRequest) => {
        if (sort === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSort(k); setSortDir('desc'); }
    };
    const doRefresh = () => {
        setRefreshing(true);
        setSearch(''); setStatusFil('All'); setTypeFil('All'); setPage(1);
        setTimeout(() => setRefreshing(false), 800);
    };

    // KPIs
    const totalRequests = REQUESTS.length;
    const pending = REQUESTS.filter(r => r.status === 'Pending').length;
    const underReview = REQUESTS.filter(r => r.status === 'Under Review').length;
    const approved = REQUESTS.filter(r => r.status === 'Approved').length;
    const rejected = REQUESTS.filter(r => r.status === 'Rejected').length;
    const actionRequired = REQUESTS.filter(r => r.status === 'Action Required').length;
    const onHold = REQUESTS.filter(r => r.status === 'On Hold').length;
    const approvalRate = Math.round((approved / (approved + rejected)) * 100);
    const highRisk = REQUESTS.filter(r => r.risk === 'High').length;
    const totalEstBal = REQUESTS.filter(r => r.status === 'Approved').reduce((s, r) => s + r.estimatedBalance, 0);
    const avgDocScore = Math.round(REQUESTS.reduce((s, r) => s + r.documentScore, 0) / REQUESTS.length);

    const SortTh = ({ field, label }: { field: keyof AccountRequest; label: string }) => (
        <th
            className="text-left text-[10px] font-medium text-slate-400 dark:text-slate-500 pb-3 pr-4 cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 transition-colors whitespace-nowrap"
            onClick={() => hs(field)}
        >
            <span className="flex items-center gap-1">
                {label}
                {sort === field ? (sortDir === 'desc' ? <ChevronDown size={10} /> : <ChevronUp size={10} />) : null}
            </span>
        </th>
    );

    // ── Route to process page AFTER all hooks ──────────────────────────────
    if (view === 'process') return <AccountOpeningRequestProcess onBack={() => { setView('overview'); setSelectedRequest(null); }} request={selectedRequest ?? undefined} />;

    return (
        <div className="space-y-6 pb-10">

            {/* ── Header ─────────────────────────────────────────────────────── */}
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5 font-medium">Account Management</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                            <FileSignature size={18} className="text-indigo-600 dark:text-indigo-400" />
                        </div>
                        Account Opening Requests
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                        New Account Applications · KYC Tracking · Approval Pipeline
                    </p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <button
                        onClick={doRefresh}
                        className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm"
                    >
                        <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} /> Refresh
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                        <Download size={13} /> Export CSV
                    </button>
                </div>
            </div>

            {/* ── Alert Banner ─────────────────────────────────────────────────── */}
            {actionRequired > 0 && (
                <div {...fade(0.04)} className="flex items-start gap-3 p-4 bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-800/50 rounded-2xl">
                    <AlertTriangle size={16} className="text-orange-500 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-xs font-bold text-orange-700 dark:text-orange-400">
                            {actionRequired} application{actionRequired > 1 ? 's' : ''} require immediate action
                        </p>
                        <p className="text-[11px] text-orange-600/80 dark:text-orange-400/70 mt-0.5">
                            Pending documents or additional verification needed. Review and respond to avoid SLA breach.
                        </p>
                    </div>
                    <button className="ml-auto flex-shrink-0 text-xs font-bold text-orange-700 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/30 px-3 py-1.5 rounded-lg hover:bg-orange-200 dark:hover:bg-orange-900/50 transition-colors">
                        Review Now
                    </button>
                </div>
            )}

            {/* ── KPI Row 1 – Primary Strip ─────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-3">
                {[
                    { l: 'Total Requests', v: totalRequests, icon: <FileSignature size={15} />, col: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400', sub: 'All-time' },
                    { l: 'Pending', v: pending, icon: <Clock size={15} />, col: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', sub: 'Awaiting review' },
                    { l: 'Under Review', v: underReview, icon: <Eye size={15} />, col: 'bg-sky-50 text-sky-600 dark:bg-sky-900/20 dark:text-sky-400', sub: 'In progress' },
                    { l: 'Approved', v: approved, icon: <CheckCircle2 size={15} />, col: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', sub: 'Accounts created' },
                    { l: 'Rejected', v: rejected, icon: <XCircle size={15} />, col: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400', sub: 'Applications denied' },
                    { l: 'Action Required', v: actionRequired, icon: <AlertCircle size={15} />, col: 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400', sub: 'SLA risk' },
                    { l: 'High Risk', v: highRisk, icon: <ShieldCheck size={15} />, col: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400', sub: 'Needs AML check' },
                    { l: 'Approval Rate', v: `${approvalRate}%`, icon: <Percent size={15} />, col: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400', sub: 'This month' },
                ].map((k, i) => (
                    <WCard key={k.l} delay={0.05 + i * 0.03} className="p-4 cursor-pointer hover:-translate-y-0.5">
                        <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center mb-3', k.col)}>{k.icon}</div>
                        <p className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{k.v}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 leading-tight">{k.l}</p>
                        <p className="text-[9px] text-slate-300 dark:text-neutral-600 mt-0.5">{k.sub}</p>
                    </WCard>
                ))}
            </div>

            {/* ── Charts Row 1 ─────────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* Application Volume Trend */}
                <WCard delay={0.14} className="lg:col-span-2 p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Application Volume (7-Day)</p>
                            <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">Submitted vs Approved vs Rejected</p>
                        </div>
                        <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2.5 py-1 rounded-lg">
                            <ArrowUpRight size={13} /> +14% vol.
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={150}>
                        <AreaChart data={volumeTrend} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                            <defs>
                                <linearGradient id="gradSubmit" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="gradApprove" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:stroke-neutral-800" vertical={false} />
                            <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                            <Tooltip content={<ChartTip />} />
                            <Area isAnimationActive={false} type="monotone" dataKey="submitted" name="Submitted" stroke="#6366f1" strokeWidth={2} fill="url(#gradSubmit)" />
                            <Area isAnimationActive={false} type="monotone" dataKey="approved" name="Approved" stroke="#10b981" strokeWidth={2} fill="url(#gradApprove)" />
                            <Area isAnimationActive={false} type="monotone" dataKey="rejected" name="Rejected" stroke="#ef4444" strokeWidth={2} fill="none" strokeDasharray="5 4" />
                        </AreaChart>
                    </ResponsiveContainer>
                    <div className="flex items-center gap-5 mt-3">
                        {[{ c: '#6366f1', l: 'Submitted' }, { c: '#10b981', l: 'Approved' }, { c: '#ef4444', l: 'Rejected' }].map(l => (
                            <div key={l.l} className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: l.c }} />
                                <span className="text-[10px] text-slate-500 dark:text-slate-400">{l.l}</span>
                            </div>
                        ))}
                    </div>
                </WCard>

                {/* Account Type Distribution */}
                <WCard delay={0.16} className="p-5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">By Account Type</p>
                    <div className="flex items-center gap-3">
                        <ResponsiveContainer width={110} height={110}>
                            <PieChart>
                                <Pie isAnimationActive={false} data={accountTypeData} cx="50%" cy="50%" innerRadius={30} outerRadius={52} paddingAngle={2} dataKey="value">
                                    {accountTypeData.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [`${v}%`, '']} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="flex-1 space-y-1.5">
                            {accountTypeData.map(t => (
                                <div key={t.name} className="flex items-center justify-between">
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: t.color }} />
                                        <span className="text-[10px] text-slate-500 dark:text-slate-400">{t.name}</span>
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">{t.value}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-50 dark:border-neutral-800 grid grid-cols-2 gap-2">
                        <div className="text-center p-2.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-900/10">
                            <p className="text-base font-bold text-indigo-600 dark:text-indigo-400">{fmt(totalEstBal)}</p>
                            <p className="text-[9px] text-slate-400 mt-0.5">Est. Approved Balance</p>
                        </div>
                        <div className="text-center p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-900/10">
                            <p className="text-base font-bold text-emerald-600 dark:text-emerald-400">{avgDocScore}%</p>
                            <p className="text-[9px] text-slate-400 mt-0.5">Avg. Doc Score</p>
                        </div>
                    </div>
                </WCard>
            </div>

            {/* ── Charts Row 2 ─────────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                {/* Rejection Reasons */}
                <WCard delay={0.20} className="p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Top Rejection Reasons</p>
                            <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">Last 30 Days</p>
                        </div>
                        <span className="text-xs font-bold text-rose-600 bg-rose-50 dark:bg-rose-900/20 dark:text-rose-400 px-2 py-1 rounded-lg flex items-center gap-1">
                            <XCircle size={11} /> {rejected} rejected
                        </span>
                    </div>
                    <div className="space-y-3">
                        {rejectionReasons.map((r, i) => {
                            const maxCount = rejectionReasons[0].count;
                            const colors = ['#ef4444', '#f97316', '#f59e0b', '#8b5cf6', '#94a3b8'];
                            return (
                                <div key={r.reason}>
                                    <div className="flex items-center justify-between text-xs mb-1.5">
                                        <span className="text-slate-600 dark:text-slate-400 text-[11px]">{r.reason}</span>
                                        <span className="font-bold text-slate-800 dark:text-white">{r.count}</span>
                                    </div>
                                    <div className="w-full h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full"
                                            style={{ width: `${(r.count / maxCount) * 100}%`, backgroundColor: colors[i] }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </WCard>

                {/* Processing Time + Branch Performance */}
                <WCard delay={0.22} className="p-5">
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Avg. Processing Time (Days)</p>
                        <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                            <ArrowDownRight size={13} className="text-emerald-500" /> Improving
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={100}>
                        <LineChart data={processingTime} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:stroke-neutral-800" vertical={false} />
                            <XAxis dataKey="week" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 5]} />
                            <Tooltip content={<ChartTip />} />
                            <Line isAnimationActive={false} type="monotone" dataKey="avgDays" name="Avg Days" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: '#6366f1', r: 4 }} activeDot={{ r: 5 }} />
                        </LineChart>
                    </ResponsiveContainer>

                    <div className="mt-4 pt-4 border-t border-slate-50 dark:border-neutral-800">
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Branch Performance</p>
                        <ResponsiveContainer width="100%" height={80}>
                            <BarChart data={branchPerf} barSize={8} barGap={2} margin={{ top: 0, right: 5, left: -30, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:stroke-neutral-800" vertical={false} />
                                <XAxis dataKey="branch" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive={false} dataKey="approved" name="Approved" fill="#10b981" radius={[2, 2, 0, 0]} />
                                <Bar isAnimationActive={false} dataKey="rejected" name="Rejected" fill="#f97316" radius={[2, 2, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </WCard>
            </div>

            {/* ── Requests Table ─────────────────────────────────────────────── */}
            <WCard delay={0.24} className="overflow-hidden">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-5 border-b border-slate-50 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                value={search}
                                onChange={e => { setSearch(e.target.value); setPage(1); }}
                                placeholder="Search name, ID, branch..."
                                className="pl-8 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 transition-all w-52"
                            />
                        </div>
                        <select
                            value={statusFil}
                            onChange={e => { setStatusFil(e.target.value as any); setPage(1); }}
                            className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 transition-all"
                        >
                            <option value="All">All Status</option>
                            {(['Pending', 'Under Review', 'Approved', 'Rejected', 'Action Required', 'On Hold'] as RequestStatus[]).map(s => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                        <select
                            value={typeFil}
                            onChange={e => { setTypeFil(e.target.value as any); setPage(1); }}
                            className="px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 transition-all"
                        >
                            <option value="All">All Account Types</option>
                            {(['Savings', 'Current', 'Fixed Deposit', 'Joint Account', 'NRI Account', 'Corporate', 'Recurring Deposit', 'Salary'] as AccountType[]).map(t => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                    </div>
                    <p className="text-xs text-slate-400 dark:text-slate-500 flex-shrink-0">{filtered.length} applications</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-50 dark:border-neutral-800 bg-slate-50/60 dark:bg-neutral-800/30">
                                <th className="text-left pl-5 pt-3 pb-3">
                                    <span className="text-[10px] font-medium text-slate-400">Applicant</span>
                                </th>
                                <SortTh field="accountType" label="Account Type" />
                                <SortTh field="submittedDate" label="Submitted" />
                                <SortTh field="status" label="Status" />
                                <SortTh field="risk" label="Risk" />
                                <SortTh field="kycStatus" label="KYC" />
                                <SortTh field="documentScore" label="Doc Score" />
                                <th className="text-[10px] font-medium text-slate-400 pb-3 pr-4 whitespace-nowrap">Branch / RM</th>
                                <th className="pb-3 pr-5" />
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((req, i) => {
                                const st = STATUS_CFG[req.status];
                                const isExpanded = expandedRow === req.id;
                                return (
                                    <React.Fragment key={req.id}>
                                        <tr
                                            onClick={() => { setSelectedRequest(req); setView('process'); }}
                                            className="border-b border-slate-50 dark:border-neutral-800/60 hover:bg-indigo-50/40 dark:hover:bg-indigo-900/10 cursor-pointer transition-colors group"
                                        >
                                            <td className="pl-5 py-3.5">
                                                <div className="flex items-center gap-2.5">
                                                    <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-neutral-800 flex items-center justify-center flex-shrink-0">
                                                        {req.applicantType === 'Corporate'
                                                            ? <Briefcase size={14} className="text-slate-500" />
                                                            : <User size={14} className="text-slate-500" />
                                                        }
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-semibold text-slate-800 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                                            {req.applicantName}
                                                        </p>
                                                        <p className="text-[10px] text-slate-400">{req.id}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="pr-4 py-3.5">
                                                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-lg', ACC_TYPE_BADGE[req.accountType])}>
                                                    {req.accountType}
                                                </span>
                                            </td>
                                            <td className="pr-4 py-3.5">
                                                <p className="text-xs text-slate-600 dark:text-slate-400">{req.submittedDate}</p>
                                                <p className="text-[10px] text-slate-400">{req.submittedTime}</p>
                                            </td>
                                            <td className="pr-4 py-3.5">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', st.dot)} />
                                                    <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-lg', st.badge)}>
                                                        {req.status}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="pr-4 py-3.5">
                                                <span className={cn('text-xs font-bold', RISK_CFG[req.risk])}>{req.risk}</span>
                                            </td>
                                            <td className="pr-4 py-3.5">
                                                <span className={cn('text-xs font-semibold', KYC_CFG[req.kycStatus])}>{req.kycStatus}</span>
                                            </td>
                                            <td className="pr-4 py-3.5 min-w-[100px]">
                                                <ScoreBar score={req.documentScore} />
                                            </td>
                                            <td className="pr-4 py-3.5">
                                                <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{req.branch.split(' ')[0]}</p>
                                                <p className="text-[10px] text-slate-400">{req.rm}</p>
                                            </td>
                                            <td className="pr-5 py-3.5">
                                                <div
                                                >
                                                    <ChevronRight size={15} className="text-slate-400 group-hover:text-indigo-500 transition-colors" />
                                                </div>
                                            </td>
                                        </tr>

                                        {/* Expanded Detail Row */}
                                        <AnimatePresence>
                                            {isExpanded && (
                                                <tr
                                                >
                                                    <td colSpan={9} className="px-5 pb-4 bg-indigo-50/20 dark:bg-indigo-900/5">
                                                        <div className="flex flex-wrap gap-4 pt-2 border-t border-indigo-100 dark:border-indigo-900/30">
                                                            <div>
                                                                <p className="text-[10px] text-slate-400">Full Branch</p>
                                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{req.branch}</p>
                                                            </div>
                                                            <div>
                                                                <p className="text-[10px] text-slate-400">Est. Initial Balance</p>
                                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{fmt(req.estimatedBalance)}</p>
                                                            </div>
                                                            <div>
                                                                <p className="text-[10px] text-slate-400">Days Open</p>
                                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{req.daysOpen}d</p>
                                                            </div>
                                                            {req.rejectionReason && (
                                                                <div>
                                                                    <p className="text-[10px] text-rose-400">Rejection Reason</p>
                                                                    <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">{req.rejectionReason}</p>
                                                                </div>
                                                            )}
                                                            <div className="ml-auto flex items-center gap-2">
                                                                <button className="px-3 py-1.5 text-[11px] font-bold rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-neutral-800 transition-colors">
                                                                    View Documents
                                                                </button>
                                                                {req.status === 'Pending' || req.status === 'Under Review' ? (
                                                                    <>
                                                                        <button className="px-3 py-1.5 text-[11px] font-bold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors">
                                                                            Approve
                                                                        </button>
                                                                        <button className="px-3 py-1.5 text-[11px] font-bold rounded-lg bg-rose-500 hover:bg-rose-600 text-white transition-colors">
                                                                            Reject
                                                                        </button>
                                                                    </>
                                                                ) : null}
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </AnimatePresence>
                                    </React.Fragment>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-50 dark:border-neutral-800">
                    <p className="text-xs text-slate-400">
                        Showing {Math.min((page - 1) * PAGE + 1, filtered.length)}–{Math.min(page * PAGE, filtered.length)} of {filtered.length}
                    </p>
                    <div className="flex items-center gap-1.5">
                        <button
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            disabled={page === 1}
                            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 transition-colors"
                        >Prev</button>
                        {Array.from({ length: totalPgs }, (_, i) => i + 1).map(n => (
                            <button
                                key={n}
                                onClick={() => setPage(n)}
                                className={cn(
                                    'w-7 h-7 text-xs font-semibold rounded-lg transition-colors',
                                    n === page
                                        ? 'bg-indigo-600 text-white'
                                        : 'border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800'
                                )}
                            >{n}</button>
                        ))}
                        <button
                            onClick={() => setPage(p => Math.min(totalPgs, p + 1))}
                            disabled={page === totalPgs}
                            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 transition-colors"
                        >Next</button>
                    </div>
                </div>
            </WCard>
        </div>
    );
}
