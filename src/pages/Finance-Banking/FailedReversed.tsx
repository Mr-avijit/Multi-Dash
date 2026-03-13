import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { Search, Download, Filter, ChevronDown, ChevronUp, RefreshCw, Eye, AlertCircle, Clock, ChevronLeft, ChevronRight, X, Landmark, Banknote, CreditCard, Smartphone, FileText, AlertTriangle, ArrowRight, Layers, Send, Zap, Building2, ShieldAlert, Ban, RotateCcw, XCircle, ArrowDownRight, ArrowUpRight, TrendingDown, BadgeAlert, ChevronRight as CR } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type FRType = 'NEFT' | 'RTGS' | 'IMPS' | 'UPI' | 'Cheque' | 'Auto Debit' | 'Net Banking' | 'ATM' | 'Card';
type FRStatus = 'Failed' | 'Reversed' | 'Returned' | 'Rejected';
type FRReason = 'Insufficient Funds' | 'Invalid IFSC' | 'Account Closed' | 'Beneficiary Mismatch' | 'Daily Limit Exceeded' | 'Technical Error' | 'Duplicate Txn' | 'Cheque Bounce' | 'Mandate Cancelled' | 'Fraud Hold' | 'KYC Pending';
interface FRTxn { id: string; date: string; time: string; fromAcc: string; toName: string; toAcc: string; amount: number; type: FRType; status: FRStatus; reason: FRReason; ref: string; bank: string; remarks: string; retried: boolean; refundAmt?: number; penaltyAmt?: number; }

