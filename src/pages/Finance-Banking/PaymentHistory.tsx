import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { Search, Download, Filter, ChevronDown, ChevronUp, ArrowUpRight, ArrowDownRight, RefreshCw, Eye, CheckCircle2, AlertCircle, Clock, ChevronLeft, ChevronRight, TrendingUp, X, Landmark, Banknote, CreditCard, Smartphone, FileText, AlertTriangle, ArrowRight, BarChart3, Layers, Send, Zap, Building2, ShieldCheck, History, Receipt, RotateCcw, ExternalLink } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

type PMethod = 'NEFT' | 'RTGS' | 'IMPS' | 'UPI' | 'Card' | 'Net Banking' | 'Cheque' | 'Auto Pay';
type PStatus = 'Success' | 'Pending' | 'Failed' | 'Refunded' | 'Initiated';
type PCategory = 'Utility' | 'Vendor' | 'Salary' | 'Tax' | 'Loan EMI' | 'Insurance' | 'Investment' | 'Rent' | 'Other';

interface Payment { id: string; date: string; time: string; fromAcc: string; toName: string; toAcc: string; amount: number; method: PMethod; status: PStatus; category: PCategory; ref: string; bank: string; remarks: string; fee: number; }

const MOCK: Payment[] = [
    { id: 'PAY-30001', date: '2026-03-02', time: '11:15', fromAcc: 'SB1023847', toName: 'MSEB Electricity', toAcc: 'MSEB001', amount: 4850, method: 'Net Banking', status: 'Success', category: 'Utility', ref: 'NB2603021115', bank: 'HDFC Bank', remarks: 'Electricity bill March', fee: 0 },
    { id: 'PAY-30002', date: '2026-03-02', time: '10:40', fromAcc: 'CR4892310', toName: 'Prime Metals Ltd', toAcc: 'CR8291047', amount: 750000, method: 'RTGS', status: 'Success', category: 'Vendor', ref: 'RTGS2603021040', bank: 'ICICI Bank', remarks: 'Raw material payment Q1', fee: 25 },
    { id: 'PAY-30003', date: '2026-03-02', time: '10:05', fromAcc: 'SA9201847', toName: 'TechStar Payroll', toAcc: 'BULK001', amount: 425000, method: 'NEFT', status: 'Success', category: 'Salary', ref: 'NEFT2603021005', bank: 'SBI', remarks: 'March payroll disbursement', fee: 0 },
    { id: 'PAY-30004', date: '2026-03-02', time: '09:20', fromAcc: 'SB2934810', toName: 'HDFC Home Loan', toAcc: 'HL8291047', amount: 32500, method: 'Auto Pay', status: 'Success', category: 'Loan EMI', ref: 'NACH2603020920', bank: 'HDFC Bank', remarks: 'Home loan EMI March 2026', fee: 0 },
    { id: 'PAY-30005', date: '2026-03-01', time: '23:50', fromAcc: 'SB1023847', toName: 'Swiggy Instamart', toAcc: 'SWGY@upi', amount: 1250, method: 'UPI', status: 'Success', category: 'Other', ref: 'UPI2603012350', bank: 'PhonePe', remarks: 'Grocery order #9283', fee: 0 },
    { id: 'PAY-30006', date: '2026-03-01', time: '20:10', fromAcc: 'SB6310928', toName: 'LIC Premium', toAcc: 'LIC0012847', amount: 18500, method: 'Net Banking', status: 'Success', category: 'Insurance', ref: 'NB2603012010', bank: 'HDFC Bank', remarks: 'LIC Jeevan Anand annual', fee: 0 },
    { id: 'PAY-30007', date: '2026-03-01', time: '18:30', fromAcc: 'CR5920183', toName: 'GST Portal', toAcc: 'GSTN001', amount: 92000, method: 'NEFT', status: 'Pending', category: 'Tax', ref: 'NEFT2603011830', bank: 'SBI', remarks: 'GST payment March 2026', fee: 0 },
    { id: 'PAY-30008', date: '2026-03-01', time: '15:45', fromAcc: 'SB3847291', toName: 'HDFC Mutual Fund', toAcc: 'MF8291047', amount: 25000, method: 'Auto Pay', status: 'Success', category: 'Investment', ref: 'NACH2603011545', bank: 'HDFC Bank', remarks: 'SIP — HDFC Flexi Cap', fee: 0 },
    { id: 'PAY-30009', date: '2026-03-01', time: '13:00', fromAcc: 'SB2934810', toName: 'Rahul Landlord', toAcc: 'SB9201012', amount: 28000, method: 'IMPS', status: 'Success', category: 'Rent', ref: 'IMPS2603011300', bank: 'ICICI Bank', remarks: 'March rent payment', fee: 5 },
    { id: 'PAY-30010', date: '2026-03-01', time: '11:00', fromAcc: 'CR4892310', toName: 'Axis Vendor Co', toAcc: 'CR3847102', amount: 145000, method: 'Cheque', status: 'Pending', category: 'Vendor', ref: 'CHQ2603011100', bank: 'Axis Bank', remarks: 'Vendor cheque #109283', fee: 0 },
    { id: 'PAY-30011', date: '2026-02-28', time: '21:30', fromAcc: 'SB1023847', toName: 'Amazon Pay', toAcc: 'AMZN@upi', amount: 3499, method: 'UPI', status: 'Refunded', category: 'Other', ref: 'UPI2602282130', bank: 'Amazon Pay', remarks: 'Order cancelled — refund received', fee: 0 },
    { id: 'PAY-30012', date: '2026-02-28', time: '16:00', fromAcc: 'SA9201847', toName: 'IT Dept — Advance Tax', toAcc: 'TAX001', amount: 180000, method: 'Net Banking', status: 'Success', category: 'Tax', ref: 'NB2602281600', bank: 'SBI', remarks: 'Advance tax Q4 FY2026', fee: 0 },
    { id: 'PAY-30013', date: '2026-02-28', time: '12:30', fromAcc: 'SB6310928', toName: 'Bajaj Finance EMI', toAcc: 'BFL0019283', amount: 8750, method: 'Auto Pay', status: 'Failed', category: 'Loan EMI', ref: 'NACH2602281230', bank: 'Bajaj Finance', remarks: 'Insufficient balance — failed', fee: 0 },
    { id: 'PAY-30014', date: '2026-02-27', time: '17:00', fromAcc: 'CR5920183', toName: 'Office Rentals Ltd', toAcc: 'CR2847190', amount: 85000, method: 'RTGS', status: 'Success', category: 'Rent', ref: 'RTGS2602271700', bank: 'ICICI Bank', remarks: 'Office space March 2026', fee: 25 },
    { id: 'PAY-30015', date: '2026-02-27', time: '09:00', fromAcc: 'SB3847291', toName: 'State Electricity Board', toAcc: 'SEB00128', amount: 2240, method: 'UPI', status: 'Success', category: 'Utility', ref: 'UPI2602270900', bank: 'Google Pay', remarks: 'Electricity bill Feb', fee: 0 },
    { id: 'PAY-30016', date: '2026-02-26', time: '14:00', fromAcc: 'SB2934810', toName: 'Reliance Jio', toAcc: 'JIO@upi', amount: 999, method: 'UPI', status: 'Success', category: 'Utility', ref: 'UPI2602261400', bank: 'Paytm', remarks: 'Mobile recharge postpaid', fee: 0 },
    { id: 'PAY-30017', date: '2026-02-26', time: '11:30', fromAcc: 'CR4892310', toName: 'TDS Deposit', toAcc: 'TDS001', amount: 48000, method: 'Net Banking', status: 'Initiated', category: 'Tax', ref: 'NB2602261130', bank: 'SBI', remarks: 'TDS deposited with NSDL', fee: 0 },
];

