import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, ChevronRight, X, CheckCircle2, FileText,
    Download, Zap, AlertTriangle, BarChart2, CalendarDays,
    ArrowLeftRight, Globe, Activity, RefreshCw
} from 'lucide-react';

interface Props { onClose: () => void; }

type RptChannel = 'All Channels' | 'RTGS' | 'NEFT' | 'IMPS' | 'UPI' | 'SWIFT' | 'Card' | 'NACH' | 'CTS';
type RptStatus = 'All' | 'Success' | 'Failed' | 'Pending' | 'Reversed' | 'Flagged';
type RptFormat = 'PDF' | 'Excel' | 'CSV' | 'JSON';
type RptType = 'Summary' | 'Detailed' | 'AML / STR' | 'Channel-wise' | 'High-Value' | 'Regulatory (RBI)';

const STEPS = ['Report Type', 'Filters & Scope', 'Output Format', 'Delivery', 'Review & Generate'];
const fd = (d = 0) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.3, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const TYPE_OPTIONS: { type: RptType; icon: string; desc: string; formats: RptFormat[]; regulatory: boolean }[] = [
    { type: 'Summary', icon: '📊', desc: 'Aggregated totals by channel, status, and period — board-level view', formats: ['PDF', 'Excel'], regulatory: false },
    { type: 'Detailed', icon: '📋', desc: 'Row-level transaction dump with all fields — for reconciliation', formats: ['Excel', 'CSV', 'JSON'], regulatory: false },
    { type: 'AML / STR', icon: '🚨', desc: 'Flagged transactions only — STR filing pack for FIU-IND', formats: ['PDF', 'Excel'], regulatory: true },
    { type: 'Channel-wise', icon: '📡', desc: 'Performance breakdown by payment channel — RTGS, NEFT, UPI etc.', formats: ['PDF', 'Excel', 'CSV'], regulatory: false },
    { type: 'High-Value', icon: '💰', desc: 'Transactions above threshold (≥₹25L) — CTR and large value tracking', formats: ['PDF', 'Excel'], regulatory: true },
    { type: 'Regulatory (RBI)', icon: '🏛️', desc: 'RBI-format payment system report — XBRL / structured XML', formats: ['PDF', 'JSON'], regulatory: true },
];

const CHANNELS: RptChannel[] = ['All Channels', 'RTGS', 'NEFT', 'IMPS', 'UPI', 'SWIFT', 'Card', 'NACH', 'CTS'];
const STATUSES: RptStatus[] = ['All', 'Success', 'Failed', 'Pending', 'Reversed', 'Flagged'];
const PERIODS = ['Today', 'Yesterday', 'Last 7 Days', 'Last 30 Days', 'This Month', 'Last Month', 'This Quarter', 'Custom Range'];
const RECIPIENTS = ['CFO / Head of Finance', 'Compliance Head', 'FIU-IND (Regulatory)', 'Internal Audit', 'CISO', 'Board Audit Committee'];
const DELIVERY_METHODS = ['Dashboard Download', 'Email (Encrypted PDF)', 'SFTP Export', 'RBI ORFS Portal Upload', 'AWS S3 Bucket'];

function genRef(type: RptType) {
    const code = { 'Summary': 'SUM', 'Detailed': 'DET', 'AML / STR': 'STR', 'Channel-wise': 'CHN', 'High-Value': 'HVT', 'Regulatory (RBI)': 'RBI' };
    return `RPT-TXN-${code[type]}-250305-${Math.floor(1000 + Math.random() * 8999)}`;
}

