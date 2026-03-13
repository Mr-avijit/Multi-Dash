import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, ChevronRight, X, CheckCircle2, Landmark,
    Download, Zap, AlertTriangle, BarChart2, CalendarDays,
    FileText, Shield, RefreshCw
} from 'lucide-react';

interface Props { onClose: () => void; }

type RptType = 'Portfolio Summary' | 'Loan-wise Detail' | 'NPA Report' | 'Collection Report' | 'Disbursement Report' | 'Regulatory (RBI)';
type RptFormat = 'PDF' | 'Excel' | 'CSV' | 'JSON';
type RptCategory = 'All' | 'Personal' | 'Home' | 'Auto' | 'Gold' | 'Business' | 'Education';
type RptStatus = 'All' | 'Active' | 'Closed' | 'NPA' | 'Restructured';

const STEPS = ['Report Type', 'Filters & Scope', 'Output Format', 'Delivery', 'Review & Generate'];

const fd = (d = 0) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.3, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const TYPE_OPTIONS: { type: RptType; icon: string; desc: string; formats: RptFormat[]; regulatory: boolean }[] = [
    { type: 'Portfolio Summary', icon: '📊', desc: 'Aggregated loan book KPIs — total outstanding, NPA %, collection efficiency for board view', formats: ['PDF', 'Excel'], regulatory: false },
    { type: 'Loan-wise Detail', icon: '📋', desc: 'Row-level dump of all loan accounts with full metadata — for reconciliation & audit', formats: ['Excel', 'CSV', 'JSON'], regulatory: false },
    { type: 'NPA Report', icon: '🚨', desc: 'NPA classification, DPD bucket analysis, provisioning requirements — IRAC norms', formats: ['PDF', 'Excel'], regulatory: true },
    { type: 'Collection Report', icon: '💰', desc: 'EMI collection efficiency by branch, category, and period — target vs actual', formats: ['PDF', 'Excel', 'CSV'], regulatory: false },
    { type: 'Disbursement Report', icon: '📤', desc: 'Loan disbursements by category, amount, and branch — monthly & quarterly trends', formats: ['PDF', 'Excel', 'CSV'], regulatory: false },
    { type: 'Regulatory (RBI)', icon: '🏛️', desc: 'RBI XBRL format Basel-III / NPA report — mandatory quarterly submission', formats: ['PDF', 'JSON'], regulatory: true },
];

const PERIODS = ['Today', 'Last 7 Days', 'Last 30 Days', 'This Month', 'Last Month', 'This Quarter', 'Last Quarter', 'Custom Range'];
const CATEGORIES: RptCategory[] = ['All', 'Personal', 'Home', 'Auto', 'Gold', 'Business', 'Education'];
const STATUSES: RptStatus[] = ['All', 'Active', 'Closed', 'NPA', 'Restructured'];
const BRANCHES = ['All Branches', 'Mumbai Main', 'Delhi CP', 'Bangalore Main', 'Hyderabad Main', 'Chennai Anna', 'Pune Main', 'Surat Branch'];
const RECIPIENTS = ['CFO / Head of Finance', 'Chief Risk Officer', 'RBI Nodal Officer', 'Internal Audit Head', 'Branch Heads', 'Board Audit Committee'];
const DELIVERY_METHODS = ['Dashboard Download', 'Email (Encrypted PDF)', 'SFTP Export', 'RBI ORFS Portal Upload', 'AWS S3 Bucket'];

function genRef(type: RptType) {
    const code: Record<RptType, string> = {
        'Portfolio Summary': 'PRT', 'Loan-wise Detail': 'LWD', 'NPA Report': 'NPA',
        'Collection Report': 'COL', 'Disbursement Report': 'DSB', 'Regulatory (RBI)': 'RBI',
    };
    return `RPT-LN-${code[type]}-250306-${Math.floor(1000 + Math.random() * 8999)}`;
}

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
    return (
        <button type="button" onClick={() => onChange(!value)} className={cn('w-10 h-5 rounded-full transition-all flex-shrink-0 relative', value ? 'bg-blue-500' : 'bg-slate-200 dark:bg-neutral-700')}>
            <div className={cn('absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all', value ? 'left-5' : 'left-0.5')} />
        </button>
    );
}

