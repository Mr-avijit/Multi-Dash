import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    FileText, Search, Filter, Download, Plus, ChevronRight, ChevronDown, ChevronUp,
    Clock, TrendingUp, TrendingDown, CheckCircle2, XCircle, AlertCircle,
    BarChart3, Layers, Zap, Users, Eye, RefreshCw, Activity, DollarSign
} from 'lucide-react';
import {
    BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, FunnelChart, Funnel
} from 'recharts';

type AppStatus = 'Submitted' | 'Document Review' | 'Credit Check' | 'Field Verification' | 'Approved' | 'Rejected' | 'Disbursed' | 'On Hold';
type LoanCategory = 'Personal Loan' | 'Home Loan' | 'Auto Loan' | 'Gold Loan' | 'Business Loan' | 'Education Loan';

interface LoanApp {
    id: string; appNumber: string; applicant: string; customerId: string;
    category: LoanCategory; branch: string; status: AppStatus;
    requestedAmount: number; approvedAmount: number;
    appliedDate: string; lastUpdated: string; assignedTo: string;
    cibil: number; tat: number; priority: 'High' | 'Medium' | 'Low';
    remarks: string;
}

const APPS: LoanApp[] = [
    { id: 'A001', appNumber: 'APP-2025-0311', applicant: 'Rajan Mehta', customerId: 'CUS-10018', category: 'Home Loan', branch: 'Andheri East', status: 'Approved', requestedAmount: 8500000, approvedAmount: 8000000, appliedDate: '18 Feb 2025', lastUpdated: '28 Feb 2025', assignedTo: 'Priya Desai', cibil: 801, tat: 10, priority: 'High', remarks: 'Sanctioned. Awaiting disbursement.' },
    { id: 'A002', appNumber: 'APP-2025-0287', applicant: 'Smita Kulkarni', customerId: 'CUS-10034', category: 'Personal Loan', branch: 'Borivali', status: 'Credit Check', requestedAmount: 500000, approvedAmount: 0, appliedDate: '22 Feb 2025', lastUpdated: '02 Mar 2025', assignedTo: 'Ramesh Iyer', cibil: 712, tat: 9, priority: 'Medium', remarks: 'CIBIL fetched. Bureau check in progress.' },
    { id: 'A003', appNumber: 'APP-2025-0312', applicant: 'Deepak Jain', customerId: 'CUS-10223', category: 'Business Loan', branch: 'Fort', status: 'Field Verification', requestedAmount: 3500000, approvedAmount: 0, appliedDate: '15 Feb 2025', lastUpdated: '03 Mar 2025', assignedTo: 'Anjali Rao', cibil: 748, tat: 16, priority: 'High', remarks: 'Site visit scheduled for 05 Mar.' },
    { id: 'A004', appNumber: 'APP-2025-0244', applicant: 'Kavita Nair', customerId: 'CUS-10093', category: 'Auto Loan', branch: 'Mulund', status: 'Disbursed', requestedAmount: 900000, approvedAmount: 850000, appliedDate: '05 Feb 2025', lastUpdated: '20 Feb 2025', assignedTo: 'Suresh Patil', cibil: 755, tat: 15, priority: 'Low', remarks: 'Loan disbursed. RC endorsement pending.' },
    { id: 'A005', appNumber: 'APP-2025-0301', applicant: 'Farhan Khan', customerId: 'CUS-10104', category: 'Home Loan', branch: 'Powai', status: 'Document Review', requestedAmount: 6000000, approvedAmount: 0, appliedDate: '25 Feb 2025', lastUpdated: '03 Mar 2025', assignedTo: 'Meera Joshi', cibil: 791, tat: 6, priority: 'Medium', remarks: 'ITR 2 years pending from applicant.' },
    { id: 'A006', appNumber: 'APP-2025-0199', applicant: 'Suresh Tiwari', customerId: 'CUS-10126', category: 'Business Loan', branch: 'Kurla', status: 'Rejected', requestedAmount: 2500000, approvedAmount: 0, appliedDate: '01 Feb 2025', lastUpdated: '18 Feb 2025', assignedTo: 'Arun Mehta', cibil: 584, tat: 17, priority: 'High', remarks: 'Low CIBIL + Inadequate turnover. Rejected.' },
    { id: 'A007', appNumber: 'APP-2025-0276', applicant: 'Priya Shah', customerId: 'CUS-10137', category: 'Gold Loan', branch: 'Dadar', status: 'Approved', requestedAmount: 280000, approvedAmount: 280000, appliedDate: '24 Feb 2025', lastUpdated: '24 Feb 2025', assignedTo: 'Sonal Rao', cibil: 0, tat: 0, priority: 'Low', remarks: 'Same-day approval. Gold appraised @ ₹7,050/g.' },
    { id: 'A008', appNumber: 'APP-2025-0321', applicant: 'Gaurav Kumar', customerId: 'CUS-10245', category: 'Education Loan', branch: 'Nariman Point', status: 'Submitted', requestedAmount: 6000000, approvedAmount: 0, appliedDate: '03 Mar 2025', lastUpdated: '03 Mar 2025', assignedTo: 'Pending', cibil: 0, tat: 1, priority: 'High', remarks: 'New application. Docs not yet verified.' },
    { id: 'A009', appNumber: 'APP-2025-0265', applicant: 'Bhavna Reddy', customerId: 'CUS-10181', category: 'Personal Loan', branch: 'Bandra West', status: 'On Hold', requestedAmount: 350000, approvedAmount: 0, appliedDate: '20 Feb 2025', lastUpdated: '27 Feb 2025', assignedTo: 'Ramesh Iyer', cibil: 698, tat: 12, priority: 'Medium', remarks: 'Placed on hold. Employer verification failed.' },
    { id: 'A010', appNumber: 'APP-2025-0289', applicant: 'Kiran Agarwal', customerId: 'CUS-10159', category: 'Auto Loan', branch: 'Andheri East', status: 'Credit Check', requestedAmount: 1200000, approvedAmount: 0, appliedDate: '23 Feb 2025', lastUpdated: '02 Mar 2025', assignedTo: 'Suresh Patil', cibil: 762, tat: 8, priority: 'Medium', remarks: 'Bureau report received. Underwriting in progress.' },
    { id: 'A011', appNumber: 'APP-2025-0237', applicant: 'Lakshmi Iyer', customerId: 'CUS-10256', category: 'Home Loan', branch: 'Thane', status: 'Disbursed', requestedAmount: 4500000, approvedAmount: 4200000, appliedDate: '02 Feb 2025', lastUpdated: '22 Feb 2025', assignedTo: 'Priya Desai', cibil: 785, tat: 20, priority: 'Low', remarks: 'Fully disbursed. Property registered.' },
    { id: 'A012', appNumber: 'APP-2025-0308', applicant: 'Mohan Bansal', customerId: 'CUS-10267', category: 'Business Loan', branch: 'Fort', status: 'Document Review', requestedAmount: 5000000, approvedAmount: 0, appliedDate: '26 Feb 2025', lastUpdated: '03 Mar 2025', assignedTo: 'Anjali Rao', cibil: 734, tat: 5, priority: 'High', remarks: 'GST returns + CA certificate awaited.' },
];

