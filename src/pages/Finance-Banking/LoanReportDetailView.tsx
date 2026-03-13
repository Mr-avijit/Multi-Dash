import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, Download, FileText, CheckCircle2, AlertTriangle,
    TrendingDown, Calculator, Shield, Clock, BarChart3,
    Calendar, RefreshCw, Info, ChevronRight, Landmark, User,
    MapPin, Phone, CreditCard, Activity, Percent, DollarSign, Edit
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, LineChart, Line, ComposedChart
} from 'recharts';

export interface LoanRecord {
    id: string; ref: string; borrower: string;
    category: string; status: string;
    principal: number; outstanding: number;
    emi: number; rate: number; tenure: number;
    disbursed: string; nextDue: string;
    dpd: number; branch: string;
}

interface Props { loan: LoanRecord; onBack: () => void; }
type TabKey = 'overview' | 'statement' | 'payments' | 'npa';
type ActionType = 'close' | 'foreclose' | 'settlement' | null;

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });
const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;
const fmtCr = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : fmt(n);
const inputCls = 'w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40';

const CAT_COLOR: Record<string, string> = {
    Home: '#1d4ed8', Business: '#059669', Personal: '#f59e0b',
    Auto: '#0ea5e9', Gold: '#d97706', Education: '#7c3aed',
};

function buildSchedule(outstanding: number, rate: number, emi: number) {
    const r = rate / 100 / 12;
    const rows = [];
    let bal = outstanding;
    const now = new Date(2025, 2, 6);
    for (let i = 0; i < Math.min(12, 60) && bal > 0; i++) {
        const interest = Math.round(bal * r);
        const principal = Math.min(emi - interest, bal);
        bal = Math.max(0, bal - principal);
        const due = new Date(now); due.setMonth(due.getMonth() + i);
        rows.push({ no: i + 1, due: due.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }), emi, interest, principal, balance: bal });
    }
    return rows;
}

const PAYMENT_HIST = [
    { m: 'Sep', due: 1, paid: 1, status: 'on-time', method: 'Auto Debit' },
    { m: 'Oct', due: 1, paid: 1, status: 'on-time', method: 'Auto Debit' },
    { m: 'Nov', due: 1, paid: 1, status: 'on-time', method: 'NEFT' },
    { m: 'Dec', due: 1, paid: 0.5, status: 'late', method: 'Branch' },
    { m: 'Jan', due: 1, paid: 1, status: 'on-time', method: 'Auto Debit' },
    { m: 'Feb', due: 1, paid: 1, status: 'on-time', method: 'Auto Debit' },
];