export default function GenerateLoanReport({ onClose }: Props) {
    const [step, setStep] = useState(0);
    const [done, setDone] = useState(false);
    const [generated, setGenerated] = useState('');

    const [rptType, setRptType] = useState<RptType | null>(null);
    const [period, setPeriod] = useState('This Month');
    const [customFrom, setCustomFrom] = useState('');
    const [customTo, setCustomTo] = useState('');
    const [categories, setCategories] = useState<RptCategory[]>(['All']);
    const [statuses, setStatuses] = useState<RptStatus[]>(['All']);
    const [branch, setBranch] = useState('All Branches');
    const [minAmt, setMinAmt] = useState('');
    const [maxAmt, setMaxAmt] = useState('');
    const [includeCharts, setIncludeCharts] = useState(true);
    const [includeAmort, setIncludeAmort] = useState(false);
    const [includeNPA, setIncludeNPA] = useState(true);
    const [format, setFormat] = useState<RptFormat>('PDF');
    const [encrypt, setEncrypt] = useState(true);
    const [watermark, setWatermark] = useState(true);
    const [compress, setCompress] = useState(false);
    const [delivery, setDelivery] = useState('Dashboard Download');
    const [recipients, setRecipients] = useState<string[]>([]);
    const [priority, setPriority] = useState<'Normal' | 'Urgent'>('Normal');
    const [notes, setNotes] = useState('');

    const selType = TYPE_OPTIONS.find(t => t.type === rptType);
    const canNext = step === 0 ? !!rptType : true;

    const toggleArr = <T,>(arr: T[], val: T, setter: (v: T[]) => void) => {
        setter(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val]);
    };

    const tc = rptType
        ? ({ 'Portfolio Summary': 'from-slate-700 to-slate-900', 'Loan-wise Detail': 'from-blue-600 to-indigo-700', 'NPA Report': 'from-rose-600 to-red-700', 'Collection Report': 'from-emerald-600 to-teal-700', 'Disbursement Report': 'from-amber-500 to-orange-600', 'Regulatory (RBI)': 'from-violet-600 to-purple-700' } as Record<RptType, string>)[rptType]
        : 'from-blue-600 to-indigo-700';

    const handleGenerate = () => { setGenerated(genRef(rptType!)); setDone(true); };

    /* ── SUCCESS SCREEN ── */
    if (done) return (
        <div className="space-y-5 pb-12">
            <motion.div {...fd(0)} className="flex items-center gap-2 text-xs text-slate-400">
                <button onClick={onClose} className="hover:text-blue-600 flex items-center gap-1 font-medium"><ChevronLeft size={12} />Loan Reports</button>
                <ChevronRight size={12} /><span className="font-semibold text-slate-700 dark:text-slate-300">Report Generated</span>
            </motion.div>
            <motion.div {...fd(0.06)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-10 text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-xl mx-auto mb-5">
                    <CheckCircle2 size={30} />
                </div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">Loan Report Generated!</h2>
                <p className="text-sm text-slate-400 mt-2 mb-6">Your loan portfolio report has been compiled and is ready for download.</p>
                <div className="inline-flex items-center gap-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/30 rounded-2xl px-6 py-4 mb-8">
                    <Landmark size={20} className="text-emerald-600" />
                    <div className="text-left">
                        <p className="text-xs text-slate-400">Report Reference</p>
                        <p className="text-lg font-black font-mono text-emerald-700 dark:text-emerald-400">{generated}</p>
                    </div>
                </div>
                <div className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-5 text-left mb-8 grid sm:grid-cols-2 gap-3 text-[11px]">
                    {[
                        { l: 'Report Type', v: `${selType?.icon} ${rptType}` },
                        { l: 'Period', v: period },
                        { l: 'Categories', v: categories.join(', ') },
                        { l: 'Status Filter', v: statuses.join(', ') },
                        { l: 'Branch', v: branch },
                        { l: 'File Format', v: format },
                        { l: 'Encrypted', v: encrypt ? '🔐 Yes' : 'No' },
                        { l: 'Delivery', v: delivery },
                        { l: 'Priority', v: priority },
                    ].map(row => (
                        <div key={row.l} className="flex gap-2">
                            <span className="text-slate-400 w-24 flex-shrink-0">{row.l}:</span>
                            <span className="font-semibold text-slate-700 dark:text-slate-300">{row.v}</span>
                        </div>
                    ))}
                </div>
                <div className="flex gap-3 justify-center flex-wrap">
                    <button onClick={onClose} className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-all">
                        <ChevronLeft size={13} /> Back to Reports
                    </button>
                    <button className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl border border-emerald-200 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-all">
                        <Download size={13} /> Download Now
                    </button>
                    <button onClick={() => { setDone(false); setStep(0); setRptType(null); setCategories(['All']); setStatuses(['All']); setRecipients([]); }}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                        <Zap size={13} /> Generate Another
                    </button>
                </div>
            </motion.div>
        </div>
    );

    /* ── WIZARD ── */
    return (
        <div className="space-y-5 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <button onClick={onClose} className="hover:text-blue-600 flex items-center gap-1 font-medium"><ChevronLeft size={12} />Loan Reports</button>
                        <ChevronRight size={12} /><span className="font-semibold text-slate-700 dark:text-slate-300">Generate Report</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className={cn('w-10 h-10 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white shadow-md', tc)}>
                            <Landmark size={18} />
                        </div>
                        Generate Loan Report
                    </h1>
                </div>
                <button onClick={onClose} className="w-9 h-9 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:bg-slate-50 flex-shrink-0"><X size={16} /></button>
            </motion.div>

            {/* Progress Steps */}
            <motion.div {...fd(0.04)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                <div className="flex items-center gap-0">
                    {STEPS.map((s, i) => (
                        <React.Fragment key={s}>
                            <div className="flex flex-col items-center gap-1 flex-shrink-0">
                                <div className={cn('w-7 h-7 rounded-xl flex items-center justify-center text-[11px] font-black transition-all', i <= step ? 'text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-400')}
                                    style={i <= step ? { background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' } : {}}>
                                    {i < step ? <CheckCircle2 size={13} /> : i + 1}
                                </div>
                                <span className={cn('text-[9px] font-semibold whitespace-nowrap', i === step ? 'text-blue-600' : i < step ? 'text-emerald-600' : 'text-slate-400')}>{s}</span>
                            </div>
                            {i < STEPS.length - 1 && <div className={cn('flex-1 h-0.5 mx-1 mt-[-14px]', i < step ? 'bg-emerald-400' : 'bg-slate-100 dark:bg-neutral-800')} />}
                        </React.Fragment>
                    ))}
                </div>
            </motion.div>

            {/* Step Body */}
            <motion.div {...fd(0.06)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                <AnimatePresence mode="wait">
                    <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>

                        {/* STEP 0 — Report Type */}
                        {step === 0 && (
                            <div>
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Select Report Type</p>
                                <p className="text-xs text-slate-400 mb-5">Choose the kind of loan report to generate</p>
                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                    {TYPE_OPTIONS.map(opt => (
                                        <button key={opt.type} onClick={() => setRptType(opt.type)}
                                            className={cn('flex flex-col items-start gap-2 p-4 rounded-xl border-2 text-left transition-all hover:shadow-md',
                                                rptType === opt.type ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10' : 'border-slate-100 dark:border-neutral-800 hover:border-slate-200')}>
                                            <div className="flex items-center justify-between w-full">
                                                <span className="text-2xl">{opt.icon}</span>
                                                {opt.regulatory && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-rose-100 text-rose-600">Regulatory</span>}
                                            </div>
                                            <p className={cn('text-xs font-black', rptType === opt.type ? 'text-blue-700 dark:text-blue-400' : 'text-slate-700 dark:text-slate-200')}>{opt.type}</p>
                                            <p className="text-[10px] text-slate-400 leading-relaxed">{opt.desc}</p>
                                            <div className="flex gap-1.5 flex-wrap mt-1">
                                                {opt.formats.map(f => <span key={f} className="text-[9px] px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-500 font-semibold">{f}</span>)}
                                            </div>
                                            {rptType === opt.type && <CheckCircle2 size={13} className="text-blue-500 self-end" />}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* STEP 1 — Filters & Scope */}
                        {step === 1 && (
                            <div className="space-y-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Filters &amp; Scope</p>
                                <p className="text-xs text-slate-400 mb-4">Define the data scope for the loan report</p>

                                {/* Period */}
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2 block flex items-center gap-1"><CalendarDays size={11} /> Report Period</label>
                                    <div className="flex flex-wrap gap-2">
                                        {PERIODS.map(p => (
                                            <button key={p} onClick={() => setPeriod(p)}
                                                className={cn('px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all', period === p ? 'text-white border-transparent' : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}
                                                style={period === p ? { background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' } : {}}>
                                                {p}
                                            </button>
                                        ))}
                                    </div>
                                    {period === 'Custom Range' && (
                                        <div className="flex gap-3 mt-3">
                                            <div className="flex-1"><label className="text-[10px] text-slate-400 mb-1 block">From</label>
                                                <input type="date" value={customFrom} onChange={e => setCustomFrom(e.target.value)} className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400/40" /></div>
                                            <div className="flex-1"><label className="text-[10px] text-slate-400 mb-1 block">To</label>
                                                <input type="date" value={customTo} onChange={e => setCustomTo(e.target.value)} className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400/40" /></div>
                                        </div>
                                    )}
                                </div>

                                {/* Category */}
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2 block">Loan Category</label>
                                    <div className="flex flex-wrap gap-2">
                                        {CATEGORIES.map(c => {
                                            const cols: Record<string, string> = { All: '#1d4ed8', Personal: '#f59e0b', Home: '#1d4ed8', Auto: '#0ea5e9', Gold: '#d97706', Business: '#059669', Education: '#7c3aed' };
                                            return (
                                                <button key={c} onClick={() => toggleArr(categories, c, setCategories)}
                                                    className={cn('px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all', categories.includes(c) ? 'text-white border-transparent' : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}
                                                    style={categories.includes(c) ? { background: cols[c] } : {}}>
                                                    {c}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Status */}
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2 block">Loan Status</label>
                                    <div className="flex flex-wrap gap-2">
                                        {STATUSES.map(s => {
                                            const cols: Record<string, string> = { All: '#1d4ed8', Active: '#059669', Closed: '#6b7280', NPA: '#ef4444', Restructured: '#f97316' };
                                            return (
                                                <button key={s} onClick={() => toggleArr(statuses, s, setStatuses)}
                                                    className={cn('px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all', statuses.includes(s) ? 'text-white border-transparent' : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}
                                                    style={statuses.includes(s) ? { background: cols[s] } : {}}>
                                                    {s}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Branch & Amount */}
                                <div className="grid sm:grid-cols-3 gap-4">
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Branch</label>
                                        <select value={branch} onChange={e => setBranch(e.target.value)} className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                                            {BRANCHES.map(b => <option key={b}>{b}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Min Loan Amount (₹)</label>
                                        <input value={minAmt} onChange={e => setMinAmt(e.target.value)} placeholder="e.g. 100000" className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Max Loan Amount (₹)</label>
                                        <input value={maxAmt} onChange={e => setMaxAmt(e.target.value)} placeholder="e.g. 50000000" className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40" />
                                    </div>
                                </div>

                                {/* Toggles */}
                                <div className="space-y-2">
                                    {[
                                        { l: 'Include Charts & Visualizations', sub: 'Embed portfolio mix, NPA trend, and collection charts in report', v: includeCharts, set: setIncludeCharts },
                                        { l: 'Include Amortization Schedules', sub: 'Append EMI schedules per loan — significantly increases file size', v: includeAmort, set: setIncludeAmort },
                                        { l: 'Include NPA & Provisioning Details', sub: 'Add DPD bucket breakdown and provision requirements per IRAC norms', v: includeNPA, set: setIncludeNPA },
                                    ].map(opt => (
                                        <div key={opt.l} className="flex items-start justify-between gap-3 p-3 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50">
                                            <div>
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{opt.l}</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5">{opt.sub}</p>
                                            </div>
                                            <Toggle value={opt.v} onChange={opt.set} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* STEP 2 — Output Format */}
                        {step === 2 && (
                            <div className="space-y-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Output Format &amp; Security</p>
                                <p className="text-xs text-slate-400 mb-5">Choose the file format and security options for the report</p>
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-3 block">File Format</label>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                        {((selType?.formats ?? ['PDF', 'Excel', 'CSV', 'JSON']) as RptFormat[]).map(f => {
                                            const icons: Record<RptFormat, string> = { PDF: '📄', Excel: '📊', CSV: '📑', JSON: '🔧' };
                                            const descs: Record<RptFormat, string> = { PDF: 'Formatted · Printable', Excel: 'Filterable · Analytics', CSV: 'Raw data · Import', JSON: 'API · Developer' };
                                            return (
                                                <button key={f} onClick={() => setFormat(f)}
                                                    className={cn('flex flex-col items-center gap-2 p-4 rounded-xl border-2 text-center transition-all',
                                                        format === f ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10' : 'border-slate-100 dark:border-neutral-800 hover:border-slate-200')}>
                                                    <span className="text-2xl">{icons[f]}</span>
                                                    <p className={cn('text-xs font-black', format === f ? 'text-blue-700 dark:text-blue-400' : 'text-slate-600')}>{f}</p>
                                                    <p className="text-[10px] text-slate-400">{descs[f]}</p>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                                <div className="space-y-2.5">
                                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">Security Options</p>
                                    {[
                                        { l: 'Password Encryption (AES-256)', sub: 'Encrypt the output file — mandatory for regulatory submissions', v: encrypt, set: setEncrypt },
                                        { l: 'Watermark Report', sub: 'Add "CONFIDENTIAL — INTERNAL USE ONLY" watermark on all pages', v: watermark, set: setWatermark },
                                        { l: 'Compress Output (ZIP)', sub: 'Bundle report and supporting data into a single ZIP archive', v: compress, set: setCompress },
                                    ].map(opt => (
                                        <div key={opt.l} className="flex items-start justify-between gap-3 p-3 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50">
                                            <div>
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{opt.l}</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5">{opt.sub}</p>
                                            </div>
                                            <Toggle value={opt.v} onChange={opt.set} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* STEP 3 — Delivery */}
                        {step === 3 && (
                            <div className="space-y-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Delivery &amp; Recipients</p>
                                <p className="text-xs text-slate-400 mb-4">Configure where the report is sent and who receives it</p>
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2 block">Delivery Method</label>
                                    <div className="grid sm:grid-cols-2 gap-2">
                                        {DELIVERY_METHODS.map(m => (
                                            <button key={m} onClick={() => setDelivery(m)}
                                                className={cn('flex items-center gap-2.5 px-4 py-3 rounded-xl border text-xs font-semibold text-left transition-all',
                                                    delivery === m ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10 text-blue-700 dark:text-blue-400' : 'border-slate-100 dark:border-neutral-800 text-slate-600 hover:bg-slate-50')}>
                                                <div className={cn('w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0', delivery === m ? 'border-blue-500 bg-blue-500' : 'border-slate-300')}>
                                                    {delivery === m && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                                                </div>
                                                {m}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2 block">Recipients (optional)</label>
                                    <div className="grid sm:grid-cols-2 gap-2">
                                        {RECIPIENTS.map(r => (
                                            <button key={r} onClick={() => toggleArr(recipients, r, setRecipients)}
                                                className={cn('flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-semibold text-left transition-all',
                                                    recipients.includes(r) ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10 text-blue-700 dark:text-blue-400' : 'border-slate-100 dark:border-neutral-800 text-slate-600 hover:bg-slate-50')}>
                                                <div className={cn('w-4 h-4 rounded-lg border-2 flex items-center justify-center flex-shrink-0', recipients.includes(r) ? 'border-blue-500 bg-blue-500' : 'border-slate-300')}>
                                                    {recipients.includes(r) && <CheckCircle2 size={9} className="text-white" />}
                                                </div>
                                                {r}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2 block">Priority</label>
                                    <div className="flex gap-3">
                                        {(['Normal', 'Urgent'] as const).map(p => (
                                            <button key={p} onClick={() => setPriority(p)}
                                                className={cn('px-5 py-2 rounded-xl text-xs font-bold border transition-all', priority === p ? 'text-white border-transparent' : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}
                                                style={priority === p ? { background: p === 'Urgent' ? '#dc2626' : 'linear-gradient(135deg,#1d4ed8,#4f46e5)' } : {}}>
                                                {p === 'Urgent' ? '🚨' : '📋'} {p}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Additional Notes</label>
                                    <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} placeholder="Context or instructions for recipients..."
                                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 resize-none" />
                                </div>
                            </div>
                        )}

                        {/* STEP 4 — Review */}
                        {step === 4 && (
                            <div className="space-y-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Review &amp; Generate</p>
                                <p className="text-xs text-slate-400 mb-5">Confirm all settings before generating the report</p>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {[
                                        { l: 'Report Type', v: `${selType?.icon} ${rptType}` },
                                        { l: 'Period', v: period + (period === 'Custom Range' ? ` (${customFrom} → ${customTo})` : '') },
                                        { l: 'Categories', v: categories.join(', ') },
                                        { l: 'Status Filter', v: statuses.join(', ') },
                                        { l: 'Branch', v: branch },
                                        { l: 'Amount Range', v: minAmt || maxAmt ? `₹${minAmt || '0'} → ₹${maxAmt || 'No limit'}` : 'All amounts' },
                                        { l: 'Include Charts', v: includeCharts ? '✅ Yes' : 'No' },
                                        { l: 'Include NPA Details', v: includeNPA ? '✅ Yes' : 'No' },
                                        { l: 'File Format', v: format },
                                        { l: 'Encryption', v: encrypt ? '🔐 AES-256' : 'None' },
                                        { l: 'Delivery', v: delivery },
                                        { l: 'Priority', v: priority },
                                    ].map(row => (
                                        <div key={row.l} className="bg-slate-50 dark:bg-neutral-800/50 flex gap-2 px-4 py-3 rounded-xl border border-slate-100 dark:border-neutral-800">
                                            <span className="text-[11px] text-slate-400 flex-shrink-0 w-28">{row.l}</span>
                                            <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{row.v}</span>
                                        </div>
                                    ))}
                                </div>
                                {selType?.regulatory && (
                                    <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 rounded-xl p-4 text-xs text-amber-700 dark:text-amber-400 flex items-start gap-2">
                                        <AlertTriangle size={13} className="flex-shrink-0 mt-0.5" />
                                        This is a <strong>regulatory report</strong> — once generated it will be logged in the audit trail and may trigger filing obligations under RBI Master Directions and PMLA 2002.
                                    </div>
                                )}
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </motion.div>

            {/* Navigation */}
            <motion.div {...fd(0.1)} className="flex justify-between items-center gap-3">
                <button onClick={() => step === 0 ? onClose() : setStep(s => s - 1)}
                    className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                    <ChevronLeft size={14} /> {step === 0 ? 'Cancel' : 'Back'}
                </button>
                <span className="text-xs text-slate-400">Step {step + 1} of {STEPS.length}</span>
                {step < STEPS.length - 1 ? (
                    <button onClick={() => setStep(s => s + 1)} disabled={!canNext}
                        className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl text-white shadow-md disabled:opacity-40 transition-all"
                        style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                        Next <ChevronRight size={14} />
                    </button>
                ) : (
                    <button onClick={handleGenerate}
                        className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl text-white shadow-md transition-all"
                        style={{ background: 'linear-gradient(135deg,#059669,#0d9488)' }}>
                        <Landmark size={14} /> Generate Report
                    </button>
                )}
            </motion.div>
        </div>
    );
}
