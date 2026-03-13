import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, ChevronRight, Download, Shield, CheckCircle2, AlertTriangle,
    Clock, XCircle, Activity, Info, Flag, Send, RotateCcw
} from 'lucide-react';

export interface RegulatoryFiling {
    id: string; ref: string; name: string; regulator: string;
    frequency: string; status: string; dueDate: string;
    submittedDate: string; officer: string; penalty: number; remarks: string;
}

interface Props { filing: RegulatoryFiling; onBack: () => void; }
type TabKey = 'overview' | 'timeline' | 'compliance' | 'actions';

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });
const REG_COLOR: Record<string, string> = { RBI: '#1d4ed8', SEBI: '#f59e0b', 'FIU-IND': '#059669', MCA: '#7c3aed', IRDAI: '#0ea5e9', FEMA: '#ef4444' };
const ST_CFG: Record<string, { badge: string; icon: React.ReactNode }> = {
    Submitted: { badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: <CheckCircle2 size={12} /> },
    Pending: { badge: 'bg-amber-50 text-amber-700 border-amber-200', icon: <Clock size={12} /> },
    Overdue: { badge: 'bg-rose-50 text-rose-700 border-rose-200', icon: <AlertTriangle size={12} /> },
    'Under Review': { badge: 'bg-blue-50 text-blue-700 border-blue-200', icon: <Activity size={12} /> },
    Rejected: { badge: 'bg-orange-50 text-orange-700 border-orange-200', icon: <XCircle size={12} /> },
};
const inputCls = 'w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40';