const ChartTip = ({ active, payload, label }: any) => {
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

export default function LoanReportDetailView({ loan, onBack }: Props) {
    const [activeTab, setActiveTab] = useState<TabKey>('overview');
    const [action, setAction] = useState<ActionType>(null);
    const [submitted, setSubmitted] = useState(false);
    const [closeForm, setCloseForm] = useState({ reason: 'Full repayment', paymode: 'NEFT', refNo: '', date: '', confirm: false });
    const [foreForm, setForeForm] = useState({ reason: '', paymode: 'RTGS', refNo: '', acked: false, date: '' });
    const [settleForm, setSettleForm] = useState({ amt: '', reason: 'Financial hardship', paymode: 'NEFT', refNo: '', acked: false, date: '' });

    const color = CAT_COLOR[loan.category] ?? '#1d4ed8';
    const repaidAmt = loan.principal - loan.outstanding;
    const repaidPct = Math.round((repaidAmt / loan.principal) * 100);
    const foreclosurePenalty = Math.round(loan.outstanding * 0.02);
    const foreclosureTotal = loan.outstanding + foreclosurePenalty;
    const settlementOffer = Math.round(loan.outstanding * 0.85);
    const settlementHaircut = loan.outstanding - settlementOffer;
    const schedule = buildSchedule(loan.outstanding, loan.rate, loan.emi);
    const history = PAYMENT_HIST.map(p => ({ ...p, due: loan.emi, paid: p.status === 'late' ? Math.round(loan.emi * 0.5) : loan.emi }));
    const balTrend = schedule.slice(0, 6).map((r, i) => ({ m: `M${i + 1}`, principal: r.principal, interest: r.interest, balance: r.balance }));

    React.useEffect(() => { setSettleForm(f => ({ ...f, amt: settlementOffer.toString() })); }, [settlementOffer]);

    const tabs: { key: TabKey; label: string }[] = [
        { key: 'overview', label: 'Overview' },
        { key: 'statement', label: 'Loan Statement' },
        { key: 'payments', label: 'Payment History' },
        { key: 'npa', label: 'NPA & Alerts' },
    ];

    const ST_CFG: Record<string, string> = {
        Active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
        Closed: 'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-slate-400',
        NPA: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400',
        Restructured: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400',
    };

    return (
        <div className="space-y-6 pb-12">
            {/* ── Header ── */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <button onClick={onBack}
                        className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-300 shadow-sm transition-all">
                        <ArrowLeft size={16} />
                    </button>
                    <div>
                        <div className="flex items-center gap-2 text-xs text-slate-400 mb-0.5">
                            <span className="hover:text-blue-600 cursor-pointer" onClick={onBack}>Loan Reports</span>
                            <ChevronRight size={11} />
                            <span className="font-semibold text-slate-700 dark:text-slate-300">Loan Detail</span>
                        </div>
                        <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md" style={{ background: color }}>
                                <Landmark size={14} />
                            </div>
                            {loan.category} Loan — {loan.borrower}
                        </h1>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono bg-slate-100 dark:bg-neutral-800 text-slate-500 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                        <FileText size={11} />{loan.ref}
                    </span>
                    <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded-full', ST_CFG[loan.status] ?? 'bg-slate-100 text-slate-500')}>{loan.status}</span>
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
                        <Download size={13} /> Statement
                    </button>
                </div>
            </motion.div>

            {/* ── Hero Card ── */}
            <motion.div {...fd(0.05)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                <div className="grid sm:grid-cols-3 gap-6 mb-5">
                    {/* Borrower Info */}
                    <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-lg font-black shadow-md flex-shrink-0" style={{ background: color }}>
                            {loan.borrower[0]}
                        </div>
                        <div>
                            <p className="text-sm font-black text-slate-900 dark:text-white">{loan.borrower}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{loan.ref}</p>
                            <p className="text-[10px] text-slate-400"><MapPin size={9} className="inline mr-0.5" />{loan.branch}</p>
                            <p className="text-[10px] text-slate-400">Disbursed: {loan.disbursed}</p>
                        </div>
                    </div>
                    {/* Outstanding */}
                    <div className="text-center">
                        <p className="text-[11px] text-slate-400 mb-1">Outstanding Balance</p>
                        <p className="text-3xl font-black text-slate-900 dark:text-white">{fmtCr(loan.outstanding)}</p>
                        <p className="text-[10px] text-slate-400 mt-1">of {fmtCr(loan.principal)} sanctioned</p>
                        <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden mt-2">
                            <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${repaidPct}%` }} transition={{ duration: 1, ease: 'easeOut' }} style={{ background: color }} />
                        </div>
                        <p className="text-[10px] font-bold mt-1" style={{ color }}>{repaidPct}% repaid</p>
                    </div>
                    {/* Key Metrics */}
                    <div className="space-y-2">
                        {[
                            { l: 'EMI', v: fmt(loan.emi) },
                            { l: 'Interest Rate', v: `${loan.rate}% p.a.` },
                            { l: 'Tenure', v: `${loan.tenure} months` },
                            { l: 'Next Due', v: loan.nextDue, warn: loan.nextDue === 'Overdue' },
                        ].map(m => (
                            <div key={m.l} className="flex justify-between text-xs">
                                <span className="text-slate-400">{m.l}</span>
                                <span className={cn('font-bold', m.warn ? 'text-rose-600' : 'text-slate-800 dark:text-white')}>{m.v}</span>
                            </div>
                        ))}
                    </div>
                </div>
                {/* KPI Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100 dark:border-neutral-800">
                    {[
                        { l: 'Sanctioned', v: fmtCr(loan.principal), color: 'text-slate-800 dark:text-white' },
                        { l: 'Repaid', v: fmtCr(repaidAmt), color: 'text-emerald-600' },
                        { l: 'DPD', v: loan.dpd === 0 ? '0 days' : `${loan.dpd} days`, color: loan.dpd === 0 ? 'text-emerald-600' : loan.dpd > 90 ? 'text-rose-600' : 'text-amber-600' },
                        { l: 'Category', v: loan.category, color: 'text-blue-600' },
                    ].map(k => (
                        <div key={k.l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                            <p className="text-[10px] text-slate-400 mb-0.5">{k.l}</p>
                            <p className={cn('text-sm font-black', k.color)}>{k.v}</p>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* ── Tabs ── */}
            <motion.div {...fd(0.1)} className="flex gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-2xl w-fit overflow-x-auto">
                {tabs.map(t => (
                    <button key={t.key} onClick={() => { setActiveTab(t.key); setAction(null); setSubmitted(false); }}
                        className={cn('px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all',
                            activeTab === t.key ? 'bg-white dark:bg-neutral-900 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700')}>
                        {t.label}
                    </button>
                ))}
            </motion.div>

            {/* ── OVERVIEW TAB ── */}
            {activeTab === 'overview' && (
                <motion.div {...fd(0.12)} className="space-y-5">
                    {/* Actions */}
                    <div>
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Loan Management Actions</p>
                        <div className="grid sm:grid-cols-3 gap-4">
                            {([
                                { key: 'close' as ActionType, label: 'Loan Closure', icon: <CheckCircle2 size={18} />, c: 'emerald', desc: 'Close after full payment of outstanding amount.' },
                                { key: 'foreclose' as ActionType, label: 'Foreclosure', icon: <TrendingDown size={18} />, c: 'amber', desc: 'Early closure with 2% pre-payment penalty.' },
                                { key: 'settlement' as ActionType, label: 'Loan Settlement', icon: <Calculator size={18} />, c: 'rose', desc: 'Settle at reduced amount — affects CIBIL score.' },
                            ]).map(a => (
                                <button key={a.key as string} onClick={() => { setAction(a.key); setSubmitted(false); }}
                                    className={cn('p-4 rounded-2xl border-2 text-left transition-all hover:shadow-md',
                                        action === a.key ? `border-${a.c}-400 bg-${a.c}-50 dark:bg-${a.c}-900/10` : 'border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 hover:border-slate-200')}>
                                    <div className="flex items-center gap-2.5 mb-2">
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-${a.c}-50 dark:bg-${a.c}-900/20`}>
                                            <span className={`text-${a.c}-600`}>{a.icon}</span>
                                        </div>
                                        <span className="text-sm font-bold text-slate-800 dark:text-white">{a.label}</span>
                                    </div>
                                    <p className="text-xs text-slate-500">{a.desc}</p>
                                </button>
                            ))}
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {action && !submitted && (
                            <motion.div key={action as string} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                                className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                                {/* CLOSE */}
                                {action === 'close' && (
                                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center"><CheckCircle2 size={18} className="text-emerald-600" /></div>
                                            <div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Loan Closure Request</h3><p className="text-xs text-slate-400">Full outstanding payment</p></div>
                                        </div>
                                        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 flex items-center justify-between">
                                            <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-400">Total Amount Due</p>
                                            <p className="text-xl font-black text-emerald-700 dark:text-emerald-400">{fmt(loan.outstanding)}</p>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Reason</label>
                                                <select className={inputCls} value={closeForm.reason} onChange={e => setCloseForm(f => ({ ...f, reason: e.target.value }))}>
                                                    {['Full repayment', 'Refinancing', 'Sale of asset', 'Other'].map(r => <option key={r}>{r}</option>)}
                                                </select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Payment Mode</label>
                                                <select className={inputCls} value={closeForm.paymode} onChange={e => setCloseForm(f => ({ ...f, paymode: e.target.value }))}>
                                                    {['NEFT', 'RTGS', 'IMPS', 'Cheque', 'Cash'].map(m => <option key={m}>{m}</option>)}
                                                </select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">UTR / Ref No.</label>
                                                <input className={inputCls} required placeholder="UTR reference number" value={closeForm.refNo} onChange={e => setCloseForm(f => ({ ...f, refNo: e.target.value }))} /></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Payment Date</label>
                                                <input type="date" className={inputCls} required value={closeForm.date} onChange={e => setCloseForm(f => ({ ...f, date: e.target.value }))} /></div>
                                        </div>
                                        <label className="flex items-start gap-2.5 cursor-pointer">
                                            <input type="checkbox" required className="mt-0.5 accent-emerald-600" checked={closeForm.confirm} onChange={e => setCloseForm(f => ({ ...f, confirm: e.target.checked }))} />
                                            <span className="text-xs text-slate-500">I confirm the full amount of <strong>{fmt(loan.outstanding)}</strong> has been received and the loan is eligible for closure.</span>
                                        </label>
                                        <div className="flex justify-end gap-3">
                                            <button type="button" onClick={() => setAction(null)} className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                                            <button type="submit" className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all"><CheckCircle2 size={13} />Submit Closure</button>
                                        </div>
                                    </form>
                                )}

                                {/* FORECLOSE */}
                                {action === 'foreclose' && (
                                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center"><TrendingDown size={18} className="text-amber-600" /></div>
                                            <div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Foreclosure Request</h3><p className="text-xs text-slate-400">Early closure with 2% penalty</p></div>
                                        </div>
                                        <div className="grid grid-cols-3 gap-3">
                                            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100"><p className="text-[10px] text-slate-400 mb-0.5">Outstanding</p><p className="text-sm font-black text-slate-800 dark:text-white">{fmt(loan.outstanding)}</p></div>
                                            <div className="p-3 rounded-xl bg-amber-50 border border-amber-100"><p className="text-[10px] text-amber-600 mb-0.5">Penalty (2%)</p><p className="text-sm font-black text-amber-700">{fmt(foreclosurePenalty)}</p></div>
                                            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100"><p className="text-[10px] text-emerald-600 mb-0.5">Total Payable</p><p className="text-sm font-black text-emerald-700">{fmt(foreclosureTotal)}</p></div>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Reason</label>
                                                <select className={inputCls} value={foreForm.reason} onChange={e => setForeForm(f => ({ ...f, reason: e.target.value }))}>
                                                    <option value="">Select...</option>
                                                    {['Sale of property', 'Lower rate refinancing', 'Windfall income', 'Transfer', 'Other'].map(r => <option key={r}>{r}</option>)}
                                                </select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Payment Mode</label>
                                                <select className={inputCls} value={foreForm.paymode} onChange={e => setForeForm(f => ({ ...f, paymode: e.target.value }))}>
                                                    {['RTGS', 'NEFT', 'DD'].map(m => <option key={m}>{m}</option>)}
                                                </select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">UTR / DD No.</label>
                                                <input className={inputCls} required placeholder="UTR / DD number" value={foreForm.refNo} onChange={e => setForeForm(f => ({ ...f, refNo: e.target.value }))} /></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Payment Date</label>
                                                <input type="date" className={inputCls} required value={foreForm.date} onChange={e => setForeForm(f => ({ ...f, date: e.target.value }))} /></div>
                                        </div>
                                        <label className="flex items-start gap-2.5 cursor-pointer p-3 rounded-xl border border-amber-200 bg-amber-50/50">
                                            <input type="checkbox" required className="mt-0.5 accent-amber-600" checked={foreForm.acked} onChange={e => setForeForm(f => ({ ...f, acked: e.target.checked }))} />
                                            <span className="text-xs text-slate-500">I acknowledge a 2% pre-payment penalty of <strong>{fmt(foreclosurePenalty)}</strong>. Total payable: <strong>{fmt(foreclosureTotal)}</strong>.</span>
                                        </label>
                                        <div className="flex justify-end gap-3">
                                            <button type="button" onClick={() => setAction(null)} className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                                            <button type="submit" className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl bg-amber-600 hover:bg-amber-700 text-white shadow-sm transition-all"><TrendingDown size={13} />Submit Foreclosure</button>
                                        </div>
                                    </form>
                                )}

                                {/* SETTLEMENT */}
                                {action === 'settlement' && (
                                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center"><Calculator size={18} className="text-rose-600" /></div>
                                            <div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Loan Settlement</h3><p className="text-xs text-slate-400">Negotiated reduced amount</p></div>
                                        </div>
                                        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-2">
                                            <AlertTriangle size={13} className="text-rose-600 flex-shrink-0 mt-0.5" />
                                            <p className="text-xs text-rose-700">Settlement will be reported to CIBIL as <strong>"Settled"</strong> — this negatively impacts credit score.</p>
                                        </div>
                                        <div className="grid grid-cols-3 gap-3">
                                            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100"><p className="text-[10px] text-slate-400 mb-0.5">Outstanding</p><p className="text-sm font-black text-slate-800 dark:text-white">{fmt(loan.outstanding)}</p></div>
                                            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100"><p className="text-[10px] text-emerald-600 mb-0.5">Offer (85%)</p><p className="text-sm font-black text-emerald-700">{fmt(settlementOffer)}</p></div>
                                            <div className="p-3 rounded-xl bg-rose-50 border border-rose-100"><p className="text-[10px] text-rose-600 mb-0.5">Write-off</p><p className="text-sm font-black text-rose-600">{fmt(settlementHaircut)}</p></div>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Settlement Amount (₹)</label>
                                                <input className={inputCls} required value={settleForm.amt} onChange={e => setSettleForm(f => ({ ...f, amt: e.target.value }))} /></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Reason</label>
                                                <select className={inputCls} value={settleForm.reason} onChange={e => setSettleForm(f => ({ ...f, reason: e.target.value }))}>
                                                    {['Financial hardship', 'NPA resolution', 'Legal settlement', 'Medical emergency', 'Job loss', 'Other'].map(r => <option key={r}>{r}</option>)}
                                                </select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Payment Mode</label>
                                                <select className={inputCls} value={settleForm.paymode} onChange={e => setSettleForm(f => ({ ...f, paymode: e.target.value }))}>
                                                    {['NEFT', 'RTGS', 'DD', 'Cheque'].map(m => <option key={m}>{m}</option>)}
                                                </select></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">UTR / Cheque No.</label>
                                                <input className={inputCls} required placeholder="Transaction reference" value={settleForm.refNo} onChange={e => setSettleForm(f => ({ ...f, refNo: e.target.value }))} /></div>
                                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Settlement Date</label>
                                                <input type="date" className={inputCls} required value={settleForm.date} onChange={e => setSettleForm(f => ({ ...f, date: e.target.value }))} /></div>
                                        </div>
                                        <label className="flex items-start gap-2.5 cursor-pointer p-3 rounded-xl border border-rose-200 bg-rose-50/50">
                                            <input type="checkbox" required className="mt-0.5 accent-rose-600" checked={settleForm.acked} onChange={e => setSettleForm(f => ({ ...f, acked: e.target.checked }))} />
                                            <span className="text-xs text-slate-500">I acknowledge the write-off of <strong>{fmt(settlementHaircut)}</strong> and CIBIL reporting as "Settled".</span>
                                        </label>
                                        <div className="flex justify-end gap-3">
                                            <button type="button" onClick={() => setAction(null)} className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                                            <button type="submit" className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-700 text-white shadow-sm transition-all"><Calculator size={13} />Submit Settlement</button>
                                        </div>
                                    </form>
                                )}
                            </motion.div>
                        )}

                        {submitted && (
                            <motion.div key="ok" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                                className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-10 flex flex-col items-center gap-4 text-center">
                                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                                    <CheckCircle2 size={28} className="text-emerald-600" />
                                </div>
                                <div>
                                    <h3 className="text-base font-black text-slate-900 dark:text-white">Request Submitted</h3>
                                    <p className="text-sm text-slate-500 mt-1">Your {action === 'close' ? 'closure' : action === 'foreclose' ? 'foreclosure' : 'settlement'} request is pending approval.</p>
                                    <p className="text-xs text-slate-400 mt-1 font-mono">Ref: FCB-{Date.now().toString().slice(-8)}</p>
                                </div>
                                <button onClick={() => { setSubmitted(false); setAction(null); }}
                                    className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-all">
                                    Back to Overview
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Loan Info Grid */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Loan Information</p>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                            {[
                                { l: 'Loan Reference', v: loan.ref },
                                { l: 'Borrower', v: loan.borrower },
                                { l: 'Branch', v: loan.branch },
                                { l: 'Category', v: loan.category },
                                { l: 'Principal Amount', v: fmtCr(loan.principal) },
                                { l: 'Outstanding', v: fmtCr(loan.outstanding) },
                                { l: 'Monthly EMI', v: fmt(loan.emi) },
                                { l: 'Interest Rate', v: `${loan.rate}% p.a.` },
                                { l: 'Tenure', v: `${loan.tenure} months` },
                                { l: 'Disbursement Date', v: loan.disbursed },
                                { l: 'Next Due Date', v: loan.nextDue },
                                { l: 'DPD (Days Past Due)', v: loan.dpd === 0 ? 'Nil' : `${loan.dpd} days` },
                            ].map(r => (
                                <div key={r.l} className="flex flex-col gap-0.5 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <span className="text-[10px] text-slate-400 uppercase tracking-wide">{r.l}</span>
                                    <span className="font-bold text-slate-800 dark:text-white">{r.v}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ── STATEMENT TAB ── */}
            {activeTab === 'statement' && (
                <motion.div {...fd(0.1)} className="space-y-5">
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Principal vs Interest Breakup (Next 6 EMIs)</p>
                        <p className="text-[11px] text-slate-400 mb-4">Monthly allocation of EMI amount</p>
                        <div className="h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={balTrend} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                    <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                                    <Tooltip content={<ChartTip />} />
                                    <Bar isAnimationActive dataKey="principal" name="Principal" fill={color} radius={[4, 4, 0, 0]} barSize={20} />
                                    <Bar isAnimationActive dataKey="interest" name="Interest" fill="#f87171" radius={[4, 4, 0, 0]} barSize={20} opacity={0.8} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                        <div className="flex items-center justify-between px-5 pt-5 pb-4">
                            <div><p className="text-sm font-bold text-slate-800 dark:text-white">Amortization Schedule</p><p className="text-[11px] text-slate-400">Next {schedule.length} EMIs</p></div>
                            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all"><Download size={13} />Download</button>
                        </div>
                        <div className="overflow-x-auto px-5 pb-5">
                            <table className="w-full text-left min-w-[560px]">
                                <thead><tr className="border-b border-slate-100 dark:border-neutral-800">
                                    {['#', 'Due Date', 'EMI', 'Principal', 'Interest', 'Balance'].map(h => <th key={h} className="text-[10px] font-semibold text-slate-400 pb-3 pr-4 uppercase tracking-wider">{h}</th>)}
                                </tr></thead>
                                <tbody>
                                    {schedule.map((r, i) => (
                                        <tr key={r.no} className={cn('border-b border-slate-50 dark:border-neutral-800/50 last:border-0 transition-colors', i === 0 ? 'bg-blue-50/50 dark:bg-blue-900/10' : 'hover:bg-slate-50/50 dark:hover:bg-neutral-800/30')}>
                                            <td className="py-3 pr-4 text-[10px] font-mono text-slate-400">{String(r.no).padStart(2, '0')}</td>
                                            <td className="py-3 pr-4 text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">{r.due}</td>
                                            <td className="py-3 pr-4 text-xs font-bold text-slate-800 dark:text-white">{fmt(r.emi)}</td>
                                            <td className="py-3 pr-4 text-xs font-semibold" style={{ color }}>{fmt(r.principal)}</td>
                                            <td className="py-3 pr-4 text-xs font-semibold text-rose-500">{fmt(r.interest)}</td>
                                            <td className="py-3 text-xs font-semibold text-slate-700 dark:text-slate-300">{fmt(r.balance)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ── PAYMENTS TAB ── */}
            {activeTab === 'payments' && (
                <motion.div {...fd(0.1)} className="space-y-5">
                    <div className="grid sm:grid-cols-3 gap-4">
                        {[
                            { l: 'On-Time Payments', v: `${history.filter(p => p.status === 'on-time').length}/${history.length}`, c: 'text-emerald-600', bg: 'bg-emerald-50', icon: <CheckCircle2 size={18} /> },
                            { l: 'Total Paid (6M)', v: fmtCr(history.reduce((s, p) => s + p.paid, 0)), c: 'text-blue-600', bg: 'bg-blue-50', icon: <BarChart3 size={18} /> },
                            { l: 'Late Payments', v: `${history.filter(p => p.status !== 'on-time').length}`, c: 'text-amber-600', bg: 'bg-amber-50', icon: <Clock size={18} /> },
                        ].map(s => (
                            <div key={s.l} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex items-center gap-4">
                                <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', s.bg)}><span className={s.c}>{s.icon}</span></div>
                                <div><p className="text-[10px] text-slate-400">{s.l}</p><p className={cn('text-base font-black mt-0.5', s.c)}>{s.v}</p></div>
                            </div>
                        ))}
                    </div>
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">EMI Due vs Paid (Last 6 Months)</p>
                        <div className="h-[180px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={history} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                    <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                                    <Tooltip content={<ChartTip />} />
                                    <Bar isAnimationActive dataKey="due" name="Due" fill="#e2e8f0" radius={[4, 4, 0, 0]} barSize={18} />
                                    <Bar isAnimationActive dataKey="paid" name="Paid" fill={color} radius={[4, 4, 0, 0]} barSize={18} opacity={0.85} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                        <div className="px-5 pt-5 pb-4"><p className="text-sm font-bold text-slate-800 dark:text-white">Payment History</p></div>
                        <div className="overflow-x-auto px-5 pb-5">
                            <table className="w-full text-left min-w-[480px]">
                                <thead><tr className="border-b border-slate-100 dark:border-neutral-800">
                                    {['Month', 'EMI Due', 'Paid', 'Method', 'Status'].map(h => <th key={h} className="text-[10px] font-semibold text-slate-400 pb-3 pr-4 uppercase tracking-wider">{h}</th>)}
                                </tr></thead>
                                <tbody>
                                    {history.map(p => (
                                        <tr key={p.m} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                                            <td className="py-3 pr-4 text-xs font-semibold text-slate-700 dark:text-slate-300">{p.m} 2024</td>
                                            <td className="py-3 pr-4 text-xs text-slate-500">{fmt(p.due)}</td>
                                            <td className="py-3 pr-4 text-xs font-bold text-slate-800 dark:text-white">{fmt(p.paid)}</td>
                                            <td className="py-3 pr-4 text-[10px] text-slate-400">{p.method}</td>
                                            <td className="py-3"><span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', p.status === 'on-time' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400')}>
                                                {p.status === 'on-time' ? '✓ On Time' : '⚠ Late'}
                                            </span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ── NPA TAB ── */}
            {activeTab === 'npa' && (
                <motion.div {...fd(0.1)} className="space-y-5">
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <div className="flex items-start gap-4">
                            <div className={cn('w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0', loan.dpd > 90 ? 'bg-red-100 dark:bg-red-900/30' : 'bg-emerald-100 dark:bg-emerald-900/20')}>
                                {loan.dpd > 90 ? <AlertTriangle size={24} className="text-red-600" /> : <Shield size={24} className="text-emerald-600" />}
                            </div>
                            <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-3 mb-2">
                                    <h3 className="text-sm font-bold text-slate-800 dark:text-white">NPA Classification</h3>
                                    <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide', loan.dpd > 90 ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700')}>
                                        {loan.dpd > 90 ? 'NPA Declared' : loan.dpd > 0 ? 'SMA-1 (Watchlist)' : 'Standard Asset'}
                                    </span>
                                </div>
                                <p className="text-xs text-slate-500">
                                    {loan.dpd > 90 ? `Classified as NPA. ${loan.dpd} days overdue. Immediate resolution required.`
                                        : loan.dpd > 0 ? `${loan.dpd} days overdue. NPA risk in ${90 - loan.dpd} days if not resolved.`
                                            : 'Loan is performing normally. No overdue. No NPA risk.'}
                                </p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
                            {[
                                { l: 'DPD', v: `${loan.dpd} days`, c: loan.dpd === 0 ? 'text-emerald-600' : 'text-rose-600' },
                                { l: 'Classification', v: loan.dpd > 90 ? 'NPA' : loan.dpd > 0 ? 'SMA-1' : 'Standard', c: 'text-slate-800 dark:text-white' },
                                { l: 'Provisioning', v: loan.dpd > 90 ? '15%' : '0%', c: 'text-amber-600' },
                                { l: 'Provision Amt', v: loan.dpd > 90 ? fmtCr(loan.outstanding * 0.15) : '—', c: 'text-slate-800 dark:text-white' },
                            ].map(s => (
                                <div key={s.l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <p className="text-[10px] text-slate-400 mb-1">{s.l}</p>
                                    <p className={cn('text-sm font-black', s.c)}>{s.v}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4">NPA Classification Timeline</h3>
                        <div className="space-y-2.5">
                            {[
                                { stage: 'Standard Asset', dpd: '0 days', active: loan.dpd === 0, c: 'emerald' },
                                { stage: 'SMA-0', dpd: '1–30 days', active: loan.dpd > 0 && loan.dpd <= 30, c: 'yellow' },
                                { stage: 'SMA-1', dpd: '31–60 days', active: loan.dpd > 30 && loan.dpd <= 60, c: 'amber' },
                                { stage: 'SMA-2', dpd: '61–90 days', active: loan.dpd > 60 && loan.dpd <= 90, c: 'orange' },
                                { stage: 'NPA / Sub-Standard', dpd: '90+ days', active: loan.dpd > 90, c: 'red' },
                            ].map(s => (
                                <div key={s.stage} className={cn('flex items-center gap-4 p-3 rounded-xl', s.active ? 'bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700' : 'bg-slate-50 dark:bg-neutral-800/30')}>
                                    <div className={cn('w-3 h-3 rounded-full flex-shrink-0', s.active ? (s.c === 'emerald' ? 'bg-emerald-500' : s.c === 'red' ? 'bg-red-500' : 'bg-amber-500') : 'bg-slate-200 dark:bg-neutral-700')} />
                                    <div className="flex-1 flex items-center justify-between">
                                        <span className={cn('text-xs font-semibold', s.active ? 'text-slate-800 dark:text-white' : 'text-slate-400')}>{s.stage}</span>
                                        <span className={cn('text-[10px]', s.active ? 'text-slate-600 dark:text-slate-400 font-medium' : 'text-slate-300 dark:text-slate-600')}>{s.dpd}</span>
                                    </div>
                                    {s.active && <span className="text-[10px] font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded-full">CURRENT</span>}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4">System Alerts</h3>
                        <div className="space-y-3">
                            {[
                                { msg: loan.dpd > 0 ? `EMI overdue by ${loan.dpd} days — late fees applicable.` : 'No overdue EMIs. Account is current.', type: loan.dpd > 0 ? 'warn' : 'ok' },
                                { msg: 'Insurance policy linked. Coverage active through Dec 2027.', type: 'ok' },
                                { msg: `Repaid ${repaidPct}% of sanctioned amount. Continue repayment schedule.`, type: 'info' },
                                { msg: 'CIBIL reporting: Last updated 28 Feb 2025. No adverse remarks.', type: 'ok' },
                            ].map((a, i) => (
                                <div key={i} className={cn('flex items-start gap-3 p-3 rounded-xl',
                                    a.type === 'warn' ? 'bg-amber-50 border border-amber-200' :
                                        a.type === 'ok' ? 'bg-emerald-50 border border-emerald-100' : 'bg-sky-50 border border-sky-100')}>
                                    {a.type === 'warn' ? <AlertTriangle size={14} className="text-amber-600 flex-shrink-0 mt-0.5" />
                                        : a.type === 'ok' ? <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                                            : <Info size={14} className="text-sky-600 flex-shrink-0 mt-0.5" />}
                                    <p className="text-xs text-slate-600 dark:text-slate-400">{a.msg}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
