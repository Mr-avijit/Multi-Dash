import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, DollarSign, Clock, TrendingUp, RefreshCw, X,
    AlertTriangle, CheckCircle2, Banknote, FileText, CreditCard,
    Shield, Download, Printer, Phone, Mail, User, ChevronRight,
    AlertCircle, Check, Calendar, BarChart3, Lock
} from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

interface FDDetailViewProps {
    fd: {
        id: string; fdNo: string; customer: string; customerId: string;
        principal: number; rate: number; tenure: string; tenureMonths: number;
        startDate: string; maturityDate: string; maturityAmount: number;
        status: string; type: string; branch: string; nominee: string; autoRenew: boolean;
    };
    onBack: () => void;
}

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmtL = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(2)}L` : `₹${n.toLocaleString('en-IN')}`;

// Simulate accrued interest growth
const buildGrowthData = (principal: number, rate: number, months: number) => {
    return Array.from({ length: Math.min(months, 24) }, (_, i) => {
        const m = i + 1;
        const value = principal * Math.pow(1 + rate / 100, m / 12);
        return { month: `M${m}`, value: Math.round(value) };
    });
};

const ACTIONS = [
    { id: 'premature', label: 'Premature Closure', icon: <X size={16} />, color: 'border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900/40 dark:hover:bg-red-900/10', activeColor: 'border-red-400 bg-red-50 dark:bg-red-900/10' },
    { id: 'loan', label: 'Loan Against FD', icon: <CreditCard size={16} />, color: 'border-violet-200 text-violet-600 hover:bg-violet-50 dark:border-violet-900/40 dark:hover:bg-violet-900/10', activeColor: 'border-violet-400 bg-violet-50 dark:bg-violet-900/10' },
    { id: 'renew', label: 'Renew FD', icon: <RefreshCw size={16} />, color: 'border-emerald-200 text-emerald-600 hover:bg-emerald-50 dark:border-emerald-900/40 dark:hover:bg-emerald-900/10', activeColor: 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/10' },
    { id: 'update', label: 'Update Nominee', icon: <User size={16} />, color: 'border-sky-200 text-sky-600 hover:bg-sky-50 dark:border-sky-900/40 dark:hover:bg-sky-900/10', activeColor: 'border-sky-400 bg-sky-50 dark:bg-sky-900/10' },
    { id: 'tds', label: 'TDS Certificate', icon: <FileText size={16} />, color: 'border-amber-200 text-amber-600 hover:bg-amber-50 dark:border-amber-900/40 dark:hover:bg-amber-900/10', activeColor: 'border-amber-400 bg-amber-50 dark:bg-amber-900/10' },
    { id: 'statement', label: 'FD Certificate', icon: <Download size={16} />, color: 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-neutral-700 dark:hover:bg-neutral-800', activeColor: 'border-slate-400 bg-slate-50 dark:bg-neutral-800' },
];

export default function FDDetailView({ fd: fdData, onBack }: FDDetailViewProps) {
    const [activeAction, setActiveAction] = useState<string | null>(null);
    // Premature closure state
    const [prematureConfirm, setPrematureConfirm] = useState(false);
    const [closureReason, setClosureReason] = useState('Emergency Fund Requirement');
    const [closureClosed, setClosureClosed] = useState(false);
    // Loan state
    const [loanLimit, setLoanLimit] = useState(String(Math.floor(fdData.principal * 0.8)));
    const [loanPurpose, setLoanPurpose] = useState('Emergency');
    const [loanApplied, setLoanApplied] = useState(false);
    // Renew state
    const [renewType, setRenewType] = useState('Principal + Interest');
    const [renewTenure, setRenewTenure] = useState(fdData.tenure);
    const [renewOtp, setRenewOtp] = useState('');
    const [renewDone, setRenewDone] = useState(false);
    // Nominee update
    const [nomName, setNomName] = useState(fdData.nominee === '—' ? '' : fdData.nominee);
    const [nomRelation, setNomRelation] = useState('Spouse');
    const [nomSaved, setNomSaved] = useState(false);

    const growth = buildGrowthData(fdData.principal, fdData.rate, fdData.tenureMonths);
    const today = new Date();
    const startParts = fdData.startDate.split(' ');
    const startDate = new Date(`${startParts[0]} 1, ${startParts[1]}`);
    const elapsed = Math.max(0, (today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 30));
    const progress = Math.min(100, (elapsed / fdData.tenureMonths) * 100);
    const accruedInterest = fdData.principal * Math.pow(1 + fdData.rate / 100, Math.min(elapsed, fdData.tenureMonths) / 12) - fdData.principal;

    // Premature penalty: 1% of interest earned
    const penaltyPct = 1;
    const penaltyAmt = accruedInterest * (penaltyPct / 100);
    const netClosureAmt = fdData.principal + accruedInterest - penaltyAmt;

    const daysToMaturity = () => {
        try {
            const parts = fdData.maturityDate.split(' ');
            const mat = new Date(`${parts[0]} 1, ${parts[1]}`);
            return Math.max(0, Math.ceil((mat.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
        } catch { return 0; }
    };
    const dtm = daysToMaturity();

    const StatusBadge = () => {
        const cfg: Record<string, { badge: string; dot: string }> = {
            'Active': { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
            'Matured': { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', dot: 'bg-blue-500' },
            'Renewed': { badge: 'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400', dot: 'bg-violet-500' },
            'Premature Closure': { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-500' },
        };
        const sc = cfg[fdData.status] ?? cfg['Active'];
        return (
            <span className={cn('flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full', sc.badge)}>
                <span className={cn('w-2 h-2 rounded-full', sc.dot)} />{fdData.status}
            </span>
        );
    };

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={onBack} className="hover:text-sky-600 transition-colors flex items-center gap-1"><ChevronLeft size={12} /> Fixed Deposits</button>
                        <ChevronRight size={12} /><span className="text-slate-700 dark:text-slate-300 font-medium">{fdData.fdNo}</span>
                    </div>
                    <div className="flex items-center gap-3 mb-1">
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">{fdData.fdNo}</h1>
                        <StatusBadge />
                    </div>
                    <p className="text-xs text-slate-400">{fdData.customer} · {fdData.branch} · {fdData.type} FD · {fdData.rate}% p.a.</p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <button className="flex items-center gap-2 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50"><Printer size={13} /> Print</button>
                    <button className="flex items-center gap-2 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50"><Download size={13} /> FD Certificate</button>
                </div>
            </div>

            {/* Maturity Countdown */}
            {fdData.status === 'Active' && dtm > 0 && (
                <div {...fd(0.04)} className="p-4 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-700 text-white flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <Clock size={20} className="opacity-80" />
                        <div><p className="text-[11px] opacity-80 uppercase tracking-wider">Matures In</p><p className="text-2xl font-black">{dtm} days</p></div>
                    </div>
                    <div className="text-right"><p className="text-[11px] opacity-80">Maturity Date</p><p className="text-sm font-bold">{fdData.maturityDate}</p><p className="text-[11px] opacity-80 mt-0.5">Auto-renew: {fdData.autoRenew ? '✓ Yes' : 'No'}</p></div>
                </div>
            )}
            {fdData.status === 'Matured' && (
                <div {...fd(0.04)} className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-900/30 flex items-start gap-3">
                    <AlertCircle size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
                    <div><p className="text-sm font-bold text-blue-700 dark:text-blue-400">FD has matured ({fdData.maturityDate})</p><p className="text-xs text-blue-600 dark:text-blue-500 mt-0.5">Action required: Renew FD or credit ₹{fdData.maturityAmount.toLocaleString('en-IN')} to linked account immediately.</p></div>
                </div>
            )}

            {/* KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Principal Deposited', val: fmtL(fdData.principal), sub: `${fdData.startDate} · ${fdData.tenure}`, c: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/10', icon: <DollarSign size={18} /> },
                    { label: 'Accrued Interest', val: `₹${Math.round(accruedInterest).toLocaleString('en-IN')}`, sub: `${fdData.rate}% p.a. · ${fdData.type}`, c: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/10', icon: <TrendingUp size={18} /> },
                    { label: 'Maturity Amount', val: fmtL(fdData.maturityAmount), sub: `On ${fdData.maturityDate}`, c: 'text-violet-600', bg: 'bg-violet-50 dark:bg-violet-900/10', icon: <BarChart3 size={18} /> },
                    { label: 'Progress', val: `${progress.toFixed(0)}%`, sub: `${Math.round(elapsed)}M elapsed of ${fdData.tenureMonths}M`, c: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/10', icon: <Clock size={18} /> },
                ].map((k, i) => (
                    <div key={k.label} {...fd(0.06 + i * 0.06)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex items-start gap-3">
                        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0', k.bg)}><span className={k.c}>{k.icon}</span></div>
                        <div className="min-w-0"><p className="text-[10px] text-slate-400 uppercase tracking-wider">{k.label}</p><p className={cn('text-lg font-bold mt-0.5', k.c)}>{k.val}</p><p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p></div>
                    </div>
                ))}
            </div>

            {/* Progress bar */}
            <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex justify-between text-xs mb-2">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Tenure Progress</span>
                    <span className="text-slate-400">{fdData.startDate} → {fdData.maturityDate}</span>
                </div>
                <div className="h-3 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden mb-2">
                    <div className="h-full rounded-full bg-gradient-to-r from-sky-500 to-blue-600" />
                </div>
                <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Start · ₹{fdData.principal.toLocaleString('en-IN')}</span>
                    <span className="font-semibold text-sky-600">{progress.toFixed(1)}% completed</span>
                    <span>Maturity · ₹{fdData.maturityAmount.toLocaleString('en-IN')}</span>
                </div>
            </div>

            {/* Growth chart */}
            <div {...fd(0.20)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Value Growth Projection</h3>
                <p className="text-[11px] text-slate-400 mb-4">Cumulative value including compounded interest over tenure</p>
                <div className="h-[180px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={growth} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
                            <defs>
                                <linearGradient id="fdGrow" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.25} />
                                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                            <Tooltip formatter={(v: any) => [`₹${Number(v).toLocaleString('en-IN')}`, 'Value']} />
                            <Area isAnimationActive={false} dataKey="value" stroke="#0ea5e9" strokeWidth={2.5} fill="url(#fdGrow)" dot={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Action Cards */}
            <div {...fd(0.22)}>
                <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3">FD Actions</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    {ACTIONS.map(a => (
                        <motion.button key={a.id}
                            onClick={() => setActiveAction(activeAction === a.id ? null : a.id)}
                            className={cn('flex flex-col items-center gap-2 p-4 rounded-2xl border text-xs font-semibold transition-all', activeAction === a.id ? a.activeColor : a.color)}>
                            <span>{a.icon}</span>{a.label}
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Action Panels */}
            <AnimatePresence>
                {activeAction && (
                    <div className="overflow-hidden">
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">

                            {/* ── Premature Closure ── */}
                            {activeAction === 'premature' && !closureClosed && (
                                <div className="space-y-5">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-9 h-9 rounded-xl bg-red-100 dark:bg-red-900/20 flex items-center justify-center text-red-600"><X size={18} /></div>
                                        <div><p className="text-sm font-bold text-slate-800 dark:text-white">Premature FD Closure</p><p className="text-[11px] text-slate-400">Closing before maturity incurs 1% penalty on interest earned</p></div>
                                    </div>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                        {[
                                            { l: 'Principal', v: fmtL(fdData.principal), c: 'text-slate-800 dark:text-white' },
                                            { l: 'Accrued Interest', v: `₹${Math.round(accruedInterest).toLocaleString('en-IN')}`, c: 'text-emerald-600' },
                                            { l: 'Penalty (1%)', v: `-₹${Math.round(penaltyAmt).toLocaleString('en-IN')}`, c: 'text-red-600' },
                                            { l: 'Net Closure Amount', v: `₹${Math.round(netClosureAmt).toLocaleString('en-IN')}`, c: 'text-sky-700 font-black' },
                                        ].map(r => (
                                            <div key={r.l} className="p-3 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 text-center">
                                                <p className="text-[10px] text-slate-400">{r.l}</p>
                                                <p className={cn('text-sm font-bold mt-0.5', r.c)}>{r.v}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div>
                                        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Reason for Premature Closure</label>
                                        <select value={closureReason} onChange={e => setClosureReason(e.target.value)} className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-red-400/50">
                                            {['Emergency Fund Requirement', 'Medical Emergency', 'Property Purchase', 'Business Need', 'Reinvestment in Higher Return Product', 'Loan Repayment', 'Other'].map(o => <option key={o}>{o}</option>)}
                                        </select>
                                    </div>
                                    <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 flex gap-2.5 text-xs text-amber-700 dark:text-amber-400">
                                        <AlertTriangle size={14} className="flex-shrink-0 mt-0.5" />
                                        <span>Closure amount of <strong>₹{Math.round(netClosureAmt).toLocaleString('en-IN')}</strong> will be credited to linked account {fdData.fdNo.replace('FD', 'SB')}. This action is irreversible.</span>
                                    </div>
                                    <label className="flex items-start gap-3 cursor-pointer">
                                        <button onClick={() => setPrematureConfirm(c => !c)} className={cn('w-5 h-5 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all', prematureConfirm ? 'bg-red-600 border-red-600' : 'border-slate-300')}>
                                            {prematureConfirm && <Check size={10} className="text-white" />}
                                        </button>
                                        <span className="text-xs text-slate-600 dark:text-slate-400">I confirm premature closure with penalty deduction. Linked account will receive ₹{Math.round(netClosureAmt).toLocaleString('en-IN')}.</span>
                                    </label>
                                    <div className="flex gap-3">
                                        <button onClick={() => setActiveAction(null)} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs font-semibold hover:bg-slate-50">Cancel</button>
                                        <button disabled={!prematureConfirm} onClick={() => setClosureClosed(true)} className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold disabled:opacity-40 transition-all flex items-center gap-2"><X size={12} /> Close FD Now</button>
                                    </div>
                                </div>
                            )}
                            {activeAction === 'premature' && closureClosed && (
                                <div className="text-center py-6 space-y-3">
                                    <div className="w-14 h-14 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center mx-auto"><CheckCircle2 size={28} className="text-red-600" /></div>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white">FD Closed Successfully</p>
                                    <p className="text-xs text-slate-400">₹{Math.round(netClosureAmt).toLocaleString('en-IN')} credited to linked account. Penalty of ₹{Math.round(penaltyAmt).toLocaleString('en-IN')} deducted.</p>
                                    <button onClick={onBack} className="px-4 py-2 rounded-xl bg-slate-800 text-white text-xs font-bold hover:bg-slate-700 transition-all">Back to FD List</button>
                                </div>
                            )}

                            {/* ── Loan Against FD ── */}
                            {activeAction === 'loan' && !loanApplied && (
                                <div className="space-y-5">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-900/20 flex items-center justify-center text-violet-600"><CreditCard size={18} /></div>
                                        <div><p className="text-sm font-bold text-slate-800 dark:text-white">Loan Against Fixed Deposit</p><p className="text-[11px] text-slate-400">OD facility up to 90% of FD principal — FD continues to earn interest</p></div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-3">
                                        {[{ l: 'Max OD Limit', v: fmtL(fdData.principal * 0.9) }, { l: 'FD Rate', v: `${fdData.rate}%` }, { l: 'Loan Rate', v: `${(fdData.rate + 2).toFixed(2)}%` }].map(r => (
                                            <div key={r.l} className="p-3 rounded-xl bg-violet-50 dark:bg-violet-900/10 border border-violet-100 dark:border-violet-900/30 text-center">
                                                <p className="text-[10px] text-slate-400">{r.l}</p>
                                                <p className="text-base font-black text-violet-700 dark:text-violet-400 mt-0.5">{r.v}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div>
                                        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Requested OD Amount (₹)</label>
                                        <input type="number" value={loanLimit} onChange={e => setLoanLimit(e.target.value)} className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-400/50" />
                                        <p className="text-[10px] text-slate-400 mt-1">Max: ₹{(fdData.principal * 0.9).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                                    </div>
                                    <div>
                                        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Purpose</label>
                                        <select value={loanPurpose} onChange={e => setLoanPurpose(e.target.value)} className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-400/50">
                                            {['Emergency', 'Working Capital', 'Medical', 'Education', 'Business', 'Other'].map(o => <option key={o}>{o}</option>)}
                                        </select>
                                    </div>
                                    <div className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-50 dark:bg-sky-900/10 border border-sky-200 dark:border-sky-900/30 text-xs text-sky-700 dark:text-sky-400">
                                        <Lock size={13} className="flex-shrink-0 mt-0.5" />
                                        FD {fdData.fdNo} will be marked as pledged collateral. Interest at {fdData.rate}% continues to accrue.
                                    </div>
                                    <div className="flex gap-3">
                                        <button onClick={() => setActiveAction(null)} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs font-semibold hover:bg-slate-50">Cancel</button>
                                        <button onClick={() => setLoanApplied(true)} className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition-all flex items-center gap-2"><CreditCard size={12} /> Apply Loan Against FD</button>
                                    </div>
                                </div>
                            )}
                            {activeAction === 'loan' && loanApplied && (
                                <div className="text-center py-6 space-y-3">
                                    <div className="w-14 h-14 rounded-full bg-violet-100 dark:bg-violet-900/20 flex items-center justify-center mx-auto"><CheckCircle2 size={28} className="text-violet-600" /></div>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white">OD Account Created!</p>
                                    <p className="text-xs text-slate-400">OD limit of ₹{Number(loanLimit).toLocaleString('en-IN')} at {(fdData.rate + 2).toFixed(2)}% p.a. linked to FD {fdData.fdNo}. FD continues earning {fdData.rate}%.</p>
                                    <div className="flex gap-2 justify-center">
                                        <button onClick={() => { setLoanApplied(false); setActiveAction(null); }} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs hover:bg-slate-50">Close</button>
                                        <button className="px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold hover:bg-violet-700 transition-all flex items-center gap-1.5"><Download size={12} /> Download OD Sanction Letter</button>
                                    </div>
                                </div>
                            )}

                            {/* ── Renew FD ── */}
                            {activeAction === 'renew' && !renewDone && (
                                <div className="space-y-5">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600"><RefreshCw size={18} /></div>
                                        <div><p className="text-sm font-bold text-slate-800 dark:text-white">Renew / Rollover FD</p><p className="text-[11px] text-slate-400">New FD created at prevailing rate on renewal date</p></div>
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2">Renewal Amount</p>
                                        <div className="flex gap-2">
                                            {['Principal Only', 'Principal + Interest'].map(o => (
                                                <button key={o} onClick={() => setRenewType(o)} className={cn('px-3 py-2 rounded-xl text-xs font-semibold border transition-all', renewType === o ? 'bg-emerald-600 text-white border-emerald-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-emerald-50')}>{o}</button>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2">Renewal Tenure</p>
                                        <div className="flex flex-wrap gap-2">
                                            {['7-14D', '15-45D', '46-90D', '91-180D', '181D-1Y', '1Y-2Y', '2Y-3Y', '3Y-5Y', '5Y-10Y'].map(t => (
                                                <button key={t} onClick={() => setRenewTenure(t)} className={cn('px-2.5 py-1.5 rounded-xl text-[10px] font-semibold border transition-all', renewTenure === t ? 'bg-emerald-600 text-white border-emerald-600' : 'border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-emerald-50')}>{t}</button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30">
                                            <p className="text-[10px] text-slate-400">Renewal Amount</p>
                                            <p className="text-sm font-black text-emerald-700 dark:text-emerald-400">{fmtL(renewType === 'Principal + Interest' ? fdData.maturityAmount : fdData.principal)}</p>
                                        </div>
                                        <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-900/10 border border-sky-100 dark:border-sky-900/30">
                                            <p className="text-[10px] text-slate-400">Current Prevailing Rate</p>
                                            <p className="text-sm font-black text-sky-700 dark:text-sky-400">{fdData.rate}% p.a.</p>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1 block">OTP Confirmation</label>
                                        <div className="flex gap-3">
                                            <input value={renewOtp} onChange={e => setRenewOtp(e.target.value)} placeholder="Enter OTP" maxLength={6} className="flex-1 text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-400/50" />
                                            <button className="px-3 py-2 rounded-xl text-xs bg-slate-100 dark:bg-neutral-800 text-slate-600 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-all">Send OTP</button>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <button onClick={() => setActiveAction(null)} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs font-semibold hover:bg-slate-50">Cancel</button>
                                        <button onClick={() => setRenewDone(true)} disabled={renewOtp.length < 4} className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-40 transition-all flex items-center gap-2"><RefreshCw size={12} /> Confirm Renewal</button>
                                    </div>
                                </div>
                            )}
                            {activeAction === 'renew' && renewDone && (
                                <div className="text-center py-6 space-y-3">
                                    <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-900/20 flex items-center justify-center mx-auto"><RefreshCw size={26} className="text-emerald-600" /></div>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white">FD Renewed Successfully!</p>
                                    <p className="text-xs text-slate-400">New FD created at {fdData.rate}% for {renewTenure}. New FD certificate will be generated.</p>
                                    <button onClick={() => { setRenewDone(false); setActiveAction(null); }} className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-all">Done</button>
                                </div>
                            )}

                            {/* ── Update Nominee ── */}
                            {activeAction === 'update' && !nomSaved && (
                                <div className="space-y-5">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-9 h-9 rounded-xl bg-sky-100 dark:bg-sky-900/20 flex items-center justify-center text-sky-600"><User size={18} /></div>
                                        <div><p className="text-sm font-bold text-slate-800 dark:text-white">Update Nominee</p><p className="text-[11px] text-slate-400">Current: {fdData.nominee === '—' ? 'No nominee registered' : fdData.nominee}</p></div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block"><span className="text-red-500">* </span>Nominee Full Name</label>
                                            <input value={nomName} onChange={e => setNomName(e.target.value)} placeholder="Full name" className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-400/50" /></div>
                                        <div><label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block"><span className="text-red-500">* </span>Relationship</label>
                                            <select value={nomRelation} onChange={e => setNomRelation(e.target.value)} className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-400/50">
                                                {['Spouse', 'Child', 'Parent', 'Sibling', 'Other'].map(o => <option key={o}>{o}</option>)}
                                            </select></div>
                                    </div>
                                    <div className="flex gap-3">
                                        <button onClick={() => setActiveAction(null)} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs font-semibold hover:bg-slate-50">Cancel</button>
                                        <button disabled={!nomName} onClick={() => setNomSaved(true)} className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold disabled:opacity-40 transition-all flex items-center gap-2"><Check size={12} /> Save Nominee</button>
                                    </div>
                                </div>
                            )}
                            {activeAction === 'update' && nomSaved && (
                                <div className="text-center py-6 space-y-3">
                                    <CheckCircle2 size={40} className="text-emerald-600 mx-auto" />
                                    <p className="text-sm font-bold text-slate-800 dark:text-white">Nominee Updated</p>
                                    <p className="text-xs text-slate-400">{nomName} ({nomRelation}) registered as nominee for FD {fdData.fdNo}.</p>
                                    <button onClick={() => { setNomSaved(false); setActiveAction(null); }} className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold hover:bg-sky-700 transition-all">Done</button>
                                </div>
                            )}

                            {/* ── TDS Certificate ── */}
                            {activeAction === 'tds' && (
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-900/20 flex items-center justify-center text-amber-600"><FileText size={18} /></div>
                                        <div><p className="text-sm font-bold text-slate-800 dark:text-white">TDS Certificate (Form 16A)</p><p className="text-[11px] text-slate-400">Download TDS certificate for income tax filing</p></div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        {[{ l: 'TDS Rate', v: '10%' }, { l: 'Interest Income', v: `₹${Math.round(accruedInterest).toLocaleString('en-IN')}` }, { l: 'TDS Deducted', v: `₹${Math.round(accruedInterest * 0.1).toLocaleString('en-IN')}` }, { l: 'Net Interest', v: `₹${Math.round(accruedInterest * 0.9).toLocaleString('en-IN')}` }].map(r => (
                                            <div key={r.l} className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 text-center">
                                                <p className="text-[10px] text-slate-400">{r.l}</p>
                                                <p className="text-sm font-black text-amber-700 dark:text-amber-400 mt-0.5">{r.v}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex gap-3">
                                        <button onClick={() => setActiveAction(null)} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs font-semibold hover:bg-slate-50">Close</button>
                                        <button className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all flex items-center gap-2"><Download size={12} /> Download Form 16A</button>
                                    </div>
                                </div>
                            )}

                            {/* ── FD Certificate ── */}
                            {activeAction === 'statement' && (
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-600"><Download size={18} /></div>
                                        <div><p className="text-sm font-bold text-slate-800 dark:text-white">Download FD Certificate</p><p className="text-[11px] text-slate-400">Official FD certificate for records and tax filing</p></div>
                                    </div>
                                    <div className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-4 border border-slate-100 dark:border-neutral-700 font-mono text-xs space-y-1 text-slate-600 dark:text-slate-400">
                                        <p className="font-bold text-slate-800 dark:text-white text-center mb-3">FIXED DEPOSIT CERTIFICATE</p>
                                        {[['FD No.', fdData.fdNo], ['Depositor', fdData.customer], ['Principal', `₹${fdData.principal.toLocaleString('en-IN')}`], ['Rate', `${fdData.rate}% p.a. (${fdData.type})`], ['Tenure', fdData.tenure], ['Start Date', fdData.startDate], ['Maturity Date', fdData.maturityDate], ['Maturity Amount', `₹${fdData.maturityAmount.toLocaleString('en-IN')}`], ['Branch', fdData.branch], ['Nominee', fdData.nominee]].map(([l, v]) => (
                                            <div key={l} className="flex justify-between"><span>{l}:</span><span className="font-bold text-slate-800 dark:text-white">{v}</span></div>
                                        ))}
                                    </div>
                                    <div className="flex gap-3">
                                        <button onClick={() => setActiveAction(null)} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs font-semibold hover:bg-slate-50">Close</button>
                                        <button className="px-5 py-2 rounded-xl bg-slate-700 hover:bg-slate-800 text-white text-xs font-bold transition-all flex items-center gap-2"><Download size={12} /> Download PDF Certificate</button>
                                        <button className="px-5 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 text-xs hover:bg-slate-50 flex items-center gap-2"><Mail size={12} /> Email Certificate</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </AnimatePresence>

            {/* FD Info Grid */}
            <div {...fd(0.25)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">FD Account Details</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-4">
                    {[
                        { l: 'FD Account No.', v: fdData.fdNo }, { l: 'Customer', v: fdData.customer },
                        { l: 'FD Type', v: fdData.type }, { l: 'Branch', v: fdData.branch },
                        { l: 'Rate (p.a.)', v: `${fdData.rate}%` }, { l: 'Tenure', v: fdData.tenure },
                        { l: 'Start Date', v: fdData.startDate }, { l: 'Maturity Date', v: fdData.maturityDate },
                        { l: 'Principal', v: fmtL(fdData.principal) }, { l: 'Maturity Amount', v: fmtL(fdData.maturityAmount) },
                        { l: 'Nominee', v: fdData.nominee }, { l: 'Auto-Renew', v: fdData.autoRenew ? 'Yes ✓' : 'No' },
                    ].map(r => (
                        <div key={r.l}>
                            <p className="text-[10px] text-slate-400 uppercase tracking-wider">{r.l}</p>
                            <p className="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">{r.v}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
