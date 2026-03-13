import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, ChevronRight, Shield, FileText, CheckCircle2,
    Calendar, Download, Send, Lock, Filter, Building2, Bell
} from 'lucide-react';

interface Props { onClose: () => void; }

const STEPS = ['Report Type', 'Scope & Filters', 'Format & Security', 'Delivery', 'Review & Generate'];
const inputCls = 'w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40';
const fd = (d = 0) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.32, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const REPORT_TYPES = [
    { id: 'full-compliance', label: 'Full Compliance Report', desc: 'All regulatory filings — status, penalties, compliance score', reg: 'All Regulators', icon: <Shield size={18} />, color: '#1d4ed8' },
    { id: 'rbi-returns', label: 'RBI Returns Summary', desc: 'BSR, SLR/CRR, CRAR, KYC, PSL, NPA returns', reg: 'RBI', icon: <Building2 size={18} />, color: '#059669' },
    { id: 'fiu-aml', label: 'FIU-IND AML Report', desc: 'CTR, STR, CBWTR filings and AML compliance status', reg: 'FIU-IND', icon: <Shield size={18} />, color: '#7c3aed' },
    { id: 'penalty-summary', label: 'Penalty & Breach Report', desc: 'Overdue filings, accrued penalties, breach history', reg: 'All', icon: <FileText size={18} />, color: '#ef4444' },
    { id: 'audit-trail', label: 'Audit Trail Report', desc: 'Complete submission history, officer logs, SRNs', reg: 'All', icon: <FileText size={18} />, color: '#f59e0b' },
    { id: 'deadline-tracker', label: 'Upcoming Deadline Report', desc: 'Next 30/60/90-day regulatory filing calendar', reg: 'All', icon: <Calendar size={18} />, color: '#0ea5e9' },
];

