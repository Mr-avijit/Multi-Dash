import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, Download, FileText, CheckCircle2, AlertCircle,
    Calendar, TrendingDown, Calculator, Check, AlertTriangle,
    Home, Car, Briefcase, BarChart3, Clock, RefreshCw, Info,
    Shield
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

export interface LoanProduct {
    type: string; outstanding: number; emi: number; tenure: string;
    rate: string; icon: React.ReactNode; color: string; loanNumber: string;
    sanctionedAmount: number; disbursedDate: string; nextDueDate: string;
    totalPaid: number; overdueDays: number;
}

interface Props { loan: LoanProduct; onBack: () => void; }
type ActionType = 'close' | 'foreclose' | 'settlement' | null;

const fadeUp = (d = 0) => ({
    initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 },
    transition: { duration: 0.38, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any },
});

function Card({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
    return (
        <div {...fadeUp(delay)} className={cn(
            'bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm', className
        )}>{children}</div>
    );
}

const inputClass = "w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 focus:border-indigo-400 transition-all";
function FF({ label, children }: { label: string; children: React.ReactNode }) {
    return <div className="flex flex-col gap-1.5"><label className="text-xs font-semibold text-slate-600 dark:text-slate-400">{label}</label>{children}</div>;
}

const fmt = (v: number) => `₹${v.toLocaleString('en-IN')}`;
const fmtL = (v: number) => v >= 100000 ? `₹${(v / 100000).toFixed(2)}L` : fmt(v);

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-semibold mb-1 text-slate-700 dark:text-white">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                    <span className="text-slate-500">{p.name}:</span>
                    <span className="font-bold text-slate-800 dark:text-white">₹{Number(p.value).toLocaleString('en-IN')}</span>
                </div>
            ))}
        </div>
    );
};

// ─── Generate amortization schedule ──────────────────────────────────────────
function buildSchedule(outstanding: number, rateStr: string, emi: number) {
    const r = parseFloat(rateStr) / 100 / 12;
    const rows = [];
    let bal = outstanding;
    const now = new Date(2025, 2, 5);
    for (let i = 0; i < Math.min(12, 60) && bal > 0; i++) {
        const interest = Math.round(bal * r);
        const principal = Math.min(emi - interest, bal);
        bal = Math.max(0, bal - principal);
        const due = new Date(now); due.setMonth(due.getMonth() + i);
        rows.push({
            no: i + 1,
            due: due.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
            emi, interest, principal, balance: bal,
        });
    }
    return rows;
}

// ─── Generate payment history ─────────────────────────────────────────────────
const payHist = [
    { month: 'Sep 2024', due: 0, paid: 0, status: 'on-time', method: 'Auto Debit' },
    { month: 'Oct 2024', due: 0, paid: 0, status: 'on-time', method: 'Auto Debit' },
    { month: 'Nov 2024', due: 0, paid: 0, status: 'on-time', method: 'NEFT' },
    { month: 'Dec 2024', due: 0, paid: 0, status: 'late-3', method: 'Branch' },
    { month: 'Jan 2025', due: 0, paid: 0, status: 'on-time', method: 'Auto Debit' },
    { month: 'Feb 2025', due: 0, paid: 0, status: 'on-time', method: 'Auto Debit' },
];