const PIPELINE_STAGES: { stage: AppStatus; color: string; order: number }[] = [
    { stage: 'Submitted', color: '#94a3b8', order: 1 },
    { stage: 'Document Review', color: '#3b82f6', order: 2 },
    { stage: 'Credit Check', color: '#8b5cf6', order: 3 },
    { stage: 'Field Verification', color: '#f59e0b', order: 4 },
    { stage: 'Approved', color: '#10b981', order: 5 },
    { stage: 'Rejected', color: '#ef4444', order: 6 },
    { stage: 'Disbursed', color: '#6366f1', order: 7 },
    { stage: 'On Hold', color: '#f97316', order: 8 },
];

const TREND = [
    { month: 'Oct', submitted: 28, approved: 19, rejected: 6, disbursed: 14 },
    { month: 'Nov', submitted: 34, approved: 24, rejected: 7, disbursed: 18 },
    { month: 'Dec', submitted: 22, approved: 15, rejected: 5, disbursed: 12 },
    { month: 'Jan', submitted: 41, approved: 29, rejected: 8, disbursed: 22 },
    { month: 'Feb', submitted: 38, approved: 27, rejected: 7, disbursed: 20 },
    { month: 'Mar', submitted: 12, approved: 8, rejected: 2, disbursed: 6 },
];
const CATEGORY_PIE = [
    { name: 'Home Loan', value: 3, color: '#0ea5e9' },
    { name: 'Business Loan', value: 3, color: '#10b981' },
    { name: 'Personal Loan', value: 2, color: '#6366f1' },
    { name: 'Auto Loan', value: 2, color: '#f59e0b' },
    { name: 'Education Loan', value: 1, color: '#8b5cf6' },
    { name: 'Gold Loan', value: 1, color: '#d97706' },
];
const TAT_DATA = [
    { range: '0–3 days', count: 2, color: '#10b981' },
    { range: '4–7 days', count: 2, color: '#0ea5e9' },
    { range: '8–14 days', count: 5, color: '#f59e0b' },
    { range: '15+ days', count: 3, color: '#ef4444' },
];