export default function RegulatoryFilingDetailView({ filing, onBack }: Props) {
    const [tab, setTab] = useState<TabKey>('overview');
    const [action, setAction] = useState<'submit' | 'resubmit' | 'escalate' | null>(null);
    const [done, setDone] = useState(false);
    const [escalateTo, setEscalateTo] = useState('Chief Compliance Officer');

    const color = REG_COLOR[filing.regulator] ?? '#1d4ed8';
    const st = ST_CFG[filing.status] ?? ST_CFG['Pending'];

    const TABS: { key: TabKey; label: string }[] = [
        { key: 'overview', label: 'Overview' },
        { key: 'timeline', label: 'Submission History' },
        { key: 'compliance', label: 'Compliance Notes' },
        { key: 'actions', label: 'Actions' },
    ];

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <button onClick={onBack} className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-300 shadow-sm transition-all">
                        <ArrowLeft size={16} />
                    </button>
                    <div>
                        <div className="flex items-center gap-2 text-xs text-slate-400 mb-0.5">
                            <span className="hover:text-blue-600 cursor-pointer" onClick={onBack}>Regulatory Reports</span>
                            <ChevronRight size={11} /><span className="font-semibold text-slate-700 dark:text-slate-300">Filing Detail</span>
                        </div>
                        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md" style={{ background: color }}><Shield size={13} /></div>
                            {filing.ref}
                        </h1>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded-full border flex items-center gap-1', st.badge)}>{st.icon} {filing.status}</span>
                    <span className="text-[10px] font-black px-2.5 py-1 rounded-full text-white" style={{ background: color }}>{filing.regulator}</span>
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 shadow-sm transition-all">
                        <Download size={13} /> Export
                    </button>
                </div>
            </motion.div>

            {/* Hero */}
            <motion.div {...fd(0.05)} className="relative rounded-2xl overflow-hidden shadow-xl p-6"
                style={{ background: `linear-gradient(135deg, ${color}, ${color}bb)`, minHeight: 130 }}>
                <div className="grid sm:grid-cols-3 gap-4 relative z-10">
                    <div className="sm:col-span-2">
                        <p className="text-white/70 text-xs mb-1">{filing.regulator} · {filing.frequency} Return</p>
                        <p className="text-white font-black text-xl mb-2 leading-tight">{filing.name}</p>
                        <p className="text-white/70 text-xs">Officer: <span className="font-semibold text-white">{filing.officer}</span> · Due: <span className="font-semibold text-white">{filing.dueDate}</span></p>
                    </div>
                    <div className="text-right">
                        <p className="text-white/70 text-xs">Reference</p>
                        <p className="text-white font-black text-lg">{filing.ref}</p>
                        {filing.penalty > 0 && <p className="text-rose-200 text-xs font-bold mt-1">⚠ ₹{(filing.penalty / 1000).toFixed(0)}K Penalty</p>}
                    </div>
                </div>
            </motion.div>

            {/* KPI Strip */}
            <motion.div {...fd(0.08)} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Regulator', v: filing.regulator, style: { color } },
                    { l: 'Frequency', v: filing.frequency, style: {} },
                    { l: 'Due Date', v: filing.dueDate, style: filing.status === 'Overdue' ? { color: '#e11d48' } : {} },
                    { l: 'Submitted', v: filing.submittedDate !== '—' ? filing.submittedDate : 'Not yet', style: filing.submittedDate !== '—' ? { color: '#059669' } : { color: '#94a3b8' } },
                ].map(k => (
                    <div key={k.l} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <p className="text-[10px] text-slate-400 mb-0.5 uppercase tracking-wide">{k.l}</p>
                        <p className="text-sm font-black text-slate-800 dark:text-white" style={k.style}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* Tabs */}
            <motion.div {...fd(0.1)} className="flex gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-2xl w-fit overflow-x-auto">
                {TABS.map(t => (
                    <button key={t.key} onClick={() => { setTab(t.key); setAction(null); setDone(false); }}
                        className={cn('px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all',
                            tab === t.key ? 'bg-white dark:bg-neutral-900 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
                        {t.label}
                    </button>
                ))}
            </motion.div>

            {/* OVERVIEW */}
            {tab === 'overview' && (
                <motion.div {...fd(0.12)} className="space-y-5">
                    {filing.status === 'Overdue' && (
                        <div className="flex items-start gap-3 p-4 rounded-2xl border border-rose-200 bg-rose-50 dark:bg-rose-900/10">
                            <AlertTriangle size={16} className="text-rose-600 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="text-sm font-bold text-rose-700">Overdue — Immediate Action Required</p>
                                <p className="text-xs text-rose-600 mt-0.5">Due {filing.dueDate}. ₹{(filing.penalty / 1000).toFixed(0)}K penalty accrued. Please remediate immediately.</p>
                            </div>
                        </div>
                    )}
                    {filing.status === 'Rejected' && (
                        <div className="flex items-start gap-3 p-4 rounded-2xl border border-orange-200 bg-orange-50 dark:bg-orange-900/10">
                            <XCircle size={16} className="text-orange-600 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="text-sm font-bold text-orange-700">Filing Rejected — Resubmission Required</p>
                                <p className="text-xs text-orange-600 mt-0.5">{filing.remarks}</p>
                            </div>
                        </div>
                    )}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Filing Information</p>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {[
                                { l: 'Reference', v: filing.ref }, { l: 'Filing Name', v: filing.name },
                                { l: 'Regulator', v: filing.regulator }, { l: 'Frequency', v: filing.frequency },
                                { l: 'Status', v: filing.status }, { l: 'Officer', v: filing.officer },
                                { l: 'Due Date', v: filing.dueDate }, { l: 'Submitted', v: filing.submittedDate !== '—' ? filing.submittedDate : 'Pending' },
                                { l: 'Penalty', v: filing.penalty > 0 ? `₹${(filing.penalty / 1000).toFixed(0)}K` : 'None' },
                            ].map(r => (
                                <div key={r.l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-0.5">{r.l}</p>
                                    <p className="text-xs font-bold text-slate-800 dark:text-white">{r.v}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-3 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                            <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-1">Remarks</p>
                            <p className="text-xs text-slate-700 dark:text-slate-300">{filing.remarks}</p>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* TIMELINE */}
            {tab === 'timeline' && (
                <motion.div {...fd(0.1)} className="space-y-5">
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-6">Submission Timeline</p>
                        <div className="space-y-0">
                            {[
                                { date: filing.submittedDate !== '—' ? filing.submittedDate : filing.dueDate, event: filing.status === 'Submitted' ? 'Filing submitted successfully to ' + filing.regulator : 'Filing status: ' + filing.status, by: filing.officer, type: filing.status === 'Submitted' ? 'ok' : 'warn' },
                                { date: filing.dueDate, event: 'Filing due date — ' + filing.frequency + ' return', by: 'System', type: 'info' },
                                { date: '01 Feb 2025', event: 'Data compilation initiated from CBS', by: filing.officer, type: 'info' },
                                { date: '28 Jan 2025', event: 'Regulatory calendar reminder dispatched', by: 'Compliance Bot', type: 'info' },
                            ].map((h, i, arr) => (
                                <div key={i} className="relative flex gap-4 pb-8 last:pb-0">
                                    <div className="flex flex-col items-center flex-shrink-0">
                                        <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-sm', h.type === 'ok' ? 'bg-emerald-500' : h.type === 'warn' ? 'bg-rose-500' : 'bg-blue-400')}>
                                            {h.type === 'ok' ? <CheckCircle2 size={13} /> : h.type === 'warn' ? <AlertTriangle size={13} /> : <Info size={13} />}
                                        </div>
                                        {i < arr.length - 1 && <div className="w-0.5 flex-1 mt-1 bg-slate-100 dark:bg-neutral-800" />}
                                    </div>
                                    <div className="flex-1 pt-1 min-w-0">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{h.event}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-[10px] font-mono bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 px-2 py-0.5 rounded text-slate-500">{h.date}</span>
                                            <span className="text-[10px] text-slate-400">— {h.by}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Prior Period Submissions</p>
                        <div className="space-y-2">
                            {['Jan 2025', 'Dec 2024', 'Nov 2024', 'Oct 2024'].map((period, i) => (
                                <div key={period} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[10px] font-bold font-mono bg-white dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700 px-2 py-0.5 rounded text-slate-500">{period}</span>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Submitted on time</p>
                                            <p className="text-[10px] text-slate-400">By {filing.officer}</p>
                                        </div>
                                    </div>
                                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">✓ On Time</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}

            {/* COMPLIANCE */}
            {tab === 'compliance' && (
                <motion.div {...fd(0.1)}>
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Compliance Checklist</p>
                        <div className="space-y-3">
                            {[
                                { l: 'Regulatory Mandate', v: `${filing.regulator} mandatory ${filing.frequency.toLowerCase()} return — RBI Act 1934`, t: 'ok' },
                                { l: 'Data Source Verified', v: 'Core banking system — auto-extracted, reconciled', t: 'ok' },
                                { l: 'Internal Audit Sign-off', v: filing.status === 'Submitted' ? 'Signed — IAT/2025/0192' : 'Pending IA signature', t: filing.status === 'Submitted' ? 'ok' : 'warn' },
                                { l: 'Authorised Signatory', v: `${filing.officer} — designated compliance officer`, t: 'ok' },
                                { l: 'Portal Security', v: 'Filed via regulator portal — 256-bit TLS + digital signature', t: 'ok' },
                                { l: 'Acknowledgement Receipt', v: filing.status === 'Submitted' ? `ACK received — SRN available` : 'Pending — no ACK yet', t: filing.status === 'Submitted' ? 'ok' : 'info' },
                                { l: 'Penalty Status', v: filing.penalty > 0 ? `₹${(filing.penalty / 1000).toFixed(0)}K — under legal remediation` : 'No penalty applicable', t: filing.penalty > 0 ? 'crit' : 'ok' },
                            ].map((c, i) => (
                                <div key={i} className={cn('flex items-start gap-3 p-3 rounded-xl border',
                                    c.t === 'crit' ? 'bg-rose-50 border-rose-200' : c.t === 'warn' ? 'bg-amber-50 border-amber-100' : c.t === 'ok' ? 'bg-emerald-50 border-emerald-100' : 'bg-sky-50 border-sky-100')}>
                                    {c.t === 'crit' ? <AlertTriangle size={13} className="text-rose-600 flex-shrink-0 mt-0.5" />
                                        : c.t === 'warn' ? <AlertTriangle size={13} className="text-amber-600 flex-shrink-0 mt-0.5" />
                                            : c.t === 'ok' ? <CheckCircle2 size={13} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                                                : <Info size={13} className="text-sky-600 flex-shrink-0 mt-0.5" />}
                                    <div>
                                        <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300">{c.l}</p>
                                        <p className="text-[10px] text-slate-500 mt-0.5">{c.v}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ACTIONS */}
            {tab === 'actions' && (
                <motion.div {...fd(0.1)} className="space-y-5">
                    <div className="grid sm:grid-cols-3 gap-4">
                        {[
                            { key: 'submit' as const, label: 'Submit / Mark Filed', icon: <Send size={16} />, c: 'blue', desc: 'Mark filing as submitted and log submission details.' },
                            { key: 'resubmit' as const, label: 'Resubmit Filing', icon: <RotateCcw size={16} />, c: 'amber', desc: 'Resubmit after correcting a rejection or data error.' },
                            { key: 'escalate' as const, label: 'Escalate to Management', icon: <Flag size={16} />, c: 'rose', desc: 'Flag to CCO or MD for urgent compliance attention.' },
                        ].map(a => (
                            <button key={a.key} onClick={() => { setAction(a.key); setDone(false); }}
                                className={cn('flex flex-col items-start gap-2 p-4 rounded-2xl border-2 text-left hover:shadow-md transition-all',
                                    action === a.key ? `border-${a.c}-400 bg-${a.c}-50 dark:bg-${a.c}-900/10` : 'border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 hover:border-slate-200')}>
                                <div className={`w-10 h-10 rounded-xl bg-${a.c}-50 dark:bg-${a.c}-900/20 flex items-center justify-center`}>
                                    <span className={`text-${a.c}-600`}>{a.icon}</span>
                                </div>
                                <p className="text-sm font-bold text-slate-800 dark:text-white">{a.label}</p>
                                <p className="text-xs text-slate-500">{a.desc}</p>
                            </button>
                        ))}
                    </div>
                    <AnimatePresence mode="wait">
                        {action && !done && (
                            <motion.div key={action} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                                {action === 'submit' && (
                                    <form onSubmit={e => { e.preventDefault(); setDone(true); }} className="space-y-4">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center"><Send size={16} className="text-blue-600" /></div>
                                            <div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Submit Filing</h3><p className="text-xs text-slate-400">{filing.ref} · {filing.regulator}</p></div>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Submission Date</label><input type="date" required className={inputCls} defaultValue="2025-03-06" /></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Portal Used</label>
                                                <select className={inputCls}>{['RBI ORFS Portal', 'FIU-IND FINNET 2.0', 'SEBI SCORES', 'MCA21 Portal', 'Email to Regulator'].map(o => <option key={o}>{o}</option>)}</select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Acknowledgement / SRN</label><input className={inputCls} placeholder="e.g. SRN-2025-0319-XXXX" /></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Submitted By</label><input className={inputCls} defaultValue={filing.officer} /></div>
                                        </div>
                                        <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Notes</label><textarea rows={2} className={inputCls + ' resize-none'} placeholder="Additional submission notes..." /></div>
                                        <div className="flex justify-end gap-3">
                                            <button type="button" onClick={() => setAction(null)} className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                                            <button type="submit" className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all"><Send size={13} />Submit</button>
                                        </div>
                                    </form>
                                )}
                                {action === 'resubmit' && (
                                    <form onSubmit={e => { e.preventDefault(); setDone(true); }} className="space-y-4">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center"><RotateCcw size={16} className="text-amber-600" /></div>
                                            <div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Resubmit Filing</h3><p className="text-xs text-slate-400">{filing.ref} — corrected resubmission</p></div>
                                        </div>
                                        <div className="p-3 rounded-xl bg-amber-50 border border-amber-100 text-xs text-amber-700 flex items-start gap-2">
                                            <AlertTriangle size={12} className="mt-0.5 flex-shrink-0" /><span>Previous rejection: <strong>{filing.remarks}</strong></span>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Correction Type</label>
                                                <select className={inputCls}>{['Data Mismatch Corrected', 'Missing Fields Added', 'Calculation Error Fixed', 'Signature Updated', 'Format Corrected'].map(o => <option key={o}>{o}</option>)}</select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Resubmission Date</label><input type="date" required className={inputCls} defaultValue="2025-03-06" /></div>
                                        </div>
                                        <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Correction Details</label><textarea rows={3} required className={inputCls + ' resize-none'} placeholder="Describe what was corrected..." /></div>
                                        <div className="flex justify-end gap-3">
                                            <button type="button" onClick={() => setAction(null)} className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                                            <button type="submit" className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl bg-amber-500 hover:bg-amber-600 text-white shadow-sm transition-all"><RotateCcw size={13} />Resubmit</button>
                                        </div>
                                    </form>
                                )}
                                {action === 'escalate' && (
                                    <form onSubmit={e => { e.preventDefault(); setDone(true); }} className="space-y-4">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center"><Flag size={16} className="text-rose-600" /></div>
                                            <div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Escalate to Management</h3><p className="text-xs text-slate-400">{filing.ref} · ₹{(filing.penalty / 1000).toFixed(0)}K risk</p></div>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Escalate To</label>
                                                <select className={inputCls} value={escalateTo} onChange={e => setEscalateTo(e.target.value)}>{['Chief Compliance Officer', 'Managing Director', 'Head of Risk', 'Board Audit Committee', 'RBI Nodal Officer'].map(o => <option key={o}>{o}</option>)}</select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Priority</label>
                                                <select className={inputCls}>{['Urgent', 'High', 'Medium'].map(o => <option key={o}>{o}</option>)}</select></div>
                                        </div>
                                        <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Reason for Escalation</label><textarea rows={3} required className={inputCls + ' resize-none'} placeholder="Describe the escalation reason and expected resolution..." /></div>
                                        <div className="flex justify-end gap-3">
                                            <button type="button" onClick={() => setAction(null)} className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                                            <button type="submit" className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-700 text-white shadow-sm transition-all"><Flag size={13} />Escalate Now</button>
                                        </div>
                                    </form>
                                )}
                            </motion.div>
                        )}
                        {done && (
                            <motion.div key="done" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                                className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-10 flex flex-col items-center gap-4 text-center">
                                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center"><CheckCircle2 size={28} className="text-emerald-600" /></div>
                                <div>
                                    <h3 className="text-base font-black text-slate-900 dark:text-white">Action Completed</h3>
                                    <p className="text-sm text-slate-500 mt-1">{action === 'escalate' ? `Escalated to ${escalateTo}` : action === 'resubmit' ? 'Resubmission recorded' : 'Filing submitted'}.</p>
                                    <p className="text-xs text-slate-400 mt-1 font-mono">Ref: ACT-{Date.now().toString().slice(-8)}</p>
                                </div>
                                <button onClick={() => { setDone(false); setAction(null); }}
                                    className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl text-white" style={{ background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)' }}>
                                    Back to Actions
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            )}
        </div>
    );
}
