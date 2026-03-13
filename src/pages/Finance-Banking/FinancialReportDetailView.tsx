import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, ChevronRight, X, Download, Send, Eye,
    Shield, AlertTriangle, CheckCircle2, FileText,
    User, Zap, BookOpen, CalendarDays, BarChart2,
    Activity, RefreshCw, Copy, TrendingUp, TrendingDown, DollarSign
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';

export type ReportType = 'P&L' | 'Balance Sheet' | 'Cash Flow' | 'Capital' | 'Credit' | 'Liquidity' | 'Operational';
export type ReportStatus = 'Published' | 'Draft' | 'Under Review' | 'Archived';
export type ReportFreq = 'Monthly' | 'Quarterly' | 'Annual' | 'Weekly';

export interface FinReport {
    id: string; ref: string; title: string; type: ReportType;
    status: ReportStatus; freq: ReportFreq; period: string;
    publishedDate: string; preparedBy: string;
    highlights: string; pages: number;
}

interface Props {
    report: FinReport;
    allReports: FinReport[];
    onBack: () => void;
    onSelect: (r: FinReport) => void;
}

const TYPE_CFG: Record<ReportType, { icon: string; grad: string; bg: string; text: string; border: string }> = {
    'P&L': { icon: '📈', grad: 'from-blue-600 to-indigo-700', bg: 'bg-blue-50 dark:bg-blue-900/10', text: 'text-blue-700 dark:text-blue-400', border: 'border-blue-200 dark:border-blue-900/30' },
    'Balance Sheet': { icon: '🏦', grad: 'from-violet-600 to-purple-700', bg: 'bg-violet-50 dark:bg-violet-900/10', text: 'text-violet-700 dark:text-violet-400', border: 'border-violet-200 dark:border-violet-900/30' },
    'Cash Flow': { icon: '💧', grad: 'from-sky-500 to-blue-600', bg: 'bg-sky-50 dark:bg-sky-900/10', text: 'text-sky-700 dark:text-sky-400', border: 'border-sky-200 dark:border-sky-900/30' },
    'Capital': { icon: '🏛️', grad: 'from-emerald-600 to-teal-700', bg: 'bg-emerald-50 dark:bg-emerald-900/10', text: 'text-emerald-700 dark:text-emerald-400', border: 'border-emerald-200 dark:border-emerald-900/30' },
    'Credit': { icon: '⚠️', grad: 'from-orange-500 to-amber-600', bg: 'bg-orange-50 dark:bg-orange-900/10', text: 'text-orange-700 dark:text-orange-400', border: 'border-orange-200 dark:border-orange-900/30' },
    'Liquidity': { icon: '💦', grad: 'from-cyan-500 to-blue-500', bg: 'bg-cyan-50 dark:bg-cyan-900/10', text: 'text-cyan-700 dark:text-cyan-400', border: 'border-cyan-200 dark:border-cyan-900/30' },
    'Operational': { icon: '⚙️', grad: 'from-amber-500 to-orange-600', bg: 'bg-amber-50 dark:bg-amber-900/10', text: 'text-amber-700 dark:text-amber-400', border: 'border-amber-200 dark:border-amber-900/30' },
};
const STAT_CFG: Record<ReportStatus, { badge: string; dot: string; text: string }> = {
    Published: { badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200', dot: 'bg-emerald-500', text: 'text-emerald-600' },
    Draft: { badge: 'bg-slate-100 text-slate-600', dot: 'bg-slate-400', text: 'text-slate-500' },
    'Under Review': { badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200', dot: 'bg-amber-400', text: 'text-amber-600' },
    Archived: { badge: 'bg-slate-100 text-slate-500', dot: 'bg-slate-300', text: 'text-slate-400' },
};

const TABS = ['Overview', 'Financial Data', 'Regulatory Context', 'Timeline', 'Documents', 'Actions', 'Notes'];
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.32, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

/* Derive chart data from report type */
const getChartData = (r: FinReport) => {
    if (r.type === 'P&L') return {
        label: 'NII & PAT Trend (₹ Cr)',
        data: [
            { m: 'Sep', a: 128, b: 33 }, { m: 'Oct', a: 134, b: 35 },
            { m: 'Nov', a: 131, b: 34 }, { m: 'Dec', a: 139, b: 37 },
            { m: 'Jan', a: 138, b: 37 }, { m: 'Feb', a: 142, b: 38 },
        ], aKey: 'NII', bKey: 'PAT', aColor: '#1d4ed8', bColor: '#059669',
    };
    if (r.type === 'Credit') return {
        label: 'NPA Trend (%)',
        data: [
            { m: 'Q4FY23', a: 4.1, b: 2.4 }, { m: 'Q1FY24', a: 3.8, b: 2.2 },
            { m: 'Q2FY24', a: 3.6, b: 2.1 }, { m: 'Q3FY24', a: 3.5, b: 2.0 },
            { m: 'Q1FY25', a: 3.4, b: 1.9 }, { m: 'Q3FY25', a: 3.2, b: 1.8 },
        ], aKey: 'GNPA %', bKey: 'NNPA %', aColor: '#ef4444', bColor: '#f59e0b',
    };
    if (r.type === 'Liquidity') return {
        label: 'LCR & NSFR Trend (%)',
        data: [
            { m: 'Sep', a: 138, b: 115 }, { m: 'Oct', a: 136, b: 114 },
            { m: 'Nov', a: 140, b: 116 }, { m: 'Dec', a: 143, b: 117 },
            { m: 'Jan', a: 141, b: 117 }, { m: 'Feb', a: 142, b: 118 },
        ], aKey: 'LCR %', bKey: 'NSFR %', aColor: '#0ea5e9', bColor: '#7c3aed',
    };
    return {
        label: 'Key Metric Trend',
        data: [
            { m: 'Sep', a: 14.8, b: 13.0 }, { m: 'Oct', a: 15.0, b: 13.1 },
            { m: 'Nov', a: 15.2, b: 13.2 }, { m: 'Dec', a: 15.5, b: 13.2 },
            { m: 'Jan', a: 15.6, b: 13.2 }, { m: 'Feb', a: 15.8, b: 13.2 },
        ], aKey: 'CRAR %', bKey: 'Tier 1 %', aColor: '#059669', bColor: '#1d4ed8',
    };
};

const getHighlightBullets = (r: FinReport): string[] => {
    if (r.type === 'P&L') return [
        'Net Interest Income ₹142 Cr — up ₹4 Cr versus prior month (+2.9%)',
        'Net Interest Margin (NIM) improved to 3.28% — 6 bps expansion driven by repricing',
        'PAT ₹38.4 Cr — ROA 1.12%, ROE 12.4% — both above regulatory threshold',
        'Non-interest income (fee + treasury) ₹27 Cr — stable',
        'Cost-to-Income Ratio at 46.2% — below 50% guidance target',
    ];
    if (r.type === 'Balance Sheet') return [
        'Total Assets ₹3,840 Cr — +4.2% quarter-on-quarter growth',
        'Gross Advances ₹2,140 Cr — CD Ratio 73.5% (RBI comfort zone)',
        'Deposits ₹2,910 Cr — CASA Ratio 38.4%',
        'Investments (HTM+AFS) ₹1,090 Cr — modified duration 3.2 years',
        'CRAR 15.8% — Capital Buffer of 4.3% above floor',
    ];
    if (r.type === 'Credit') return [
        'GNPA declined to 3.2% — best level in 8 quarters',
        'NNPA at 1.8% net of provisions — below peer median 2.1%',
        'Provision Coverage Ratio (PCR) 68.4% — still below 70% guidance',
        'Fresh slippages ₹24 Cr — ₹6 Cr lower than Q2 FY25',
        'SMA-2 book ₹42 Cr — watch list accounts flagged for pre-NPA action',
    ];
    if (r.type === 'Capital') return [
        'CET1 12.4% — 5.0% above minimum; strong loss-absorption buffer',
        'Tier 1 13.2% — comfortably above RBI floor of 8.875%',
        'CRAR 15.8% — 4.3% buffer; no capital raise needed in near term',
        'Risk-Weighted Assets ₹2,430 Cr — credit RWA 78%, operational 14%',
        'Capital Conservation Buffer fully met at 2.5%',
    ];
    if (r.type === 'Liquidity') return [
        'LCR 142% — 42 percentage points above minimum of 100%',
        'HQLA (High-Quality Liquid Assets) ₹680 Cr — mainly Govt securities',
        'NSFR 118% — stable funding well above 100% floor',
        'Intraday liquidity monitored via RBI RTGS flows — no breaches',
        'Contingency Funding Plan reviewed and board-approved',
    ];
    return [r.highlights];
};

const getRegContext = (r: FinReport) => ({
    frameworks: r.type === 'Capital' ? ['Basel III Capital Framework (RBI)', 'RBI Master Circular on Capital Adequacy 2024', 'Banking Companies Act 1949'] :
        r.type === 'Credit' ? ['RBI Prudential Norms on Income Recognition (IRAC)', 'CRILC Reporting Guidelines', 'DBR 2016 — Stressed Asset Resolution Framework'] :
            r.type === 'Liquidity' ? ['RBI LCR / NSFR Guidelines 2014 (as amended 2024)', 'Basel III Liquidity Standards', 'RBI Intraday Liquidity Monitoring Framework'] :
                ['Companies Act 2013 — Financial Reporting', 'RBI Annual Report Guidelines', 'AS-17 Segment Reporting / Ind AS 108'],
    filingBody: r.type === 'Capital' || r.type === 'Credit' || r.type === 'Liquidity' ? 'Reserve Bank of India (RBI)' : 'Board of Directors / Statutory Auditor',
    deadline: r.freq === 'Monthly' ? 'Within 7 days of month-end' : r.freq === 'Quarterly' ? 'Within 21 days of quarter-end' : '60 days of financial year-end',
    penalty: r.type === 'Capital' ? 'CRAR breach: mandatory capital raise; non-filing: up to ₹1 Cr per day' : 'Late filing: ₹1L–₹5L; material misstatement: regulatory action',
    portal: r.type === 'Capital' || r.type === 'Liquidity' ? 'RBI XBRL / ORFS Portal (orfs.rbi.org.in)' : 'MCA21 / BSE / NSE reporting portals',
});

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any) => (
                <div key={p.name} className="flex gap-1.5 items-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

export default function FinancialReportDetailView({ report: r, allReports, onBack, onSelect }: Props) {
    const [tab, setTab] = useState('Overview');
    const [note, setNote] = useState('');
    const [notes, setNotes] = useState([
        `[${r.publishedDate !== '—' ? r.publishedDate : '05 Mar 2025'}] ${r.title} — ${r.status}`,
        ...(r.status === 'Under Review' ? ['⏳ Pending final sign-off from Head of Finance before publication'] : []),
        ...(r.status === 'Published' ? [`✅ Filed with regulatory authority. Reference retained per 7-year RBI record-keeping policy.`] : []),
    ]);

    const tc = TYPE_CFG[r.type];
    const sc = STAT_CFG[r.status];
    const idx = allReports.findIndex(x => x.id === r.id);
    const prev = idx > 0 ? allReports[idx - 1] : null;
    const next = idx < allReports.length - 1 ? allReports[idx + 1] : null;
    const chartData = getChartData(r);
    const bullets = getHighlightBullets(r);
    const reg = getRegContext(r);

    const DOCS = [
        { name: `${r.ref}_Report.pdf`, type: `${r.type} Report`, size: `${(r.pages * 0.09).toFixed(1)} MB`, st: r.status === 'Published' ? 'Final' : r.status === 'Draft' ? 'Draft' : 'Under Review' },
        { name: `${r.ref}_DataPack.xlsx`, type: 'Supporting Data / Schedules', size: '3.8 MB', st: r.status !== 'Draft' ? 'Attached' : 'Pending' },
        { name: `${r.ref}_Signoff.pdf`, type: 'Approval Sign-off Sheet', size: '0.4 MB', st: r.status === 'Published' ? 'Signed' : 'Pending' },
        { name: `${r.ref}_AuditLetter.pdf`, type: 'Statutory Auditor Letter', size: '0.6 MB', st: r.status === 'Published' ? 'Received' : 'Pending' },
        { name: `${r.ref}_Submission.pdf`, type: 'Regulatory Submission Receipt', size: '0.2 MB', st: r.status === 'Published' ? 'Available' : 'Pending' },
    ];

    const ACTIONS = [
        { label: 'Publish Report', icon: <Zap size={14} />, cls: 'bg-blue-600 hover:bg-blue-700 text-white', dis: r.status === 'Published' || r.status === 'Archived' },
        { label: 'Submit to Regulator', icon: <Send size={14} />, cls: 'bg-emerald-600 hover:bg-emerald-700 text-white', dis: r.status !== 'Published' },
        { label: 'Request Review', icon: <Eye size={14} />, cls: 'bg-violet-600 hover:bg-violet-700 text-white', dis: r.status === 'Published' || r.status === 'Archived' },
        { label: 'Send to Board', icon: <User size={14} />, cls: 'bg-amber-600 hover:bg-amber-700 text-white', dis: r.status === 'Draft' },
        { label: 'Download PDF', icon: <BookOpen size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
        { label: 'Download Data Pack', icon: <Activity size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
        { label: 'Generate Audit Trail', icon: <Shield size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
        { label: 'Archive Report', icon: <RefreshCw size={14} />, cls: 'border border-red-200 text-red-600 hover:bg-red-50', dis: r.status === 'Archived' },
    ];

    return (
        <div className="space-y-5 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <button onClick={onBack} className="hover:text-blue-600 transition-colors flex items-center gap-1 font-medium">
                            <ChevronLeft size={12} /> Financial Reports
                        </button>
                        <ChevronRight size={12} />
                        <span className="font-mono font-bold text-slate-800 dark:text-white">{r.ref}</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className={cn('w-10 h-10 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white shadow-md flex-shrink-0', tc.grad)}>
                            <span className="text-xl">{tc.icon}</span>
                        </div>
                        <span className="line-clamp-2 leading-snug">{r.title}</span>
                    </h1>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5', sc.badge)}>
                            <div className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} /> {r.status}
                        </span>
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full', tc.bg, tc.text)}>{tc.icon} {r.type}</span>
                        <span className="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-500 font-semibold">{r.freq}</span>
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
                    <button onClick={onBack}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        <X size={13} /> Close
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                        <BookOpen size={13} /> Export
                    </button>
                </div>
            </motion.div>

            {/* Status Strip */}
            <motion.div {...fd(0.06)} className={cn('grid grid-cols-2 sm:grid-cols-4 gap-3 px-5 py-4 rounded-2xl border', tc.bg, tc.border)}>
                {[
                    { l: 'Period', v: r.period, c: 'text-slate-700 dark:text-white font-bold' },
                    { l: 'Published', v: r.publishedDate, c: r.publishedDate !== '—' ? 'text-emerald-600 font-bold' : 'text-slate-400' },
                    { l: 'Prepared By', v: r.preparedBy, c: 'text-slate-700 dark:text-slate-300 font-semibold' },
                    { l: 'Pages', v: `${r.pages} pages`, c: 'text-slate-600 font-semibold' },
                ].map(k => (
                    <div key={k.l}>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-0.5">{k.l}</p>
                        <p className={cn('text-sm truncate', k.c)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* KPI Row */}
            <motion.div {...fd(0.09)} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Report Type', v: r.type, c: tc.text, icon: <BarChart2 size={12} /> },
                    { l: 'Frequency', v: r.freq, c: 'text-slate-700 dark:text-white', icon: <CalendarDays size={12} /> },
                    { l: 'Status', v: r.status, c: sc.text, icon: <CheckCircle2 size={12} /> },
                    { l: 'Pages', v: `${r.pages} pp`, c: 'text-blue-600', icon: <FileText size={12} /> },
                ].map(k => (
                    <div key={k.l} className="bg-white dark:bg-neutral-900/80 rounded-xl border border-slate-100 dark:border-neutral-800 shadow-sm p-3">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide flex items-center gap-1">{k.icon} {k.l}</p>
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

                            {/* ── OVERVIEW ── */}
                            {tab === 'Overview' && (
                                <div className="grid lg:grid-cols-2 gap-6">
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Report Details</p>
                                        <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                            {[
                                                { l: 'Reference', v: r.ref, mono: true },
                                                { l: 'Report Title', v: r.title },
                                                { l: 'Report Type', v: `${tc.icon} ${r.type}` },
                                                { l: 'Filing Period', v: r.period },
                                                { l: 'Frequency', v: r.freq },
                                                { l: 'Status', v: r.status, ac: sc.text + ' font-bold' },
                                                { l: 'Published Date', v: r.publishedDate, ac: r.publishedDate !== '—' ? 'text-emerald-600 font-bold' : 'text-slate-400' },
                                                { l: 'Prepared By', v: r.preparedBy },
                                                { l: 'Pages', v: `${r.pages} pages` },
                                                { l: 'Highlights', v: r.highlights },
                                            ].map(row => (
                                                <div key={row.l} className="flex items-start gap-3 px-4 py-3 border-b border-slate-50 dark:border-neutral-800/60 last:border-0">
                                                    <span className="text-[11px] text-slate-400 whitespace-nowrap flex-shrink-0 pt-0.5 w-28">{row.l}</span>
                                                    <p className={cn('text-xs text-slate-700 dark:text-slate-300 leading-relaxed flex-1', row.mono && 'font-mono text-[11px]', row.ac)}>{row.v}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        {/* Key findings */}
                                        <div>
                                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Key Financial Findings</p>
                                            <div className="space-y-2">
                                                {bullets.map((b, i) => (
                                                    <motion.div key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.07 }}
                                                        className={cn('flex gap-2.5 p-3 rounded-xl border text-[11px] leading-relaxed', tc.bg, tc.border)}>
                                                        <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1', 'bg-blue-500')} style={{ background: tc.grad.includes('emerald') ? '#059669' : tc.grad.includes('violet') ? '#7c3aed' : tc.grad.includes('orange') ? '#ea580c' : '#1d4ed8' }} />
                                                        <span className="text-slate-600 dark:text-slate-400">{b}</span>
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>
                                        {/* Status card */}
                                        <div className={cn('rounded-xl border p-4', tc.bg, tc.border)}>
                                            <div className="flex items-center gap-3">
                                                <div className={cn('w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center text-white', tc.grad)}>
                                                    {r.status === 'Published' ? <CheckCircle2 size={18} /> : r.status === 'Under Review' ? <Eye size={18} /> : <FileText size={18} />}
                                                </div>
                                                <div>
                                                    <p className={cn('text-sm font-black', sc.text)}>{r.status}</p>
                                                    <p className="text-[11px] text-slate-500 mt-0.5">
                                                        {r.status === 'Published' ? `Published ${r.publishedDate} · Regulatory filing complete` :
                                                            r.status === 'Under Review' ? 'Pending Finance Head sign-off' :
                                                                r.status === 'Draft' ? 'Work in progress — data compilation ongoing' : 'Closed — retained per retention policy'}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* ── FINANCIAL DATA ── */}
                            {tab === 'Financial Data' && (
                                <div className="space-y-6">
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">{chartData.label}</p>
                                        <div className="h-[200px] bg-slate-50 dark:bg-neutral-800/40 rounded-xl p-3 border border-slate-100 dark:border-neutral-800">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <LineChart data={chartData.data} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                                    <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                    <Tooltip content={<ChartTip />} />
                                                    <Line isAnimationActive dataKey="a" name={chartData.aKey} stroke={chartData.aColor} strokeWidth={2.5} dot={{ fill: chartData.aColor, r: 3 }} />
                                                    <Line isAnimationActive dataKey="b" name={chartData.bKey} stroke={chartData.bColor} strokeWidth={2.5} dot={{ fill: chartData.bColor, r: 3 }} />
                                                </LineChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                    {/* Metrics grid */}
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Key Metrics Summary</p>
                                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                            {bullets.map((b, i) => (
                                                <div key={i} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-4">
                                                    <div className="flex items-start gap-2">
                                                        <div className="w-5 h-5 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: '#1d4ed8' }}>
                                                            <TrendingUp size={10} className="text-white" />
                                                        </div>
                                                        <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{b}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    {/* Progress bars */}
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Performance vs Target</p>
                                        {[
                                            { l: 'Report Completeness', v: r.status === 'Published' ? 100 : r.status === 'Under Review' ? 85 : r.status === 'Draft' ? 55 : 100, c: '#1d4ed8' },
                                            { l: 'Data Accuracy (QA Pass)', v: r.status === 'Published' ? 100 : 82, c: '#059669' },
                                            { l: 'Regulatory Compliance Score', v: r.status === 'Published' ? 98 : r.status === 'Under Review' ? 90 : 70, c: '#7c3aed' },
                                        ].map(m => (
                                            <div key={m.l} className="mb-3">
                                                <div className="flex justify-between text-[11px] mb-1">
                                                    <span className="text-slate-500">{m.l}</span>
                                                    <span className="font-bold" style={{ color: m.c }}>{m.v}%</span>
                                                </div>
                                                <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                    <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${m.v}%` }}
                                                        transition={{ duration: 0.9, ease: 'easeOut' }} style={{ background: m.c }} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* ── REGULATORY CONTEXT ── */}
                            {tab === 'Regulatory Context' && (
                                <div className="space-y-4">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-4">
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-1.5"><Shield size={13} className="text-blue-600" />Legal Frameworks</p>
                                            <div className="space-y-2">
                                                {reg.frameworks.map((l, i) => (
                                                    <div key={i} className="flex items-center gap-2 text-[11px]">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                                                        <span className="text-slate-600 dark:text-slate-400">{l}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="bg-amber-50 dark:bg-amber-900/10 rounded-xl border border-amber-100 dark:border-amber-900/30 p-4">
                                            <p className="text-xs font-bold text-amber-700 dark:text-amber-400 mb-3 flex items-center gap-1.5"><AlertTriangle size={13} />Penalty & Obligations</p>
                                            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{reg.penalty}</p>
                                            <div className="mt-3 space-y-1.5">
                                                {[
                                                    { k: 'Filing Deadline', v: reg.deadline },
                                                    { k: 'Regulatory Body', v: reg.filingBody },
                                                    { k: 'Submission Portal', v: reg.portal },
                                                ].map(m => (
                                                    <div key={m.k} className="flex gap-2 text-[11px]">
                                                        <span className="text-slate-400 w-28 flex-shrink-0">{m.k}:</span>
                                                        <span className="font-semibold text-slate-700 dark:text-slate-300">{m.v}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-xl p-4">
                                        <p className="text-xs font-bold text-blue-700 dark:text-blue-400 mb-3">Reporting Timeline</p>
                                        <div className="flex flex-wrap gap-2.5">
                                            {['Data Cut-off', 'Data Validation', 'Draft Preparation', 'Officer Review', 'Head Sign-off', 'Regulatory Submission', 'Acknowledgement'].map((step, i) => (
                                                <div key={step} className="flex items-center gap-1.5">
                                                    <div className={cn('w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-black', i < (r.status === 'Published' ? 7 : r.status === 'Under Review' ? 4 : 2) ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-neutral-700 text-slate-400')}>{i + 1}</div>
                                                    <span className="text-[10px] text-slate-500">{step}</span>
                                                    {i < 6 && <ChevronRight size={10} className="text-slate-300" />}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="grid sm:grid-cols-3 gap-3">
                                        {[
                                            { l: 'Filing Reference', v: r.status === 'Published' ? `ACK/${r.ref.replace('FIN-', '')}` : 'Pending' },
                                            { l: 'Data Source', v: 'Core Banking + GL + Treasury' },
                                            { l: 'Retention Period', v: '7 years (RBI mandate)' },
                                        ].map(m => (
                                            <div key={m.l} className="bg-white dark:bg-neutral-900/80 rounded-xl border border-slate-100 dark:border-neutral-800 p-3 text-center">
                                                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{m.v}</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5">{m.l}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* ── TIMELINE ── */}
                            {tab === 'Timeline' && (
                                <div className="relative pl-8 space-y-0">
                                    <div className="absolute left-3 top-3 bottom-3 w-0.5 bg-slate-100 dark:bg-neutral-800" />
                                    {[
                                        { step: 'Report Scheduled', done: true, date: 'Auto — System', actor: 'Compliance System', desc: `${r.freq} financial report obligation registered` },
                                        { step: 'Data Extraction', done: r.status !== 'Draft', date: r.status !== 'Draft' ? 'Initiated' : 'Pending', actor: 'Finance Team', desc: 'Raw data pulled from Core Banking, GL, Treasury, and CBS' },
                                        { step: 'Data Validation & QA', done: r.status === 'Under Review' || r.status === 'Published', date: 'Completed', actor: r.preparedBy, desc: 'Three-way match, rounding checks, and prior period comparatives validated' },
                                        { step: 'Draft Prepared by Officer', done: r.status === 'Under Review' || r.status === 'Published', date: r.status !== 'Draft' ? r.period : 'Pending', actor: r.preparedBy, desc: 'Draft report compiled with commentary, charts, and regulatory schedules' },
                                        { step: 'Finance Head Review', done: r.status === 'Published', date: r.status === 'Published' ? r.publishedDate : r.status === 'Under Review' ? 'In Progress' : 'Pending', actor: 'Head of Finance', desc: 'Senior review, challenge questions, and correction of material errors' },
                                        { step: `Published & Filed`, done: r.status === 'Published', date: r.status === 'Published' ? r.publishedDate : 'Pending', actor: 'Compliance Dept.', desc: `Report published internally and submitted to ${reg.filingBody}` },
                                        { step: 'Archived', done: r.status === 'Published', date: r.status === 'Published' ? 'Complete' : 'Pending', actor: 'Records Management', desc: 'Stored in WORM storage per 7-year retention policy' },
                                    ].map((item, i) => (
                                        <div key={i} className="relative pb-4 last:pb-0">
                                            <div className={cn('absolute -left-5 w-4 h-4 rounded-full border-2 flex items-center justify-center',
                                                item.done ? 'border-emerald-500 bg-emerald-500' :
                                                    i === [false, r.status !== 'Draft', r.status === 'Under Review' || r.status === 'Published', r.status === 'Under Review' || r.status === 'Published', r.status === 'Published', r.status === 'Published', r.status === 'Published'].findIndex((v, idx2) => !v && idx2 === i) ? 'border-amber-400 bg-amber-400 animate-pulse' :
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

                            {/* ── DOCUMENTS ── */}
                            {tab === 'Documents' && (
                                <div className="space-y-3">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Report Documents & Attachments</p>
                                    {DOCS.map((doc, i) => (
                                        <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 hover:shadow-sm transition-all">
                                            <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0', tc.bg)}>
                                                <FileText size={16} className={tc.text} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{doc.name}</p>
                                                <p className="text-[10px] text-slate-400">{doc.type} · {doc.size}</p>
                                            </div>
                                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0',
                                                doc.st === 'Pending' ? 'bg-amber-50 text-amber-700' :
                                                    ['Final', 'Signed', 'Received', 'Available', 'Attached', 'Under Review'].includes(doc.st) ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500')}>
                                                {doc.st}
                                            </span>
                                            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-neutral-700 text-xs text-slate-600 hover:bg-slate-50 transition-all flex-shrink-0">
                                                <BookOpen size={11} /> Download
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* ── ACTIONS ── */}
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
                                        All actions are logged in the immutable audit trail. Publishing and regulatory submission require dual sign-off.
                                    </div>
                                </div>
                            )}

                            {/* ── NOTES ── */}
                            {tab === 'Notes' && (
                                <div className="space-y-4">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Finance Team Notes</p>
                                    <div className="space-y-2.5">
                                        {notes.map((n, i) => (
                                            <div key={i} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{n}</div>
                                        ))}
                                    </div>
                                    <textarea value={note} onChange={e => setNote(e.target.value)} rows={4} placeholder="Add note..."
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
