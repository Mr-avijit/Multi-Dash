import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, ChevronRight, Bell, CheckCircle2, Clock, AlertCircle,
    XCircle, Send, RefreshCw, PhoneCall, MessageSquare, Download,
    User, Banknote, Calendar, Shield, Zap, TrendingUp, Eye,
    Check, BellRing, FileText, ArrowUpRight, Printer
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

type AlertType = 'FD Maturity' | 'RD Maturity' | 'SIP Due' | 'Bond Maturity' | 'NAV Drop' | 'Top-up Required';
type AlertSeverity = 'High' | 'Medium' | 'Low';

interface MaturityAlert {
    id: string; customer: string; customerId: string; type: AlertType;
    product: string; amount: number; dueDate: string; daysLeft: number;
    severity: AlertSeverity; branch: string; action: string; contacted: boolean;
    interest?: number; renewalRate?: number;
}

interface Props {
    alert: MaturityAlert;
    allAlerts: MaturityAlert[];
    onBack: () => void;
    onSelectAlert: (a: MaturityAlert) => void;
}

const fmtL = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(2)}L` : `₹${n.toLocaleString('en-IN')}`;

const SEV_CFG: Record<AlertSeverity, { badge: string; from: string; to: string; text: string }> = {
    High: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', from: 'from-red-500', to: 'to-rose-600', text: 'text-red-600' },
    Medium: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', from: 'from-amber-400', to: 'to-orange-500', text: 'text-amber-600' },
    Low: { badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', from: 'from-slate-400', to: 'to-slate-600', text: 'text-slate-600' },
};
const TYPE_CFG: Record<AlertType, { color: string; bg: string; emoji: string; from: string; to: string }> = {
    'FD Maturity': { color: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20', emoji: '🏦', from: 'from-sky-500', to: 'to-blue-600' },
    'RD Maturity': { color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', emoji: '📅', from: 'from-indigo-500', to: 'to-violet-600' },
    'SIP Due': { color: 'text-violet-600', bg: 'bg-violet-50 dark:bg-violet-900/20', emoji: '♻️', from: 'from-violet-500', to: 'to-purple-600' },
    'Bond Maturity': { color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', emoji: '📜', from: 'from-emerald-500', to: 'to-teal-600' },
    'NAV Drop': { color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20', emoji: '📉', from: 'from-red-500', to: 'to-rose-600' },
    'Top-up Required': { color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20', emoji: '⬆️', from: 'from-amber-400', to: 'to-orange-500' },
};

// Synthetic sparkline data per product type
const buildSparkline = (type: AlertType) => {
    const base = type === 'NAV Drop' ? [100, 98, 102, 99, 95, 91, 88] : [95, 97, 99, 100, 101, 102, 103];
    return base.map((v, i) => ({ d: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i], v }));
};

const PRODUCT_DETAILS: Record<AlertType, (a: MaturityAlert) => [string, string][]> = {
    'FD Maturity': a => [
        ['FD Account No.', a.product], ['Principal', fmtL(a.amount - (a.interest || 0))],
        ['Interest Earned', a.interest ? fmtL(a.interest) : '—'], ['Maturity Amount', fmtL(a.amount)],
        ['Rate Applied', a.renewalRate ? `${a.renewalRate}% p.a.` : '6.5% p.a.'], ['TDS Applicable', 'Yes (10%)'],
        ['Maturity Date', a.dueDate], ['Auto-Renewal', 'Not set'], ['Tenure', '12 months'], ['Type', 'Cumulative FD'],
    ],
    'RD Maturity': a => [
        ['RD Account No.', a.product], ['Monthly Instalment', '₹10,000'],
        ['Total Deposited', fmtL(a.amount * 0.9)], ['Interest Earned', fmtL(a.amount * 0.1)],
        ['Maturity Amount', fmtL(a.amount)], ['Interest Rate', '6.8% p.a.'],
        ['Maturity Date', a.dueDate], ['Tenure', '12 months'],
    ],
    'SIP Due': a => [
        ['SIP Reference', a.product], ['SIP Amount', fmtL(a.amount)],
        ['SIP Date', a.dueDate], ['Frequency', 'Monthly'],
        ['Mandate Type', 'NACH / UPI AutoPay'], ['Mandate Status', 'ACTIVE'],
        ['Last Debit', 'Feb 05, 2025'], ['Debit Failures', '1'],
    ],
    'Bond Maturity': a => [
        ['Bond ISIN', a.product], ['Face Value', '₹1,000/unit'],
        ['Units Held', '1,082'], ['Maturity Value', fmtL(a.amount)],
        ['Coupon Rate', '8.5% p.a.'], ['Coupon Frequency', 'Annual'],
        ['Maturity Date', a.dueDate], ['Rating', 'AA+'],
    ],
    'NAV Drop': a => [
        ['Fund Name', a.product], ['Current NAV', '₹52.18'],
        ['Purchase NAV', '₹61.40'], ['NAV Drop', '−15.01%'],
        ['Units Held', `${Math.round(a.amount / 61.4)}  units`], ['Current Value', fmtL(a.amount)],
        ['Unrealised Loss', fmtL(a.amount * 0.15)], ['Invested Amount', fmtL(a.amount * 1.15)],
    ],
    'Top-up Required': a => [['Product', a.product], ['Top-up Amount', fmtL(a.amount)], ['Due Date', a.dueDate]],
};

const ACTION_TEMPLATES: Record<AlertType, { label: string; icon: React.ReactNode; cta: string; color: string }[]> = {
    'FD Maturity': [
        { label: 'Renew FD', icon: <RefreshCw size={14} />, cta: 'Initiate Renewal at current rate', color: 'bg-sky-600 hover:bg-sky-700 text-white' },
        { label: 'Credit to SB', icon: <Banknote size={14} />, cta: 'Credit maturity proceeds to linked SB account', color: 'bg-emerald-600 hover:bg-emerald-700 text-white' },
        { label: 'Reinvest Elsewhere', icon: <ArrowUpRight size={14} />, cta: 'Route to MF / Bond / PMS', color: 'bg-violet-600 hover:bg-violet-700 text-white' },
    ],
    'RD Maturity': [
        { label: 'Credit Maturity', icon: <Banknote size={14} />, cta: 'Credit RD maturity to linked account', color: 'bg-emerald-600 hover:bg-emerald-700 text-white' },
        { label: 'Open New RD', icon: <RefreshCw size={14} />, cta: 'Start a new Recurring Deposit', color: 'bg-indigo-600 hover:bg-indigo-700 text-white' },
    ],
    'SIP Due': [
        { label: 'Collect Cheque', icon: <FileText size={14} />, cta: 'Collect physical cheque — NACH failed', color: 'bg-red-600 hover:bg-red-700 text-white' },
        { label: 'Update Mandate', icon: <RefreshCw size={14} />, cta: 'Re-register NACH / UPI mandate', color: 'bg-violet-600 hover:bg-violet-700 text-white' },
        { label: 'Pause SIP', icon: <Clock size={14} />, cta: 'Temporarily pause SIP for 1 month', color: 'bg-amber-500 hover:bg-amber-600 text-white' },
    ],
    'Bond Maturity': [
        { label: 'Reinvestment Plan', icon: <TrendingUp size={14} />, cta: 'Offer new bond / MF / FD options', color: 'bg-emerald-600 hover:bg-emerald-700 text-white' },
        { label: 'Credit Proceeds', icon: <Banknote size={14} />, cta: 'Credit to linked bank account', color: 'bg-sky-600 hover:bg-sky-700 text-white' },
    ],
    'NAV Drop': [
        { label: 'Review Portfolio', icon: <Eye size={14} />, cta: 'Book meeting with Relationship Manager', color: 'bg-violet-600 hover:bg-violet-700 text-white' },
        { label: 'Add Units (SIP)', icon: <ArrowUpRight size={14} />, cta: 'Add more at lower NAV — cost averaging', color: 'bg-emerald-600 hover:bg-emerald-700 text-white' },
        { label: 'Switch Fund', icon: <RefreshCw size={14} />, cta: 'Suggest switching to better-performing fund', color: 'bg-amber-500 hover:bg-amber-600 text-white' },
    ],
    'Top-up Required': [
        { label: 'Collect Top-up', icon: <Banknote size={14} />, cta: 'Process manual top-up payment', color: 'bg-amber-500 hover:bg-amber-600 text-white' },
    ],
};

const TABS = ['Overview', 'Product Details', 'Timeline', 'Actions', 'Notify'];

export default function AlertDetailView({ alert: a, allAlerts, onBack, onSelectAlert }: Props) {
    const [tab, setTab] = useState('Overview');
    const [isContacted, setIsContacted] = useState(a.contacted);
    const [notifyChannel, setNotifyChannel] = useState('SMS');
    const [notifyTemplate, setNotifyTemplate] = useState('');
    const [notifySent, setNotifySent] = useState(false);
    const [note, setNote] = useState('');
    const [notes, setNotes] = useState<{ t: string; n: string }[]>([{ t: 'Mar 04, 2025 09:30', n: 'Alert generated automatically by system. Action required before maturity.' }]);
    const [actionDone, setActionDone] = useState<string | null>(null);

    const sc = SEV_CFG[a.severity];
    const tc = TYPE_CFG[a.type];
    const sparkline = buildSparkline(a.type);
    const prodFields = PRODUCT_DETAILS[a.type](a);
    const actions = ACTION_TEMPLATES[a.type];

    // Prev / Next navigation among all alerts
    const idx = allAlerts.findIndex(x => x.id === a.id);
    const hasPrev = idx > 0;
    const hasNext = idx < allAlerts.length - 1;

    return (
        <div className="space-y-5 pb-10">
            {/* Header */}
            <div
                className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={onBack} className="hover:text-orange-600 transition-colors flex items-center gap-1"><ChevronLeft size={12} /> Alert Queue</button>
                        <span>/</span>
                        <span className="text-slate-700 dark:text-slate-300 font-medium">{a.customer} — {a.type}</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div
                            className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center shadow-lg', sc.from, sc.to)}>
                            <Bell size={16} className="text-white" />
                        </div>
                        Alert: {a.customer}
                    </h1>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1', sc.badge)}>
                            {a.severity === 'High' ? '🔴' : a.severity === 'Medium' ? '🟡' : '🟢'} {a.severity} Priority
                        </span>
                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1', tc.bg, tc.color)}>
                            {tc.emoji} {a.type}
                        </span>
                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', a.daysLeft === 0 ? 'bg-red-100 text-red-700 animate-pulse' : a.daysLeft <= 3 ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-600')}>
                            {a.daysLeft === 0 ? '⚡ Due TODAY' : `${a.daysLeft} days left`}
                        </span>
                        {isContacted && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400">✓ Contacted</span>}
                    </div>
                </div>
                {/* Prev / Next Navigation */}
                <div className="flex items-center gap-2 self-start">
                    <button onClick={() => hasPrev && onSelectAlert(allAlerts[idx - 1])} disabled={!hasPrev}
                        className="flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all">
                        <ChevronLeft size={13} /> Prev
                    </button>
                    <span className="text-xs text-slate-400 font-medium px-1">{idx + 1} / {allAlerts.length}</span>
                    <button onClick={() => hasNext && onSelectAlert(allAlerts[idx + 1])} disabled={!hasNext}
                        className="flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all">
                        Next <ChevronRight size={13} />
                    </button>
                </div>
            </div>

            {/* KPI Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Maturity Value', v: fmtL(a.amount), sub: a.type, from: tc.from, to: tc.to, icon: <Banknote size={14} /> },
                    { l: 'Days Remaining', v: a.daysLeft === 0 ? 'Today!' : `${a.daysLeft} days`, sub: `Due: ${a.dueDate}`, from: a.daysLeft === 0 ? 'from-red-500' : a.daysLeft <= 3 ? 'from-orange-500' : 'from-amber-400', to: a.daysLeft === 0 ? 'to-rose-600' : a.daysLeft <= 3 ? 'to-red-600' : 'to-orange-500', icon: <Clock size={14} /> },
                    { l: 'Branch / Officer', v: a.branch, sub: 'Processing branch', from: 'from-slate-500', to: 'to-slate-700', icon: <User size={14} /> },
                    { l: 'Interest Earned', v: a.interest ? fmtL(a.interest) : 'N/A', sub: a.renewalRate ? `@ ${a.renewalRate}% p.a.` : 'Market-linked', from: 'from-emerald-500', to: 'to-teal-600', icon: <TrendingUp size={14} /> },
                ].map((k, i) => (
                    <div key={k.l}
                        className="rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 shadow-sm p-4">
                        <div className={cn('w-7 h-7 rounded-lg bg-gradient-to-br flex items-center justify-center text-white mb-2 shadow-sm', k.from, k.to)}>{k.icon}</div>
                        <p className="text-sm font-black text-slate-800 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* Main Card */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Tabs */}
                <div className="flex flex-wrap gap-1 p-2 border-b border-slate-100 dark:border-neutral-800">
                    {TABS.map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={cn('px-3 py-2 rounded-xl text-xs font-semibold transition-all', tab === t ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-500 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-900/10')}>
                            {t}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <div key={tab} className="p-5">

                        {/* ── OVERVIEW ── */}
                        {tab === 'Overview' && (
                            <div className="space-y-5">
                                <div className="grid sm:grid-cols-2 gap-5">
                                    {/* Alert Info */}
                                    <div>
                                        <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-1.5"><Bell size={13} /> Alert Info</h3>
                                        {[
                                            ['Alert ID', a.id], ['Customer', a.customer], ['Customer ID', a.customerId],
                                            ['Alert Type', a.type], ['Product', a.product],
                                            ['Branch', a.branch], ['Priority', a.severity],
                                            ['Due Date', a.dueDate], ['Days Left', a.daysLeft === 0 ? 'Due TODAY' : `${a.daysLeft} days`],
                                            ['Contacted', isContacted ? 'Yes ✓' : 'Not yet'],
                                        ].map(([l, v]) => (
                                            <div key={l} className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-neutral-800/50 last:border-0">
                                                <span className="text-[11px] text-slate-400">{l}</span>
                                                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{v}</span>
                                            </div>
                                        ))}
                                    </div>
                                    {/* Sparkline + action card */}
                                    <div className="space-y-4">
                                        <div>
                                            <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1.5"><TrendingUp size={13} /> Value Trend (7 days)</h3>
                                            <div className="h-[120px] bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-2">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <AreaChart data={sparkline} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                                                        <defs>
                                                            <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
                                                                <stop offset="5%" stopColor={a.type === 'NAV Drop' ? '#ef4444' : '#f97316'} stopOpacity={0.2} />
                                                                <stop offset="95%" stopColor={a.type === 'NAV Drop' ? '#ef4444' : '#f97316'} stopOpacity={0} />
                                                            </linearGradient>
                                                        </defs>
                                                        <XAxis dataKey="d" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <Tooltip formatter={(v: any) => [`₹${v}`, 'Index']} />
                                                        <Area isAnimationActive={false} dataKey="v" stroke={a.type === 'NAV Drop' ? '#ef4444' : '#f97316'} strokeWidth={2} fill="url(#aGrad)" dot={false} />
                                                    </AreaChart>
                                                </ResponsiveContainer>
                                            </div>
                                        </div>
                                        {/* Recommended Action */}
                                        <div className={cn('p-4 rounded-xl border', a.severity === 'High' ? 'bg-red-50 border-red-100 dark:bg-red-900/10 dark:border-red-900/30' : a.severity === 'Medium' ? 'bg-amber-50 border-amber-100 dark:bg-amber-900/10 dark:border-amber-900/30' : 'bg-slate-50 border-slate-100 dark:bg-neutral-800/50 dark:border-neutral-700')}>
                                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Recommended Action</p>
                                            <p className="text-xs font-semibold text-slate-800 dark:text-white flex items-start gap-1.5"><Zap size={12} className="text-orange-500 mt-0.5 flex-shrink-0" />{a.action}</p>
                                        </div>
                                        {/* Contact toggle */}
                                        <motion.button
                                            onClick={() => setIsContacted(c => !c)}
                                            className={cn('w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all border',
                                                isContacted ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm shadow-emerald-200' : 'bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-emerald-400 hover:text-emerald-600')}>
                                            <CheckCircle2 size={13} />
                                            {isContacted ? 'Customer Contacted ✓' : 'Mark as Contacted'}
                                        </motion.button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ── PRODUCT DETAILS ── */}
                        {tab === 'Product Details' && (
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className={cn('w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center text-white text-lg shadow-sm', tc.from, tc.to)}>{tc.emoji}</div>
                                    <div><p className="text-sm font-bold text-slate-800 dark:text-white">{a.product}</p><p className="text-[11px] text-slate-400">{a.type}</p></div>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
                                    {prodFields.map(([l, v]) => (
                                        <div key={l} className="flex items-center justify-between py-2.5 px-1 border-b border-slate-50 dark:border-neutral-800/50 last:border-0">
                                            <span className="text-[11px] text-slate-400">{l}</span>
                                            <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{v}</span>
                                        </div>
                                    ))}
                                </div>
                                {/* Visual amount breakdown */}
                                {a.interest && (
                                    <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">Maturity Breakdown</p>
                                        {[
                                            { l: 'Principal', v: fmtL(a.amount - a.interest), pct: ((a.amount - a.interest) / a.amount) * 100, c: 'bg-sky-500' },
                                            { l: 'Interest', v: fmtL(a.interest), pct: (a.interest / a.amount) * 100, c: 'bg-emerald-500' },
                                        ].map(b => (
                                            <div key={b.l} className="mb-2">
                                                <div className="flex justify-between text-[11px] mb-1"><span className="text-slate-500">{b.l}</span><span className="font-bold text-slate-700 dark:text-slate-300">{b.v}</span></div>
                                                <div className="h-2 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                                                    <div className={cn('h-full rounded-full', b.c)} />
                                                </div>
                                            </div>
                                        ))}
                                        <div className="flex justify-between text-xs font-black mt-3 pt-2 border-t border-slate-200 dark:border-neutral-700">
                                            <span className="text-slate-600 dark:text-slate-400">Total Maturity</span>
                                            <span className="text-orange-600">{fmtL(a.amount)}</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* ── TIMELINE ── */}
                        {tab === 'Timeline' && (
                            <div className="space-y-4">
                                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Alert Processing Timeline</h3>
                                <div className="relative">
                                    <div className="absolute left-[14px] top-0 bottom-0 w-0.5 bg-slate-100 dark:bg-neutral-800" />
                                    {[
                                        { e: 'Alert Generated', t: `${a.dueDate} − 30 days`, by: 'System (Automated)', desc: `Maturity alert auto-generated for ${a.product}. Priority assigned: ${a.severity}.`, done: true },
                                        { e: 'Assigned to Officer', t: `${a.dueDate} − 25 days`, by: 'Branch System', desc: `Alert assigned to processing officer at ${a.branch} branch.`, done: true },
                                        { e: 'Customer Look-up', t: `${a.dueDate} − 20 days`, by: 'Officer', desc: `Customer profile reviewed. KYC verified. ${a.customerId} in good standing.`, done: true },
                                        { e: 'Customer Contact', t: a.daysLeft <= 5 ? `${a.dueDate} − 10 days` : 'Pending', by: isContacted ? 'Officer' : 'Pending', desc: isContacted ? `Customer contacted. Discussed options for ${a.type}.` : 'Customer not yet contacted. Action required.', done: isContacted },
                                        { e: 'Action Taken', t: actionDone ? 'Completed' : 'Pending', by: actionDone ? 'Officer' : 'Pending', desc: actionDone ? `Action completed: ${actionDone}` : 'Awaiting officer action.', done: !!actionDone },
                                        { e: 'Alert Resolved', t: 'On maturity date', by: 'System', desc: `Alert will auto-close on ${a.dueDate} once action is processed.`, done: false },
                                    ].map((ev, i) => (
                                        <div key={i} className="flex gap-4 pb-5 last:pb-0 relative">
                                            <div className={cn('w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2 border-white dark:border-neutral-900 text-xs', ev.done ? 'bg-emerald-500' : i === [true, true, true, isContacted, !!actionDone].filter(Boolean).length ? 'bg-orange-400 animate-pulse' : 'bg-slate-200 dark:bg-neutral-700')}>
                                                {ev.done ? <Check size={11} className="text-white" /> : <span className="text-[8px] text-white font-bold">{i + 1}</span>}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between">
                                                    <p className={cn('text-xs font-bold', ev.done ? 'text-slate-800 dark:text-white' : 'text-slate-400')}>{ev.e}</p>
                                                    <span className="text-[10px] text-slate-400">{ev.t}</span>
                                                </div>
                                                <p className="text-[10px] text-slate-400 mt-0.5">By: {ev.by}</p>
                                                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{ev.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Notes */}
                                <div className="pt-4 border-t border-slate-100 dark:border-neutral-800 space-y-3">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Processing Notes</p>
                                    {notes.map((n, i) => (
                                        <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                            <div className="flex justify-between mb-1">
                                                <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400">Officer</span>
                                                <span className="text-[10px] text-slate-400">{n.t}</span>
                                            </div>
                                            <p className="text-xs text-slate-700 dark:text-slate-300">{n.n}</p>
                                        </div>
                                    ))}
                                    <div className="flex gap-2">
                                        <input value={note} onChange={e => setNote(e.target.value)} placeholder="Add a processing note..."
                                            className="flex-1 text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400/50" />
                                        <button disabled={!note.trim()} onClick={() => { setNotes(prev => [...prev, { t: 'Mar 4, 2025 ' + new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }), n: note }]); setNote(''); }}
                                            className="px-3 py-2 rounded-xl bg-orange-500 text-white text-xs font-bold disabled:opacity-40 hover:bg-orange-600 transition-all">
                                            Save
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ── ACTIONS ── */}
                        {tab === 'Actions' && (
                            <div className="space-y-4">
                                <div><h3 className="text-sm font-semibold text-slate-800 dark:text-white">Recommended Actions</h3>
                                    <p className="text-[11px] text-slate-400">For {a.type} — {a.customer}</p></div>
                                {/* Action buttons */}
                                <div className="grid sm:grid-cols-3 gap-3">
                                    {actions.map(ac => (
                                        <motion.button key={ac.label}
                                            onClick={() => { setActionDone(ac.label); setTab('Timeline'); }}
                                            className={cn('p-4 rounded-xl text-left transition-all shadow-sm', ac.color, actionDone === ac.label && 'ring-2 ring-white ring-offset-2')}>
                                            <div className="flex items-center gap-2 mb-2">{ac.icon}<p className="text-xs font-bold">{ac.label}</p></div>
                                            <p className="text-[10px] opacity-80">{ac.cta}</p>
                                        </motion.button>
                                    ))}
                                </div>
                                {/* Quick tools */}
                                <div className="grid grid-cols-3 gap-3 mt-2">
                                    {[
                                        { l: 'Log Call', icon: <PhoneCall size={13} />, info: 'Record officer call with customer' },
                                        { l: 'Download', icon: <Download size={13} />, info: 'Export alert details as PDF' },
                                        { l: 'Print', icon: <Printer size={13} />, info: 'Print alert summary' },
                                    ].map(t => (
                                        <button key={t.l} className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 hover:border-orange-300 transition-all text-xs font-semibold">
                                            {t.icon}{t.l}
                                        </button>
                                    ))}
                                </div>
                                {actionDone && (
                                    <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-900/30 flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400">
                                        <CheckCircle2 size={14} /> Action recorded: <strong>{actionDone}</strong>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* ── NOTIFY ── */}
                        {tab === 'Notify' && (
                            <div className="space-y-4">
                                <div><h3 className="text-sm font-semibold text-slate-800 dark:text-white">Send Notification</h3>
                                    <p className="text-[11px] text-slate-400">Alert {a.customer} about upcoming {a.type}</p></div>
                                {/* Channel */}
                                <div>
                                    <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2">Channel</p>
                                    <div className="flex flex-wrap gap-2">
                                        {['SMS', 'Email', 'WhatsApp', 'In-App'].map(ch => (
                                            <button key={ch} onClick={() => setNotifyChannel(ch)}
                                                className={cn('px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all', notifyChannel === ch ? 'bg-orange-500 text-white border-orange-500' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-orange-300 hover:bg-orange-50')}>
                                                {ch}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                {/* Template */}
                                <div>
                                    <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2">Message Template</p>
                                    <div className="space-y-2">
                                        {[
                                            `Dear ${a.customer}, your ${a.type} for ${a.product} is due on ${a.dueDate}${a.daysLeft === 0 ? ' TODAY' : ` in ${a.daysLeft} days`}. Please contact us for options.`,
                                            `Alert: Your investment ${a.product} worth ${fmtL(a.amount)} is maturing on ${a.dueDate}. Kindly visit your nearest branch or call us for renewal.`,
                                            `Renewal offer: Dear ${a.customer}, we have a special rate available for your ${a.type}. Please call us to know more.`,
                                        ].map((tmpl, i) => (
                                            <button key={i} onClick={() => setNotifyTemplate(tmpl)}
                                                className={cn('w-full text-left text-[11px] p-3 rounded-xl border transition-all', notifyTemplate === tmpl ? 'border-orange-400 bg-orange-50 dark:bg-orange-900/10 text-orange-700 dark:text-orange-400' : 'border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800/50 text-slate-600 hover:border-orange-300')}>
                                                {tmpl}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                {/* Custom */}
                                <div>
                                    <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Or type custom message</p>
                                    <textarea value={notifyTemplate} onChange={e => setNotifyTemplate(e.target.value)} rows={3} placeholder="Type custom message..."
                                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400/50 resize-none" />
                                </div>
                                {/* Preview */}
                                {notifyTemplate && (
                                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">{notifyChannel} Preview → {a.customer}</p>
                                        <p className="text-[11px] text-slate-700 dark:text-slate-300">{notifyTemplate}</p>
                                        <p className="text-[9px] text-slate-400 mt-1">{notifyTemplate.length} chars</p>
                                    </div>
                                )}
                                {!notifySent
                                    ? <button disabled={!notifyTemplate} onClick={() => setNotifySent(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 text-white text-xs font-bold disabled:opacity-40 hover:bg-orange-600 transition-all shadow-sm"><Send size={13} /> Send {notifyChannel}</button>
                                    : <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-900/30 flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400"><CheckCircle2 size={14} /> {notifyChannel} sent to {a.customer} successfully!</div>}
                            </div>
                        )}

                    </div>
                </AnimatePresence>
            </div>

            {/* Bottom Prev / Next navigation strip */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 shadow-sm">
                <button onClick={() => hasPrev && onSelectAlert(allAlerts[idx - 1])} disabled={!hasPrev}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-40 transition-all">
                    <ChevronLeft size={14} /> {hasPrev ? allAlerts[idx - 1].customer : 'Previous'}
                </button>
                <div className="text-xs text-slate-400 text-center">
                    <span className="font-bold text-slate-600 dark:text-slate-300">{idx + 1}</span> of {allAlerts.length} alerts
                </div>
                <button onClick={() => hasNext && onSelectAlert(allAlerts[idx + 1])} disabled={!hasNext}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-40 transition-all">
                    {hasNext ? allAlerts[idx + 1].customer : 'Next'} <ChevronRight size={14} />
                </button>
            </div>
        </div>
    );
}