export default function GenerateRegulatoryReport({ onClose }: Props) {
    const [step, setStep] = useState(0);
    const [generating, setGenerating] = useState(false);
    const [generated, setGenerated] = useState(false);

    // Step 1
    const [reportType, setReportType] = useState('full-compliance');
    // Step 2
    const [regFilter, setRegFilter] = useState('All Regulators');
    const [period, setPeriod] = useState('Monthly');
    const [fromDate, setFromDate] = useState('2025-01-01');
    const [toDate, setToDate] = useState('2025-03-06');
    const [statusFilter, setStatusFilter] = useState<string[]>(['Submitted', 'Pending', 'Overdue', 'Under Review', 'Rejected']);
    const [includePenalty, setIncludePenalty] = useState(true);
    // Step 3
    const [format, setFormat] = useState<'PDF' | 'Excel' | 'CSV' | 'JSON'>('PDF');
    const [encrypt, setEncrypt] = useState(false);
    const [watermark, setWatermark] = useState(true);
    const [includeCharts, setIncludeCharts] = useState(true);
    const [confidential, setConfidential] = useState(true);
    // Step 4
    const [deliveryMethod, setDeliveryMethod] = useState<'download' | 'email' | 'portal'>('download');
    const [emailTo, setEmailTo] = useState('cco@bankname.com');
    const [scheduledTime, setScheduledTime] = useState('');
    const [notifySlack, setNotifySlack] = useState(false);

    const selected = REPORT_TYPES.find(r => r.id === reportType)!;

    const toggleStatus = (s: string) =>
        setStatusFilter(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

    const handleGenerate = () => {
        setGenerating(true);
        setTimeout(() => { setGenerating(false); setGenerated(true); }, 2200);
    };

    if (generated) return (
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
            className="min-h-[60vh] flex flex-col items-center justify-center gap-6 text-center p-8">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.1 }}
                className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                <CheckCircle2 size={36} className="text-emerald-600" />
            </motion.div>
            <div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white mb-2">Report Generated!</h2>
                <p className="text-sm text-slate-500 max-w-sm mx-auto">
                    <strong>{selected.label}</strong> has been generated for {period} period ({fromDate} – {toDate}) in {format} format.
                </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
                <button className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl text-white shadow-md" style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                    <Download size={15} /> Download {format}
                </button>
                <button onClick={onClose}
                    className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">
                    <ArrowLeft size={15} /> Back to Registry
                </button>
            </div>
            <div className="bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800 rounded-2xl p-4 text-xs text-slate-500 space-y-1 max-w-sm w-full">
                <p><span className="font-semibold text-slate-700 dark:text-slate-300">Reference:</span> RPT-REG-{Date.now().toString().slice(-8)}</p>
                <p><span className="font-semibold text-slate-700 dark:text-slate-300">Generated:</span> 06 Mar 2025, 08:49 IST</p>
                <p><span className="font-semibold text-slate-700 dark:text-slate-300">Format:</span> {format} {encrypt ? '(AES-256 Encrypted)' : ''}</p>
                <p><span className="font-semibold text-slate-700 dark:text-slate-300">Delivery:</span> {deliveryMethod === 'download' ? 'Direct Download' : deliveryMethod === 'email' ? `Email → ${emailTo}` : 'Regulator Portal Upload'}</p>
            </div>
        </motion.div>
    );

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <button onClick={onClose} className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-300 shadow-sm transition-all">
                        <ArrowLeft size={16} />
                    </button>
                    <div>
                        <div className="flex items-center gap-2 text-xs text-slate-400 mb-0.5">
                            <span className="hover:text-blue-600 cursor-pointer" onClick={onClose}>Regulatory Reports</span>
                            <ChevronRight size={11} /><span className="font-semibold text-slate-700 dark:text-slate-300">Generate Report</span>
                        </div>
                        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md" style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}><Shield size={13} /></div>
                            Generate Regulatory Report
                        </h1>
                    </div>
                </div>
            </motion.div>

            {/* Stepper */}
            <motion.div {...fd(0.06)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex items-center gap-0">
                    {STEPS.map((s, i) => (
                        <React.Fragment key={s}>
                            <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                                <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black transition-all',
                                    i < step ? 'bg-emerald-500 text-white' : i === step ? 'text-white shadow-md' : 'bg-slate-100 dark:bg-neutral-800 text-slate-400')}
                                    style={i === step ? { background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' } : {}}>
                                    {i < step ? <CheckCircle2 size={14} /> : i + 1}
                                </div>
                                <span className={cn('text-[9px] font-semibold whitespace-nowrap hidden sm:block', i === step ? 'text-blue-600' : i < step ? 'text-emerald-600' : 'text-slate-400')}>{s}</span>
                            </div>
                            {i < STEPS.length - 1 && <div className={cn('h-0.5 flex-1 mx-1 transition-all', i < step ? 'bg-emerald-400' : 'bg-slate-100 dark:bg-neutral-800')} />}
                        </React.Fragment>
                    ))}
                </div>
            </motion.div>

            {/* Step Content */}
            <AnimatePresence mode="wait">
                {/* STEP 0 — Report Type */}
                {step === 0 && (
                    <motion.div key="s0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Select Report Type</p>
                        <p className="text-xs text-slate-400 mb-5">Choose the regulatory report to generate</p>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {REPORT_TYPES.map(r => (
                                <button key={r.id} onClick={() => setReportType(r.id)}
                                    className={cn('flex flex-col items-start gap-3 p-4 rounded-2xl border-2 text-left hover:shadow-md transition-all',
                                        reportType === r.id ? 'border-blue-400 bg-blue-50/60 dark:bg-blue-900/10' : 'border-slate-100 dark:border-neutral-800 hover:border-slate-200')}>
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm" style={{ background: r.color }}>{r.icon}</div>
                                    <div>
                                        <p className="text-xs font-black text-slate-800 dark:text-white">{r.label}</p>
                                        <p className="text-[10px] text-slate-500 mt-0.5">{r.desc}</p>
                                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-500 mt-1.5 inline-block">{r.reg}</span>
                                    </div>
                                    {reportType === r.id && <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center ml-auto"><CheckCircle2 size={10} className="text-white" /></div>}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* STEP 1 — Scope & Filters */}
                {step === 1 && (
                    <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Scope &amp; Filters</p>
                        <p className="text-xs text-slate-400 mb-5">Define the scope and filters for your report</p>
                        <div className="space-y-5">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Regulator</label>
                                    <select className={inputCls} value={regFilter} onChange={e => setRegFilter(e.target.value)}>
                                        {['All Regulators', 'RBI', 'SEBI', 'FIU-IND', 'FEMA', 'MCA', 'IRDAI'].map(o => <option key={o}>{o}</option>)}
                                    </select></div>
                                <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Period</label>
                                    <select className={inputCls} value={period} onChange={e => setPeriod(e.target.value)}>
                                        {['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annual', 'Custom'].map(o => <option key={o}>{o}</option>)}
                                    </select></div>
                                <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">From Date</label>
                                    <input type="date" className={inputCls} value={fromDate} onChange={e => setFromDate(e.target.value)} /></div>
                                <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">To Date</label>
                                    <input type="date" className={inputCls} value={toDate} onChange={e => setToDate(e.target.value)} /></div>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2 block">Include Filing Status</label>
                                <div className="flex flex-wrap gap-2">
                                    {['Submitted', 'Pending', 'Overdue', 'Under Review', 'Rejected'].map(s => (
                                        <button key={s} type="button" onClick={() => toggleStatus(s)}
                                            className={cn('px-3 py-1.5 text-[11px] font-bold rounded-xl border transition-all',
                                                statusFilter.includes(s) ? 'bg-blue-50 border-blue-300 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400' : 'border-slate-200 dark:border-neutral-700 text-slate-400 hover:border-slate-300')}>
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <label className="flex items-center gap-3 cursor-pointer">
                                <div className={cn('w-10 h-5 rounded-full transition-all flex items-center', includePenalty ? 'bg-blue-500' : 'bg-slate-200 dark:bg-neutral-700')}
                                    onClick={() => setIncludePenalty(v => !v)}>
                                    <div className={cn('w-4 h-4 rounded-full bg-white shadow-sm transition-transform mx-0.5', includePenalty ? 'translate-x-5' : 'translate-x-0')} />
                                </div>
                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Include penalty &amp; breach breakdown</span>
                            </label>
                        </div>
                    </motion.div>
                )}

                {/* STEP 2 — Format & Security */}
                {step === 2 && (
                    <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Format &amp; Security</p>
                        <p className="text-xs text-slate-400 mb-5">Choose output format and security settings</p>
                        <div className="space-y-5">
                            <div>
                                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2 block">Output Format</label>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {(['PDF', 'Excel', 'CSV', 'JSON'] as const).map(f => (
                                        <button key={f} onClick={() => setFormat(f)}
                                            className={cn('flex flex-col items-center gap-2 p-4 rounded-xl border-2 text-xs font-bold transition-all',
                                                format === f ? 'border-blue-400 bg-blue-50 text-blue-700 dark:bg-blue-900/10 dark:text-blue-400' : 'border-slate-100 dark:border-neutral-800 text-slate-500 hover:border-slate-200')}>
                                            <Download size={18} />
                                            {f}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-3">
                                {[
                                    { l: 'AES-256 Encryption', sub: 'Password-protect the report file', v: encrypt, set: setEncrypt },
                                    { l: 'Watermark — Confidential', sub: 'Add watermark to all pages', v: watermark, set: setWatermark },
                                    { l: 'Include Charts & Graphs', sub: 'Embed visual analytics in report', v: includeCharts, set: setIncludeCharts },
                                    { l: 'Mark as Confidential', sub: 'Add confidential header/footer', v: confidential, set: setConfidential },
                                ].map(opt => (
                                    <label key={opt.l} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800 cursor-pointer">
                                        <div>
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{opt.l}</p>
                                            <p className="text-[10px] text-slate-400">{opt.sub}</p>
                                        </div>
                                        <div className={cn('w-10 h-5 rounded-full transition-all flex items-center', opt.v ? 'bg-blue-500' : 'bg-slate-200 dark:bg-neutral-700')}
                                            onClick={() => opt.set((v: boolean) => !v)}>
                                            <div className={cn('w-4 h-4 rounded-full bg-white shadow-sm transition-transform mx-0.5', opt.v ? 'translate-x-5' : 'translate-x-0')} />
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* STEP 3 — Delivery */}
                {step === 3 && (
                    <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Delivery Options</p>
                        <p className="text-xs text-slate-400 mb-5">Choose how to deliver or access the report</p>
                        <div className="space-y-4">
                            <div className="grid sm:grid-cols-3 gap-3">
                                {[
                                    { key: 'download' as const, l: 'Direct Download', icon: <Download size={16} />, sub: 'Download immediately to your device' },
                                    { key: 'email' as const, l: 'Email Report', icon: <Send size={16} />, sub: 'Send to compliance officer email' },
                                    { key: 'portal' as const, l: 'Upload to Portal', icon: <Shield size={16} />, sub: 'Submit directly to regulator portal' },
                                ].map(d => (
                                    <button key={d.key} onClick={() => setDeliveryMethod(d.key)}
                                        className={cn('flex flex-col items-start gap-3 p-4 rounded-2xl border-2 text-left hover:shadow-md transition-all',
                                            deliveryMethod === d.key ? 'border-blue-400 bg-blue-50/60 dark:bg-blue-900/10' : 'border-slate-100 dark:border-neutral-800 hover:border-slate-200')}>
                                        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', deliveryMethod === d.key ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 dark:bg-neutral-800 text-slate-400')}>{d.icon}</div>
                                        <div>
                                            <p className="text-xs font-black text-slate-800 dark:text-white">{d.l}</p>
                                            <p className="text-[10px] text-slate-500 mt-0.5">{d.sub}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                            {deliveryMethod === 'email' && (
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Email Recipients</label>
                                        <input className={inputCls} value={emailTo} onChange={e => setEmailTo(e.target.value)} placeholder="email@bank.com, email2@bank.com" /></div>
                                    <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Schedule Time (Optional)</label>
                                        <input type="datetime-local" className={inputCls} value={scheduledTime} onChange={e => setScheduledTime(e.target.value)} /></div>
                                </div>
                            )}
                            <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                <div className={cn('w-10 h-5 rounded-full transition-all flex items-center', notifySlack ? 'bg-blue-500' : 'bg-slate-200 dark:bg-neutral-700')}
                                    onClick={() => setNotifySlack(v => !v)}>
                                    <div className={cn('w-4 h-4 rounded-full bg-white shadow-sm transition-transform mx-0.5', notifySlack ? 'translate-x-5' : 'translate-x-0')} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Notify Compliance Team (Slack / Teams)</p>
                                    <p className="text-[10px] text-slate-400">Send notification when report is ready</p>
                                </div>
                            </label>
                        </div>
                    </motion.div>
                )}

                {/* STEP 4 — Review */}
                {step === 4 && (
                    <motion.div key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Review &amp; Generate</p>
                        <p className="text-xs text-slate-400 mb-5">Confirm all settings before generating</p>
                        <div className="space-y-3">
                            {[
                                { label: 'Report Type', value: selected.label, icon: <FileText size={13} /> },
                                { label: 'Regulator Scope', value: regFilter, icon: <Shield size={13} /> },
                                { label: 'Period', value: `${period} — ${fromDate} to ${toDate}`, icon: <Calendar size={13} /> },
                                { label: 'Status Filters', value: statusFilter.join(', ') || 'None selected', icon: <Filter size={13} /> },
                                { label: 'Output Format', value: format + (encrypt ? ' (AES-256 Encrypted)' : ''), icon: <Download size={13} /> },
                                { label: 'Security', value: [watermark && 'Watermarked', confidential && 'Confidential', encrypt && 'Encrypted'].filter(Boolean).join(', ') || 'None', icon: <Lock size={13} /> },
                                { label: 'Delivery', value: deliveryMethod === 'download' ? 'Direct Download' : deliveryMethod === 'email' ? `Email → ${emailTo}` : 'Regulator Portal Upload', icon: <Send size={13} /> },
                                { label: 'Notifications', value: notifySlack ? 'Slack / Teams notification enabled' : 'No notifications', icon: <Bell size={13} /> },
                            ].map(r => (
                                <div key={r.label} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <span className="text-blue-500 flex-shrink-0 mt-0.5">{r.icon}</span>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-[10px] text-slate-400 uppercase tracking-wide">{r.label}</p>
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 break-words">{r.value}</p>
                                    </div>
                                    <CheckCircle2 size={13} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                                </div>
                            ))}
                        </div>
                        {generating && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 flex flex-col items-center gap-3 py-6">
                                <div className="w-10 h-10 rounded-full border-4 border-slate-100 dark:border-neutral-800 border-t-blue-600 animate-spin" />
                                <p className="text-xs font-semibold text-slate-500">Generating report…</p>
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Navigation */}
            <motion.div {...fd(0.14)} className="flex items-center justify-between gap-3">
                <button onClick={() => step === 0 ? onClose() : setStep(s => s - 1)}
                    className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                    <ArrowLeft size={13} /> {step === 0 ? 'Cancel' : 'Back'}
                </button>
                <div className="flex gap-1.5">
                    {STEPS.map((_, i) => (
                        <div key={i} className={cn('h-1.5 rounded-full transition-all', i === step ? 'w-6 bg-blue-500' : i < step ? 'w-3 bg-emerald-400' : 'w-3 bg-slate-200 dark:bg-neutral-800')} />
                    ))}
                </div>
                {step < 4
                    ? <button onClick={() => setStep(s => s + 1)}
                        className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl text-white shadow-md hover:shadow-lg transition-all"
                        style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                        Continue <ChevronRight size={13} />
                    </button>
                    : <button onClick={handleGenerate} disabled={generating}
                        className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl text-white shadow-md hover:shadow-lg transition-all disabled:opacity-60"
                        style={{ background: 'linear-gradient(135deg,#059669,#0d9488)' }}>
                        <Download size={13} /> {generating ? 'Generating…' : 'Generate Report'}
                    </button>}
            </motion.div>
        </div>
    );
}
