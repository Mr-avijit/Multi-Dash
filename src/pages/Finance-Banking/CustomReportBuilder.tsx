import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    BarChart2, ChevronRight, Download, Plus, Search, Sliders,
    FileText, CheckCircle2, Clock, Calendar, Play, Trash2,
    Eye, Copy, Share2, Star, ArrowUpRight, ArrowDownRight,
    Table as TableIcon, PieChart as PieChartIcon, TrendingUp,
    Shield, Landmark, CreditCard, Users, Activity, Filter,
    ChevronDown, ChevronUp, Settings, Layers, RefreshCw, Save
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area, PieChart, Pie, Cell, LineChart, Line
} from 'recharts';

import SavedReportDetailView from './SavedReportDetailView';
import NewReportWizard from './NewReportWizard';

/* ─── Types ─── */
type ReportStatus = 'Ready' | 'Scheduled' | 'Draft' | 'Running';
type ReportCategory = 'Loans' | 'Cards' | 'Compliance' | 'Branches' | 'Customers' | 'AML' | 'Custom';

interface SavedReport {
    id: string; name: string; category: ReportCategory; status: ReportStatus;
    lastRun: string; schedule: string; rows: number; createdBy: string; starred: boolean;
}

/* ─── Static Data ─── */
const SAVED_REPORTS: SavedReport[] = [
    { id: 'R01', name: 'Monthly Loan Portfolio Summary', category: 'Loans', status: 'Ready', lastRun: '05 Mar 2025', schedule: 'Monthly', rows: 12480, createdBy: 'Priya Nair', starred: true },
    { id: 'R02', name: 'NPA Risk Concentration Analysis', category: 'Loans', status: 'Scheduled', lastRun: '01 Mar 2025', schedule: 'Weekly', rows: 3240, createdBy: 'Ramesh Iyer', starred: true },
    { id: 'R03', name: 'Card Fraud Detection Report', category: 'Cards', status: 'Ready', lastRun: '06 Mar 2025', schedule: 'Daily', rows: 890, createdBy: 'Sunita Sharma', starred: false },
    { id: 'R04', name: 'AML High-Risk Customers Q3', category: 'AML', status: 'Ready', lastRun: '28 Feb 2025', schedule: 'Quarterly', rows: 142, createdBy: 'Vijay Kumar', starred: true },
    { id: 'R05', name: 'Branch-wise Revenue Dashboard', category: 'Branches', status: 'Draft', lastRun: '—', schedule: 'None', rows: 0, createdBy: 'Kiran Reddy', starred: false },
    { id: 'R06', name: 'KYC Compliance Status Report', category: 'Compliance', status: 'Scheduled', lastRun: '05 Mar 2025', schedule: 'Monthly', rows: 28400, createdBy: 'Meena Patel', starred: false },
    { id: 'R07', name: 'Customer Segmentation Analysis', category: 'Customers', status: 'Running', lastRun: '06 Mar 2025', schedule: 'On-demand', rows: 0, createdBy: 'Anjali Deshpande', starred: false },
    { id: 'R08', name: 'Deposit Trend — Last 12 Months', category: 'Custom', status: 'Ready', lastRun: '03 Mar 2025', schedule: 'Monthly', rows: 7820, createdBy: 'Haresh Shah', starred: true },
];

const TEMPLATES = [
    { id: 'T01', name: 'Loan Portfolio Overview', icon: <Landmark size={20} />, color: '#1d4ed8', cat: 'Loans', fields: 14, desc: 'Outstanding, EMI, NPA, collection ratio by category' },
    { id: 'T02', name: 'Card Transaction Analysis', icon: <CreditCard size={20} />, color: '#7c3aed', cat: 'Cards', fields: 11, desc: 'Volume, fraud, utilization, limit vs used by type' },
    { id: 'T03', name: 'AML / Compliance Report', icon: <Shield size={20} />, color: '#059669', cat: 'AML', fields: 9, desc: 'CTR, STR, KYC gaps, high-risk flagged customers' },
    { id: 'T04', name: 'Branch Performance Report', icon: <BarChart2 size={20} />, color: '#f59e0b', cat: 'Branches', fields: 12, desc: 'Revenue, deposits, staff, collection % by branch' },
    { id: 'T05', name: 'Customer 360 Report', icon: <Users size={20} />, color: '#0ea5e9', cat: 'Customers', fields: 16, desc: 'LTV, risk score, product holding, churn probability' },
    { id: 'T06', name: 'Executive Summary Dashboard', icon: <TrendingUp size={20} />, color: '#ef4444', cat: 'Custom', fields: 20, desc: 'All KPIs — loans, cards, compliance, revenue in one' },
];

