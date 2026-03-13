import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Lock, Unlock, ChevronLeft, ChevronRight, Download, XCircle,
    User, Globe, Banknote, Clock, AlertTriangle, CheckCircle2,
    FileText, ArrowUpRight, Activity, Send, ShieldAlert
} from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export type BlockReason = 'AML' | 'Fraud' | 'Court Order' | 'Sanctions' | 'RBI Directive' | 'KYC Lapsed' | 'PMLA';
export type BlockStatus = 'Active Block' | 'Under Review' | 'Pending Unblock' | 'Unblocked';
export type RiskLevel = 'Critical' | 'High' | 'Medium' | 'Low';

export interface BlockedAccount {
    id: string; ref: string; accountNo: string; accountType: string;
    customerName: string; branch: string; blockedOn: string;
    reason: BlockReason; status: BlockStatus; riskLevel: RiskLevel;
    balance: number; assignedTo: string; caseRef: string;
    daysBlocked: number; lastAction: string;
}

interface Props {
    account: BlockedAccount; allAccounts: BlockedAccount[];
    onBack: () => void; onSelect: (a: BlockedAccount) => void;
}

const R_CFG: Record<BlockReason, { c: string; bg: string }> = {
    AML: { c: 'text-red-700 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900/20 ring-1 ring-red-200' },
    Fraud: { c: 'text-orange-700 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-900/20 ring-1 ring-orange-200' },
    'Court Order': { c: 'text-violet-700 dark:text-violet-400', bg: 'bg-violet-50 dark:bg-violet-900/20 ring-1 ring-violet-200' },
    Sanctions: { c: 'text-rose-700 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-900/20 ring-1 ring-rose-200' },
    'RBI Directive': { c: 'text-slate-700 dark:text-slate-400', bg: 'bg-slate-100 dark:bg-neutral-800 ring-1 ring-slate-200' },
    'KYC Lapsed': { c: 'text-amber-700 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20 ring-1 ring-amber-200' },
    PMLA: { c: 'text-yellow-700 dark:text-yellow-400', bg: 'bg-yellow-50 dark:bg-yellow-900/20 ring-1 ring-yellow-200' },
};
const S_CFG: Record<BlockStatus, { badge: string; dot: string }> = {
    'Active Block': { badge: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', dot: 'bg-red-500' },
    'Under Review': { badge: 'bg-amber-100 text-amber-700', dot: 'bg-amber-400' },
    'Pending Unblock': { badge: 'bg-sky-100 text-sky-700', dot: 'bg-sky-400' },
    'Unblocked': { badge: 'bg-emerald-100 text-emerald-700', dot: 'bg-emerald-500' },
};
const RK_CFG: Record<RiskLevel, { badge: string; dot: string; text: string; grad: string }> = {
    Critical: { badge: 'bg-red-50 text-red-700 ring-1 ring-red-200', dot: 'bg-red-500', text: 'text-red-600', grad: 'from-red-500 to-rose-700' },
    High: { badge: 'bg-orange-50 text-orange-700 ring-1 ring-orange-200', dot: 'bg-orange-500', text: 'text-orange-500', grad: 'from-orange-400 to-amber-600' },
    Medium: { badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200', dot: 'bg-amber-400', text: 'text-amber-500', grad: 'from-amber-400 to-orange-500' },
    Low: { badge: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200', dot: 'bg-sky-400', text: 'text-sky-600', grad: 'from-sky-400 to-blue-600' },
};

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.34, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const TABS = ['Overview', 'Investigation', 'Timeline', 'Documents', 'Actions', 'Notes'];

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

export default function BlockedAccountDetailView({ account: a, allAccounts, onBack, onSelect }: Props) {
    const [tab, setTab] = useState('Overview');
    const [note, setNote] = useState('');
    const [notes, setNotes] = useState([
        `[${a.blockedOn}] Account blocked under ${a.reason}. Case: ${a.caseRef}.`,
        `[${a.lastAction.split('—')[0]?.trim()}] ${a.lastAction.split('—')[1]?.trim() ?? 'Status updated.'}`,
    ]);

    const rc = R_CFG[a.reason];
    const sc = S_CFG[a.status];
    const rk = RK_CFG[a.riskLevel];
    const idx = allAccounts.findIndex(x => x.id === a.id);
    const prev = idx > 0 ? allAccounts[idx - 1] : null;
    const next = idx < allAccounts.length - 1 ? allAccounts[idx + 1] : null;
    const slaUsed = Math.min(100, (a.daysBlocked / 60) * 100);
    const slaDanger = a.daysBlocked >= 45;

    const txnData = Array.from({ length: 7 }, (_, i) => ({
        d: `W${i + 1}`, txns: Math.round(10 + Math.sin(i) * 6),
        amount: +(((a.balance / 10000000) * (0.8 + Math.sin(i) * 0.3)).toFixed(1)),
    }));

    const lifecycle = [
        { step: 'Alert Triggered', done: true, date: a.blockedOn, actor: 'System', desc: 'Automated rule or manual trigger' },
        { step: 'Compliance Review', done: true, date: a.blockedOn, actor: a.assignedTo, desc: 'Officer confirms block criteria met' },
        { step: 'Account Blocked', done: true, date: a.blockedOn, actor: 'System', desc: 'Hard freeze applied to all sub-accounts' },
        { step: 'Customer Notified', done: a.daysBlocked >= 2, date: a.daysBlocked >= 2 ? 'Day 2' : 'Pending', actor: a.assignedTo, desc: 'Notice dispatched via registered post/email' },
        { step: 'Investigation Active', done: a.daysBlocked > 3, date: a.daysBlocked > 3 ? a.lastAction.split('—')[0]?.trim() : 'Pending', actor: a.assignedTo, desc: 'Evidence collection, STR filing if required' },
        { step: 'Regulatory Report', done: a.status === 'Pending Unblock' || a.status === 'Unblocked', date: a.status === 'Pending Unblock' || a.status === 'Unblocked' ? 'Filed' : 'Pending', actor: 'Compliance Head', desc: 'FIU-IND / OFAC submission' },
        { step: 'Resolution', done: a.status === 'Unblocked', date: a.status === 'Unblocked' ? 'Closed' : 'Pending', actor: 'CRO', desc: 'Unblock approved or block extended' },
    ];

    const ACTIONS = [
        { label: 'Request Unblock', icon: <Unlock size={14} />, cls: 'bg-emerald-600 hover:bg-emerald-700 text-white', dis: a.status === 'Unblocked' },
        { label: 'Escalate to CRO', icon: <ArrowUpRight size={14} />, cls: 'bg-red-600 hover:bg-red-700 text-white', dis: false },
        { label: 'Extend Block', icon: <Lock size={14} />, cls: 'bg-slate-700 hover:bg-slate-800 text-white', dis: a.status === 'Unblocked' },
        { label: 'File STR to FIU', icon: <FileText size={14} />, cls: 'bg-violet-600 hover:bg-violet-700 text-white', dis: false },
        { label: 'Notify Customer', icon: <Send size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
        { label: 'Reassign Case', icon: <User size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
        { label: 'Generate Report', icon: <Download size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
        { label: 'Mark Reviewed', icon: <CheckCircle2 size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: a.status === 'Unblocked' },
    ];

    return (
        <div className="space-y-5 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <button onClick={onBack} className="hover:text-red-600 transition-colors flex items-center gap-1 font-medium">
                            <ChevronLeft size={12} /> Blocked Accounts
                        </button>
                        <ChevronRight size={12} />
                        <span className="font-mono font-bold text-slate-800 dark:text-white">{a.ref}</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className={cn('w-10 h-10 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white shadow-md flex-shrink-0', rk.grad)}>
                            <Lock size={18} />
                        </div>
                        {a.customerName}
                    </h1>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5', rk.badge)}>
                            <div className={cn('w-1.5 h-1.5 rounded-full', rk.dot)} />{a.riskLevel}
                        </span>
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5', sc.badge)}>
                            <div className={cn('w-1.5 h-1.5 rounded-full animate-pulse', sc.dot)} />{a.status}
                        </span>
                        <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded-full', rc.bg, rc.c)}>{a.reason}</span>
                        <span className="text-[11px] font-mono text-slate-400">{a.ref}</span>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
                    <button onClick={() => prev && onSelect(prev)} disabled={!prev}
                        className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 disabled:opacity-30 hover:bg-white transition-all">
                        <ChevronLeft size={16} />
                    </button>
                    <span className="text-[11px] text-slate-400">{idx + 1}/{allAccounts.length}</span>
                    <button onClick={() => next && onSelect(next)} disabled={!next}
                        className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 disabled:opacity-30 hover:bg-white transition-all">
                        <ChevronRight size={16} />
                    </button>
                    <button onClick={onBack} className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        <XCircle size={13} /> Close
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white" style={{ background: 'linear-gradient(135deg,#dc2626,#9f1239)' }}>
                        <Download size={13} /> Export
                    </button>
                </div>
            </motion.div>

            {/* KPI Strip */}
            <motion.div {...fd(0.06)} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                    { l: 'Account No.', v: a.accountNo, c: 'font-mono text-[11px] text-slate-700 dark:text-white' },
                    { l: 'Type', v: a.accountType, c: 'text-slate-700 dark:text-white' },
                    { l: 'Days Blocked', v: `${a.daysBlocked}d`, c: slaDanger ? 'text-orange-500' : 'text-red-600' },
                    { l: 'Frozen Balance', v: fmt(a.balance), c: 'text-red-600' },
                    { l: 'Case Ref', v: a.caseRef, c: 'font-mono text-[11px] text-violet-600' },
                    { l: 'SLA Used', v: `${Math.round(slaUsed)}%`, c: slaDanger ? 'text-orange-500' : 'text-emerald-600' },
                ].map(k => (
                    <div key={k.l} className="bg-white dark:bg-neutral-900/80 rounded-xl border border-slate-100 dark:border-neutral-800 shadow-sm p-3">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide">{k.l}</p>
                        <p className={cn('text-sm font-black mt-0.5 truncate', k.c)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* SLA Bar */}
            <motion.div {...fd(0.09)} className={cn('px-5 py-4 rounded-2xl border flex flex-wrap gap-4 items-center',
                slaDanger ? 'bg-orange-50 border-orange-200 dark:bg-orange-900/10' : 'bg-slate-50 border-slate-100 dark:bg-neutral-800/50 dark:border-neutral-800')}>
                <div className="flex-1 min-w-48">
                    <div className="flex justify-between text-xs mb-1.5">
                        <span className={cn('font-semibold', slaDanger ? 'text-orange-600' : 'text-slate-600 dark:text-slate-400')}>
                            SLA — {a.daysBlocked} / 60 days
                        </span>
                        <span className={cn('font-bold', slaDanger ? 'text-orange-600' : 'text-emerald-600')}>
                            {Math.max(0, 60 - a.daysBlocked)}d remaining
                        </span>
                    </div>
                    <div className="w-full h-3 bg-white dark:bg-neutral-700 rounded-full overflow-hidden border border-slate-100 dark:border-neutral-700">
                        <div className="h-full rounded-full" style={{ width: `${slaUsed}%`, background: slaDanger ? 'linear-gradient(90deg,#f97316,#dc2626)' : 'linear-gradient(90deg,#059669,#10b981)' }} />
                    </div>
                </div>
                {slaDanger && <span className="text-xs font-bold text-orange-600 flex items-center gap-1.5"><AlertTriangle size={13} /> SLA breach imminent</span>}
                <span className="text-[10px] text-slate-400">PMLA · RBI KYC Master Direction · SLA: 60 working days</span>
            </motion.div>

            {/* Tabs */}
            <motion.div {...fd(0.12)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="flex border-b border-slate-100 dark:border-neutral-800 overflow-x-auto">
                    {TABS.map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={cn('px-5 py-3.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-all',
                                tab === t ? 'text-red-600 border-red-500 bg-red-50/50 dark:bg-red-900/10' : 'text-slate-500 border-transparent hover:text-slate-700 hover:bg-slate-50 dark:hover:bg-neutral-800/50')}>
                            {t}
                        </button>
                    ))}
                </div>

                <div className="p-6">
                    <AnimatePresence mode="wait">
                        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.16 }}>

                            {tab === 'Overview' && (
                                <div className="grid lg:grid-cols-2 gap-6">
                                    <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                        {[
                                            { l: 'Customer Name', v: a.customerName },
                                            { l: 'Account No.', v: a.accountNo, mono: true },
                                            { l: 'Account Type', v: a.accountType },
                                            { l: 'Branch', v: a.branch },
                                            { l: 'Blocked On', v: a.blockedOn },
                                            { l: 'Block Reason', v: a.reason, ac: rc.c },
                                            { l: 'Risk Level', v: a.riskLevel, ac: rk.text + ' font-bold' },
                                            { l: 'Status', v: a.status },
                                            { l: 'Frozen Balance', v: fmt(a.balance), ac: 'text-red-600 font-black' },
                                            { l: 'Linked Case', v: a.caseRef, mono: true },
                                            { l: 'Assigned To', v: a.assignedTo },
                                            { l: 'Last Action', v: a.lastAction },
                                        ].map(row => (
                                            <div key={row.l} className="flex items-start justify-between gap-3 px-4 py-3 border-b border-slate-50 dark:border-neutral-800/60 last:border-0">
                                                <span className="text-[11px] text-slate-400 whitespace-nowrap flex-shrink-0">{row.l}</span>
                                                <p className={cn('text-xs text-right text-slate-700 dark:text-slate-300', row.mono && 'font-mono text-[11px]', row.ac)}>{row.v}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-2 gap-2">
                                            {[
                                                { label: 'PEP Match', hit: a.reason === 'AML' || a.reason === 'Sanctions' },
                                                { label: 'OFAC Sanctions', hit: a.reason === 'Sanctions' },
                                                { label: 'STR Filed', hit: a.daysBlocked > 5 },
                                                { label: 'Court Order', hit: a.reason === 'Court Order' },
                                                { label: 'KYC Lapsed', hit: a.reason === 'KYC Lapsed' },
                                                { label: 'Multiple Alerts', hit: a.riskLevel === 'Critical' },
                                            ].map(f => (
                                                <div key={f.label} className={cn('flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold',
                                                    f.hit ? 'border-red-200 bg-red-50 dark:bg-red-900/10 text-red-700 dark:text-red-400' : 'border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50 text-slate-400')}>
                                                    <span>{f.hit ? '🔴' : '⚪'}</span> {f.label}
                                                </div>
                                            ))}
                                        </div>
                                        <div className={cn('rounded-xl border p-4 text-xs space-y-1.5', rc.bg)}>
                                            <p className={cn('font-bold uppercase tracking-wider text-[10px]', rc.c)}>Regulatory Basis</p>
                                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                                {a.reason === 'AML' && 'PMLA 2002 · RBI Master Direction KYC 2023 · FIU-IND STR Rule 8'}
                                                {a.reason === 'Sanctions' && 'OFAC SDN List · UN Security Council Resolutions · FEMA 1999 S.10'}
                                                {a.reason === 'Fraud' && 'IPC S.420 · IT Act 2000 S.66D · RBI Fraud Classification 2024'}
                                                {a.reason === 'Court Order' && 'CrPC S.102 · DRT / NCLT Order · High Court Direction'}
                                                {a.reason === 'KYC Lapsed' && 'RBI KYC MD 2023 · PMLA Rule 9 · Periodic KYC obligation'}
                                                {a.reason === 'PMLA' && 'PMLA 2002 S.3 & 4 · ED Attachment Order · FIU-IND reporting'}
                                                {a.reason === 'RBI Directive' && 'RBI Master Circular · PCA Framework · Corrective Action Plan'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {tab === 'Investigation' && (
                                <div className="space-y-5">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Pre-Block Transaction Volume</p>
                                            <div className="h-44">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <BarChart data={txnData} margin={{ top: 4, right: 4, left: -22, bottom: 0 }}>
                                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                        <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <Tooltip content={<ChartTip />} />
                                                        <Bar isAnimationActive={false} dataKey="txns" name="Transactions" fill="#dc2626" radius={[4, 4, 0, 0]} barSize={16} />
                                                    </BarChart>
                                                </ResponsiveContainer>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Amount Trend (₹Cr)</p>
                                            <div className="h-44">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <AreaChart data={txnData} margin={{ top: 4, right: 4, left: -22, bottom: 0 }}>
                                                        <defs><linearGradient id="gBD" x1="0" y1="0" x2="0" y2="1">
                                                            <stop offset="5%" stopColor="#dc2626" stopOpacity={0.25} />
                                                            <stop offset="95%" stopColor="#dc2626" stopOpacity={0} />
                                                        </linearGradient></defs>
                                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                        <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <Tooltip content={<ChartTip />} />
                                                        <Area isAnimationActive={false} dataKey="amount" name="₹Cr" stroke="#dc2626" strokeWidth={2.5} fill="url(#gBD)" dot={{ fill: '#dc2626', r: 3, strokeWidth: 0 }} />
                                                    </AreaChart>
                                                </ResponsiveContainer>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {[
                                            { t: 'Alert Trigger', b: a.reason === 'AML' ? 'Structuring detected: multiple cash transactions just below ₹10L threshold over 30 days.' : a.reason === 'Fraud' ? 'Abnormal outflow — 5 transfers to new beneficiaries within 2 hours.' : 'Regulatory flag raised by compliance monitoring system.' },
                                            { t: 'Preliminary Findings', b: `Investigation initiated ${a.blockedOn}. ${a.lastAction.split('—')[1]?.trim() ?? 'Ongoing.'} Case: ${a.caseRef}.` },
                                            { t: 'Related Accounts', b: a.riskLevel === 'Critical' ? 'Two related accounts flagged. Network of 4 accounts under review.' : 'No related accounts flagged. Monitoring active.' },
                                            { t: 'Next Steps', b: `${Math.max(0, 60 - a.daysBlocked)} SLA days remaining. Complete evidence collection and submit report to FIU-IND.` },
                                        ].map(c => (
                                            <div key={c.t} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-4">
                                                <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">{c.t}</p>
                                                <p className="text-[11px] text-slate-500 leading-relaxed">{c.b}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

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
                                                    {item.done && <span className="text-emerald-600 font-bold ml-2 flex items-center gap-0.5"><CheckCircle2 size={9} /> Completed</span>}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {tab === 'Documents' && (
                                <div className="space-y-3">
                                    {[
                                        { name: `Block_Order_${a.ref}.pdf`, type: 'Block Order', size: '320 KB', date: a.blockedOn, st: 'Verified' },
                                        { name: `STR_${a.caseRef}.pdf`, type: 'STR/CTR', size: '1.1 MB', date: a.blockedOn, st: 'Filed' },
                                        { name: `Transaction_Evidence.xlsx`, type: 'Evidence', size: '2.4 MB', date: '03 Mar', st: 'Attached' },
                                        { name: `Customer_KYC_Docs.pdf`, type: 'KYC Records', size: '4.2 MB', date: '01 Jan 2025', st: a.reason === 'KYC Lapsed' ? 'Expired' : 'Valid' },
                                        { name: `Regulatory_Notice.pdf`, type: 'Notice', size: '780 KB', date: a.blockedOn, st: 'Sent' },
                                    ].map((doc, i) => (
                                        <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 hover:shadow-sm transition-all">
                                            <div className="w-9 h-9 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-red-600 flex-shrink-0">
                                                <FileText size={16} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{doc.name}</p>
                                                <p className="text-[10px] text-slate-400">{doc.type} · {doc.size} · {doc.date}</p>
                                            </div>
                                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0',
                                                doc.st === 'Expired' ? 'bg-red-50 text-red-600' : ['Verified', 'Filed', 'Valid'].includes(doc.st) ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500')}>
                                                {doc.st}
                                            </span>
                                            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-neutral-700 text-xs text-slate-600 hover:bg-slate-50 transition-all flex-shrink-0">
                                                <Download size={11} /> Download
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {tab === 'Actions' && (
                                <div className="space-y-4">
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {ACTIONS.map((ac, i) => (
                                            <button key={i} disabled={ac.dis}
                                                className={cn('flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed', ac.cls)}>
                                                {ac.icon} {ac.label}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 rounded-xl p-4 text-xs text-amber-700 dark:text-amber-400">
                                        <AlertTriangle size={12} className="inline mr-1.5" />
                                        All actions logged in regulatory audit trail. Unblock requires CRO + Compliance Head approval.
                                    </div>
                                </div>
                            )}

                            {tab === 'Notes' && (
                                <div className="space-y-4">
                                    <div className="space-y-3">
                                        {notes.map((n, i) => (
                                            <div key={i} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{n}</div>
                                        ))}
                                    </div>
                                    <textarea value={note} onChange={e => setNote(e.target.value)} rows={4} placeholder="Add investigation note..."
                                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-400/40 resize-none" />
                                    <button onClick={() => { if (note.trim()) { setNotes(p => [...p, `[05 Mar] ${note}`]); setNote(''); } }} disabled={!note.trim()}
                                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white disabled:opacity-40"
                                        style={{ background: 'linear-gradient(135deg,#dc2626,#9f1239)' }}>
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
                <button onClick={onBack} className="text-xs text-slate-400 hover:text-red-600 transition-colors font-medium">↩ Back to Register</button>
                <button onClick={() => next && onSelect(next)} disabled={!next}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">
                    {next ? next.ref : 'Last'} <ChevronRight size={14} />
                </button>
            </motion.div>
        </div>
    );
}
