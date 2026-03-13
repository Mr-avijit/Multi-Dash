import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    FileText, ChevronLeft, ChevronRight, X, CheckCircle2,
    AlertTriangle, Clock, Download, Send, Eye,
    User, Shield, Zap, BookOpen, CalendarDays, Award,
    AlertCircle, XCircle, RefreshCw, Activity
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

export type ReportCategory = 'Regulatory' | 'AML/CFT' | 'Risk' | 'Operational' | 'Audit' | 'Tax';
export type ReportStatus = 'Filed' | 'Pending' | 'Overdue' | 'Draft' | 'Under Review';
export type ReportFreq = 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Annual' | 'Ad-Hoc';

export interface ComplianceReport {
    id: string; ref: string; title: string; category: ReportCategory;
    status: ReportStatus; frequency: ReportFreq;
    authority: string; dueDate: string; filedDate: string;
    officer: string; penalty: number; pages: number;
    description: string;
}

interface Props {
    report: ComplianceReport;
    allReports: ComplianceReport[];
    onBack: () => void;
    onSelect: (r: ComplianceReport) => void;
}

/* ── Config ── */
const STATUS_CFG: Record<ReportStatus, { badge: string; dot: string; text: string }> = {
    Filed: { badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200', dot: 'bg-emerald-500', text: 'text-emerald-600' },
    Pending: { badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200', dot: 'bg-amber-400', text: 'text-amber-600' },
    Overdue: { badge: 'bg-red-50 text-red-700 ring-1 ring-red-200', dot: 'bg-red-500 animate-pulse', text: 'text-red-600' },
    Draft: { badge: 'bg-slate-100 text-slate-600', dot: 'bg-slate-400', text: 'text-slate-500' },
    'Under Review': { badge: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200', dot: 'bg-sky-400', text: 'text-sky-600' },
};
const CAT_CFG: Record<ReportCategory, { icon: string; color: string; bg: string; text: string; grad: string }> = {
    Regulatory: { icon: '🏛️', color: '#2563eb', bg: 'bg-blue-50', text: 'text-blue-700', grad: 'from-blue-600 to-indigo-700' },
    'AML/CFT': { icon: '🕵️', color: '#7c3aed', bg: 'bg-violet-50', text: 'text-violet-700', grad: 'from-violet-600 to-purple-700' },
    Risk: { icon: '⚠️', color: '#ea580c', bg: 'bg-orange-50', text: 'text-orange-700', grad: 'from-orange-500 to-amber-600' },
    Operational: { icon: '⚙️', color: '#0ea5e9', bg: 'bg-sky-50', text: 'text-sky-700', grad: 'from-sky-500 to-blue-600' },
    Audit: { icon: '🔍', color: '#f59e0b', bg: 'bg-amber-50', text: 'text-amber-700', grad: 'from-amber-500 to-orange-600' },
    Tax: { icon: '📊', color: '#059669', bg: 'bg-emerald-50', text: 'text-emerald-700', grad: 'from-emerald-600 to-teal-600' },
};

const fmt = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : n > 0 ? `₹${n.toLocaleString('en-IN')}` : 'Nil';
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.32, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const TABS = ['Overview', 'Regulatory Detail', 'Timeline', 'Documents', 'Actions', 'Notes'];

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any) => (
                <div key={p.name} className="flex gap-1.5 items-center">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

/* ── Lifecycle steps derived from report state ── */
const buildLifecycle = (r: ComplianceReport) => [
    { step: 'Report Scheduled', done: true, date: 'Auto', actor: 'Compliance System', desc: `${r.frequency} compliance obligation registered in system` },
    { step: 'Data Collection', done: r.status !== 'Draft', date: r.status !== 'Draft' ? 'Initiated' : 'Pending', actor: r.officer, desc: 'Raw data gathered from core banking, treasury, and operations' },
    { step: 'Officer Review', done: r.status === 'Under Review' || r.status === 'Filed', date: r.status === 'Filed' ? r.filedDate : r.status === 'Under Review' ? 'In Progress' : 'Pending', actor: r.officer, desc: 'Officer validates data accuracy and regulatory alignment' },
    { step: 'Compliance Head Sign-off', done: r.status === 'Filed', date: r.status === 'Filed' ? r.filedDate : 'Pending', actor: 'Head of Compliance', desc: 'Final approval and digital signature applied' },
    { step: `Filed with ${r.authority}`, done: r.status === 'Filed', date: r.status === 'Filed' ? r.filedDate : r.status === 'Overdue' ? '⛔ OVERDUE' : 'Pending', actor: 'Compliance Dept.', desc: `Report transmitted to ${r.authority} via regulatory portal` },
    { step: 'Acknowledgement Received', done: r.status === 'Filed', date: r.status === 'Filed' ? 'Received' : 'Pending', actor: r.authority, desc: 'Regulator confirmation receipt and reference number issued' },
    { step: 'Archived', done: r.status === 'Filed', date: r.status === 'Filed' ? 'Complete' : 'Pending', actor: 'Records Management', desc: 'Report retained per RBI/PMLA 7-year record keeping requirement' },
];

export default function ComplianceReportDetailView({ report: r, allReports, onBack, onSelect }: Props) {
    const [tab, setTab] = useState('Overview');
    const [note, setNote] = useState('');
    const [notes, setNotes] = useState([
        `[${r.dueDate}] Compliance obligation due: ${r.title}`,
        ...(r.status === 'Filed' ? [`[${r.filedDate}] Successfully filed with ${r.authority}. No exceptions noted.`] : []),
        ...(r.status === 'Overdue' ? [`⛔ OVERDUE: Report not filed by ${r.dueDate}. Penalty: ${fmt(r.penalty)}.`] : []),
    ]);

    const sc = STATUS_CFG[r.status];
    const cc = CAT_CFG[r.category];
    const idx = allReports.findIndex(x => x.id === r.id);
    const prev = idx > 0 ? allReports[idx - 1] : null;
    const next = idx < allReports.length - 1 ? allReports[idx + 1] : null;
    const lifecycle = buildLifecycle(r);

    /* mini trend — illustrative filing history for this report type */
    const historyData = Array.from({ length: 6 }, (_, i) => ({
        m: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'][i],
        days: Math.round(-2 + Math.random() * 4),   // days early/late
        pages: Math.max(r.pages - 10 + Math.round(Math.random() * 15), 1),
    }));

    const ACTIONS = [
        { label: 'Submit to Authority', icon: <Send size={14} />, cls: 'bg-blue-600 hover:bg-blue-700 text-white', dis: r.status === 'Filed' },
        { label: 'Escalate — Head of Compliance', icon: <Zap size={14} />, cls: 'bg-violet-600 hover:bg-violet-700 text-white', dis: r.status === 'Filed' || r.status === 'Closed' as any },
        { label: 'Request Extension', icon: <CalendarDays size={14} />, cls: 'bg-amber-600 hover:bg-amber-700 text-white', dis: r.status === 'Filed' },
        { label: 'Mark as Filed', icon: <CheckCircle2 size={14} />, cls: 'bg-emerald-600 hover:bg-emerald-700 text-white', dis: r.status === 'Filed' },
        { label: 'Download Report', icon: <Download size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
        { label: 'Reassign Officer', icon: <User size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
        { label: 'Send Reminder', icon: <RefreshCw size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: r.status === 'Filed' },
        { label: 'Generate Audit Trail', icon: <Eye size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
    ];

    const DOCS = [
        { name: `${r.ref}_Report.pdf`, type: 'Compliance Report', size: `${(r.pages * 0.08).toFixed(1)} MB`, st: r.status === 'Filed' ? 'Submitted' : r.status === 'Draft' ? 'Draft' : 'Pending' },
        { name: `${r.ref}_DataExtract.xlsx`, type: 'Source Data', size: '4.2 MB', st: r.status !== 'Draft' ? 'Attached' : 'Pending' },
        { name: `${r.ref}_SignoffSheet.pdf`, type: 'Approval Sign-off', size: '0.3 MB', st: r.status === 'Filed' ? 'Signed' : 'Pending' },
        { name: `${r.ref}_RegAck.pdf`, type: 'Regulator Acknowledgement', size: '0.2 MB', st: r.status === 'Filed' ? 'Received' : 'Pending' },
        { name: `${r.ref}_AuditTrail.pdf`, type: 'Audit Trail', size: '1.1 MB', st: 'Available' },
    ];

    const REG_INFO: Record<ReportCategory, { laws: string[]; penalties: string; frequency_note: string; portal: string }> = {
        Regulatory: { laws: ['Banking Regulation Act 1949', 'RBI Master Directions 2024', 'FEMA 1999'], penalties: 'Up to ₹1Cr per instance + ₹1L/day continuing default', frequency_note: 'Submission via RBI XBRL Reporting Portal (ORFS)', portal: 'rbi.org.in/orfs' },
        'AML/CFT': { laws: ['PMLA 2002', 'PML (Maintenance of Records) Rules 2005', 'FATF Guidelines 2023'], penalties: 'Fine up to ₹1L per failure; repeat: ₹5L; suspension of operations', frequency_note: 'Online STR/CTR filing via FINnet Gateway within prescribed deadlines', portal: 'fiuindia.gov.in' },
        Risk: {
            laws: ['Basel III Framework (RBI)', 'RBI Pillar III Disclosure Norms 2024', 'Banking Companies Act'], penalties: 'CAR breach: mandatory capital raising; non-filing: up to ₹1Cr', frequency_note: "Filed via RBI's Automated Data Flow (ADF) platform", portal: 'rbi.org.in/adf'
        },
        Operational: { laws: ['Payment and Settlement Systems Act 2007', 'NPCI Guidelines', 'RBI Payment Vision 2025'], penalties: 'System outage non-reporting: up to ₹10L; customer detriment: additional', frequency_note: 'Real-time / T+1 reporting via NPCI UDIR and RBI portal', portal: 'npci.org.in' },
        Audit: { laws: ['Companies Act 2013 S.143', 'RBI Concurrent Audit Guidelines', 'ICAI Auditing Standards'], penalties: 'Qualified report: regulatory action; non-compliance: ICAI disciplinary', frequency_note: 'Internal audit board approved; statutory audit filed with Registrar of Companies', portal: 'mca.gov.in' },
        Tax: { laws: ['Income Tax Act 1961', 'GST Act 2017', 'TDS Rules under IT Act'], penalties: 'Late filing: ₹200/day + interest @1.5%/month; max ₹10,000 under S.271H', frequency_note: 'Filed on GSTN portal (GSTR-1/3B) and IT e-filing portal (26Q/27Q)', portal: 'gst.gov.in / incometax.gov.in' },
    };

    const reg = REG_INFO[r.category];

    return (
        <div className="space-y-5 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <button onClick={onBack} className="hover:text-blue-600 transition-colors flex items-center gap-1 font-medium">
                            <ChevronLeft size={12} /> Compliance Reports
                        </button>
                        <ChevronRight size={12} />
                        <span className="font-mono font-bold text-slate-800 dark:text-white">{r.ref}</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className={cn('w-10 h-10 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white shadow-md flex-shrink-0', cc.grad)}>
                            <span className="text-lg">{cc.icon}</span>
                        </div>
                        <span className="line-clamp-2 leading-snug">{r.title}</span>
                    </h1>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5', sc.badge)}>
                            <div className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />{r.status}
                        </span>
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full', cc.bg, cc.text)}>{cc.icon} {r.category}</span>
                        <span className="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-500 font-semibold">{r.frequency}</span>
                        <span className="text-[11px] font-mono text-slate-400">{r.ref}</span>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
                    <button onClick={() => prev && onSelect(prev)} disabled={!prev}
                        className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 disabled:opacity-30 hover:bg-white transition-all">
                        <ChevronLeft size={16} />
                    </button>
                    <span className="text-[11px] text-slate-400">{idx + 1}/{allReports.length}</span>
                    <button onClick={() => next && onSelect(next)} disabled={!next}
                        className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 disabled:opacity-30 hover:bg-white transition-all">
                        <ChevronRight size={16} />
                    </button>
                    <button onClick={onBack} className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        <X size={13} /> Close
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white"
                        style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                        <Download size={13} /> Export
                    </button>
                </div>
            </motion.div>

            {/* Status strip */}
            <motion.div {...fd(0.06)} className={cn('grid grid-cols-2 sm:grid-cols-4 gap-3 px-5 py-4 rounded-2xl border',
                r.status === 'Overdue' ? 'border-red-200 bg-red-50 dark:bg-red-900/10' : 'border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/40')}>
                {[
                    { l: 'Due Date', v: r.dueDate, c: r.status === 'Overdue' ? 'text-red-600 font-black' : 'text-slate-700 dark:text-white font-bold' },
                    { l: 'Filed Date', v: r.filedDate, c: r.filedDate !== '—' ? 'text-emerald-600 font-bold' : 'text-slate-400' },
                    { l: 'Authority', v: r.authority, c: 'text-slate-700 dark:text-white font-semibold' },
                    { l: 'Penalty', v: fmt(r.penalty), c: r.penalty > 0 ? 'text-red-600 font-black' : 'text-emerald-600 font-bold' },
                ].map(k => (
                    <div key={k.l}>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-0.5">{k.l}</p>
                        <p className={cn('text-sm truncate', k.c)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* KPI row */}
            <motion.div {...fd(0.09)} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Pages', v: `${r.pages} pp`, c: 'text-blue-600' },
                    { l: 'Frequency', v: r.frequency, c: 'text-violet-600' },
                    { l: 'Officer', v: r.officer.split(' ')[0], c: 'text-slate-700 dark:text-white' },
                    { l: 'Category', v: r.category, c: cc.text },
                ].map(k => (
                    <div key={k.l} className="bg-white dark:bg-neutral-900/80 rounded-xl border border-slate-100 dark:border-neutral-800 shadow-sm p-3">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide">{k.l}</p>
                        <p className={cn('text-sm font-bold mt-0.5 truncate', k.c)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* Tabs */}
            <motion.div {...fd(0.12)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="flex border-b border-slate-100 dark:border-neutral-800 overflow-x-auto">
                    {TABS.map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={cn('px-5 py-3.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-all',
                                tab === t ? 'text-blue-600 border-blue-500 bg-blue-50/50 dark:bg-blue-900/10' : 'text-slate-500 border-transparent hover:text-slate-700 hover:bg-slate-50 dark:hover:bg-neutral-800/50')}>
                            {t}
                        </button>
                    ))}
                </div>
                <div className="p-6">
                    <AnimatePresence mode="wait">
                        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.16 }}>

                            {/* OVERVIEW */}
                            {tab === 'Overview' && (
                                <div className="grid lg:grid-cols-2 gap-6">
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Report Details</p>
                                        <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                            {[
                                                { l: 'Reference', v: r.ref, mono: true },
                                                { l: 'Report Title', v: r.title },
                                                { l: 'Category', v: `${cc.icon} ${r.category}` },
                                                { l: 'Filing Frequency', v: r.frequency },
                                                { l: 'Reporting Authority', v: r.authority },
                                                { l: 'Due Date', v: r.dueDate, ac: r.status === 'Overdue' ? 'text-red-600 font-bold' : '' },
                                                { l: 'Filed Date', v: r.filedDate, ac: r.filedDate !== '—' ? 'text-emerald-600 font-bold' : 'text-slate-400' },
                                                { l: 'Current Status', v: r.status, ac: sc.text + ' font-bold' },
                                                { l: 'Assigned Officer', v: r.officer },
                                                { l: 'Report Pages', v: `${r.pages}` },
                                                { l: 'Regulatory Penalty', v: fmt(r.penalty), ac: r.penalty > 0 ? 'text-red-600 font-bold' : 'text-emerald-600' },
                                                { l: 'Description', v: r.description },
                                            ].map(row => (
                                                <div key={row.l} className="flex items-start justify-between gap-3 px-4 py-3 border-b border-slate-50 dark:border-neutral-800/60 last:border-0">
                                                    <span className="text-[11px] text-slate-400 whitespace-nowrap flex-shrink-0 pt-0.5">{row.l}</span>
                                                    <p className={cn('text-xs text-right text-slate-700 dark:text-slate-300 leading-relaxed', row.mono && 'font-mono text-[11px]', row.ac)}>{row.v}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        {/* Filing history mini chart */}
                                        <div>
                                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Filing Day Variance (±days from due date)</p>
                                            <div className="h-36 bg-slate-50 dark:bg-neutral-800/40 rounded-xl p-2 border border-slate-100 dark:border-neutral-800">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <BarChart data={historyData} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
                                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                                        <XAxis dataKey="m" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <Tooltip content={<ChartTip />} />
                                                        <Bar dataKey="days" name="Days" radius={[3, 3, 0, 0]} barSize={18}
                                                            fill="#1d4ed8" />
                                                    </BarChart>
                                                </ResponsiveContainer>
                                            </div>
                                            <p className="text-[10px] text-slate-400 mt-1.5 text-center">Negative = filed early · Positive = filed late</p>
                                        </div>
                                        {/* Status badge large */}
                                        <div className={cn('rounded-xl border p-4', r.status === 'Overdue' ? 'border-red-200 bg-red-50 dark:bg-red-900/10' : r.status === 'Filed' ? 'border-emerald-200 bg-emerald-50 dark:bg-emerald-900/10' : 'border-amber-200 bg-amber-50 dark:bg-amber-900/10')}>
                                            <div className="flex items-center gap-3">
                                                <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center',
                                                    r.status === 'Overdue' ? 'bg-red-100' : r.status === 'Filed' ? 'bg-emerald-100' : 'bg-amber-100')}>
                                                    {r.status === 'Filed' ? <CheckCircle2 size={20} className="text-emerald-600" /> :
                                                        r.status === 'Overdue' ? <XCircle size={20} className="text-red-600" /> :
                                                            <Clock size={20} className="text-amber-600" />}
                                                </div>
                                                <div>
                                                    <p className={cn('text-sm font-black', sc.text)}>{r.status}</p>
                                                    <p className="text-[11px] text-slate-500 mt-0.5">
                                                        {r.status === 'Filed' ? `Filed ${r.filedDate} · No exceptions` :
                                                            r.status === 'Overdue' ? `Past due ${r.dueDate} · Penalty: ${fmt(r.penalty)}` :
                                                                r.status === 'Pending' ? `Due ${r.dueDate} · Action required` :
                                                                    r.status === 'Under Review' ? 'Review in progress — awaiting sign-off' : 'Draft in preparation'}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        {/* Compliance score mini */}
                                        {[{ l: 'On-Time Filing Rate', v: r.status === 'Filed' ? 100 : r.status === 'Overdue' ? 0 : 60, c: '#1d4ed8' },
                                        { l: 'Data Completeness', v: r.status === 'Filed' ? 100 : r.status === 'Draft' ? 45 : 80, c: '#059669' },
                                        { l: 'Approval Completion', v: r.status === 'Filed' ? 100 : r.status === 'Under Review' ? 75 : 30, c: '#7c3aed' }].map(m => (
                                            <div key={m.l}>
                                                <div className="flex justify-between text-[11px] mb-1">
                                                    <span className="text-slate-500">{m.l}</span>
                                                    <span className="font-bold" style={{ color: m.c }}>{m.v}%</span>
                                                </div>
                                                <div className="w-full h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                    <motion.div className="h-full rounded-full"
                                                        initial={{ width: 0 }} animate={{ width: `${m.v}%` }}
                                                        transition={{ duration: 0.8, ease: 'easeOut' }}
                                                        style={{ background: m.c }} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* REGULATORY DETAIL */}
                            {tab === 'Regulatory Detail' && (
                                <div className="space-y-4">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-4">
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-1.5"><Shield size={13} className="text-blue-600" /> Legal Framework</p>
                                            <div className="space-y-2">
                                                {reg.laws.map((l, i) => (
                                                    <div key={i} className="flex items-center gap-2 text-[11px]">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                                                        <span className="text-slate-600 dark:text-slate-400">{l}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/30 p-4">
                                            <p className="text-xs font-bold text-red-700 dark:text-red-400 mb-2 flex items-center gap-1.5"><AlertTriangle size={13} /> Penalty Structure</p>
                                            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{reg.penalties}</p>
                                            {r.penalty > 0 && (
                                                <div className="mt-2 px-2.5 py-1.5 rounded-lg bg-red-100 dark:bg-red-900/20">
                                                    <p className="text-[11px] font-bold text-red-700">Current outstanding: {fmt(r.penalty)}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl border border-blue-100 dark:border-blue-900/30 p-4 space-y-3">
                                        <p className="text-xs font-bold text-blue-700 dark:text-blue-400 flex items-center gap-1.5"><Activity size={13} /> Filing Requirements</p>
                                        <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{reg.frequency_note}</p>
                                        <div className="flex items-center gap-2 pt-1">
                                            <span className="text-[11px] font-semibold text-slate-500">Regulatory Portal:</span>
                                            <span className="text-[11px] font-mono text-blue-600 bg-blue-100 dark:bg-blue-900/20 px-2 py-0.5 rounded">{reg.portal}</span>
                                        </div>
                                    </div>
                                    <div className="grid sm:grid-cols-3 gap-3">
                                        {[
                                            { l: 'Filing Reference', v: r.status === 'Filed' ? `ACK/${r.ref.replace('COMP-', '')}` : 'Pending' },
                                            { l: 'Data Source', v: 'Core Banking + Treasury' },
                                            { l: 'Retention Period', v: '7 years (RBI / PMLA)' },
                                        ].map(m => (
                                            <div key={m.l} className="bg-white dark:bg-neutral-900/80 rounded-xl border border-slate-100 dark:border-neutral-800 p-3 text-center">
                                                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{m.v}</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5">{m.l}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* TIMELINE */}
                            {tab === 'Timeline' && (
                                <div className="relative pl-8 space-y-0">
                                    <div className="absolute left-3 top-3 bottom-3 w-0.5 bg-slate-100 dark:bg-neutral-800" />
                                    {lifecycle.map((item, i) => (
                                        <div key={i} className="relative pb-4 last:pb-0">
                                            <div className={cn('absolute -left-5 w-4 h-4 rounded-full border-2 flex items-center justify-center',
                                                item.done ? 'border-emerald-500 bg-emerald-500' :
                                                    i === lifecycle.findIndex(s => !s.done) ? 'border-amber-400 bg-amber-400 animate-pulse' :
                                                        'border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-900')}>
                                                {item.done && <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="w-2 h-2"><polyline points="20 6 9 17 4 12" /></svg>}
                                            </div>
                                            <div className={cn('rounded-xl border p-4', item.done ? 'border-emerald-100 dark:border-emerald-900/30 bg-white dark:bg-neutral-900/60' : 'border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/40')}>
                                                <div className="flex justify-between items-center mb-1">
                                                    <p className="text-xs font-bold text-slate-800 dark:text-white">{item.step}</p>
                                                    <span className="text-[10px] font-mono text-slate-400">{item.date}</span>
                                                </div>
                                                <p className="text-[11px] text-slate-500">{item.desc}</p>
                                                <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                                                    <User size={9} /> {item.actor}
                                                    {item.done && <span className="text-emerald-600 font-bold ml-2 flex items-center gap-0.5"><CheckCircle2 size={9} /> Done</span>}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* DOCUMENTS */}
                            {tab === 'Documents' && (
                                <div className="space-y-3">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Report Documents & Attachments</p>
                                    {DOCS.map((doc, i) => (
                                        <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 hover:shadow-sm transition-all">
                                            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 flex-shrink-0">
                                                <FileText size={16} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{doc.name}</p>
                                                <p className="text-[10px] text-slate-400">{doc.type} · {doc.size}</p>
                                            </div>
                                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0',
                                                doc.st === 'Pending' ? 'bg-amber-50 text-amber-700' :
                                                    ['Submitted', 'Signed', 'Received', 'Available', 'Attached'].includes(doc.st) ? 'bg-emerald-50 text-emerald-700' :
                                                        'bg-slate-100 text-slate-500')}>
                                                {doc.st}
                                            </span>
                                            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-neutral-700 text-xs text-slate-600 hover:bg-slate-50 transition-all flex-shrink-0">
                                                <Download size={11} /> Download
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* ACTIONS */}
                            {tab === 'Actions' && (
                                <div className="space-y-4">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Available Actions</p>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {ACTIONS.map((ac, i) => (
                                            <button key={i} disabled={ac.dis}
                                                className={cn('flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed', ac.cls)}>
                                                {ac.icon} {ac.label}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-900/30 rounded-xl p-4 text-xs text-blue-700 dark:text-blue-400">
                                        <Shield size={12} className="inline mr-1.5" />
                                        All actions are logged in the compliance audit trail. Filing requires dual sign-off per RBI internal control guidelines.
                                    </div>
                                </div>
                            )}

                            {/* NOTES */}
                            {tab === 'Notes' && (
                                <div className="space-y-4">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Compliance Notes</p>
                                    <div className="space-y-3">
                                        {notes.map((n, i) => (
                                            <div key={i} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{n}</div>
                                        ))}
                                    </div>
                                    <textarea value={note} onChange={e => setNote(e.target.value)} rows={4} placeholder="Add compliance note..."
                                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 resize-none" />
                                    <button onClick={() => { if (note.trim()) { setNotes(p => [...p, `[05 Mar] ${note}`]); setNote(''); } }} disabled={!note.trim()}
                                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white disabled:opacity-40"
                                        style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                                        <Send size={12} /> Save Note
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </motion.div>

            {/* Prev / Next */}
            <motion.div {...fd(0.18)} className="flex items-center justify-between gap-3">
                <button onClick={() => prev && onSelect(prev)} disabled={!prev}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">
                    <ChevronLeft size={14} /> {prev ? prev.ref : 'First'}
                </button>
                <button onClick={onBack} className="text-xs text-slate-400 hover:text-blue-600 transition-colors font-medium">↩ Back to Report Register</button>
                <button onClick={() => next && onSelect(next)} disabled={!next}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">
                    {next ? next.ref : 'Last'} <ChevronRight size={14} />
                </button>
            </motion.div>
        </div>
    );
}