const AVAILABLE_FIELDS = {
    Loans: ['Loan ID', 'Borrower Name', 'Category', 'Status', 'Principal', 'Outstanding', 'EMI', 'Interest Rate', 'Tenure', 'Branch', 'DPD', 'NPA Flag', 'Disbursement Date', 'Next Due Date'],
    Cards: ['Card No', 'Holder Name', 'Card Type', 'Status', 'Credit Limit', 'Amount Used', 'Utilization %', 'Branch', 'Fraud Alerts', 'Reward Points', 'Issue Date'],
    Compliance: ['Filing Ref', 'Filing Name', 'Regulator', 'Status', 'Due Date', 'Submitted Date', 'Officer', 'Penalty', 'Frequency'],
    Customers: ['Customer ID', 'Name', 'Segment', 'Risk Score', 'KYC Status', 'LTV', 'Products Held', 'Branch', 'Onboarding Date', 'City'],
    Branches: ['Branch Name', 'City', 'Region', 'Grade', 'Manager', 'Staff Count', 'Deposits', 'Loans', 'Revenue', 'Collection %', 'NPA %', 'Customers'],
    AML: ['Customer ID', 'Name', 'Risk Level', 'STR Count', 'CTR Count', 'Transaction Pattern', 'Last Review', 'Case Status'],
};

const PREVIEW_DATA = [
    { m: 'Sep', loans: 4820, cards: 1240, compliance: 38 },
    { m: 'Oct', loans: 5340, cards: 1380, compliance: 41 },
    { m: 'Nov', loans: 4980, cards: 1290, compliance: 36 },
    { m: 'Dec', loans: 6120, cards: 1580, compliance: 44 },
    { m: 'Jan', loans: 5720, cards: 1420, compliance: 42 },
    { m: 'Feb', loans: 6480, cards: 1620, compliance: 45 },
];

const PIE_DATA = [
    { name: 'Loans', value: 38.4, fill: '#1d4ed8' },
    { name: 'Cards', value: 18.2, fill: '#7c3aed' },
    { name: 'Compliance', value: 14.8, fill: '#059669' },
    { name: 'Customers', value: 16.6, fill: '#0ea5e9' },
    { name: 'Branches', value: 12.0, fill: '#f59e0b' },
];

const ST_CFG: Record<ReportStatus, { badge: string; dot: string }> = {
    Ready: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    Scheduled: { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', dot: 'bg-blue-500' },
    Draft: { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400' },
    Running: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500 animate-pulse' },
};

const CAT_COLOR: Record<ReportCategory, string> = {
    Loans: '#1d4ed8', Cards: '#7c3aed', Compliance: '#059669',
    Branches: '#f59e0b', Customers: '#0ea5e9', AML: '#ef4444', Custom: '#64748b',
};

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });
const PAGE_SIZE = 6;

const Tip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex gap-1.5 items-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke ?? '#888' }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