const STATUS_CFG: Record<AppStatus, { badge: string; dot: string; icon: React.ReactNode }> = {
    'Submitted': { badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400', icon: <FileText size={10} /> },
    'Document Review': { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', dot: 'bg-blue-500', icon: <Eye size={10} /> },
    'Credit Check': { badge: 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400', dot: 'bg-violet-500', icon: <Activity size={10} /> },
    'Field Verification': { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500', icon: <Users size={10} /> },
    'Approved': { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500', icon: <CheckCircle2 size={10} /> },
    'Rejected': { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-600', icon: <XCircle size={10} /> },
    'Disbursed': { badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400', dot: 'bg-indigo-500', icon: <Zap size={10} /> },
    'On Hold': { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400', dot: 'bg-orange-500', icon: <AlertCircle size={10} /> },
};
const PRIORITY_CFG = {
    High: 'text-red-600 bg-red-50 dark:bg-red-900/20',
    Medium: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20',
    Low: 'text-slate-500 bg-slate-100 dark:bg-neutral-800',
};
const CAT_CFG: Record<LoanCategory, { color: string; bg: string; dk: string }> = {
    'Personal Loan': { color: '#6366f1', bg: 'bg-indigo-50 text-indigo-700', dk: 'dark:bg-indigo-900/20 dark:text-indigo-400' },
    'Home Loan': { color: '#0ea5e9', bg: 'bg-sky-50 text-sky-700', dk: 'dark:bg-sky-900/20 dark:text-sky-400' },
    'Auto Loan': { color: '#f59e0b', bg: 'bg-amber-50 text-amber-700', dk: 'dark:bg-amber-900/20 dark:text-amber-400' },
    'Gold Loan': { color: '#d97706', bg: 'bg-yellow-50 text-yellow-700', dk: 'dark:bg-yellow-900/20 dark:text-yellow-400' },
    'Business Loan': { color: '#10b981', bg: 'bg-emerald-50 text-emerald-700', dk: 'dark:bg-emerald-900/20 dark:text-emerald-400' },
    'Education Loan': { color: '#8b5cf6', bg: 'bg-violet-50 text-violet-700', dk: 'dark:bg-violet-900/20 dark:text-violet-400' },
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

export default function LoanApplications({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [catFilter, setCatFilter] = useState<LoanCategory | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<AppStatus | 'All'>('All');
    const [priorityFilter, setPriorityFilter] = useState<'All' | 'High' | 'Medium' | 'Low'>('All');
    const [sortKey, setSortKey] = useState<keyof LoanApp>('appliedDate');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [view, setView] = useState<'table' | 'pipeline'>('table');
    const [expandedApp, setExpandedApp] = useState<string | null>(null);

    const filtered = useMemo(() => {
        let d = [...APPS];
        if (search) { const q = search.toLowerCase(); d = d.filter(a => a.applicant.toLowerCase().includes(q) || a.appNumber.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)); }
        if (catFilter !== 'All') d = d.filter(a => a.category === catFilter);
        if (statusFilter !== 'All') d = d.filter(a => a.status === statusFilter);
        if (priorityFilter !== 'All') d = d.filter(a => a.priority === priorityFilter);
        d.sort((a, b) => { const av = a[sortKey], bv = b[sortKey]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return sortDir === 'asc' ? c : -c; });
        return d;
    }, [search, catFilter, statusFilter, priorityFilter, sortKey, sortDir]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const doSort = (k: keyof LoanApp) => { if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSortKey(k); setSortDir('desc'); } setPage(1); };
    const SI = ({ k }: { k: keyof LoanApp }) => sortKey === k ? (sortDir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;

    const approved = APPS.filter(a => a.status === 'Approved');
    const disbursed = APPS.filter(a => a.status === 'Disbursed');
    const rejected = APPS.filter(a => a.status === 'Rejected');
    const pending = APPS.filter(a => !['Approved', 'Rejected', 'Disbursed', 'Closed'].includes(a.status));
    const approvalRate = Math.round(((approved.length + disbursed.length) / APPS.length) * 100);
    const totalRequested = APPS.reduce((s, a) => s + a.requestedAmount, 0);
    const totalApproved = APPS.reduce((s, a) => s + a.approvedAmount, 0);
    const avgTat = Math.round(APPS.filter(a => a.tat > 0).reduce((s, a) => s + a.tat, 0) / APPS.filter(a => a.tat > 0).length);

    return (
        <div className="space-y-6 pb-10">

            {/* Header */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={() => onNavigate?.('All Loans')} className="hover:text-sky-600 transition-colors">All Loans</button>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">Loan Applications</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center shadow-lg shadow-sky-200 dark:shadow-none">
                            <FileText size={16} className="text-white" />
                        </div>
                        Loan Applications
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">{APPS.length} applications · {pending.length} pending action · Approval rate {approvalRate}%</p>
                </div>
                <div className="flex gap-2">
                    <div className="flex rounded-xl border border-slate-200 dark:border-neutral-700 overflow-hidden">
                        {(['table', 'pipeline'] as const).map(v => (
                            <button key={v} onClick={() => setView(v)}
                                className={cn('px-3 py-2 text-xs capitalize transition-all', view === v ? 'bg-sky-600 text-white' : 'bg-white dark:bg-neutral-800 text-slate-500 hover:bg-slate-50')}>
                                {v === 'table' ? <><Layers size={12} className="inline mr-1" />Table</> : <><BarChart3 size={12} className="inline mr-1" />Pipeline</>}
                            </button>
                        ))}
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* KPI Row 1 */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Total Requested', val: fmtL(totalRequested), sub: `${APPS.length} applications`, icon: <DollarSign size={18} />, c: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20', trend: '+18.4%', up: true },
                    { label: 'Approved Amount', val: fmtL(totalApproved), sub: `${approved.length + disbursed.length} sanctioned`, icon: <CheckCircle2 size={18} />, c: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', trend: `${approvalRate}% approval rate`, up: true },
                    { label: 'Pending Action', val: `${pending.length}`, sub: 'In pipeline · needs review', icon: <Clock size={18} />, c: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20', trend: `${APPS.filter(a => a.priority === 'High' && !['Approved', 'Disbursed', 'Rejected'].includes(a.status)).length} High priority`, up: false },
                    { label: 'Avg TAT', val: `${avgTat}d`, sub: 'Application to decision', icon: <Activity size={18} />, c: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', trend: '-2d vs last month', up: true },
                ].map((k, i) => (
                    <div key={k.label} {...fd(i * 0.07)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex items-start gap-4">
                        <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', k.bg)}><span className={k.c}>{k.icon}</span></div>
                        <div className="min-w-0">
                            <p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p>
                            <p className="text-xl font-bold text-slate-800 dark:text-white mt-0.5 leading-tight">{k.val}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                            <div className={cn('flex items-center gap-1 mt-1.5 text-[10px] font-semibold', k.up ? 'text-emerald-600' : 'text-amber-500')}>
                                {k.up ? <TrendingUp size={10} /> : <AlertCircle size={10} />} {k.trend}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* KPI Row 2 */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Submitted', val: `${APPS.filter(a => a.status === 'Submitted').length}`, color: 'text-slate-500' },
                    { label: 'Approved', val: `${approved.length}`, color: 'text-emerald-600' },
                    { label: 'Rejected', val: `${rejected.length}`, color: 'text-red-600' },
                    { label: 'Disbursed', val: `${disbursed.length}`, color: 'text-indigo-600' },
                ].map((k, i) => (
                    <div key={k.label} {...fd(0.12 + i * 0.05)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p>
                        <p className={cn('text-3xl font-black mt-1', k.color)}>{k.val}</p>
                    </div>
                ))}
            </div>

            {/* Pipeline View */}
            {view === 'pipeline' && (
                <div {...fd(0.1)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-5">Application Pipeline</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
                        {PIPELINE_STAGES.map(st => {
                            const stApps = APPS.filter(a => a.status === st.stage);
                            return (
                                <div key={st.stage} className="flex flex-col items-center">
                                    <div className="text-center mb-2">
                                        <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 leading-tight block">{st.stage}</span>
                                    </div>
                                    <div className="w-full relative">
                                        <div className="w-full rounded-xl flex items-end justify-center pb-2"
                                            style={{ background: `${st.color}18`, border: `1px solid ${st.color}40`, minHeight: 120, height: Math.max(60, stApps.length * 32) }}>
                                            <span className="text-2xl font-black" style={{ color: st.color }}>{stApps.length}</span>
                                        </div>
                                    </div>
                                    <div className="mt-2 space-y-1 w-full">
                                        {stApps.slice(0, 2).map(a => (
                                            <div key={a.id} className="text-[9px] text-slate-500 dark:text-slate-400 truncate text-center">{a.applicant}</div>
                                        ))}
                                        {stApps.length > 2 && <div className="text-[9px] text-slate-400 text-center">+{stApps.length - 2} more</div>}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div {...fd(0.14)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Application Flow (6 Months)</h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">Submitted → Approved → Rejected → Disbursed</p>
                        </div>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={TREND} margin={{ top: 5, right: 5, left: -12, bottom: 0 }} barGap={3}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<Tip />} />
                                <Bar isAnimationActive={false} dataKey="submitted" name="Submitted" fill="#94a3b8" radius={[4, 4, 0, 0]} barSize={11} />
                                <Bar isAnimationActive={false} dataKey="approved" name="Approved" fill="#10b981" radius={[4, 4, 0, 0]} barSize={11} />
                                <Bar isAnimationActive={false} dataKey="rejected" name="Rejected" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={11} />
                                <Bar isAnimationActive={false} dataKey="disbursed" name="Disbursed" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={11} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div {...fd(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">By Category</h3>
                    <p className="text-[11px] text-slate-400 mb-2">Application split</p>
                    <div className="h-[110px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={false} data={CATEGORY_PIE} cx="50%" cy="50%" innerRadius={28} outerRadius={50} paddingAngle={3} dataKey="value">
                                    {CATEGORY_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v, n) => [`${v} apps`, n]} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-1 mt-2">
                        {CATEGORY_PIE.map(e => (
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
                {/* TAT Distribution */}
                <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">TAT Distribution</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Turnaround time buckets</p>
                    <div className="space-y-3">
                        {TAT_DATA.map(t => (
                            <div key={t.range}>
                                <div className="flex justify-between mb-1.5">
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{t.range}</span>
                                    <span className="text-xs font-black" style={{ color: t.color }}>{t.count} apps</span>
                                </div>
                                <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ background: t.color }} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 p-3 rounded-xl bg-sky-50 dark:bg-sky-900/10 border border-sky-100 dark:border-sky-900/30 flex items-center justify-between">
                        <div><p className="text-[10px] text-slate-500">Current Avg TAT</p><p className="text-2xl font-black text-sky-600">{avgTat}d</p></div>
                        <div className="text-right"><p className="text-[10px] text-slate-500">RBI Target</p><p className="text-2xl font-black text-slate-400">15d</p></div>
                    </div>
                </div>

                {/* Approval Funnel */}
                <div {...fd(0.20)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Approval Funnel</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Conversion at each stage</p>
                    <div className="space-y-2">
                        {[
                            { label: 'Total Applied', count: APPS.length, pct: 100, color: '#94a3b8' },
                            { label: 'Doc Reviewed', count: APPS.filter(a => !['Submitted'].includes(a.status)).length, pct: Math.round((APPS.filter(a => !['Submitted'].includes(a.status)).length / APPS.length) * 100), color: '#3b82f6' },
                            { label: 'Credit Cleared', count: APPS.filter(a => ['Field Verification', 'Approved', 'Disbursed'].includes(a.status)).length, pct: Math.round((APPS.filter(a => ['Field Verification', 'Approved', 'Disbursed'].includes(a.status)).length / APPS.length) * 100), color: '#8b5cf6' },
                            { label: 'Approved', count: approved.length + disbursed.length, pct: approvalRate, color: '#10b981' },
                            { label: 'Disbursed', count: disbursed.length, pct: Math.round((disbursed.length / APPS.length) * 100), color: '#6366f1' },
                        ].map((f, i) => (
                            <div key={f.label} className="flex items-center gap-3">
                                <span className="text-[10px] text-slate-500 w-24 flex-shrink-0">{f.label}</span>
                                <div className="flex-1 h-5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden relative">
                                    <div className="h-full rounded-full flex items-center px-2"
                                        style={{ background: f.color, width: `${f.pct}%` }}>
                                        <span className="text-[9px] text-white font-bold">{f.count}</span>
                                    </div>
                                </div>
                                <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 w-8 text-right">{f.pct}%</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Officer Workload */}
                <div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Officer Workload</h3>
                    <p className="text-[11px] text-slate-400 mb-4">Apps assigned per loan officer</p>
                    <div className="space-y-3">
                        {Object.entries(
                            APPS.filter(a => a.assignedTo !== 'Pending').reduce<Record<string, number>>((acc, a) => { acc[a.assignedTo] = (acc[a.assignedTo] || 0) + 1; return acc; }, {})
                        ).sort((a, b) => b[1] - a[1]).map(([officer, count], i) => {
                            const colors = ['#6366f1', '#10b981', '#0ea5e9', '#f59e0b', '#8b5cf6'];
                            return (
                                <div key={officer} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black text-white flex-shrink-0" style={{ background: colors[i % colors.length] }}>
                                        {officer.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <span className="text-[10px] font-semibold text-slate-700 dark:text-slate-300 flex-1 truncate">{officer}</span>
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-16 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                            <div className="h-full rounded-full" style={{ background: colors[i % colors.length], width: `${(count / 3) * 100}%` }} />
                                        </div>
                                        <span className="text-[10px] font-black text-slate-700 dark:text-slate-300">{count}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Alerts */}
            <div {...fd(0.24)} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { msg: `${APPS.filter(a => a.priority === 'High' && !['Approved', 'Disbursed', 'Rejected'].includes(a.status)).length} high-priority apps pending — escalate to branch manager`, color: 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-800', icon: <AlertCircle size={14} className="text-red-500 flex-shrink-0" /> },
                    { msg: `${APPS.filter(a => a.status === 'On Hold').length} apps on hold — remove blockers to avoid TAT breach`, color: 'bg-orange-50 border-orange-200 dark:bg-orange-900/10 dark:border-orange-800', icon: <Clock size={14} className="text-orange-500 flex-shrink-0" /> },
                    { msg: `${APPS.filter(a => a.status === 'Approved').length} approved · pending disbursement — trigger loan accounts`, color: 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/10 dark:border-emerald-800', icon: <CheckCircle2 size={14} className="text-emerald-500 flex-shrink-0" /> },
                    { msg: `${APPS.filter(a => a.tat > 14).length} apps exceeded 14-day TAT — review & expedite`, color: 'bg-amber-50 border-amber-200 dark:bg-amber-900/10 dark:border-amber-800', icon: <RefreshCw size={14} className="text-amber-500 flex-shrink-0" /> },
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
                        <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Application Register</h2>
                        <p className="text-xs text-slate-400 mt-0.5">{filtered.length} of {APPS.length} applications</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <div className="relative">
                            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Applicant / App No..."
                                className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400/50 w-44" />
                        </div>
                        <button onClick={() => setShowFilters(f => !f)}
                            className={cn('flex items-center gap-1.5 px-3 py-2 text-xs rounded-xl border transition-all', showFilters ? 'border-sky-300 bg-sky-50 dark:bg-sky-900/20 text-sky-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}>
                            <Filter size={12} /> Filter
                        </button>
                    </div>
                </div>

                <AnimatePresence>
                    {showFilters && (
                        <div className="overflow-hidden border-b border-slate-100 dark:border-neutral-800">
                            <div className="px-5 py-4 flex flex-wrap gap-3">
                                {[
                                    { label: 'Category', val: catFilter, set: setCatFilter, opts: ['All', 'Personal Loan', 'Home Loan', 'Auto Loan', 'Gold Loan', 'Business Loan', 'Education Loan'] },
                                    { label: 'Status', val: statusFilter, set: setStatusFilter, opts: ['All', 'Submitted', 'Document Review', 'Credit Check', 'Field Verification', 'Approved', 'Rejected', 'Disbursed', 'On Hold'] },
                                    { label: 'Priority', val: priorityFilter, set: setPriorityFilter, opts: ['All', 'High', 'Medium', 'Low'] },
                                ].map(f => (
                                    <div key={f.label}>
                                        <label className="text-[10px] text-slate-400 uppercase tracking-wider mb-1 block">{f.label}</label>
                                        <select value={f.val} onChange={e => { f.set(e.target.value as any); setPage(1); }}
                                            className="text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-400/50">
                                            {f.opts.map(o => <option key={o}>{o}</option>)}
                                        </select>
                                    </div>
                                ))}
                                <button onClick={() => { setCatFilter('All'); setStatusFilter('All'); setPriorityFilter('All'); setSearch(''); setPage(1); }}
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
                                    { label: 'App No.', k: 'appNumber' as keyof LoanApp },
                                    { label: 'Applicant', k: 'applicant' as keyof LoanApp },
                                    { label: 'Category', k: 'category' as keyof LoanApp },
                                    { label: 'Status', k: 'status' as keyof LoanApp },
                                    { label: 'Priority', k: 'priority' as keyof LoanApp },
                                    { label: 'Requested', k: 'requestedAmount' as keyof LoanApp },
                                    { label: 'Approved', k: 'approvedAmount' as keyof LoanApp },
                                    { label: 'TAT', k: 'tat' as keyof LoanApp },
                                    { label: 'CIBIL', k: 'cibil' as keyof LoanApp },
                                    { label: 'Applied', k: 'appliedDate' as keyof LoanApp },
                                    { label: 'Officer', k: 'assignedTo' as keyof LoanApp },
                                    { label: '', k: null },
                                ].map(h => (
                                    <th key={h.label} onClick={() => h.k && doSort(h.k)}
                                        className={cn('text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap', h.k && 'cursor-pointer hover:text-slate-600 transition-colors select-none')}>
                                        <span className="flex items-center gap-1">{h.label}{h.k && <SI k={h.k as keyof LoanApp} />}</span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {paged.map((app, i) => {
                                const sc = STATUS_CFG[app.status];
                                const cc = CAT_CFG[app.category];
                                const isExpanded = expandedApp === app.id;
                                return (
                                    <React.Fragment key={app.id}>
                                        <tr
                                            className={cn('border-b border-slate-50 dark:border-neutral-800/50 hover:bg-sky-50/30 dark:hover:bg-sky-900/5 group transition-colors cursor-pointer', isExpanded && 'bg-sky-50/50 dark:bg-sky-900/10')}
                                            onClick={() => setExpandedApp(isExpanded ? null : app.id)}>
                                            <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{app.appNumber}</span></td>
                                            <td className="py-3.5 pl-5 pr-3">
                                                <p className="text-xs font-semibold text-slate-800 dark:text-white">{app.applicant}</p>
                                                <p className="text-[10px] text-slate-400">{app.customerId} · {app.branch}</p>
                                            </td>
                                            <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap', cc.bg, cc.dk)}>{app.category}</span></td>
                                            <td className="py-3.5 pl-5 pr-3">
                                                <span className={cn('text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 w-fit', sc.badge)}>
                                                    <span className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />{app.status}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-5 pr-3">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', PRIORITY_CFG[app.priority])}>{app.priority}</span>
                                            </td>
                                            <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold text-slate-800 dark:text-white">{fmtL(app.requestedAmount)}</span></td>
                                            <td className="py-3.5 pl-5 pr-3"><span className={cn('text-xs font-semibold', app.approvedAmount > 0 ? 'text-emerald-600' : 'text-slate-400')}>{app.approvedAmount > 0 ? fmtL(app.approvedAmount) : '—'}</span></td>
                                            <td className="py-3.5 pl-5 pr-3">
                                                <span className={cn('text-xs font-bold tabular-nums', app.tat > 14 ? 'text-red-600' : app.tat > 7 ? 'text-amber-600' : 'text-emerald-600')}>{app.tat > 0 ? `${app.tat}d` : '—'}</span>
                                            </td>
                                            <td className="py-3.5 pl-5 pr-3">
                                                {app.cibil > 0
                                                    ? <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', app.cibil >= 750 ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20' : app.cibil >= 650 ? 'text-amber-600 bg-amber-50' : 'text-red-600 bg-red-50')}>{app.cibil}</span>
                                                    : <span className="text-[10px] text-slate-400">N/A</span>}
                                            </td>
                                            <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] text-slate-500">{app.appliedDate}</span></td>
                                            <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] text-slate-600 dark:text-slate-400">{app.assignedTo}</span></td>
                                            <td className="py-3.5 pl-5 pr-5">
                                                <button className="opacity-0 group-hover:opacity-100 flex items-center gap-1 text-[11px] font-medium text-sky-600 hover:underline transition-opacity">
                                                    {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                                                </button>
                                            </td>
                                        </tr>
                                        <AnimatePresence>
                                            {isExpanded && (
                                                <tr key={`${app.id}-expand`}>
                                                    <td colSpan={12} className="px-5 py-3 bg-sky-50/50 dark:bg-sky-900/10 border-b border-slate-100 dark:border-neutral-800">
                                                        <div className="flex flex-wrap gap-6 text-xs text-slate-600 dark:text-slate-400">
                                                            <div><span className="text-slate-400">Remarks: </span><span className="font-medium text-slate-700 dark:text-slate-300">{app.remarks}</span></div>
                                                            <div><span className="text-slate-400">Last Updated: </span><span className="font-medium">{app.lastUpdated}</span></div>
                                                            <div><span className="text-slate-400">Priority: </span><span className={cn('font-bold', app.priority === 'High' ? 'text-red-600' : app.priority === 'Medium' ? 'text-amber-600' : 'text-slate-500')}>{app.priority}</span></div>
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

                {totalPages > 1 && (
                    <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100 dark:border-neutral-800">
                        <p className="text-[11px] text-slate-400">Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}</p>
                        <div className="flex items-center gap-1">
                            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">← Prev</button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                                <button key={p} onClick={() => setPage(p)} className={cn('w-8 h-8 text-xs rounded-lg transition-all', p === page ? 'bg-sky-600 text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}>{p}</button>
                            ))}
                            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">Next →</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
