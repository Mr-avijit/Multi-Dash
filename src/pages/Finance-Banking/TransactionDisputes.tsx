import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { Search, Download, Filter, ChevronDown, ChevronUp, Eye, CheckCircle2, AlertCircle, Clock, ChevronLeft, ChevronRight, RefreshCw, ArrowUpRight, ArrowDownRight, Shield, ShieldAlert, X, Layers, AlertTriangle, MessageSquare, FileText, RotateCcw, Gavel, Ban, User, Building2, CreditCard, Landmark, Smartphone, Send, TrendingDown, CheckCheck } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type DStatus = 'Open' | 'Under Review' | 'Resolved' | 'Rejected' | 'Escalated';
type DType = 'Unauthorized Txn' | 'Amount Mismatch' | 'Duplicate Charge' | 'ATM Dispute' | 'Merchant Dispute' | 'Refund Not Received' | 'Fraud Claim' | 'Technical Failure';
type DPriority = 'Critical' | 'High' | 'Medium' | 'Low';
interface Dispute { id: string; date: string; time: string; customer: string; accNo: string; txnId: string; amount: number; type: DType; status: DStatus; priority: DPriority; channel: string; assignedTo: string; eta: string; lastUpdate: string; remarks: string; }

const MOCK: Dispute[] = [
    { id: 'DSP-60001', date: '2026-03-02', time: '10:30', customer: 'Rahul Sharma', accNo: 'SB1023847', txnId: 'FRT-50005', amount: 1500000, type: 'Fraud Claim', status: 'Escalated', priority: 'Critical', channel: 'RTGS', assignedTo: 'Compliance Team', eta: '2026-03-05', lastUpdate: '2026-03-02', remarks: 'RTGS transaction flagged by fraud engine — customer claims unauthorized' },
    { id: 'DSP-60002', date: '2026-03-02', time: '09:15', customer: 'Priya Mehta', accNo: 'SB3847291', txnId: 'ATM20302', amount: 20000, type: 'ATM Dispute', status: 'Open', priority: 'High', channel: 'ATM', assignedTo: 'Branch Ops', eta: '2026-03-04', lastUpdate: '2026-03-02', remarks: 'ATM dispensed partial amount — ₹10,000 of ₹20,000 requested' },
    { id: 'DSP-60003', date: '2026-03-01', time: '16:00', customer: 'Ankit Gupta', accNo: 'CR4892310', txnId: 'CARD20301', amount: 8999, type: 'Merchant Dispute', status: 'Under Review', priority: 'Medium', channel: 'Card', assignedTo: 'Card Disputes Desk', eta: '2026-03-07', lastUpdate: '2026-03-02', remarks: 'Merchant charged twice for same order — chargeback initiated' },
    { id: 'DSP-60004', date: '2026-03-01', time: '12:30', customer: 'Sunita Patel', accNo: 'SB2934810', txnId: 'UPI20301', amount: 1500, type: 'Refund Not Received', status: 'Under Review', priority: 'Low', channel: 'UPI', assignedTo: 'Digital Payments', eta: '2026-03-06', lastUpdate: '2026-03-01', remarks: 'Order cancelled on Mar 28, refund not credited after 7 days' },
    { id: 'DSP-60005', date: '2026-03-01', time: '10:00', customer: 'Rajiv Nair', accNo: 'SA9201847', txnId: 'NEFT20301', amount: 320000, type: 'Amount Mismatch', status: 'Open', priority: 'High', channel: 'NEFT', assignedTo: 'Unassigned', eta: '2026-03-05', lastUpdate: '2026-03-01', remarks: 'Transferred ₹3,20,000 but beneficiary received ₹3,10,000 — ₹10,000 difference' },
    { id: 'DSP-60006', date: '2026-02-28', time: '22:00', customer: 'Meena Krishnan', accNo: 'SB6310928', txnId: 'SWIPE20228', amount: 4850, type: 'Duplicate Charge', status: 'Resolved', priority: 'Low', channel: 'Card', assignedTo: 'Card Disputes Desk', eta: '2026-03-03', lastUpdate: '2026-03-02', remarks: 'POS terminal double-swiped — second charge reversed. Case closed.' },
    { id: 'DSP-60007', date: '2026-02-28', time: '18:30', customer: 'Vikram Singh', accNo: 'CR5920183', txnId: 'IMPS20228', amount: 50000, type: 'Unauthorized Txn', status: 'Resolved', priority: 'High', channel: 'IMPS', assignedTo: 'Fraud Team', eta: '2026-03-01', lastUpdate: '2026-03-01', remarks: 'Phishing attack — customer credentials compromised. Amount reversed in full.' },
    { id: 'DSP-60008', date: '2026-02-27', time: '14:00', customer: 'Lakshmi Rao', accNo: 'SB1023847', txnId: 'NB20227', amount: 35000, type: 'Technical Failure', status: 'Rejected', priority: 'Medium', channel: 'Net Banking', assignedTo: 'Tech Support', eta: '2026-02-29', lastUpdate: '2026-03-01', remarks: 'Transaction timeout — bank records show no debit. Rejected — no loss to customer.' },
    { id: 'DSP-60009', date: '2026-02-27', time: '09:00', customer: 'Arun Kapoor', accNo: 'SB3847291', txnId: 'ATM20227', amount: 5000, type: 'ATM Dispute', status: 'Open', priority: 'Medium', channel: 'ATM', assignedTo: 'Branch Ops', eta: '2026-03-05', lastUpdate: '2026-02-27', remarks: 'ATM failed to dispense — account debited but cash not received' },
    { id: 'DSP-60010', date: '2026-02-26', time: '16:00', customer: 'Deepa Nambiar', accNo: 'CR4892310', txnId: 'RTGS20226', amount: 850000, type: 'Fraud Claim', status: 'Under Review', priority: 'Critical', channel: 'RTGS', assignedTo: 'Compliance Team', eta: '2026-03-06', lastUpdate: '2026-03-01', remarks: 'Beneficiary account found fraudulent — freezing initiated, recovery in progress' },
    { id: 'DSP-60011', date: '2026-02-25', time: '11:00', customer: 'Suresh Babu', accNo: 'SA9201847', txnId: 'UPI20225', amount: 2500, type: 'Refund Not Received', status: 'Resolved', priority: 'Low', channel: 'UPI', assignedTo: 'Digital Payments', eta: '2026-02-28', lastUpdate: '2026-02-27', remarks: 'Refund processed after merchant confirmation. Case closed.' },
    { id: 'DSP-60012', date: '2026-02-24', time: '10:00', customer: 'Kavitha Iyer', accNo: 'SB6310928', txnId: 'NACH20224', amount: 8750, type: 'Unauthorized Txn', status: 'Escalated', priority: 'High', channel: 'Auto Debit', assignedTo: 'Banking Ombudsman', eta: '2026-03-10', lastUpdate: '2026-03-01', remarks: 'NACH debit without valid mandate — escalated to Ombudsman per RBI guidelines' },
];