export default function GenerateTransactionReport({ onClose }: Props) {
    const [step, setStep] = useState(0);
    const [done, setDone] = useState(false);
    const [generated, setGenerated] = useState('');

    /* Form state */
    const [rptType, setRptType] = useState<RptType | null>(null);
    const [channels, setChannels] = useState<RptChannel[]>(['All Channels']);
    const [statuses, setStatuses] = useState<RptStatus[]>(['All']);
    const [period, setPeriod] = useState('Today');
    const [customFrom, setCustomFrom] = useState('');
    const [customTo, setCustomTo] = useState('');
    const [minAmount, setMinAmount] = useState('');
    const [maxAmount, setMaxAmount] = useState('');
    const [includeAml, setIncludeAml] = useState(true);
    const [includeCharts, setIncludeCharts] = useState(true);
    const [includeRaw, setIncludeRaw] = useState(false);
    const [format, setFormat] = useState<RptFormat>('PDF');
    const [compress, setCompress] = useState(false);
    const [encrypt, setEncrypt] = useState(true);
    const [watermark, setWatermark] = useState(true);
    const [recipients, setRecipients] = useState<string[]>([]);
    const [delivery, setDelivery] = useState<string>('Dashboard Download');
    const [priority, setPriority] = useState<'Normal' | 'Urgent'>('Normal');
    const [notes, setNotes] = useState('');

    const canNext = () => {
        if (step === 0) return !!rptType;
        return true;
    };

    const toggleArr = <T,>(arr: T[], val: T, setter: (v: T[]) => void) => {
        setter(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val]);
    };

    const handleGenerate = () => {
        const ref = genRef(rptType!);
        setGenerated(ref);
        setDone(true);
    };

    const tc = rptType ? { 'Summary': 'from-slate-700 to-slate-900', 'Detailed': 'from-blue-600 to-indigo-700', 'AML / STR': 'from-rose-600 to-red-700', 'Channel-wise': 'from-violet-600 to-purple-700', 'High-Value': 'from-amber-500 to-orange-600', 'Regulatory (RBI)': 'from-emerald-600 to-teal-700' }[rptType] : 'from-blue-600 to-indigo-700';
    const selType = TYPE_OPTIONS.find(t => t.type === rptType);

    if (done) return (
        <div className="space-y-5 pb-12">
            <motion.div {...fd(0)} className="flex items-center gap-2 text-xs text-slate-400">
                <button onClick={onClose} className="hover:text-blue-600 flex items-center gap-1 font-medium"><ChevronLeft size={12} />Transaction Reports</button>
                <ChevronRight size={12} /><span className="font-semibold text-slate-700 dark:text-slate-300">Report Generated</span>
            </motion.div>
            <motion.div {...fd(0.06)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-10 text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-xl mx-auto mb-5">
                    <CheckCircle2 size={30} />
                </div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">Report Generated!</h2>
                <p className="text-sm text-slate-400 mt-2 mb-6">Your transaction report has been compiled and is ready.</p>
                <div className="inline-flex items-center gap-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/30 rounded-2xl px-6 py-4 mb-8">
                    <BarChart2 size={20} className="text-emerald-600" />
                    <div className="text-left">
                        <p className="text-xs text-slate-400">Report Reference</p>
                        <p className="text-lg font-black font-mono text-emerald-700 dark:text-emerald-400">{generated}</p>
                    </div>
                </div>
                <div className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-5 text-left mb-8 grid sm:grid-cols-2 gap-3 text-[11px]">
                    {[
                        { l: 'Report Type', v: `${selType?.icon} ${rptType}` },
                        { l: 'Period', v: period },
                        { l: 'Channels', v: channels.join(', ') },
                        { l: 'Status Filter', v: statuses.join(', ') },
                        { l: 'Format', v: format },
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
                    <button onClick={onClose}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-all">
                        <ChevronLeft size={13} /> Back to Reports
                    </button>
                    <button className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl border border-emerald-200 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-all">
                        <Download size={13} /> Download Now
                    </button>
                    <button onClick={() => { setDone(false); setStep(0); setRptType(null); setChannels(['All Channels']); setStatuses(['All']); setRecipients([]); }}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#0f172a,#1e3a5f)' }}>
                        <Zap size={13} /> Generate Another
                    </button>
                </div>
            </motion.div>
        </div>
    );

    return (
        <div className="space-y-5 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <button onClick={onClose} className="hover:text-blue-600 flex items-center gap-1 font-medium"><ChevronLeft size={12} />Transaction Reports</button>
                        <ChevronRight size={12} /><span className="font-semibold text-slate-700 dark:text-slate-300">Generate Report</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className={cn('w-10 h-10 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white shadow-md', tc)}>
                            <BarChart2 size={18} />
                        </div>
                        Generate Transaction Report
                    </h1>
                </div>
                <button onClick={onClose} className="w-9 h-9 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:bg-slate-50 flex-shrink-0">
                    <X size={16} />
                </button>
            </motion.div>

            {/* Progress */}
            <motion.div {...fd(0.04)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                <div className="flex items-center gap-0">
                    {STEPS.map((s, i) => (
                        <React.Fragment key={s}>
                            <div className="flex flex-col items-center gap-1 flex-shrink-0">
                                <div className={cn('w-7 h-7 rounded-xl flex items-center justify-center text-[11px] font-black transition-all',
                                    i <= step ? 'text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-400')}
                                    style={i <= step ? { background: 'linear-gradient(135deg,#0f172a,#1e3a5f)' } : {}}>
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
                                <p className="text-xs text-slate-400 mb-5">Choose the kind of transaction report to generate</p>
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
                                            <div className="flex gap-1.5 flex-wrap">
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
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Filters & Scope</p>
                                <p className="text-xs text-slate-400 mb-4">Define the data scope for the report</p>
                                {/* Period */}
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2 block flex items-center gap-1"><CalendarDays size={11} /> Report Period</label>
                                    <div className="flex flex-wrap gap-2">
                                        {PERIODS.map(p => (
                                            <button key={p} onClick={() => setPeriod(p)}
                                                className={cn('px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all', period === p ? 'text-white border-transparent' : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}
                                                style={period === p ? { background: 'linear-gradient(135deg,#0f172a,#1e3a5f)' } : {}}>
                                                {p}
                                            </button>
                                        ))}
                                    </div>
                                    {period === 'Custom Range' && (
                                        <div className="flex gap-3 mt-3">
                                            <div className="flex-1">
                                                <label className="text-[10px] text-slate-400 mb-1 block">From</label>
                                                <input type="date" value={customFrom} onChange={e => setCustomFrom(e.target.value)} className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400/40" />
                                            </div>
                                            <div className="flex-1">
                                                <label className="text-[10px] text-slate-400 mb-1 block">To</label>
                                                <input type="date" value={customTo} onChange={e => setCustomTo(e.target.value)} className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400/40" />
                                            </div>
                                        </div>
                                    )}
                                </div>
                                {/* Channels */}
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2 block flex items-center gap-1"><ArrowLeftRight size={11} /> Payment Channels</label>
                                    <div className="flex flex-wrap gap-2">
                                        {CHANNELS.map(c => (
                                            <button key={c} onClick={() => toggleArr(channels, c, setChannels)}
                                                className={cn('px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all', channels.includes(c) ? 'text-white border-transparent' : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}
                                                style={channels.includes(c) ? { background: 'linear-gradient(135deg,#0f172a,#1e3a5f)' } : {}}>
                                                {c}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                {/* Statuses */}
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2 block">Transaction Status</label>
                                    <div className="flex flex-wrap gap-2">
                                        {STATUSES.map(s => {
                                            const cls: Record<string, string> = { Success: '#059669', Failed: '#ef4444', Pending: '#f59e0b', Reversed: '#6366f1', Flagged: '#dc2626', All: '#0f172a' };
                                            return (
                                                <button key={s} onClick={() => toggleArr(statuses, s, setStatuses)}
                                                    className={cn('px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all', statuses.includes(s) ? 'text-white border-transparent' : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}
                                                    style={statuses.includes(s) ? { background: cls[s] } : {}}>
                                                    {s}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                                {/* Amount range */}
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Min Amount (₹)</label>
                                        <input value={minAmount} onChange={e => setMinAmount(e.target.value)} placeholder="e.g. 100000" className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Max Amount (₹)</label>
                                        <input value={maxAmount} onChange={e => setMaxAmount(e.target.value)} placeholder="e.g. 10000000" className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40" />
                                    </div>
                                </div>
                                {/* Toggles */}
                                <div className="space-y-2">
                                    {[
                                        { l: 'Include AML / Flagged Details', sub: 'Append AML rule violations and STR status to each row', v: includeAml, set: setIncludeAml },
                                        { l: 'Include Charts & Graphs', sub: 'Embed hourly volume, channel mix, and status pie in report', v: includeCharts, set: setIncludeCharts },
                                        { l: 'Include Raw Transaction Payload (JSON)', sub: 'Append CBS raw JSON for each transaction — large file', v: includeRaw, set: setIncludeRaw },
                                    ].map(opt => (
                                        <div key={opt.l} className="flex items-start justify-between gap-3 p-3 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50">
                                            <div>
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{opt.l}</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5">{opt.sub}</p>
                                            </div>
                                            <button onClick={() => opt.set(!opt.v)} className={cn('w-10 h-5 rounded-full transition-all flex-shrink-0 relative', opt.v ? 'bg-blue-500' : 'bg-slate-200 dark:bg-neutral-700')}>
                                                <div className={cn('absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all', opt.v ? 'left-5' : 'left-0.5')} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* STEP 2 — Output Format */}
                        {step === 2 && (
                            <div className="space-y-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Output Format & Options</p>
                                <p className="text-xs text-slate-400 mb-5">Choose the file format and security options</p>
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-3 block">File Format</label>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                        {((selType?.formats ?? ['PDF', 'Excel', 'CSV', 'JSON']) as RptFormat[]).map(f => {
                                            const icons: Record<RptFormat, string> = { PDF: '📄', Excel: '📊', CSV: '📑', JSON: '🔧' };
                                            const descs: Record<RptFormat, string> = { PDF: 'Formatted · Printable', Excel: 'Filterable · Analytics', CSV: 'Raw data · System import', JSON: 'API · Developer use' };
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
                                        { l: 'Password Encryption (AES-256)', sub: 'Encrypt the output file with AES-256 — mandatory for regulatory submissions', v: encrypt, set: setEncrypt },
                                        { l: 'Watermark Report', sub: 'Add "CONFIDENTIAL — INTERNAL USE ONLY" watermark on all pages', v: watermark, set: setWatermark },
                                        { l: 'Compress Output (ZIP)', sub: 'Bundle report + supporting data into a single ZIP archive', v: compress, set: setCompress },
                                    ].map(opt => (
                                        <div key={opt.l} className="flex items-start justify-between gap-3 p-3 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50">
                                            <div>
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{opt.l}</p>
                                                <p className="text-[10px] text-slate-400 mt-0.5">{opt.sub}</p>
                                            </div>
                                            <button onClick={() => opt.set(!opt.v)} className={cn('w-10 h-5 rounded-full transition-all flex-shrink-0 relative', opt.v ? 'bg-blue-500' : 'bg-slate-200 dark:bg-neutral-700')}>
                                                <div className={cn('absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all', opt.v ? 'left-5' : 'left-0.5')} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* STEP 3 — Delivery */}
                        {step === 3 && (
                            <div className="space-y-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Delivery & Recipients</p>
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
                                                style={priority === p ? { background: p === 'Urgent' ? '#dc2626' : 'linear-gradient(135deg,#0f172a,#1e3a5f)' } : {}}>
                                                {p === 'Urgent' ? '🚨' : '📋'} {p}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Additional Notes</label>
                                    <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} placeholder="Instructions for recipients or context..."
                                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 resize-none" />
                                </div>
                            </div>
                        )}

                        {/* STEP 4 — Review */}
                        {step === 4 && (
                            <div className="space-y-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Review & Generate</p>
                                <p className="text-xs text-slate-400 mb-5">Confirm all settings before generating the report</p>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {[
                                        { l: 'Report Type', v: `${selType?.icon} ${rptType}` },
                                        { l: 'Period', v: period + (period === 'Custom Range' ? ` (${customFrom} → ${customTo})` : '') },
                                        { l: 'Channels', v: channels.join(', ') },
                                        { l: 'Status Filter', v: statuses.join(', ') },
                                        { l: 'Min / Max Amount', v: minAmount || maxAmount ? `₹${minAmount || '0'} → ₹${maxAmount || 'No limit'}` : 'All amounts' },
                                        { l: 'Include AML Detail', v: includeAml ? '✅ Yes' : 'No' },
                                        { l: 'Include Charts', v: includeCharts ? '✅ Yes' : 'No' },
                                        { l: 'File Format', v: format },
                                        { l: 'Encryption', v: encrypt ? '🔐 AES-256' : 'None' },
                                        { l: 'Watermark', v: watermark ? '✅ Yes' : 'No' },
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
                                        This is a <strong>regulatory report</strong> — once generated it will be logged in the audit trail and may trigger filing obligations under PMLA 2002 / RBI frameworks.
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
                    <button onClick={() => setStep(s => s + 1)} disabled={!canNext()}
                        className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl text-white shadow-md disabled:opacity-40"
                        style={{ background: 'linear-gradient(135deg,#0f172a,#1e3a5f)' }}>
                        Next <ChevronRight size={14} />
                    </button>
                ) : (
                    <button onClick={handleGenerate}
                        className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#059669,#0d9488)' }}>
                        <BarChart2 size={14} /> Generate Report
                    </button>
                )}
            </motion.div>
        </div>
    );
}