export default function CustomReportBuilder() {
    const [pageView, setPageView] = useState<'list' | 'detail' | 'new'>('list');
    const [selectedReport, setSelectedReport] = useState<SavedReport | null>(null);
    const [reportsData, setReportsData] = useState<SavedReport[]>(SAVED_REPORTS);
    const [tab, setTab] = useState<'reports' | 'builder' | 'templates'>('reports');
    const [search, setSearch] = useState('');
    const [catFilter, setCatFilter] = useState<ReportCategory | 'All'>('All');
    const [page, setPage] = useState(1);
    const [starred, setStarred] = useState<Record<string, boolean>>(
        Object.fromEntries(SAVED_REPORTS.map(r => [r.id, r.starred]))
    );

    // Builder state
    const [builderModule, setBuilderModule] = useState<keyof typeof AVAILABLE_FIELDS>('Loans');
    const [selectedFields, setSelectedFields] = useState<string[]>(['Loan ID', 'Borrower Name', 'Category', 'Outstanding', 'Status']);
    const [builderViz, setBuilderViz] = useState<'table' | 'bar' | 'line' | 'pie'>('bar');
    const [reportName, setReportName] = useState('My Custom Report');
    const [filterOpen, setFilterOpen] = useState(false);
    const [savedMsg, setSavedMsg] = useState(false);

    // ALL hooks before early returns
    const filtered = useMemo(() => reportsData.filter(r =>
        (catFilter === 'All' || r.category === catFilter) &&
        (!search || r.name.toLowerCase().includes(search.toLowerCase()) ||
            r.createdBy.toLowerCase().includes(search.toLowerCase()))
    ), [catFilter, search, reportsData]);

    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
    const readyCount = reportsData.filter(r => r.status === 'Ready').length;
    const scheduledCount = reportsData.filter(r => r.status === 'Scheduled').length;
    const draftCount = reportsData.filter(r => r.status === 'Draft').length;
    const totalRows = reportsData.reduce((s, r) => s + r.rows, 0);

    const toggleField = (f: string) =>
        setSelectedFields(prev => prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]);

    const toggleStar = (id: string) =>
        setStarred(prev => ({ ...prev, [id]: !prev[id] }));

    const handleSave = () => {
        setSavedMsg(true);
        setTimeout(() => setSavedMsg(false), 2500);
    };

    const handleRun = (id: string) => {
        setReportsData(prev => prev.map(r => r.id === id ? { ...r, status: 'Running' } : r));
        setTimeout(() => {
            setReportsData(prev => prev.map(r => r.id === id ? { ...r, status: 'Ready', lastRun: 'Just now' } : r));
        }, 2000);
    };

    const handleDuplicate = (report: SavedReport) => {
        const dup: SavedReport = { ...report, id: Date.now().toString(), name: report.name + ' (Copy)' };
        setReportsData(prev => [dup, ...prev]);
    };

    const handleDelete = (id: string) => {
        setReportsData(prev => prev.filter(r => r.id !== id));
    };

    const kpis = [
        { l: 'Total Reports', v: reportsData.length.toString(), delta: '+3 this month', up: true, grad: 'from-blue-600 to-indigo-700', icon: <FileText size={14} /> },
        { l: 'Ready to Run', v: readyCount.toString(), delta: 'Available now', up: true, grad: 'from-emerald-500 to-teal-600', icon: <CheckCircle2 size={14} /> },
        { l: 'Scheduled', v: scheduledCount.toString(), delta: 'Auto-running', up: true, grad: 'from-violet-500 to-purple-700', icon: <Clock size={14} /> },
        { l: 'Drafts', v: draftCount.toString(), delta: 'In progress', up: false, grad: 'from-slate-600 to-slate-800', icon: <Layers size={14} /> },
        { l: 'Total Data Rows', v: (totalRows / 1000).toFixed(1) + 'K', delta: 'Across all reports', up: true, grad: 'from-amber-500 to-orange-600', icon: <TableIcon size={14} /> },
        { l: 'Templates', v: TEMPLATES.length.toString(), delta: 'Pre-built', up: true, grad: 'from-rose-500 to-red-700', icon: <Star size={14} /> },
    ];

    if (pageView === 'detail' && selectedReport) {
        return <SavedReportDetailView report={selectedReport} onBack={() => setPageView('list')} />;
    }

    if (pageView === 'new') {
        return <NewReportWizard onClose={() => setPageView('list')} />;
    }

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <BarChart2 size={11} />
                        <span className="font-medium text-slate-500">Reports &amp; Analytics</span>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Custom Report Builder</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)' }}>
                            <Sliders size={18} />
                        </div>
                        Custom Report Builder
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        <span className="text-emerald-600 font-bold">{readyCount} ready</span> ·
                        <span className="text-blue-600 font-bold"> {scheduledCount} scheduled</span> ·
                        <span className="text-slate-500 font-bold"> {draftCount} drafts</span>
                        <span className="ml-2 text-[10px] bg-blue-50 dark:bg-blue-900/20 text-blue-600 px-2 py-0.5 rounded-full font-semibold">06 Mar 2025</span>
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        onClick={() => setPageView('new')}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)' }}>
                        <Plus size={13} /> New Report
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        <Download size={13} /> Export All
                    </motion.button>
                </div>
            </motion.div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {kpis.map((k, i) => (
                    <motion.div key={k.l} {...fd(0.05 + i * 0.04)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.grad)}>{k.icon}</div>
                            <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5', k.up ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500')}>
                                {k.up ? <ArrowUpRight size={8} /> : <ArrowDownRight size={8} />} {k.delta}
                            </span>
                        </div>
                        <p className="text-xl font-black text-slate-800 dark:text-white leading-tight">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.l}</p>
                    </motion.div>
                ))}
            </div>

            {/* Analytics Row */}
            <motion.div {...fd(0.16)} className="grid lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white">Report Runs — Last 6 Months</p>
                            <p className="text-[11px] text-slate-400">By module — Loans · Cards · Compliance</p>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-violet-50 dark:bg-violet-900/20 text-violet-600">Multi-module</span>
                    </div>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={PREVIEW_DATA} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                <defs>
                                    {[['gL', '#1d4ed8'], ['gC', '#7c3aed'], ['gP', '#059669']].map(([id, c]) => (
                                        <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={c} stopOpacity={0.15} />
                                            <stop offset="95%" stopColor={c} stopOpacity={0} />
                                        </linearGradient>
                                    ))}
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<Tip />} />
                                <Area dataKey="loans" name="Loans" stroke="#1d4ed8" strokeWidth={2} fill="url(#gL)" />
                                <Area dataKey="cards" name="Cards" stroke="#7c3aed" strokeWidth={2} fill="url(#gC)" />
                                <Area dataKey="compliance" name="Compliance" stroke="#059669" strokeWidth={2} fill="url(#gP)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex gap-4 mt-2 flex-wrap">
                        {[['#1d4ed8', 'Loans'], ['#7c3aed', 'Cards'], ['#059669', 'Compliance']].map(([c, l]) => (
                            <div key={l} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: c }} /><span className="text-[10px] text-slate-400">{l}</span></div>
                        ))}
                    </div>
                </div>
                <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Distribution by Module</p>
                    <p className="text-[11px] text-slate-400 mb-3">Report portfolio mix</p>
                    <div className="h-[130px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive data={PIE_DATA} cx="50%" cy="50%" innerRadius={35} outerRadius={58} paddingAngle={3} dataKey="value">
                                    {PIE_DATA.map((_, i) => <Cell key={i} fill={PIE_DATA[i].fill} />)}
                                </Pie>
                                <Tooltip formatter={(v: any, n: any) => [`${v}%`, n]} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-1.5 mt-2">
                        {PIE_DATA.map(d => (
                            <div key={d.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-1.5">
                                    <div className="w-2 h-2 rounded-full" style={{ background: d.fill }} />
                                    <span className="text-[10px] text-slate-500">{d.name}</span>
                                </div>
                                <span className="text-[10px] font-black" style={{ color: d.fill }}>{d.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Main Tabs */}
            <motion.div {...fd(0.22)} className="flex gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-2xl w-fit">
                {[['reports', 'My Reports'], ['builder', 'Report Builder'], ['templates', 'Templates']].map(([k, l]) => (
                    <button key={k} onClick={() => setTab(k as any)}
                        className={cn('px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all',
                            tab === k ? 'bg-white dark:bg-neutral-900 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
                        {l}
                    </button>
                ))}
            </motion.div>

            <AnimatePresence mode="wait">
                {/* MY REPORTS TAB */}
                {tab === 'reports' && (
                    <motion.div key="reports" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                        <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                            <div className="flex items-center gap-2 flex-1 min-w-0">
                                <FileText size={16} className="text-blue-600 flex-shrink-0" />
                                <p className="text-sm font-bold text-slate-800 dark:text-white">Saved Reports</p>
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 font-bold">{filtered.length}</span>
                            </div>
                            <div className="relative">
                                <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                                    placeholder="Search reports..."
                                    className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 w-44" />
                            </div>
                            <select value={catFilter} onChange={e => { setCatFilter(e.target.value as any); setPage(1); }}
                                className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                                {['All', 'Loans', 'Cards', 'Compliance', 'Branches', 'Customers', 'AML', 'Custom'].map(o => <option key={o}>{o}</option>)}
                            </select>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[900px]">
                                <thead>
                                    <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                        {['', 'Report Name', 'Category', 'Status', 'Last Run', 'Schedule', 'Rows', 'Created By', 'Actions'].map(h => (
                                            <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    <AnimatePresence mode="popLayout">
                                        {paginated.map((r, i) => {
                                            const st = ST_CFG[r.status];
                                            return (
                                                <motion.tr key={r.id}
                                                    initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: i * 0.04 }}
                                                    onClick={() => { setSelectedReport(r); setPageView('detail'); }}
                                                    className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/60 dark:hover:bg-neutral-800/30 transition-colors group cursor-pointer">
                                                    <td className="py-3.5 pl-4 pr-1 w-8">
                                                        <button onClick={(e) => { e.stopPropagation(); toggleStar(r.id); }}>
                                                            <Star size={13} className={cn('transition-colors', starred[r.id] ? 'fill-amber-400 text-amber-400' : 'text-slate-300 hover:text-amber-400')} />
                                                        </button>
                                                    </td>
                                                    <td className="py-3.5 pl-2 pr-4">
                                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 group-hover:text-blue-600 transition-colors">{r.name}</p>
                                                    </td>
                                                    <td className="py-3.5 pl-4 pr-2">
                                                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: CAT_COLOR[r.category] + '18', color: CAT_COLOR[r.category] }}>{r.category}</span>
                                                    </td>
                                                    <td className="py-3.5 pl-4 pr-2">
                                                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', st.badge)}>
                                                            <div className={cn('w-1 h-1 rounded-full', st.dot)} />{r.status}
                                                        </span>
                                                    </td>
                                                    <td className="py-3.5 pl-4 pr-2"><span className="text-[10px] text-slate-400">{r.lastRun}</span></td>
                                                    <td className="py-3.5 pl-4 pr-2"><span className="text-[10px] text-slate-500">{r.schedule}</span></td>
                                                    <td className="py-3.5 pl-4 pr-2"><span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400">{r.rows > 0 ? r.rows.toLocaleString() : '—'}</span></td>
                                                    <td className="py-3.5 pl-4 pr-2"><span className="text-[11px] text-slate-500">{r.createdBy}</span></td>
                                                    <td className="py-3.5 pl-4 pr-4">
                                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <button onClick={(e) => { e.stopPropagation(); handleRun(r.id); }} title="Run Report"
                                                                className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:bg-emerald-50 hover:text-emerald-600 transition-all"><Play size={12} /></button>
                                                            <button onClick={(e) => { e.stopPropagation(); setSelectedReport(r); setPageView('detail'); }} title="View Details"
                                                                className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:bg-blue-50 hover:text-blue-600 transition-all"><Eye size={12} /></button>
                                                            <button onClick={(e) => { e.stopPropagation(); handleDuplicate(r); }} title="Clone Report"
                                                                className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:bg-amber-50 hover:text-amber-600 transition-all"><Copy size={12} /></button>
                                                            <button onClick={(e) => { e.stopPropagation(); }} title="Download"
                                                                className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:bg-violet-50 hover:text-violet-600 transition-all"><Download size={12} /></button>
                                                            <button onClick={(e) => { e.stopPropagation(); handleDelete(r.id); }} title="Delete"
                                                                className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-all"><Trash2 size={12} /></button>
                                                        </div>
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
                                <FileText size={28} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                                <p className="text-sm font-semibold text-slate-400">No reports match your filters</p>
                            </div>
                        )}
                        {totalPages > 1 && (
                            <div className="p-4 border-t border-slate-100 dark:border-neutral-800 flex items-center gap-2 justify-center">
                                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                                    className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">← Prev</button>
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                                    <button key={p} onClick={() => setPage(p)}
                                        className={cn('w-7 h-7 text-xs rounded-lg font-semibold transition-all', p === page ? 'text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}
                                        style={p === page ? { background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)' } : {}}>
                                        {p}
                                    </button>
                                ))}
                                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                                    className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">Next →</button>
                            </div>
                        )}
                    </motion.div>
                )}

                {/* BUILDER TAB */}
                {tab === 'builder' && (
                    <motion.div key="builder" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}
                        className="grid lg:grid-cols-3 gap-4">
                        {/* Left Panel — Config */}
                        <div className="space-y-4">
                            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Report Settings</p>
                                <div className="space-y-3">
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Report Name</label>
                                        <input value={reportName} onChange={e => setReportName(e.target.value)}
                                            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400/40" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Data Module</label>
                                        <select value={builderModule} onChange={e => { setBuilderModule(e.target.value as any); setSelectedFields([]); }}
                                            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                                            {Object.keys(AVAILABLE_FIELDS).map(m => <option key={m}>{m}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Date Range</label>
                                        <div className="grid grid-cols-2 gap-2">
                                            <input type="date" defaultValue="2025-01-01" className="text-xs px-2.5 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 focus:outline-none" />
                                            <input type="date" defaultValue="2025-03-06" className="text-xs px-2.5 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 focus:outline-none" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Visualization</label>
                                        <div className="grid grid-cols-4 gap-2">
                                            {[['table', <TableIcon size={14} />], ['bar', <BarChart2 size={14} />], ['line', <TrendingUp size={14} />], ['pie', <PieChartIcon size={14} />]].map(([k, ic]) => (
                                                <button key={k as string} onClick={() => setBuilderViz(k as any)}
                                                    className={cn('flex flex-col items-center gap-1 p-2 rounded-xl border-2 text-[10px] font-bold transition-all',
                                                        builderViz === k ? 'border-blue-400 bg-blue-50 text-blue-700 dark:bg-blue-900/10' : 'border-slate-100 dark:border-neutral-800 text-slate-400 hover:border-slate-200')}>
                                                    {ic as React.ReactNode}
                                                    {String(k).charAt(0).toUpperCase() + String(k).slice(1)}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Field Selector */}
                            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                <div className="flex items-center justify-between mb-3">
                                    <p className="text-sm font-bold text-slate-800 dark:text-white">Select Fields</p>
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-600">{selectedFields.length} selected</span>
                                </div>
                                <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                                    {AVAILABLE_FIELDS[builderModule].map(f => (
                                        <button key={f} onClick={() => toggleField(f)}
                                            className={cn('w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all text-left',
                                                selectedFields.includes(f) ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 border border-transparent')}>
                                            {f}
                                            {selectedFields.includes(f) ? <CheckCircle2 size={12} className="text-blue-500 flex-shrink-0" /> : <Plus size={12} className="text-slate-300 flex-shrink-0" />}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Filters */}
                            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                <button onClick={() => setFilterOpen(v => !v)} className="flex items-center justify-between w-full">
                                    <p className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2"><Filter size={13} /> Filters &amp; Conditions</p>
                                    {filterOpen ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-400" />}
                                </button>
                                <AnimatePresence>
                                    {filterOpen && (
                                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                            <div className="mt-3 space-y-2">
                                                {[['Status', ['All', 'Active', 'NPA', 'Closed']], ['Branch', ['All Branches', 'Mumbai Main', 'Delhi CP', 'Bangalore Main']], ['Region', ['All Regions', 'North', 'South', 'East', 'West']]].map(([label, opts]) => (
                                                    <div key={label as string}>
                                                        <label className="text-[10px] font-semibold text-slate-500 mb-1 block">{label as string}</label>
                                                        <select className="w-full text-xs px-2.5 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 focus:outline-none">
                                                            {(opts as string[]).map(o => <option key={o}>{o}</option>)}
                                                        </select>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Right Panel — Preview */}
                        <div className="lg:col-span-2 space-y-4">
                            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <p className="text-sm font-bold text-slate-800 dark:text-white">Live Preview — {reportName}</p>
                                        <p className="text-[11px] text-slate-400">{builderModule} · {selectedFields.length} fields selected · {builderViz} view</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <AnimatePresence>
                                            {savedMsg && (
                                                <motion.span initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                                                    className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg flex items-center gap-1">
                                                    <CheckCircle2 size={10} /> Saved!
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                        <button onClick={handleSave} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all"><Save size={12} /> Save</button>
                                        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl text-white transition-all" style={{ background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)' }}><Play size={12} /> Run</button>
                                    </div>
                                </div>

                                {/* Chart Preview */}
                                {builderViz !== 'table' && (
                                    <div className="h-[220px] mb-4">
                                        <ResponsiveContainer width="100%" height="100%">
                                            {builderViz === 'bar' ? (
                                                <BarChart data={PREVIEW_DATA} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                    <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                    <Tooltip content={<Tip />} />
                                                    <Bar dataKey="loans" name={builderModule} fill="#1d4ed8" radius={[4, 4, 0, 0]} />
                                                </BarChart>
                                            ) : builderViz === 'line' ? (
                                                <LineChart data={PREVIEW_DATA} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                    <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                    <Tooltip content={<Tip />} />
                                                    <Line dataKey="loans" name={builderModule} stroke="#1d4ed8" strokeWidth={2.5} dot={{ fill: '#1d4ed8', r: 3 }} />
                                                </LineChart>
                                            ) : (
                                                <PieChart>
                                                    <Pie isAnimationActive data={PIE_DATA} cx="50%" cy="50%" innerRadius={40} outerRadius={80} paddingAngle={3} dataKey="value">
                                                        {PIE_DATA.map((d, i) => <Cell key={i} fill={d.fill} />)}
                                                    </Pie>
                                                    <Tooltip formatter={(v: any, n: any) => [`${v}%`, n]} />
                                                </PieChart>
                                            )}
                                        </ResponsiveContainer>
                                    </div>
                                )}

                                {/* Table Preview */}
                                <div className="overflow-x-auto rounded-xl border border-slate-100 dark:border-neutral-800">
                                    <table className="w-full text-left min-w-max">
                                        <thead>
                                            <tr className="bg-slate-50 dark:bg-neutral-800/50 border-b border-slate-100 dark:border-neutral-800">
                                                {(selectedFields.length > 0 ? selectedFields.slice(0, 6) : ['No fields selected']).map(f => (
                                                    <th key={f} className="text-[10px] font-semibold text-slate-400 py-2.5 px-3 whitespace-nowrap uppercase tracking-wide">{f}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {[...Array(4)].map((_, ri) => (
                                                <tr key={ri} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0">
                                                    {(selectedFields.length > 0 ? selectedFields.slice(0, 6) : ['—']).map((f, ci) => (
                                                        <td key={f} className="py-2.5 px-3">
                                                            <div className="h-2.5 rounded-full bg-slate-100 dark:bg-neutral-800 animate-pulse"
                                                                style={{ width: ci === 0 ? 64 : ci === 1 ? 96 : 52, opacity: 0.4 + ri * 0.15 }} />
                                                        </td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    <div className="px-4 py-2 text-[10px] text-slate-400 border-t border-slate-50 dark:border-neutral-800 flex items-center justify-between">
                                        <span>Preview — select fields to populate</span>
                                        <span className="font-semibold">{selectedFields.length} columns · ~12,480 rows estimated</span>
                                    </div>
                                </div>
                            </div>

                            {/* Schedule & Delivery */}
                            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Schedule &amp; Delivery</p>
                                <div className="grid sm:grid-cols-3 gap-3">
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Run Frequency</label>
                                        <select className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 focus:outline-none">
                                            {['On-demand', 'Daily', 'Weekly', 'Monthly', 'Quarterly'].map(o => <option key={o}>{o}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Output Format</label>
                                        <select className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 focus:outline-none">
                                            {['PDF', 'Excel', 'CSV', 'JSON'].map(o => <option key={o}>{o}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Deliver To</label>
                                        <input placeholder="email@bank.com" className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 placeholder-slate-400 focus:outline-none" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* TEMPLATES TAB */}
                {tab === 'templates' && (
                    <motion.div key="templates" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}
                        className="space-y-4">
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {TEMPLATES.map((t, i) => (
                                <motion.div key={t.id} {...fd(0.05 + i * 0.05)}
                                    className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all overflow-hidden group cursor-pointer">
                                    <div className="h-2 w-full" style={{ background: t.color }} />
                                    <div className="p-5">
                                        <div className="flex items-start justify-between mb-3">
                                            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-md" style={{ background: t.color }}>
                                                {t.icon}
                                            </div>
                                            <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-500">{t.fields} fields</span>
                                        </div>
                                        <p className="text-sm font-black text-slate-800 dark:text-white mb-1">{t.name}</p>
                                        <p className="text-[11px] text-slate-400 mb-4 line-clamp-2">{t.desc}</p>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: t.color + '18', color: t.color }}>{t.cat}</span>
                                            <button onClick={() => { setBuilderModule(t.cat as any); setTab('builder'); }}
                                                className="ml-auto flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-xl text-white transition-all opacity-0 group-hover:opacity-100"
                                                style={{ background: t.color }}>
                                                Use Template <ChevronRight size={11} />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        {/* Recently Used */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Recently Used Templates</p>
                            <div className="space-y-2">
                                {reportsData.filter(r => r.starred).slice(0, 4).map((r, i) => (
                                    <div key={r.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800 hover:border-slate-200 transition-all">
                                        <div className="flex items-center gap-3">
                                            <Star size={12} className="fill-amber-400 text-amber-400" />
                                            <div>
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{r.name}</p>
                                                <p className="text-[10px] text-slate-400">Last run {r.lastRun} · {r.schedule}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: CAT_COLOR[r.category] + '18', color: CAT_COLOR[r.category] }}>{r.category}</span>
                                            <button className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 hover:bg-blue-100 transition-all"><Play size={11} /></button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