const MCOL: Record<PMethod, string> = { NEFT: '#6366f1', RTGS: '#8b5cf6', IMPS: '#06b6d4', UPI: '#14b8a6', Card: '#f97316', 'Net Banking': '#0ea5e9', Cheque: '#f59e0b', 'Auto Pay': '#64748b' };
const MICN: Record<PMethod, React.ReactNode> = { NEFT: <Landmark size={11} />, RTGS: <Building2 size={11} />, IMPS: <Zap size={11} />, UPI: <Smartphone size={11} />, Card: <CreditCard size={11} />, 'Net Banking': <ExternalLink size={11} />, Cheque: <FileText size={11} />, 'Auto Pay': <RefreshCw size={11} /> };
const CATCOL: Partial<Record<PCategory, string>> = { Utility: '#14b8a6', Vendor: '#6366f1', Salary: '#10b981', Tax: '#f43f5e', 'Loan EMI': '#f97316', Insurance: '#8b5cf6', Investment: '#0ea5e9', Rent: '#f59e0b', Other: '#94a3b8' };
const STCFG: Record<PStatus, { badge: string; dot: string }> = { Success: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' }, Pending: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-400 animate-pulse' }, Failed: { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500' }, Refunded: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', dot: 'bg-sky-400' }, Initiated: { badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400', dot: 'bg-indigo-400 animate-pulse' } };

const TREND = [{ day: '24 Feb', upi: 8, neft: 5, nb: 4, rtgs: 2, auto: 3, amt: 95 }, { day: '25 Feb', upi: 10, neft: 6, nb: 5, rtgs: 2, auto: 4, amt: 118 }, { day: '26 Feb', upi: 7, neft: 4, nb: 3, rtgs: 1, auto: 3, amt: 82 }, { day: '27 Feb', upi: 11, neft: 7, nb: 6, rtgs: 3, auto: 4, amt: 135 }, { day: '28 Feb', upi: 9, neft: 5, nb: 5, rtgs: 2, auto: 5, amt: 120 }, { day: '01 Mar', upi: 12, neft: 6, nb: 4, rtgs: 1, auto: 3, amt: 110 }, { day: '02 Mar', upi: 6, neft: 4, nb: 3, rtgs: 2, auto: 2, amt: 65 }];
const CAT_DATA = [{ name: 'Utility', amt: 8089, color: '#14b8a6' }, { name: 'Vendor', amt: 895000, color: '#6366f1' }, { name: 'Salary', amt: 425000, color: '#10b981' }, { name: 'Tax', amt: 320000, color: '#f43f5e' }, { name: 'Loan EMI', amt: 41250, color: '#f97316' }, { name: 'Insurance', amt: 18500, color: '#8b5cf6' }, { name: 'Investment', amt: 25000, color: '#0ea5e9' }, { name: 'Rent', amt: 113000, color: '#f59e0b' }];

const fade = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const Tip = ({ active, payload, label }: any) => !active || !payload?.length ? null : <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs"><p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>{payload.map((p: any) => <div key={p.dataKey} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{p.value}</span></div>)}</div>;

const PAGE_SIZE = 8;
export default function PaymentHistory() {
    const [search, setSearch] = useState(''); const [methodF, setMethodF] = useState('All'); const [statusF, setStatusF] = useState('All'); const [catF, setCatF] = useState('All');
    const [sort, setSort] = useState({ col: 'date', dir: 'desc' as 'asc' | 'desc' });
    const [expandId, setExpandId] = useState<string | null>(null); const [page, setPage] = useState(1);

    const kpis = useMemo(() => {
        const total = MOCK.length; const vol = MOCK.reduce((s, p) => s + p.amount, 0);
        const succ = MOCK.filter(p => p.status === 'Success').length; const fail = MOCK.filter(p => p.status === 'Failed').length;
        const pend = MOCK.filter(p => p.status === 'Pending' || p.status === 'Initiated').length; const ref = MOCK.filter(p => p.status === 'Refunded').length;
        const fees = MOCK.reduce((s, p) => s + p.fee, 0); const hv = MOCK.filter(p => p.amount >= 100000).length; const avg = Math.round(vol / total);
        return { total, vol, succ, fail, pend, ref, fees, hv, avg, rate: Math.round(succ / total * 100) };
    }, []);

    const methodDist = useMemo(() => [...new Set(MOCK.map(p => p.method))].map(m => ({ name: m, value: MOCK.filter(p => p.method === m).length, color: MCOL[m] || '#94a3b8', vol: MOCK.filter(p => p.method === m).reduce((s, p) => s + p.amount, 0) })), []);

    const filtered = useMemo(() => {
        let d = MOCK.filter(p => { const q = search.toLowerCase(); const mQ = !q || p.id.toLowerCase().includes(q) || p.toName.toLowerCase().includes(q) || p.fromAcc.toLowerCase().includes(q) || p.ref.toLowerCase().includes(q); return mQ && (methodF === 'All' || p.method === methodF) && (statusF === 'All' || p.status === statusF) && (catF === 'All' || p.category === catF); });
        d.sort((a, b) => { if (sort.col === 'amount') return sort.dir === 'asc' ? a.amount - b.amount : b.amount - a.amount; const av = (a as any)[sort.col]; const bv = (b as any)[sort.col]; const as2 = typeof av === 'string' ? av.toLowerCase() : av; const bs2 = typeof bv === 'string' ? bv.toLowerCase() : bv; return sort.dir === 'asc' ? (as2 > bs2 ? 1 : -1) : (as2 < bs2 ? 1 : -1); });
        return d;
    }, [search, methodF, statusF, catF, sort]);

    const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const SH = ({ col, ch }: { col: string; ch: React.ReactNode }) => <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider cursor-pointer select-none whitespace-nowrap" onClick={() => setSort(s => ({ col, dir: s.col === col && s.dir === 'asc' ? 'desc' : 'asc' }))}><div className="flex items-center gap-1">{ch}{sort.col === col ? sort.dir === 'asc' ? <ChevronUp size={10} className="text-indigo-500" /> : <ChevronDown size={10} className="text-indigo-500" /> : <ChevronDown size={10} className="text-slate-300" />}</div></th>;

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div><p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5 font-medium">Transactions</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center"><History size={18} className="text-indigo-600 dark:text-indigo-400" /></div>Payment History</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">UPI · NEFT · RTGS · Net Banking · Auto Pay · Cheque — Complete payment ledger · 02 Mar 2026</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors"><Download size={13} /> Export</button>
                    <button className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-200 dark:shadow-none transition-colors"><Send size={13} /> New Payment</button>
                </div>
            </div>

            {/* KPI Widgets */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { label: 'Total Payments', value: kpis.total, sub: 'All channels', icon: <Layers size={17} />, color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400', trend: '+14%', up: true },
                    { label: 'Payment Volume', value: fmt(kpis.vol), sub: 'Outflow total', icon: <TrendingUp size={17} />, color: 'bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400', trend: '+9.2%', up: true },
                    { label: 'Success Rate', value: `${kpis.rate}%`, sub: `${kpis.succ} succeeded`, icon: <CheckCircle2 size={17} />, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400', trend: 'Excellent', up: true },
                    { label: 'Failed', value: kpis.fail, sub: 'Retry required', icon: <AlertCircle size={17} />, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400', trend: 'Action', up: false },
                    { label: 'Pending / Init', value: kpis.pend, sub: 'In progress', icon: <Clock size={17} />, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', trend: 'Monitor', up: false },
                    { label: 'Refunded', value: kpis.ref, sub: 'Amount returned', icon: <RotateCcw size={17} />, color: 'bg-sky-50 text-sky-600 dark:bg-sky-900/20 dark:text-sky-400', trend: 'Normal', up: true },
                    { label: 'High Value', value: kpis.hv, sub: '≥ ₹1L payments', icon: <BarChart3 size={17} />, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400', trend: 'Monitored', up: false },
                    { label: 'Avg Payment', value: fmt(kpis.avg), sub: 'Per transaction', icon: <ArrowRight size={17} />, color: 'bg-slate-50 text-slate-600 dark:bg-neutral-800 dark:text-slate-300', trend: 'Stable', up: true },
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
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Payment Volume Trend</p>
                    <p className="text-[11px] text-slate-400 mb-4">Daily payment count by method — last 7 days</p>
                    <ResponsiveContainer width="100%" height={200}>
                        <AreaChart data={TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                            <defs>{[['upi', '#14b8a6'], ['neft', '#6366f1'], ['nb', '#0ea5e9'], ['rtgs', '#8b5cf6'], ['auto', '#64748b']].map(([k, c]) => <linearGradient key={k} id={`gp${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={c} stopOpacity={0.2} /><stop offset="95%" stopColor={c} stopOpacity={0} /></linearGradient>)}</defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} /><XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} /><Tooltip content={<Tip />} />
                            <Area isAnimationActive={false} type="monotone" dataKey="upi" name="UPI" stroke="#14b8a6" strokeWidth={2} fill="url(#gpupi)" dot={false} />
                            <Area isAnimationActive={false} type="monotone" dataKey="neft" name="NEFT" stroke="#6366f1" strokeWidth={2} fill="url(#gpneft)" dot={false} />
                            <Area isAnimationActive={false} type="monotone" dataKey="nb" name="Net Banking" stroke="#0ea5e9" strokeWidth={2} fill="url(#gpnb)" dot={false} />
                            <Area isAnimationActive={false} type="monotone" dataKey="auto" name="Auto Pay" stroke="#64748b" strokeWidth={2} fill="url(#gpauto)" dot={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                    <div className="flex items-center gap-4 mt-2 flex-wrap">{[['UPI', '#14b8a6'], ['NEFT', '#6366f1'], ['Net Banking', '#0ea5e9'], ['RTGS', '#8b5cf6'], ['Auto Pay', '#64748b']].map(([n, c]) => <div key={n} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: c }} /><span className="text-[10px] text-slate-500">{n}</span></div>)}</div>
                </div>
                <div {...fade(0.12)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">By Method</p>
                    <p className="text-[11px] text-slate-400 mb-3">Count distribution</p>
                    <ResponsiveContainer width="100%" height={130}><PieChart><Pie isAnimationActive={false} data={methodDist} cx="50%" cy="50%" innerRadius={34} outerRadius={54} paddingAngle={3} dataKey="value">{methodDist.map((_, i) => <Cell key={i} fill={methodDist[i].color} />)}</Pie><Tooltip formatter={(v: any, _: any, p: any) => [`${v} · ${fmt(p.payload.vol)}`, '']} /></PieChart></ResponsiveContainer>
                    <div className="space-y-1.5 mt-2">{methodDist.map(d => <div key={d.name} className="flex items-center justify-between"><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ background: d.color }} /><span className="text-[10px] text-slate-500">{d.name}</span></div><div className="flex items-center gap-2"><div className="h-1.5 rounded-full bg-slate-100 dark:bg-neutral-800 w-12 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${(d.value / MOCK.length) * 100}%`, background: d.color }} /></div><span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 w-4 text-right">{d.value}</span></div></div>)}</div>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div {...fade(0.14)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Daily Payment Amount (₹L)</p>
                    <p className="text-[11px] text-slate-400 mb-4">Total outflow value per day</p>
                    <ResponsiveContainer width="100%" height={160}><BarChart data={TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }} barSize={22}><CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} /><XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}L`} /><Tooltip formatter={(v: any) => [`₹${v}L`, 'Amount']} /><defs><linearGradient id="pbar" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6366f1" stopOpacity={0.9} /><stop offset="100%" stopColor="#6366f1" stopOpacity={0.4} /></linearGradient></defs><Bar isAnimationActive={false} dataKey="amt" name="Amount" radius={[6, 6, 0, 0]} fill="url(#pbar)" /></BarChart></ResponsiveContainer>
                </div>
                <div {...fade(0.15)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Spend by Category</p>
                    <p className="text-[11px] text-slate-400 mb-4">Total payment value per category</p>
                    <div className="space-y-2.5">{CAT_DATA.sort((a, b) => b.amt - a.amt).map(d => { const total = CAT_DATA.reduce((s, x) => s + x.amt, 0); return <div key={d.name}><div className="flex items-center justify-between mb-1"><span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">{d.name}</span><span className="text-[11px] font-black" style={{ color: d.color }}>{fmt(d.amt)}</span></div><div className="h-2 rounded-full bg-slate-100 dark:bg-neutral-800 overflow-hidden"><div style={{ width: `${(d.amt / total) * 100}%` }} className="h-full rounded-full" style={{ background: d.color }} /></div></div>; })}</div>
                </div>
            </div>

            {/* Table */}
            <div {...fade(0.18)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="flex flex-col gap-3 p-4 border-b border-slate-50 dark:border-neutral-800">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                        <div className="relative flex-1 w-full sm:max-w-sm"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search ID, payee, account, ref…" className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/30" /></div>
                        <span className="text-[10px] text-slate-400 ml-auto">{filtered.length} payments</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <Filter size={12} className="text-slate-400" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Method:</span>
                        {['All', 'UPI', 'NEFT', 'RTGS', 'IMPS', 'Net Banking', 'Auto Pay', 'Cheque'].map(m => <button key={m} onClick={() => { setMethodF(m); setPage(1); }} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all', methodF === m ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>{m}</button>)}
                        <div className="w-px h-4 bg-slate-200 dark:bg-neutral-700 mx-1" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Status:</span>
                        {['All', 'Success', 'Pending', 'Failed', 'Refunded', 'Initiated'].map(s => <button key={s} onClick={() => { setStatusF(s); setPage(1); }} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all', statusF === s ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>{s}</button>)}
                        <div className="w-px h-4 bg-slate-200 dark:bg-neutral-700 mx-1" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Category:</span>
                        {['All', 'Utility', 'Vendor', 'Salary', 'Tax', 'Loan EMI', 'Rent', 'Investment'].map(c => <button key={c} onClick={() => { setCatF(c); setPage(1); }} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all', catF === c ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>{c}</button>)}
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead><tr className="bg-slate-50/70 dark:bg-neutral-800/40"><th className="w-8" /><SH col="id" ch="Payment ID" /><SH col="date" ch="Date" /><th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Payee</th><SH col="method" ch="Method" /><SH col="category" ch="Category" /><SH col="amount" ch="Amount" /><SH col="status" ch="Status" /><th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Actions</th></tr></thead>
                        <tbody>
                            <AnimatePresence>{paginated.map((p, i) => {
                                const st = STCFG[p.status]; const exp = expandId === p.id; const mc = MCOL[p.method] || '#94a3b8'; const cc = CATCOL[p.category] || '#94a3b8'; return (
                                    <React.Fragment key={p.id}>
                                        <tr onClick={() => setExpandId(exp ? null : p.id)} className={cn('border-b border-slate-50 dark:border-neutral-800/60 cursor-pointer transition-colors', exp ? 'bg-indigo-50/40 dark:bg-indigo-900/5' : 'hover:bg-slate-50/60 dark:hover:bg-neutral-800/20')}>
                                            <td className="pl-4"><div className={cn('w-5 h-5 rounded-lg flex items-center justify-center transition-all', exp ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600' : 'text-slate-300')}>{exp ? <ChevronUp size={10} /> : <ChevronRight size={10} />}</div></td>
                                            <td className="px-4 py-3"><span className="text-[10px] font-bold font-mono text-indigo-600 dark:text-indigo-400 whitespace-nowrap">{p.id}</span><p className="text-[9px] text-slate-400 mt-0.5 font-mono">{p.fromAcc}</p></td>
                                            <td className="px-4 py-3"><p className="text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">{p.date}</p><p className="text-[10px] text-slate-400">{p.time}</p></td>
                                            <td className="px-4 py-3 max-w-[160px]"><p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">{p.toName}</p><p className="text-[9px] text-slate-400">{p.bank}</p></td>
                                            <td className="px-4 py-3"><div className="flex items-center gap-1.5 text-[10px] font-bold whitespace-nowrap" style={{ color: mc }}>{MICN[p.method]}{p.method}</div></td>
                                            <td className="px-4 py-3"><span className="text-[10px] font-bold px-2 py-0.5 rounded-lg" style={{ background: `${cc}18`, color: cc }}>{p.category}</span></td>
                                            <td className="px-4 py-3"><p className="text-sm font-black text-slate-800 dark:text-white whitespace-nowrap">{fmt(p.amount)}</p>{p.fee > 0 && <p className="text-[9px] text-slate-400">+₹{p.fee} fee</p>}{p.amount >= 100000 && <p className="text-[9px] text-amber-500 font-bold">High Value ⚑</p>}</td>
                                            <td className="px-4 py-3"><div className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[10px] font-bold', st.badge)}><div className={cn('w-1.5 h-1.5 rounded-full', st.dot)} />{p.status}</div></td>
                                            <td className="px-4 py-3"><button onClick={e => { e.stopPropagation(); setExpandId(exp ? null : p.id); }} className={cn('flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-lg transition-colors', exp ? 'bg-indigo-600 text-white' : 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100')}><Eye size={10} />{exp ? 'Hide' : 'Details'}</button></td>
                                        </tr>
                                        <tr className="border-b border-slate-50 dark:border-neutral-800/60"><td colSpan={9} className="p-0"><AnimatePresence>{exp && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden"><div className="px-5 py-4 bg-gradient-to-r from-indigo-50/40 to-slate-50/40 dark:from-indigo-900/5 dark:to-neutral-800/30 border-t border-slate-100 dark:border-neutral-800"><div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">{[{ label: 'Payment ID', value: p.id, mono: true }, { label: 'Reference', value: p.ref, mono: true }, { label: 'Date & Time', value: `${p.date} ${p.time}` }, { label: 'Method', value: p.method }, { label: 'From Account', value: p.fromAcc, mono: true }, { label: 'To Account', value: p.toAcc, mono: true }, { label: 'Payee', value: p.toName }, { label: 'Bank', value: p.bank }, { label: 'Amount', value: fmt(p.amount) }, { label: 'Fee', value: p.fee > 0 ? `₹${p.fee}` : 'Free' }, { label: 'Category', value: p.category }, { label: 'Remarks', value: p.remarks }].map(f => <div key={f.label}><p className="text-[9px] text-slate-400 uppercase tracking-wider font-bold mb-0.5">{f.label}</p><p className={cn('text-slate-800 dark:text-slate-200 truncate', (f as any).mono ? 'font-mono text-[10px]' : 'font-semibold')}>{f.value}</p></div>)}</div><div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-neutral-700"><button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"><Receipt size={10} /> Receipt</button>{p.status === 'Failed' && <button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-amber-50 text-amber-600 hover:bg-amber-100 transition-colors"><RefreshCw size={10} /> Retry</button>}{p.status === 'Success' && <button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-sky-50 text-sky-600 hover:bg-sky-100 transition-colors"><RotateCcw size={10} /> Request Refund</button>}{p.amount >= 100000 && <span className="flex items-center gap-1 px-2.5 py-1.5 text-[10px] font-bold rounded-lg bg-amber-50 text-amber-600"><ShieldCheck size={10} /> RBI guidelines apply</span>}<button onClick={() => setExpandId(null)} className="ml-auto flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold rounded-lg bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200 transition-colors"><ChevronUp size={10} /> Collapse</button></div></div></motion.div>}</AnimatePresence></td></tr>
                                    </React.Fragment>
                                );
                            })}</AnimatePresence>
                        </tbody>
                    </table>
                    {filtered.length === 0 && <div className="py-16 text-center"><History size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" /><p className="text-sm font-semibold text-slate-400">No payments found</p></div>}
                </div>
                {pages > 1 && <div className="flex items-center justify-between px-4 py-3 border-t border-slate-50 dark:border-neutral-800"><p className="text-[11px] text-slate-400">Showing <strong>{Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)}</strong> of <strong>{filtered.length}</strong></p><div className="flex items-center gap-1.5"><button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 disabled:opacity-40 transition-all"><ChevronLeft size={13} /></button>{Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => <button key={p} onClick={() => setPage(p)} className={cn('w-7 h-7 rounded-lg text-[11px] font-bold transition-all', p === page ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-neutral-800')}>{p}</button>)}<button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 disabled:opacity-40 transition-all"><ChevronRight size={13} /></button></div></div>}
            </div>
        </div>
    );
}