export default function LoanDetail({ loan, onBack }: Props) {
    const [activeTab, setActiveTab] = useState<'overview' | 'statement' | 'payments' | 'npa'>('overview');
    const [action, setAction] = useState<ActionType>(null);
    const [submitted, setSubmitted] = useState(false);

    const repaidPct = Math.round((loan.totalPaid / loan.sanctionedAmount) * 100);
    const foreclosurePenalty = Math.round(loan.outstanding * 0.02);
    const foreclosureTotal = loan.outstanding + foreclosurePenalty;
    const settlementOffer = Math.round(loan.outstanding * 0.85);
    const settlementHaircut = loan.outstanding - settlementOffer;

    const schedule = buildSchedule(loan.outstanding, loan.rate, loan.emi);
    const history = payHist.map(p => ({ ...p, due: loan.emi, paid: p.status === 'late-3' ? Math.round(loan.emi * 0.5) : loan.emi }));
    const balanceTrend = schedule.slice(0, 6).map((r, i) => ({ month: `M${i + 1}`, principal: r.principal, interest: r.interest, balance: r.balance }));

    const [closeForm, setCloseForm] = useState({ reason: 'Full repayment', paymode: 'NEFT', refNo: '', date: '', confirm: false });
    const [foreForm, setForeForm] = useState({ reason: '', paymode: 'RTGS', refNo: '', acked: false, date: '' });
    const [settleForm, setSettleForm] = useState({ amt: settlementOffer.toString(), reason: 'Financial hardship', paymode: 'NEFT', refNo: '', acked: false, date: '' });

    const tabs = [
        { key: 'overview', label: 'Overview' },
        { key: 'statement', label: 'Loan Statement' },
        { key: 'payments', label: 'Payment History' },
        { key: 'npa', label: 'NPA & Alerts' },
    ] as const;

    const actionCfg = {
        close: { label: 'Loan Closure', icon: <CheckCircle2 size={18} />, c: 'emerald', desc: 'Close after full payment of outstanding.' },
        foreclose: { label: 'Foreclosure', icon: <TrendingDown size={18} />, c: 'amber', desc: 'Early closure with 2% pre-payment penalty.' },
        settlement: { label: 'Loan Settlement', icon: <Calculator size={18} />, c: 'rose', desc: 'Settle at reduced amount — affects CIBIL.' },
    } as const;

    const btnCls = (c: string, active: boolean) =>
        active ? `bg-${c}-600 hover:bg-${c}-700 text-white shadow-sm` : `border border-slate-200 dark:border-neutral-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-800`;

    return (
        <div className="space-y-6 pb-10">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <button onClick={onBack} className="w-8 h-8 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-300 shadow-sm transition-all">
                        <ArrowLeft size={15} />
                    </button>
                    <div>
                        <p className="text-xs text-slate-400 dark:text-slate-500">Loans & Cards</p>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">{loan.type}</h1>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="text-xs font-mono bg-slate-100 dark:bg-neutral-800 text-slate-500 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                        <FileText size={12} />{loan.loanNumber}
                    </div>
                    <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 transition-colors shadow-sm">
                        <Download size={13} /> Statement
                    </button>
                </div>
            </div>

            {/* Hero summary */}
            <Card delay={0.05} className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-5">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: loan.color + '20' }}>
                        <span style={{ color: loan.color }}>{React.cloneElement(loan.icon as React.ReactElement, { size: 24 })}</span>
                    </div>
                    <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-base font-bold text-slate-900 dark:text-white">{loan.type}</h2>
                            <span className="text-[10px] bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400 px-2 py-0.5 rounded-full font-semibold">Active</span>
                            {loan.overdueDays > 0 && <span className="text-[10px] bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 px-2 py-0.5 rounded-full font-semibold flex items-center gap-1"><AlertCircle size={9} />{loan.overdueDays}d overdue</span>}
                        </div>
                        <p className="text-xs text-slate-400 mt-1">{loan.rate} p.a. · {loan.tenure} · Disbursed {loan.disbursedDate}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-slate-400">Outstanding</p>
                        <p className="text-2xl font-bold text-slate-900 dark:text-white">{fmtL(loan.outstanding)}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Next EMI: {loan.nextDueDate}</p>
                    </div>
                </div>
                {/* Repayment progress */}
                <div className="mb-5">
                    <div className="flex justify-between text-xs mb-1.5"><span className="text-slate-500">Repayment Progress</span><span className="font-bold text-slate-800 dark:text-white">{repaidPct}% complete</span></div>
                    <div className="h-2.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ backgroundColor: loan.color }} />
                    </div>
                </div>
                {/* KPI grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    {[
                        { l: 'Sanctioned', v: fmtL(loan.sanctionedAmount) },
                        { l: 'Outstanding', v: fmtL(loan.outstanding), hl: 'amber' },
                        { l: 'Monthly EMI', v: fmt(loan.emi) },
                        { l: 'Total Paid', v: fmtL(loan.totalPaid), hl: 'emerald' },
                        { l: 'Next Due', v: loan.nextDueDate },
                        { l: 'Interest Rate', v: loan.rate },
                    ].map(s => (
                        <div key={s.l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                            <p className="text-[10px] text-slate-400 mb-0.5">{s.l}</p>
                            <p className={cn('text-sm font-bold',
                                s.hl === 'amber' ? 'text-amber-600 dark:text-amber-400' :
                                    s.hl === 'emerald' ? 'text-emerald-600 dark:text-emerald-400' :
                                        'text-slate-800 dark:text-white')}>{s.v}</p>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Tabs */}
            <div {...fadeUp(0.1)} className="flex items-center gap-1 bg-slate-100 dark:bg-neutral-800 rounded-xl p-1 w-fit overflow-x-auto">
                {tabs.map(t => (
                    <button key={t.key} onClick={() => { setActiveTab(t.key); setAction(null); setSubmitted(false); }}
                        className={cn('px-4 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap',
                            activeTab === t.key ? 'bg-white dark:bg-neutral-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                        )}>{t.label}</button>
                ))}
            </div>

            {/* ══ OVERVIEW TAB ══════════════════════════════════════════════════ */}
            {activeTab === 'overview' && (
                <div className="space-y-5">
                    <div {...fadeUp(0.1)}>
                        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">Loan Management Actions</p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {(['close', 'foreclose', 'settlement'] as const).map(a => {
                                const cfg = actionCfg[a];
                                return (
                                    <button key={a} onClick={() => { setAction(a); setSubmitted(false); }}
                                        className={cn('p-4 rounded-2xl border-2 text-left transition-all hover:shadow-md',
                                            action === a
                                                ? `border-${cfg.c}-400 bg-${cfg.c}-50 dark:bg-${cfg.c}-900/10 dark:border-${cfg.c}-800`
                                                : 'border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 hover:border-slate-200')}>
                                        <div className="flex items-center gap-2.5 mb-2">
                                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-${cfg.c}-50 dark:bg-${cfg.c}-900/20`}>
                                                <span className={`text-${cfg.c}-600 dark:text-${cfg.c}-400`}>{cfg.icon}</span>
                                            </div>
                                            <span className="text-sm font-bold text-slate-800 dark:text-white">{cfg.label}</span>
                                        </div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{cfg.desc}</p>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {action && !submitted && (
                            <div key={action}
                                className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">

                                {/* CLOSE */}
                                {action === 'close' && (
                                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                                        <div className="flex items-center gap-3 mb-1"><div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center"><CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400" /></div><div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Loan Closure Request</h3><p className="text-xs text-slate-400 mt-0.5">Full outstanding payment</p></div></div>
                                        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30 flex items-center justify-between">
                                            <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-400">Total Amount Due</p>
                                            <p className="text-xl font-bold text-emerald-700 dark:text-emerald-400">{fmt(loan.outstanding)}</p>
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <FF label="Reason"><select className={inputClass} value={closeForm.reason} onChange={e => setCloseForm(f => ({ ...f, reason: e.target.value }))}>
                                                {['Full repayment', 'Refinancing', 'Sale of asset', 'Other'].map(r => <option key={r}>{r}</option>)}
                                            </select></FF>
                                            <FF label="Payment Mode"><select className={inputClass} value={closeForm.paymode} onChange={e => setCloseForm(f => ({ ...f, paymode: e.target.value }))}>
                                                {['NEFT', 'RTGS', 'IMPS', 'Cheque', 'Cash'].map(m => <option key={m}>{m}</option>)}
                                            </select></FF>
                                            <FF label="Transaction / UTR"><input className={inputClass} required placeholder="UTR / Ref No." value={closeForm.refNo} onChange={e => setCloseForm(f => ({ ...f, refNo: e.target.value }))} /></FF>
                                            <FF label="Payment Date"><input type="date" className={inputClass} required value={closeForm.date} onChange={e => setCloseForm(f => ({ ...f, date: e.target.value }))} /></FF>
                                        </div>
                                        <label className="flex items-start gap-2.5 cursor-pointer">
                                            <input type="checkbox" required className="mt-0.5 accent-emerald-600" checked={closeForm.confirm} onChange={e => setCloseForm(f => ({ ...f, confirm: e.target.checked }))} />
                                            <span className="text-xs text-slate-500 dark:text-slate-400">I confirm the full amount of <strong>{fmt(loan.outstanding)}</strong> has been received and the loan is eligible for closure.</span>
                                        </label>
                                        <div className="flex justify-end gap-3"><button type="button" onClick={() => setAction(null)} className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">Cancel</button><button type="submit" className="flex items-center gap-2 px-5 py-2 text-xs font-medium rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors"><CheckCircle2 size={13} />Submit Closure</button></div>
                                    </form>
                                )}

                                {/* FORECLOSE */}
                                {action === 'foreclose' && (
                                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                                        <div className="flex items-center gap-3 mb-1"><div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center"><TrendingDown size={18} className="text-amber-600 dark:text-amber-400" /></div><div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Foreclosure Request</h3><p className="text-xs text-slate-400 mt-0.5">Early closure with 2% penalty</p></div></div>
                                        <div className="grid grid-cols-3 gap-3">
                                            <div className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800"><p className="text-[10px] text-slate-400 mb-1">Outstanding</p><p className="text-sm font-bold text-slate-800 dark:text-white">{fmt(loan.outstanding)}</p></div>
                                            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30"><p className="text-[10px] text-amber-600 dark:text-amber-400 mb-1">Penalty (2%)</p><p className="text-sm font-bold text-amber-700 dark:text-amber-400">{fmt(foreclosurePenalty)}</p></div>
                                            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30"><p className="text-[10px] text-emerald-600 dark:text-emerald-400 mb-1">Total Payable</p><p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">{fmt(foreclosureTotal)}</p></div>
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <FF label="Reason"><select className={inputClass} value={foreForm.reason} onChange={e => setForeForm(f => ({ ...f, reason: e.target.value }))}><option value="">Select...</option>{['Sale of property', 'Lower rate refinancing', 'Windfall income', 'Transfer', 'Other'].map(r => <option key={r}>{r}</option>)}</select></FF>
                                            <FF label="Payment Mode"><select className={inputClass} value={foreForm.paymode} onChange={e => setForeForm(f => ({ ...f, paymode: e.target.value }))}>{['RTGS', 'NEFT', 'DD'].map(m => <option key={m}>{m}</option>)}</select></FF>
                                            <FF label="Transaction / UTR"><input className={inputClass} required placeholder="UTR / DD No." value={foreForm.refNo} onChange={e => setForeForm(f => ({ ...f, refNo: e.target.value }))} /></FF>
                                            <FF label="Payment Date"><input type="date" className={inputClass} required value={foreForm.date} onChange={e => setForeForm(f => ({ ...f, date: e.target.value }))} /></FF>
                                        </div>
                                        <label className="flex items-start gap-2.5 cursor-pointer p-3 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-900/10">
                                            <input type="checkbox" required className="mt-0.5 accent-amber-600" checked={foreForm.acked} onChange={e => setForeForm(f => ({ ...f, acked: e.target.checked }))} />
                                            <span className="text-xs text-slate-500 dark:text-slate-400">I acknowledge a 2% pre-payment penalty of <strong>{fmt(foreclosurePenalty)}</strong>. Total payable: <strong>{fmt(foreclosureTotal)}</strong>.</span>
                                        </label>
                                        <div className="flex justify-end gap-3"><button type="button" onClick={() => setAction(null)} className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">Cancel</button><button type="submit" className="flex items-center gap-2 px-5 py-2 text-xs font-medium rounded-xl bg-amber-600 hover:bg-amber-700 text-white shadow-sm transition-colors"><TrendingDown size={13} />Submit Foreclosure</button></div>
                                    </form>
                                )}

                                {/* SETTLEMENT */}
                                {action === 'settlement' && (
                                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                                        <div className="flex items-center gap-3 mb-1"><div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-900/20 flex items-center justify-center"><Calculator size={18} className="text-rose-600 dark:text-rose-400" /></div><div><h3 className="text-sm font-bold text-slate-800 dark:text-white">Loan Settlement</h3><p className="text-xs text-slate-400 mt-0.5">Negotiated reduced amount</p></div></div>
                                        <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-900/10 border border-rose-200 dark:border-rose-900/30 flex items-start gap-2">
                                            <AlertTriangle size={13} className="text-rose-600 dark:text-rose-400 flex-shrink-0 mt-0.5" />
                                            <p className="text-xs text-rose-700 dark:text-rose-400">Settlement will be reported to CIBIL as "Settled" — this negatively impacts credit score.</p>
                                        </div>
                                        <div className="grid grid-cols-3 gap-3">
                                            <div className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800"><p className="text-[10px] text-slate-400 mb-1">Outstanding</p><p className="text-sm font-bold text-slate-800 dark:text-white">{fmt(loan.outstanding)}</p></div>
                                            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30"><p className="text-[10px] text-emerald-600 dark:text-emerald-400 mb-1">Offer (85%)</p><p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">{fmt(settlementOffer)}</p></div>
                                            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-900/30"><p className="text-[10px] text-rose-600 dark:text-rose-400 mb-1">Write-off</p><p className="text-sm font-bold text-rose-600 dark:text-rose-400">{fmt(settlementHaircut)}</p></div>
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <FF label="Settlement Amount (₹)"><input className={inputClass} required value={settleForm.amt} onChange={e => setSettleForm(f => ({ ...f, amt: e.target.value }))} /></FF>
                                            <FF label="Reason"><select className={inputClass} value={settleForm.reason} onChange={e => setSettleForm(f => ({ ...f, reason: e.target.value }))}>{['Financial hardship', 'NPA resolution', 'Legal settlement', 'Medical emergency', 'Job loss', 'Other'].map(r => <option key={r}>{r}</option>)}</select></FF>
                                            <FF label="Payment Mode"><select className={inputClass} value={settleForm.paymode} onChange={e => setSettleForm(f => ({ ...f, paymode: e.target.value }))}>{['NEFT', 'RTGS', 'DD', 'Cheque'].map(m => <option key={m}>{m}</option>)}</select></FF>
                                            <FF label="Transaction / UTR"><input className={inputClass} required placeholder="UTR / Cheque No." value={settleForm.refNo} onChange={e => setSettleForm(f => ({ ...f, refNo: e.target.value }))} /></FF>
                                            <FF label="Settlement Date"><input type="date" className={inputClass} required value={settleForm.date} onChange={e => setSettleForm(f => ({ ...f, date: e.target.value }))} /></FF>
                                        </div>
                                        <label className="flex items-start gap-2.5 cursor-pointer p-3 rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50/50 dark:bg-rose-900/10">
                                            <input type="checkbox" required className="mt-0.5 accent-rose-600" checked={settleForm.acked} onChange={e => setSettleForm(f => ({ ...f, acked: e.target.checked }))} />
                                            <span className="text-xs text-slate-500 dark:text-slate-400">I acknowledge the write-off of <strong>{fmt(settlementHaircut)}</strong> and CIBIL reporting as "Settled".</span>
                                        </label>
                                        <div className="flex justify-end gap-3"><button type="button" onClick={() => setAction(null)} className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors">Cancel</button><button type="submit" className="flex items-center gap-2 px-5 py-2 text-xs font-medium rounded-xl bg-rose-600 hover:bg-rose-700 text-white shadow-sm transition-colors"><Calculator size={13} />Submit Settlement</button></div>
                                    </form>
                                )}
                            </div>
                        )}

                        {submitted && (
                            <div key="ok"
                                className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-10 flex flex-col items-center gap-4 text-center">
                                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center"><Check size={28} className="text-emerald-600 dark:text-emerald-400" /></div>
                                <div>
                                    <h3 className="text-base font-bold text-slate-900 dark:text-white">Request Submitted</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Your {action === 'close' ? 'closure' : action === 'foreclose' ? 'foreclosure' : 'settlement'} request is pending approval.</p>
                                    <p className="text-xs text-slate-400 mt-1">Ref: FCB-{Date.now().toString().slice(-8).toUpperCase()}</p>
                                </div>
                                <button onClick={onBack} className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"><ArrowLeft size={14} />Back to Profile</button>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            )}

            {/* ══ LOAN STATEMENT TAB ═══════════════════════════════════════════ */}
            {activeTab === 'statement' && (
                <div className="space-y-6">
                    {/* Balance trend chart */}
                    <Card delay={0.1}>
                        <div className="px-5 pt-5 pb-3"><h3 className="text-sm font-semibold text-slate-800 dark:text-white">Principal vs Interest Breakup (Next 6 EMIs)</h3></div>
                        <div className="px-3 pb-5 h-[220px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={balanceTrend} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                                    <Tooltip content={<ChartTip />} />
                                    <Bar isAnimationActive={false} dataKey="principal" name="Principal" fill={loan.color} radius={[4, 4, 0, 0]} barSize={18} />
                                    <Bar isAnimationActive={false} dataKey="interest" name="Interest" fill="#f87171" radius={[4, 4, 0, 0]} barSize={18} opacity={0.7} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>

                    {/* Amortization table */}
                    <Card delay={0.15}>
                        <div className="flex items-center justify-between px-5 pt-5 pb-4">
                            <div><h3 className="text-sm font-semibold text-slate-800 dark:text-white">Loan Statement / Amortization Schedule</h3><p className="text-xs text-slate-400 mt-0.5">Showing next {schedule.length} EMIs</p></div>
                            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 transition-colors"><Download size={13} />Download</button>
                        </div>
                        <div className="overflow-x-auto px-5 pb-5">
                            <table className="w-full text-left min-w-[560px]">
                                <thead><tr className="border-b border-slate-100 dark:border-neutral-800">{['#', 'Due Date', 'EMI', 'Principal', 'Interest', 'Closing Balance'].map(h => <th key={h} className="text-[10px] font-medium text-slate-400 pb-3 pr-4">{h}</th>)}</tr></thead>
                                <tbody>
                                    {schedule.map((r, i) => (
                                        <tr key={r.no}
                                            className={cn('border-b border-slate-50 dark:border-neutral-800/50 last:border-0 transition-colors', i === 0 ? 'bg-indigo-50/50 dark:bg-indigo-900/10 text-indigo-700 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20' : 'hover:bg-slate-50/50 dark:hover:bg-neutral-800/30')}>
                                            <td className="py-3 pr-4 text-[10px] font-mono text-slate-400">{String(r.no).padStart(2, '0')}</td>
                                            <td className="py-3 pr-4 text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">{r.due}</td>
                                            <td className="py-3 pr-4 text-xs font-bold text-slate-800 dark:text-white">{fmt(r.emi)}</td>
                                            <td className="py-3 pr-4 text-xs font-semibold" style={{ color: loan.color }}>{fmt(r.principal)}</td>
                                            <td className="py-3 pr-4 text-xs text-rose-500 dark:text-rose-400 font-semibold">{fmt(r.interest)}</td>
                                            <td className="py-3 text-xs font-semibold text-slate-700 dark:text-slate-300">{fmt(r.balance)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>
            )}

            {/* ══ PAYMENT HISTORY TAB ══════════════════════════════════════════ */}
            {activeTab === 'payments' && (
                <div className="space-y-6">
                    {/* Summary */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[
                            { l: 'On-Time Payments', v: `${history.filter(p => p.status === 'on-time').length}/${history.length}`, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20', icon: <CheckCircle2 size={18} /> },
                            { l: 'Total Paid (6M)', v: fmtL(history.reduce((s, p) => s + p.paid, 0)), color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-50 dark:bg-indigo-900/20', icon: <BarChart3 size={18} /> },
                            { l: 'Late Payments', v: `${history.filter(p => p.status !== 'on-time').length}`, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20', icon: <Clock size={18} /> },
                        ].map(s => (
                            <Card key={s.l} delay={0.08} className="p-5 flex items-center gap-4">
                                <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', s.bg)}><span className={s.color}>{s.icon}</span></div>
                                <div><p className="text-[10px] text-slate-400">{s.l}</p><p className="text-base font-bold text-slate-800 dark:text-white mt-0.5">{s.v}</p></div>
                            </Card>
                        ))}
                    </div>

                    {/* Payment chart */}
                    <Card delay={0.13}>
                        <div className="px-5 pt-5 pb-3"><h3 className="text-sm font-semibold text-slate-800 dark:text-white">EMI Due vs Paid (Last 6 Months)</h3></div>
                        <div className="px-3 pb-5 h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={history} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                    <XAxis dataKey="month" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                                    <Tooltip content={<ChartTip />} />
                                    <Bar isAnimationActive={false} dataKey="due" name="Due" fill="#e2e8f0" radius={[4, 4, 0, 0]} barSize={16} />
                                    <Bar isAnimationActive={false} dataKey="paid" name="Paid" fill={loan.color} radius={[4, 4, 0, 0]} barSize={16} opacity={0.85} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>

                    {/* Payment table */}
                    <Card delay={0.18}>
                        <div className="px-5 pt-5 pb-4"><h3 className="text-sm font-semibold text-slate-800 dark:text-white">Payment History</h3></div>
                        <div className="overflow-x-auto px-5 pb-5">
                            <table className="w-full text-left min-w-[480px]">
                                <thead><tr className="border-b border-slate-100 dark:border-neutral-800">{['Month', 'EMI Due', 'Amount Paid', 'Method', 'Status'].map(h => <th key={h} className="text-[10px] font-medium text-slate-400 pb-3 pr-4">{h}</th>)}</tr></thead>
                                <tbody>
                                    {history.map((p, i) => (
                                        <tr key={p.month}
                                            className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                                            <td className="py-3 pr-4 text-xs font-semibold text-slate-700 dark:text-slate-300">{p.month}</td>
                                            <td className="py-3 pr-4 text-xs text-slate-500 dark:text-slate-400">{fmt(p.due)}</td>
                                            <td className="py-3 pr-4 text-xs font-bold text-slate-800 dark:text-white">{fmt(p.paid)}</td>
                                            <td className="py-3 pr-4 text-[10px] text-slate-400">{p.method}</td>
                                            <td className="py-3">
                                                <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full',
                                                    p.status === 'on-time' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' : 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400')}>
                                                    {p.status === 'on-time' ? '✓ On Time' : '⚠ Late'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>
            )}

            {/* ══ NPA & ALERTS TAB ═════════════════════════════════════════════ */}
            {activeTab === 'npa' && (
                <div className="space-y-5">
                    {/* NPA Status */}
                    <Card delay={0.1} className="p-6">
                        <div className="flex items-start gap-4">
                            <div className={cn('w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0', loan.overdueDays > 90 ? 'bg-red-100 dark:bg-red-900/30' : 'bg-emerald-100 dark:bg-emerald-900/20')}>
                                {loan.overdueDays > 90 ? <AlertTriangle size={24} className="text-red-600 dark:text-red-400" /> : <Shield size={24} className="text-emerald-600 dark:text-emerald-400" />}
                            </div>
                            <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-3 mb-2">
                                    <h3 className="text-sm font-bold text-slate-800 dark:text-white">NPA Classification</h3>
                                    <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide',
                                        loan.overdueDays > 90 ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400')}>
                                        {loan.overdueDays > 90 ? 'NPA Declared' : loan.overdueDays > 0 ? 'SMA-1 (Watchlist)' : 'Standard Asset'}
                                    </span>
                                </div>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {loan.overdueDays > 90
                                        ? `Loan classified as Non-Performing Asset. ${loan.overdueDays} days overdue. Immediate resolution required.`
                                        : loan.overdueDays > 0
                                            ? `Loan has ${loan.overdueDays} days of overdue. Risk of NPA classification if not resolved within ${90 - loan.overdueDays} days.`
                                            : 'Loan is performing normally. No overdue. No NPA risk.'}
                                </p>
                            </div>
                        </div>
                        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {[
                                { l: 'DPD (Days Past Due)', v: `${loan.overdueDays} days`, c: loan.overdueDays > 0 ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400' },
                                { l: 'Classification', v: loan.overdueDays > 90 ? 'NPA' : loan.overdueDays > 0 ? 'SMA-1' : 'Standard', c: 'text-slate-800 dark:text-white' },
                                { l: 'Provisionining', v: loan.overdueDays > 90 ? '15%' : '0%', c: 'text-amber-600 dark:text-amber-400' },
                                { l: 'Provision Amount', v: loan.overdueDays > 90 ? fmtL(loan.outstanding * 0.15) : '—', c: 'text-slate-800 dark:text-white' },
                            ].map(s => (
                                <div key={s.l} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <p className="text-[10px] text-slate-400 mb-1">{s.l}</p>
                                    <p className={cn('text-sm font-bold', s.c)}>{s.v}</p>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* NPA Timeline */}
                    <Card delay={0.15} className="p-6">
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">NPA Classification Timeline</h3>
                        <div className="space-y-3">
                            {[
                                { stage: 'Standard Asset', dpd: '0 days', color: 'emerald', active: loan.overdueDays === 0 },
                                { stage: 'SMA-0', dpd: '1–30 days', color: 'yellow', active: loan.overdueDays > 0 && loan.overdueDays <= 30 },
                                { stage: 'SMA-1', dpd: '31–60 days', color: 'amber', active: loan.overdueDays > 30 && loan.overdueDays <= 60 },
                                { stage: 'SMA-2', dpd: '61–90 days', color: 'orange', active: loan.overdueDays > 60 && loan.overdueDays <= 90 },
                                { stage: 'NPA / Sub-Standard', dpd: '90+ days', color: 'red', active: loan.overdueDays > 90 },
                            ].map((s, i) => (
                                <div key={s.stage} className={cn('flex items-center gap-4 p-3 rounded-xl', s.active ? `bg-${s.color === 'emerald' ? 'emerald' : s.color === 'red' ? 'red' : 'amber'}-50 dark:bg-${s.color === 'emerald' ? 'emerald' : s.color === 'red' ? 'red' : 'amber'}-900/10 border border-${s.color === 'emerald' ? 'emerald' : s.color === 'red' ? 'red' : 'amber'}-200 dark:border-${s.color === 'emerald' ? 'emerald' : s.color === 'red' ? 'red' : 'amber'}-800` : 'bg-slate-50 dark:bg-neutral-800/30')}>
                                    <div className={cn('w-3 h-3 rounded-full flex-shrink-0', s.active ? (s.color === 'emerald' ? 'bg-emerald-500' : s.color === 'red' ? 'bg-red-500' : 'bg-amber-500') : 'bg-slate-200 dark:bg-neutral-700')} />
                                    <div className="flex-1 flex items-center justify-between">
                                        <span className={cn('text-xs font-semibold', s.active ? 'text-slate-800 dark:text-white' : 'text-slate-400 dark:text-slate-500')}>{s.stage}</span>
                                        <span className={cn('text-[10px]', s.active ? 'text-slate-600 dark:text-slate-400 font-medium' : 'text-slate-300 dark:text-slate-600')}>{s.dpd}</span>
                                    </div>
                                    {s.active && <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 px-2 py-0.5 rounded-full">CURRENT</span>}
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Alerts */}
                    <Card delay={0.2} className="p-6">
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">System Alerts</h3>
                        <div className="space-y-3">
                            {[
                                { msg: loan.overdueDays > 0 ? `EMI overdue by ${loan.overdueDays} days — late fees may apply.` : 'No overdue EMIs. Account is current.', type: loan.overdueDays > 0 ? 'warn' : 'ok' },
                                { msg: 'Insurance policy linked. Coverage active through Dec 2027.', type: 'ok' },
                                { msg: `Repaid ${repaidPct}% of sanctioned amount. Keep up the repayment schedule.`, type: 'info' },
                                { msg: 'CIBIL reporting: Last updated 28 Feb 2025. No adverse remarks.', type: 'ok' },
                            ].map((a, i) => (
                                <div key={i} className={cn('flex items-start gap-3 p-3 rounded-xl',
                                    a.type === 'warn' ? 'bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800' :
                                        a.type === 'ok' ? 'bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30' :
                                            'bg-sky-50 dark:bg-sky-900/10 border border-sky-100 dark:border-sky-900/30')}>
                                    {a.type === 'warn' ? <AlertTriangle size={14} className="text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" /> :
                                        a.type === 'ok' ? <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" /> :
                                            <Info size={14} className="text-sky-600 dark:text-sky-400 flex-shrink-0 mt-0.5" />}
                                    <p className="text-xs text-slate-600 dark:text-slate-400">{a.msg}</p>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
}