const MOCK: FRTxn[] = [
    { id: 'FRT-50001', date: '2026-03-02', time: '10:15', fromAcc: 'SB1023847', toName: 'MSEB Electricity', toAcc: 'MSEB001', amount: 4850, type: 'Net Banking', status: 'Failed', reason: 'Technical Error', ref: 'NB2603021015', bank: 'HDFC Bank', remarks: 'Payment gateway timeout — retry recommended', retried: false },
    { id: 'FRT-50002', date: '2026-03-02', time: '09:40', fromAcc: 'SA9201847', toName: 'Rajan Vendor Co', toAcc: 'CR8291047', amount: 320000, type: 'NEFT', status: 'Rejected', reason: 'Invalid IFSC', ref: 'NEFT2603020940', bank: 'SBI', remarks: 'IFSC code HDFC0001234 does not match branch records', retried: false },
    { id: 'FRT-50003', date: '2026-03-02', time: '09:00', fromAcc: 'SB3847291', toName: 'Axis EMI', toAcc: 'AXS0019283', amount: 12500, type: 'Auto Debit', status: 'Failed', reason: 'Insufficient Funds', ref: 'NACH2603020900', bank: 'Axis Bank', remarks: 'Available balance ₹8,200 — mandate bounced', retried: false, penaltyAmt: 500 },
    { id: 'FRT-50004', date: '2026-03-01', time: '22:00', fromAcc: 'SB2934810', toName: 'Paytm Wallet', toAcc: 'PTM@upi', amount: 1500, type: 'UPI', status: 'Reversed', reason: 'Duplicate Txn', ref: 'UPI2603012200', bank: 'Paytm', remarks: 'Duplicate detected — auto reversed to source', retried: false, refundAmt: 1500 },
    { id: 'FRT-50005', date: '2026-03-01', time: '18:30', fromAcc: 'CR4892310', toName: 'Global Exports Ltd', toAcc: 'CR2938102', amount: 1500000, type: 'RTGS', status: 'Failed', reason: 'Fraud Hold', ref: 'RTGS2603011830', bank: 'ICICI Bank', remarks: 'Transaction flagged by fraud detection engine — compliance review', retried: false },
    { id: 'FRT-50006', date: '2026-03-01', time: '15:00', fromAcc: 'SB6310928', toName: 'SBI Housing Loan', toAcc: 'SBI0029182', amount: 42000, type: 'Cheque', status: 'Returned', reason: 'Cheque Bounce', ref: 'CHQ2603011500', bank: 'SBI', remarks: 'Cheque #209183 returned — insufficient funds', retried: false, penaltyAmt: 750 },
    { id: 'FRT-50007', date: '2026-03-01', time: '12:30', fromAcc: 'SB1023847', toName: 'Amazon India', toAcc: 'AMZN@upi', amount: 8999, type: 'Card', status: 'Reversed', reason: 'Beneficiary Mismatch', ref: 'CARD2603011230', bank: 'HDFC Bank', remarks: 'Merchant name mismatch — chargeback initiated', retried: false, refundAmt: 8999 },
    { id: 'FRT-50008', date: '2026-03-01', time: '10:00', fromAcc: 'CR5920183', toName: 'Overseas Vendor AB', toAcc: 'SWIFT001', amount: 850000, type: 'NEFT', status: 'Failed', reason: 'KYC Pending', ref: 'NEFT2603011000', bank: 'HDFC Bank', remarks: 'Beneficiary KYC not completed — remittance blocked', retried: false },
    { id: 'FRT-50009', date: '2026-02-28', time: '21:00', fromAcc: 'SB3847291', toName: 'Kotak Bank ATM', toAcc: 'ATM001', amount: 20000, type: 'ATM', status: 'Reversed', reason: 'Technical Error', ref: 'ATM2602282100', bank: 'Kotak Bank', remarks: 'ATM dispensing failure — auto reversed after 24hrs', retried: false, refundAmt: 20000 },
    { id: 'FRT-50010', date: '2026-02-28', time: '16:45', fromAcc: 'SA9201847', toName: 'MF Investments', toAcc: 'MF8291047', amount: 50000, type: 'IMPS', status: 'Failed', reason: 'Daily Limit Exceeded', ref: 'IMPS2602281645', bank: 'SBI', remarks: 'Daily IMPS limit of ₹2L reached — retry tomorrow', retried: false },
    { id: 'FRT-50011', date: '2026-02-28', time: '13:15', fromAcc: 'SB2934810', toName: 'State Taxes Dept', toAcc: 'TAX001', amount: 35000, type: 'Net Banking', status: 'Failed', reason: 'Account Closed', ref: 'NB2602281315', bank: 'SBI', remarks: 'Destination account has been closed — contact payee', retried: false },
    { id: 'FRT-50012', date: '2026-02-28', time: '09:30', fromAcc: 'CR4892310', toName: 'Vendor Payment', toAcc: 'CR3847102', amount: 180000, type: 'NEFT', status: 'Rejected', reason: 'Mandate Cancelled', ref: 'NEFT2602280930', bank: 'ICICI Bank', remarks: 'NACH mandate was cancelled by account holder', retried: true },
    { id: 'FRT-50013', date: '2026-02-27', time: '19:00', fromAcc: 'SB6310928', toName: 'HDFC SIP', toAcc: 'MF0019283', amount: 25000, type: 'Auto Debit', status: 'Failed', reason: 'Insufficient Funds', ref: 'NACH2602271900', bank: 'HDFC Bank', remarks: 'SIP bounce — ₹22,000 available, ₹25,000 required', retried: true, penaltyAmt: 500 },
    { id: 'FRT-50014', date: '2026-02-27', time: '14:00', fromAcc: 'SB1023847', toName: 'Flipkart', toAcc: 'FKRT@upi', amount: 4299, type: 'UPI', status: 'Reversed', reason: 'Duplicate Txn', ref: 'UPI2602271400', bank: 'PhonePe', remarks: 'Duplicate payment — merchant reversed amount', retried: false, refundAmt: 4299 },
    { id: 'FRT-50015', date: '2026-02-26', time: '11:00', fromAcc: 'CR5920183', toName: 'Tax Advisory Fees', toAcc: 'CR9201028', amount: 78000, type: 'RTGS', status: 'Failed', reason: 'Beneficiary Mismatch', ref: 'RTGS2602261100', bank: 'ICICI Bank', remarks: 'Account name does not match RTGS records', retried: false },
];