const STCFG: Record<DStatus, { badge: string; dot: string; color: string }> = { "Open": { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-400 animate-pulse', color: '#f59e0b' }, "Under Review": { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', dot: 'bg-sky-400 animate-pulse', color: '#0ea5e9' }, "Resolved": { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500', color: '#10b981' }, "Rejected": { badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400', color: '#64748b' }, "Escalated": { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-500', color: '#ef4444' } };
const PRICFG: Record<DPriority, { color: string; bg: string }> = { Critical: { color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20' }, High: { color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20' }, Medium: { color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' }, Low: { color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' } };

const STATUS_DIST = [{ name: 'Open', value: 3, color: '#f59e0b' }, { name: 'Under Review', value: 3, color: '#0ea5e9' }, { name: 'Resolved', value: 3, color: '#10b981' }, { name: 'Rejected', value: 1, color: '#64748b' }, { name: 'Escalated', value: 2, color: '#ef4444' }];
const TREND = [{ month: 'Oct', disputes: 8 }, { month: 'Nov', disputes: 12 }, { month: 'Dec', disputes: 9 }, { month: 'Jan', disputes: 15 }, { month: 'Feb', disputes: 18 }, { month: 'Mar', disputes: 6 }];
const TYPE_DATA = [{ name: 'Fraud Claim', value: 2, color: '#ef4444' }, { name: 'ATM Dispute', value: 2, color: '#f97316' }, { name: 'Unauthorized', value: 2, color: '#f43f5e' }, { name: 'Refund N/R', value: 2, color: '#0ea5e9' }, { name: 'Mismatch', value: 1, color: '#8b5cf6' }, { name: 'Others', value: 3, color: '#94a3b8' }];

const fade = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const Tip = ({ active, payload, label }: any) => !active || !payload?.length ? null : <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs"><p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>{payload.map((p: any) => <div key={p.dataKey} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{p.value}</span></div>)}</div>;

const PAGE_SIZE = 8;
export default function TransactionDisputes() {
    const [search, setSearch] = useState(''); const [statF, setStatF] = useState('All'); const [priF, setPriF] = useState('All'); const [typeF, setTypeF] = useState('All');
    const [sort, setSort] = useState({ col: 'date', dir: 'desc' as 'asc' | 'desc' });
    const [expandId, setExpandId] = useState<string | null>(null); const [page, setPage] = useState(1);

    const kpis = useMemo(() => ({
        total: MOCK.length, open: MOCK.filter(d => d.status === 'Open').length,
        review: MOCK.filter(d => d.status === 'Under Review').length, resolved: MOCK.filter(d => d.status === 'Resolved').length,
        escalated: MOCK.filter(d => d.status === 'Escalated').length, critical: MOCK.filter(d => d.priority === 'Critical').length,
        vol: MOCK.reduce((s, d) => s + d.amount, 0), resRate: Math.round((MOCK.filter(d => d.status === 'Resolved').length / MOCK.length) * 100),
    }), []);

    const filtered = useMemo(() => {
        let d = MOCK.filter(t => { const q = search.toLowerCase(); const mQ = !q || t.id.toLowerCase().includes(q) || t.customer.toLowerCase().includes(q) || t.txnId.toLowerCase().includes(q) || t.accNo.toLowerCase().includes(q); return mQ && (statF === 'All' || t.status === statF) && (priF === 'All' || t.priority === priF) && (typeF === 'All' || t.type === typeF); });
        d.sort((a, b) => { if (sort.col === 'amount') return sort.dir === 'asc' ? a.amount - b.amount : b.amount - a.amount; const av = (a as any)[sort.col]; const bv = (b as any)[sort.col]; const as2 = typeof av === 'string' ? av.toLowerCase() : av; const bs2 = typeof bv === 'string' ? bv.toLowerCase() : bv; return sort.dir === 'asc' ? (as2 > bs2 ? 1 : -1) : (as2 < bs2 ? 1 : -1); }); return d;
    }, [search, statF, priF, typeF, sort]);

    const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const SH = ({ col, ch }: { col: string; ch: React.ReactNode }) => <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider cursor-pointer select-none whitespace-nowrap" onClick={() => setSort(s => ({ col, dir: s.col === col && s.dir === 'asc' ? 'desc' : 'asc' }))}><div className="flex items-center gap-1">{ch}{sort.col === col ? sort.dir === 'asc' ? <ChevronUp size={10} className="text-orange-500" /> : <ChevronDown size={10} className="text-orange-500" /> : <ChevronDown size={10} className="text-slate-300" />}</div></th>;

    return (
        <div className="space-y-6 pb-10">
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div><p className="text-xs text-slate-400 mb-0.5 font-medium">Transactions</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><div className="w-9 h-9 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center"><Gavel size={18} className="text-orange-600 dark:text-orange-400" /></div>Transaction Disputes</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Customer claims · Fraud disputes · Chargebacks · Ombudsman cases · 02 Mar 2026</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 shadow-sm"><Download size={13} /> Export</button>
                    <button className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-orange-600 hover:bg-orange-700 text-white shadow-sm shadow-orange-200 dark:shadow-none"><MessageSquare size={13} /> New Dispute</button>
                </div>
            </div>

            {kpis.escalated > 0 && <div {...fade(0.03)} className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-900/10 rounded-2xl border border-red-200 dark:border-red-800">
                <div className="w-8 h-8 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0"><ShieldAlert size={16} className="text-red-600" /></div>
                <div className="flex-1"><p className="text-sm font-bold text-red-800 dark:text-red-400">{kpis.escalated} dispute(s) escalated — banking ombudsman / compliance team involved</p><p className="text-xs text-red-600 dark:text-red-500 mt-0.5">{kpis.critical} critical-priority cases require immediate attention · RBI TAT applies</p></div>
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-red-600 text-white hover:bg-red-700 flex-shrink-0"><Gavel size={11} /> View Escalated</button>
            </div>}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[{ label: 'Total Disputes', value: kpis.total, sub: 'All cases', icon: <Layers size={17} />, color: 'bg-orange-50 text-orange-600', trend: '', up: true },
                { label: 'Open', value: kpis.open, sub: 'Pending action', icon: <AlertCircle size={17} />, color: 'bg-amber-50 text-amber-600', trend: 'Action needed', up: false },
                { label: 'Under Review', value: kpis.review, sub: 'Being processed', icon: <Clock size={17} />, color: 'bg-sky-50 text-sky-600', trend: 'In progress', up: false },
                { label: 'Resolved', value: kpis.resolved, sub: 'Cases closed', icon: <CheckCircle2 size={17} />, color: 'bg-emerald-50 text-emerald-600', trend: `${kpis.resRate}% rate`, up: true },
                { label: 'Escalated', value: kpis.escalated, sub: 'Ombudsman/Legal', icon: <ShieldAlert size={17} />, color: 'bg-red-50 text-red-600', trend: 'Critical', up: false },
                { label: 'Critical Priority', value: kpis.critical, sub: 'Immediate action', icon: <AlertTriangle size={17} />, color: 'bg-red-50 text-red-600', trend: 'Urgent', up: false },
                { label: 'Disputed Value', value: fmt(kpis.vol), sub: 'Total amount', icon: <TrendingDown size={17} />, color: 'bg-slate-50 text-slate-600', trend: 'Monitored', up: false },
                { label: 'Resolution Rate', value: `${kpis.resRate}%`, sub: 'Cases resolved', icon: <CheckCheck size={17} />, color: 'bg-teal-50 text-teal-600', trend: 'Target 95%', up: true },
                ].map((k, i) => (
                    <div key={k.label} {...fade(i * 0.04)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3"><div className={cn('w-8 h-8 rounded-xl flex items-center justify-center', k.color)}>{k.icon}</div>{k.trend && <span className={cn('text-[10px] font-semibold flex items-center gap-0.5', k.up ? 'text-emerald-500' : 'text-rose-400')}>{k.up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}{k.trend}</span>}</div>
                        <p className="text-xl font-black text-slate-900 dark:text-white">{k.value}</p>
                        <p className="text-[10px] font-semibold text-slate-400 mt-0.5">{k.label}</p>
                        <p className="text-[9px] text-slate-300 dark:text-neutral-600 mt-0.5">{k.sub}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div {...fade(0.1)} className="lg:col-span-2 bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Dispute Volume Trend</p>
                    <p className="text-[11px] text-slate-400 mb-4">Monthly dispute count — Oct 2025 to Mar 2026</p>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }} barSize={28}>
                            <defs><linearGradient id="dbar" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f97316" stopOpacity={0.9} /><stop offset="100%" stopColor="#f97316" stopOpacity={0.4} /></linearGradient></defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <Tooltip formatter={(v: any) => [v, 'Disputes']} />
                            <Bar isAnimationActive={false} dataKey="disputes" name="Disputes" radius={[6, 6, 0, 0]} fill="url(#dbar)" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div {...fade(0.12)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">By Status</p>
                    <p className="text-[11px] text-slate-400 mb-3">Current case distribution</p>
                    <ResponsiveContainer width="100%" height={130}><PieChart><Pie isAnimationActive={false} data={STATUS_DIST} cx="50%" cy="50%" innerRadius={34} outerRadius={54} paddingAngle={3} dataKey="value">{STATUS_DIST.map((_, i) => <Cell key={i} fill={STATUS_DIST[i].color} />)}</Pie><Tooltip formatter={(v: any, _: any, p: any) => [`${v} cases`, p.payload.name]} /></PieChart></ResponsiveContainer>
                    <div className="space-y-1.5 mt-2">{STATUS_DIST.map(d => <div key={d.name} className="flex items-center justify-between"><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ background: d.color }} /><span className="text-[10px] text-slate-500">{d.name}</span></div><span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">{d.value}</span></div>)}</div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div {...fade(0.14)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Dispute Types</p>
                    <p className="text-[11px] text-slate-400 mb-4">Breakdown by category</p>
                    <div className="space-y-2.5">{TYPE_DATA.map(d => <div key={d.name}><div className="flex items-center justify-between mb-1"><span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">{d.name}</span><span className="text-[11px] font-black" style={{ color: d.color }}>{d.value} cases</span></div><div className="h-2 rounded-full bg-slate-100 dark:bg-neutral-800 overflow-hidden"><div style={{ width: `${(d.value / MOCK.length) * 100 * 3}%` }} className="h-full rounded-full" style={{ background: d.color }} /></div></div>)}</div>
                </div>
                <div {...fade(0.15)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Escalated Cases</p>
                    <p className="text-[11px] text-slate-400 mb-4">Requires immediate attention</p>
                    <div className="space-y-3">{MOCK.filter(d => d.status === 'Escalated' || d.priority === 'Critical').slice(0, 4).map(d => <div key={d.id} className="flex items-start gap-3 p-3 bg-red-50/60 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/30"><div className="w-8 h-8 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0"><Gavel size={13} className="text-red-600" /></div><div className="flex-1 min-w-0"><p className="text-xs font-bold text-slate-800 dark:text-white truncate">{d.customer}</p><p className="text-[10px] text-slate-500 truncate">{d.type}</p><div className="flex items-center gap-2 mt-1"><span className="text-[10px] font-black text-red-600">{fmt(d.amount)}</span><span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded-lg', PRICFG[d.priority].bg, PRICFG[d.priority].color)}>{d.priority}</span></div></div><div className={cn('px-2 py-1 text-[9px] font-bold rounded-lg', STCFG[d.status].badge)}>{d.status}</div></div>)}</div>
                </div>
            </div>

            <div {...fade(0.18)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="flex flex-col gap-3 p-4 border-b border-slate-50 dark:border-neutral-800">
                    <div className="flex items-center gap-3"><div className="relative flex-1 sm:max-w-sm"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search ID, customer, txn ref…" className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400/30" /></div><span className="text-[10px] text-slate-400 ml-auto">{filtered.length} disputes</span></div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <Filter size={12} className="text-slate-400" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Status:</span>
                        {['All', 'Open', 'Under Review', 'Resolved', 'Rejected', 'Escalated'].map(s => <button key={s} onClick={() => { setStatF(s); setPage(1); }} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all', statF === s ? 'bg-orange-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>{s}</button>)}
                        <div className="w-px h-4 bg-slate-200 dark:bg-neutral-700 mx-1" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Priority:</span>
                        {['All', 'Critical', 'High', 'Medium', 'Low'].map(p => <button key={p} onClick={() => { setPriF(p); setPage(1); }} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all', priF === p ? 'bg-orange-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>{p}</button>)}
                        <div className="w-px h-4 bg-slate-200 dark:bg-neutral-700 mx-1" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Type:</span>
                        {['All', 'Fraud Claim', 'ATM Dispute', 'Unauthorized Txn', 'Refund Not Received'].map(t => <button key={t} onClick={() => { setTypeF(t); setPage(1); }} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all', typeF === t ? 'bg-orange-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>{t}</button>)}
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead><tr className="bg-slate-50/70 dark:bg-neutral-800/40"><th className="w-8" /><SH col="id" ch="Dispute ID" /><SH col="date" ch="Filed" /><th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase">Customer</th><th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase">Type</th><SH col="amount" ch="Amount" /><th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase">Priority</th><SH col="status" ch="Status" /><th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase">Assigned To</th><th className="w-16" /></tr></thead>
                        <tbody>
                            <AnimatePresence>{paginated.map((d, i) => {
                                const st = STCFG[d.status]; const pc = PRICFG[d.priority]; const exp = expandId === d.id; return (
                                    <React.Fragment key={d.id}>
                                        <tr onClick={() => setExpandId(exp ? null : d.id)} className={cn('border-b border-slate-50 dark:border-neutral-800/60 cursor-pointer transition-colors', exp ? 'bg-orange-50/40 dark:bg-orange-900/5' : d.priority === 'Critical' ? 'bg-red-50/30 dark:bg-red-900/5' : 'hover:bg-slate-50/60 dark:hover:bg-neutral-800/20')}>
                                            <td className="pl-4"><div className={cn('w-5 h-5 rounded-lg flex items-center justify-center', exp ? 'bg-orange-100 text-orange-600' : 'text-slate-300')}>{exp ? <ChevronUp size={10} /> : <ChevronDown size={10} />}</div></td>
                                            <td className="px-4 py-3"><span className="text-[10px] font-bold font-mono text-orange-600 dark:text-orange-400 whitespace-nowrap">{d.id}</span><p className="text-[9px] text-slate-400 mt-0.5 font-mono">{d.txnId}</p></td>
                                            <td className="px-4 py-3"><p className="text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">{d.date}</p><p className="text-[10px] text-slate-400">{d.time}</p><p className="text-[9px] text-red-500 font-medium mt-0.5">ETA: {d.eta}</p></td>
                                            <td className="px-4 py-3 max-w-[140px]"><p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">{d.customer}</p><p className="text-[9px] text-slate-400 font-mono">{d.accNo}</p></td>
                                            <td className="px-4 py-3"><span className="text-[10px] font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap">{d.type}</span></td>
                                            <td className="px-4 py-3"><p className="text-sm font-black text-slate-800 dark:text-white whitespace-nowrap">{fmt(d.amount)}</p></td>
                                            <td className="px-4 py-3"><span className={cn('text-[10px] font-bold px-2 py-1 rounded-lg', pc.bg, pc.color)}>{d.priority}</span></td>
                                            <td className="px-4 py-3"><div className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[10px] font-bold', st.badge)}><div className={cn('w-1.5 h-1.5 rounded-full', st.dot)} />{d.status}</div></td>
                                            <td className="px-4 py-3"><p className="text-[10px] text-slate-600 dark:text-slate-300 font-semibold">{d.assignedTo}</p></td>
                                            <td className="px-4 py-3"><button onClick={e => { e.stopPropagation(); setExpandId(exp ? null : d.id); }} className={cn('px-2 py-1 text-[9px] font-bold rounded-lg transition-colors', exp ? 'bg-orange-600 text-white' : 'bg-orange-50 text-orange-600 hover:bg-orange-100')}><Eye size={9} /></button></td>
                                        </tr>
                                        <tr className="border-b border-slate-50 dark:border-neutral-800/60"><td colSpan={10} className="p-0"><AnimatePresence>{exp && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden"><div className="px-5 py-4 bg-gradient-to-r from-orange-50/40 to-slate-50/40 dark:from-orange-900/5 dark:to-neutral-800/30 border-t border-slate-100 dark:border-neutral-800"><div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">{[{ label: 'Dispute ID', value: d.id, mono: true }, { label: 'Txn Reference', value: d.txnId, mono: true }, { label: 'Filed On', value: `${d.date} ${d.time}` }, { label: 'Channel', value: d.channel }, { label: 'Customer', value: d.customer }, { label: 'Account', value: d.accNo, mono: true }, { label: 'Dispute Type', value: d.type }, { label: 'Disputed Amount', value: fmt(d.amount) }, { label: 'Priority', value: d.priority }, { label: 'Status', value: d.status }, { label: 'Assigned To', value: d.assignedTo }, { label: 'Last Updated', value: d.lastUpdate }].map(f => <div key={f.label}><p className="text-[9px] text-slate-400 uppercase tracking-wider font-bold mb-0.5">{f.label}</p><p className={cn('text-slate-800 dark:text-slate-200', (f as any).mono ? 'font-mono text-[10px]' : 'font-semibold')}>{f.value}</p></div>)}</div><div className="mt-3 p-3 bg-white dark:bg-neutral-800 rounded-xl border border-slate-100 dark:border-neutral-700"><p className="text-[9px] text-slate-400 uppercase tracking-wider font-bold mb-1">Case Remarks</p><p className="text-xs text-slate-700 dark:text-slate-200">{d.remarks}</p></div><div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-neutral-700">{d.status === 'Open' && <><button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-orange-600 text-white hover:bg-orange-700"><Send size={10} /> Assign</button><button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100"><CheckCheck size={10} /> Resolve</button></>}{d.status === 'Under Review' && <><button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"><CheckCircle2 size={10} /> Mark Resolved</button><button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-red-50 text-red-600 hover:bg-red-100"><ShieldAlert size={10} /> Escalate</button></>}{d.status === 'Escalated' && <span className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-red-50 text-red-600"><Gavel size={10} /> Banking Ombudsman case — RBI TAT 30 days</span>}<button onClick={() => setExpandId(null)} className="ml-auto flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold rounded-lg bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200"><ChevronUp size={10} /> Collapse</button></div></div></motion.div>}</AnimatePresence></td></tr>
                                    </React.Fragment>
                                );
                            })}</AnimatePresence>
                        </tbody>
                    </table>
                    {filtered.length === 0 && <div className="py-16 text-center"><Gavel size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" /><p className="text-sm font-semibold text-slate-400">No disputes found</p></div>}
                </div>
                {pages > 1 && <div className="flex items-center justify-between px-4 py-3 border-t border-slate-50 dark:border-neutral-800"><p className="text-[11px] text-slate-400">Showing <strong>{Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)}</strong> of <strong>{filtered.length}</strong></p><div className="flex items-center gap-1.5"><button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 disabled:opacity-40"><ChevronLeft size={13} /></button>{Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => <button key={p} onClick={() => setPage(p)} className={cn('w-7 h-7 rounded-lg text-[11px] font-bold', p === page ? 'bg-orange-600 text-white' : 'text-slate-500 hover:bg-slate-100')}>{p}</button>)}<button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 disabled:opacity-40"><ChevronRight size={13} /></button></div></div>}
            </div>
        </div>
    );
}