const TCOL: Partial<Record<FRType, string>> = { NEFT: '#6366f1', RTGS: '#8b5cf6', IMPS: '#06b6d4', UPI: '#14b8a6', Cheque: '#f59e0b', 'Auto Debit': '#64748b', 'Net Banking': '#0ea5e9', ATM: '#f97316', Card: '#ec4899' };
const TICN: Partial<Record<FRType, React.ReactNode>> = { NEFT: <Landmark size={11} />, RTGS: <Building2 size={11} />, IMPS: <Zap size={11} />, UPI: <Smartphone size={11} />, Cheque: <FileText size={11} />, 'Auto Debit': <RefreshCw size={11} />, 'Net Banking': <Send size={11} />, ATM: <Banknote size={11} />, Card: <CreditCard size={11} /> };
const STCFG: Record<FRStatus, { badge: string; dot: string; color: string }> = { Failed: { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500', color: '#f43f5e' }, Reversed: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', dot: 'bg-sky-400', color: '#0ea5e9' }, Returned: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500', color: '#f59e0b' }, Rejected: { badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400', color: '#64748b' } };
const REASON_COL: Partial<Record<FRReason, string>> = { 'Insufficient Funds': '#f43f5e', 'Invalid IFSC': '#f97316', 'Account Closed': '#64748b', 'Beneficiary Mismatch': '#8b5cf6', 'Daily Limit Exceeded': '#06b6d4', 'Technical Error': '#94a3b8', 'Duplicate Txn': '#14b8a6', 'Cheque Bounce': '#f59e0b', 'Mandate Cancelled': '#f97316', 'Fraud Hold': '#dc2626', 'KYC Pending': '#7c3aed' };

const TREND = [{ day: '24 Feb', failed: 4, reversed: 2, amt: 62 }, { day: '25 Feb', failed: 5, reversed: 1, amt: 78 }, { day: '26 Feb', failed: 3, reversed: 2, amt: 45 }, { day: '27 Feb', failed: 6, reversed: 2, amt: 92 }, { day: '28 Feb', failed: 5, reversed: 3, amt: 85 }, { day: '01 Mar', failed: 4, reversed: 2, amt: 71 }, { day: '02 Mar', failed: 3, reversed: 1, amt: 34 }];

const fade = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const Tip = ({ active, payload, label }: any) => !active || !payload?.length ? null : <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs"><p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>{payload.map((p: any) => <div key={p.dataKey} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{p.value}</span></div>)}</div>;

const PAGE_SIZE = 8;
export default function FailedReversed() {
    const [search, setSearch] = useState(''); const [typeF, setTypeF] = useState('All'); const [statusF, setStatusF] = useState('All'); const [reasonF, setReasonF] = useState('All');
    const [sort, setSort] = useState({ col: 'date', dir: 'desc' as 'asc' | 'desc' });
    const [expandId, setExpandId] = useState<string | null>(null); const [page, setPage] = useState(1);
    const [retried, setRetried] = useState<Record<string, boolean>>({});

    const kpis = useMemo(() => {
        const total = MOCK.length; const vol = MOCK.reduce((s, t) => s + t.amount, 0);
        const failed = MOCK.filter(t => t.status === 'Failed').length;
        const reversed = MOCK.filter(t => t.status === 'Reversed').length;
        const returned = MOCK.filter(t => t.status === 'Returned').length;
        const rejected = MOCK.filter(t => t.status === 'Rejected').length;
        const refunds = MOCK.reduce((s, t) => s + (t.refundAmt || 0), 0);
        const penalties = MOCK.reduce((s, t) => s + (t.penaltyAmt || 0), 0);
        const fraud = MOCK.filter(t => t.reason === 'Fraud Hold').length;
        return { total, vol, failed, reversed, returned, rejected, refunds, penalties, fraud };
    }, []);

    const reasonDist = useMemo(() => {
        const reasons = [...new Set(MOCK.map(t => t.reason))];
        return reasons.map(r => ({ name: r, value: MOCK.filter(t => t.reason === r).length, color: REASON_COL[r] || '#94a3b8' })).sort((a, b) => b.value - a.value);
    }, []);

    const statusDist = [{ name: 'Failed', value: kpis.failed, color: '#f43f5e' }, { name: 'Reversed', value: kpis.reversed, color: '#0ea5e9' }, { name: 'Returned', value: kpis.returned, color: '#f59e0b' }, { name: 'Rejected', value: kpis.rejected, color: '#64748b' }];

    const filtered = useMemo(() => {
        let d = MOCK.filter(t => { const q = search.toLowerCase(); const mQ = !q || t.id.toLowerCase().includes(q) || t.toName.toLowerCase().includes(q) || t.fromAcc.toLowerCase().includes(q) || t.ref.toLowerCase().includes(q); return mQ && (typeF === 'All' || t.type === typeF) && (statusF === 'All' || t.status === statusF) && (reasonF === 'All' || t.reason === reasonF); });
        d.sort((a, b) => { if (sort.col === 'amount') return sort.dir === 'asc' ? a.amount - b.amount : b.amount - a.amount; const av = (a as any)[sort.col]; const bv = (b as any)[sort.col]; const as2 = typeof av === 'string' ? av.toLowerCase() : av; const bs2 = typeof bv === 'string' ? bv.toLowerCase() : bv; return sort.dir === 'asc' ? (as2 > bs2 ? 1 : -1) : (as2 < bs2 ? 1 : -1); });
        return d;
    }, [search, typeF, statusF, reasonF, sort]);

    const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const SH = ({ col, ch }: { col: string; ch: React.ReactNode }) => <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider cursor-pointer select-none whitespace-nowrap" onClick={() => setSort(s => ({ col, dir: s.col === col && s.dir === 'asc' ? 'desc' : 'asc' }))}><div className="flex items-center gap-1">{ch}{sort.col === col ? sort.dir === 'asc' ? <ChevronUp size={10} className="text-rose-500" /> : <ChevronDown size={10} className="text-rose-500" /> : <ChevronDown size={10} className="text-slate-300" />}</div></th>;

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div><p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5 font-medium">Transactions</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center"><XCircle size={18} className="text-rose-600 dark:text-rose-400" /></div>
                        Failed / Reversed Transactions
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Failed · Reversed · Returned · Rejected — Complete error ledger · 02 Mar 2026</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors"><Download size={13} /> Export</button>
                    <button className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-700 text-white shadow-sm shadow-rose-200 dark:shadow-none transition-colors"><ShieldAlert size={13} /> Dispute Manager</button>
                </div>
            </div>

            {/* Alert banner */}
            {kpis.fraud > 0 && <div {...fade(0.03)} className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-900/10 rounded-2xl border border-red-200 dark:border-red-800">
                <div className="w-8 h-8 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0"><ShieldAlert size={16} className="text-red-600" /></div>
                <div className="flex-1"><p className="text-sm font-bold text-red-800 dark:text-red-400">{kpis.fraud} transaction(s) held for suspected fraud — compliance review required</p><p className="text-xs text-red-600 dark:text-red-500 mt-0.5">These are blocked by the fraud detection engine and cannot be retried without manual clearance.</p></div>
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors flex-shrink-0"><AlertCircle size={11} /> Review Fraud Cases</button>
            </div>}

            {/* KPI */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { label: 'Total Failed/Rev', value: kpis.total, sub: 'All error txns', icon: <Layers size={17} />, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400', trend: '-3.2%', up: true },
                    { label: 'Total Value', value: fmt(kpis.vol), sub: 'Affected amount', icon: <TrendingDown size={17} />, color: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400', trend: 'High', up: false },
                    { label: 'Hard Failed', value: kpis.failed, sub: 'Need retry/fix', icon: <XCircle size={17} />, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400', trend: 'Urgent', up: false },
                    { label: 'Reversed', value: kpis.reversed, sub: 'Auto returned', icon: <RotateCcw size={17} />, color: 'bg-sky-50 text-sky-600 dark:bg-sky-900/20 dark:text-sky-400', trend: 'Refunding', up: true },
                    { label: 'Returned', value: kpis.returned, sub: 'Cheque / ACH', icon: <ArrowRight size={17} />, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', trend: 'Penalty due', up: false },
                    { label: 'Rejected', value: kpis.rejected, sub: 'NEFT/RTGS reject', icon: <Ban size={17} />, color: 'bg-slate-50 text-slate-600 dark:bg-neutral-800 dark:text-slate-300', trend: 'Fix data', up: false },
                    { label: 'Total Refunds', value: fmt(kpis.refunds), sub: 'Auto-refunded', icon: <RotateCcw size={17} />, color: 'bg-teal-50 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400', trend: 'Processed', up: true },
                    { label: 'Penalties', value: fmt(kpis.penalties), sub: 'Bounce charges', icon: <BadgeAlert size={17} />, color: 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400', trend: 'Recoverable', up: false },
                ].map((k, i) => (
                    <div key={k.label} {...fade(i * 0.04)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3"><div className={cn('w-8 h-8 rounded-xl flex items-center justify-center', k.color)}>{k.icon}</div><span className={cn('text-[10px] font-semibold flex items-center gap-0.5', k.up ? 'text-emerald-500' : 'text-rose-400')}>{k.up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}{k.trend}</span></div>
                        <p className="text-xl font-black text-slate-900 dark:text-white">{k.value}</p>
                        <p className="text-[10px] font-semibold text-slate-400 mt-0.5">{k.label}</p>
                        <p className="text-[9px] text-slate-300 dark:text-neutral-600 mt-0.5">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div {...fade(0.1)} className="lg:col-span-2 bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Failure Trend</p>
                    <p className="text-[11px] text-slate-400 mb-4">Daily failed & reversed count — last 7 days</p>
                    <ResponsiveContainer width="100%" height={200}>
                        <AreaChart data={TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                            <defs>
                                <linearGradient id="grf" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f43f5e" stopOpacity={0.25} /><stop offset="95%" stopColor="#f43f5e" stopOpacity={0} /></linearGradient>
                                <linearGradient id="grr" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2} /><stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} /></linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} /><XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} /><Tooltip content={<Tip />} />
                            <Area isAnimationActive={false} type="monotone" dataKey="failed" name="Failed" stroke="#f43f5e" strokeWidth={2.5} fill="url(#grf)" dot={{ fill: '#f43f5e', r: 3 }} />
                            <Area isAnimationActive={false} type="monotone" dataKey="reversed" name="Reversed" stroke="#0ea5e9" strokeWidth={2} fill="url(#grr)" dot={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                    <div className="flex gap-4 mt-2">{[['Failed', '#f43f5e'], ['Reversed', '#0ea5e9']].map(([n, c]) => <div key={n} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: c }} /><span className="text-[10px] text-slate-500">{n}</span></div>)}</div>
                </div>
                <div {...fade(0.12)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">By Status</p>
                    <p className="text-[11px] text-slate-400 mb-3">Distribution breakdown</p>
                    <ResponsiveContainer width="100%" height={130}><PieChart><Pie isAnimationActive={false} data={statusDist} cx="50%" cy="50%" innerRadius={34} outerRadius={54} paddingAngle={3} dataKey="value">{statusDist.map((_, i) => <Cell key={i} fill={statusDist[i].color} />)}</Pie><Tooltip formatter={(v: any, _: any, p: any) => [`${v} transactions`, p.payload.name]} /></PieChart></ResponsiveContainer>
                    <div className="space-y-1.5 mt-2">{statusDist.map(d => <div key={d.name} className="flex items-center justify-between"><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ background: d.color }} /><span className="text-[10px] text-slate-500">{d.name}</span></div><span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">{d.value}</span></div>)}</div>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div {...fade(0.14)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Top Failure Reasons</p>
                    <p className="text-[11px] text-slate-400 mb-4">Ranked by frequency</p>
                    <div className="space-y-2.5">{reasonDist.map(r => <div key={r.name}><div className="flex items-center justify-between mb-1"><span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">{r.name}</span><span className="text-[11px] font-black" style={{ color: r.color }}>{r.value}</span></div><div className="h-2 rounded-full bg-slate-100 dark:bg-neutral-800 overflow-hidden"><div style={{ width: `${(r.value / MOCK.length) * 100 * 3}%` }} className="h-full rounded-full" style={{ background: r.color }} /></div></div>)}</div>
                </div>
                <div {...fade(0.15)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Daily Failure Volume (₹L)</p>
                    <p className="text-[11px] text-slate-400 mb-4">Total affected value per day</p>
                    <ResponsiveContainer width="100%" height={200}><BarChart data={TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }} barSize={22}><CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} /><XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}L`} /><Tooltip formatter={(v: any) => [`₹${v}L`, 'Amount']} /><defs><linearGradient id="frbar" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f43f5e" stopOpacity={0.9} /><stop offset="100%" stopColor="#f43f5e" stopOpacity={0.4} /></linearGradient></defs><Bar isAnimationActive={false} dataKey="amt" name="Amount" radius={[6, 6, 0, 0]} fill="url(#frbar)" /></BarChart></ResponsiveContainer>
                </div>
            </div>

            {/* Table */}
            <div {...fade(0.18)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="flex flex-col gap-3 p-4 border-b border-slate-50 dark:border-neutral-800">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                        <div className="relative flex-1 w-full sm:max-w-sm"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search ID, payee, account, ref…" className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-400/30" /></div>
                        <span className="text-[10px] text-slate-400 ml-auto">{filtered.length} records</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <Filter size={12} className="text-slate-400" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Status:</span>
                        {['All', 'Failed', 'Reversed', 'Returned', 'Rejected'].map(s => <button key={s} onClick={() => { setStatusF(s); setPage(1); }} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all', statusF === s ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>{s}</button>)}
                        <div className="w-px h-4 bg-slate-200 dark:bg-neutral-700 mx-1" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Type:</span>
                        {['All', 'NEFT', 'RTGS', 'UPI', 'Cheque', 'Auto Debit', 'Net Banking'].map(t => <button key={t} onClick={() => { setTypeF(t); setPage(1); }} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all', typeF === t ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>{t}</button>)}
                        <div className="w-px h-4 bg-slate-200 dark:bg-neutral-700 mx-1" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Reason:</span>
                        {['All', 'Insufficient Funds', 'Invalid IFSC', 'Fraud Hold', 'Cheque Bounce', 'Technical Error'].map(r => <button key={r} onClick={() => { setReasonF(r); setPage(1); }} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all', reasonF === r ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>{r}</button>)}
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead><tr className="bg-slate-50/70 dark:bg-neutral-800/40"><th className="w-8" /><SH col="id" ch="Txn ID" /><SH col="date" ch="Date" /><th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Payee</th><SH col="type" ch="Type" /><SH col="amount" ch="Amount" /><th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Reason</th><SH col="status" ch="Status" /><th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Actions</th></tr></thead>
                        <tbody>
                            <AnimatePresence>{paginated.map((t, i) => {
                                const st = STCFG[t.status]; const exp = expandId === t.id; const tc = TCOL[t.type] || '#94a3b8'; const rc = REASON_COL[t.reason] || '#94a3b8'; const isRetried = retried[t.id] || t.retried; return (
                                    <React.Fragment key={t.id}>
                                        <tr onClick={() => setExpandId(exp ? null : t.id)} className={cn('border-b border-slate-50 dark:border-neutral-800/60 cursor-pointer transition-colors', exp ? 'bg-rose-50/40 dark:bg-rose-900/5' : t.reason === 'Fraud Hold' ? 'bg-red-50/40 dark:bg-red-900/10' : 'hover:bg-slate-50/60 dark:hover:bg-neutral-800/20')}>
                                            <td className="pl-4"><div className={cn('w-5 h-5 rounded-lg flex items-center justify-center transition-all', exp ? 'bg-rose-100 dark:bg-rose-900/30 text-rose-600' : 'text-slate-300')}>{exp ? <ChevronUp size={10} /> : <CR size={10} />}</div></td>
                                            <td className="px-4 py-3"><span className="text-[10px] font-bold font-mono text-rose-600 dark:text-rose-400 whitespace-nowrap">{t.id}</span><p className="text-[9px] text-slate-400 mt-0.5 font-mono">{t.fromAcc}</p></td>
                                            <td className="px-4 py-3"><p className="text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">{t.date}</p><p className="text-[10px] text-slate-400">{t.time}</p></td>
                                            <td className="px-4 py-3 max-w-[150px]"><p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">{t.toName}</p><p className="text-[9px] text-slate-400">{t.bank}</p></td>
                                            <td className="px-4 py-3"><div className="flex items-center gap-1.5 text-[10px] font-bold whitespace-nowrap" style={{ color: tc }}>{TICN[t.type]}{t.type}</div></td>
                                            <td className="px-4 py-3"><p className="text-sm font-black text-slate-800 dark:text-white whitespace-nowrap">{fmt(t.amount)}</p>{t.penaltyAmt && <p className="text-[9px] text-orange-500 font-bold">+₹{t.penaltyAmt} penalty</p>}{t.refundAmt && <p className="text-[9px] text-sky-500 font-bold">↩ ₹{t.refundAmt} refunded</p>}</td>
                                            <td className="px-4 py-3"><span className="text-[10px] font-bold px-2 py-0.5 rounded-lg" style={{ background: `${rc}18`, color: rc }}>{t.reason}</span></td>
                                            <td className="px-4 py-3"><div className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[10px] font-bold', st.badge)}><div className={cn('w-1.5 h-1.5 rounded-full', st.dot)} />{t.status}</div></td>
                                            <td className="px-4 py-3" onClick={e => e.stopPropagation()}>
                                                <div className="flex items-center gap-1">
                                                    {t.status === 'Failed' && !isRetried && t.reason !== 'Fraud Hold' && <button onClick={() => setRetried(r => ({ ...r, [t.id]: true }))} className="px-2 py-1 text-[9px] font-bold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors flex items-center gap-0.5"><RefreshCw size={8} /> Retry</button>}
                                                    {isRetried && <span className="text-[9px] text-emerald-600 font-bold flex items-center gap-1"><RefreshCw size={8} />Retried</span>}
                                                    {t.reason === 'Fraud Hold' && <span className="px-2 py-1 text-[9px] font-bold rounded-lg bg-red-50 text-red-600">Locked</span>}
                                                    <button onClick={() => setExpandId(exp ? null : t.id)} className={cn('px-2 py-1 text-[9px] font-bold rounded-lg transition-colors', exp ? 'bg-rose-600 text-white' : 'bg-rose-50 text-rose-600 hover:bg-rose-100')}><Eye size={9} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr className="border-b border-slate-50 dark:border-neutral-800/60"><td colSpan={9} className="p-0"><AnimatePresence>{exp && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden"><div className="px-5 py-4 bg-gradient-to-r from-rose-50/40 to-slate-50/40 dark:from-rose-900/5 dark:to-neutral-800/30 border-t border-slate-100 dark:border-neutral-800"><div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">{[{ label: 'Txn ID', value: t.id, mono: true }, { label: 'Reference', value: t.ref, mono: true }, { label: 'Date & Time', value: `${t.date} ${t.time}` }, { label: 'Type', value: t.type }, { label: 'From Account', value: t.fromAcc, mono: true }, { label: 'To Account', value: t.toAcc, mono: true }, { label: 'Payee', value: t.toName }, { label: 'Bank', value: t.bank }, { label: 'Amount', value: fmt(t.amount) }, { label: 'Status', value: t.status }, { label: 'Failure Reason', value: t.reason }, { label: 'Remarks', value: t.remarks }].map(f => <div key={f.label}><p className="text-[9px] text-slate-400 uppercase tracking-wider font-bold mb-0.5">{f.label}</p><p className={cn('text-slate-800 dark:text-slate-200 truncate', (f as any).mono ? 'font-mono text-[10px]' : 'font-semibold')}>{f.value}</p></div>)}</div><div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-neutral-700">{t.status === 'Failed' && !isRetried && t.reason !== 'Fraud Hold' && <button onClick={() => { setRetried(r => ({ ...r, [t.id]: true })); setExpandId(null); }} className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"><RefreshCw size={10} /> Retry Transaction</button>}{t.refundAmt && <span className="flex items-center gap-1 px-2.5 py-1.5 text-[10px] font-bold rounded-lg bg-sky-50 text-sky-600"><RotateCcw size={10} /> ₹{t.refundAmt} auto-refunded</span>}{t.penaltyAmt && <span className="flex items-center gap-1 px-2.5 py-1.5 text-[10px] font-bold rounded-lg bg-orange-50 text-orange-600"><AlertTriangle size={10} /> ₹{t.penaltyAmt} penalty applicable</span>}{t.reason === 'Fraud Hold' && <span className="flex items-center gap-1 px-2.5 py-1.5 text-[10px] font-bold rounded-lg bg-red-50 text-red-600"><ShieldAlert size={10} /> Fraud Hold — contact compliance</span>}<button onClick={() => setExpandId(null)} className="ml-auto flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold rounded-lg bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200 transition-colors"><ChevronUp size={10} /> Collapse</button></div></div></motion.div>}</AnimatePresence></td></tr>
                                    </React.Fragment>
                                );
                            })}</AnimatePresence>
                        </tbody>
                    </table>
                    {filtered.length === 0 && <div className="py-16 text-center"><XCircle size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" /><p className="text-sm font-semibold text-slate-400">No failed/reversed transactions found</p></div>}
                </div>
                {pages > 1 && <div className="flex items-center justify-between px-4 py-3 border-t border-slate-50 dark:border-neutral-800"><p className="text-[11px] text-slate-400">Showing <strong>{Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)}</strong> of <strong>{filtered.length}</strong></p><div className="flex items-center gap-1.5"><button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 disabled:opacity-40 transition-all"><ChevronLeft size={13} /></button>{Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => <button key={p} onClick={() => setPage(p)} className={cn('w-7 h-7 rounded-lg text-[11px] font-bold transition-all', p === page ? 'bg-rose-600 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-neutral-800')}>{p}</button>)}<button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 disabled:opacity-40 transition-all"><ChevronRight size={13} /></button></div></div>}
            </div>
        </div>
    );
}
