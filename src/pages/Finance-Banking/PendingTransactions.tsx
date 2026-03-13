import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { Search, Download, Filter, ChevronDown, ChevronUp, ArrowUpRight, ArrowDownRight, RefreshCw, Eye, CheckCircle2, AlertCircle, Clock, ChevronLeft, ChevronRight, X, Landmark, Banknote, CreditCard, Smartphone, FileText, AlertTriangle, ArrowRight, BarChart3, Layers, Send, Zap, Building2, ShieldAlert, Timer, ClockAlert, Ban, Play, ChevronRight as CR } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type PTType = 'NEFT' | 'RTGS' | 'IMPS' | 'UPI' | 'Cheque Clearance' | 'Auto Debit' | 'ACH' | 'Net Banking';
type PTStatus = 'Pending' | 'Initiated' | 'Under Clearance' | 'Scheduled' | 'On Hold';
type PTCategory = 'Vendor' | 'Utility' | 'Salary' | 'Tax' | 'Loan EMI' | 'Investment' | 'Rent' | 'Transfer' | 'Other';
type PTAction = 'Approve' | 'Cancel' | 'Retry' | 'On Hold';

interface PendingTxn { id: string; date: string; time: string; eta: string; fromAcc: string; toName: string; toAcc: string; amount: number; type: PTType; status: PTStatus; category: PTCategory; ref: string; bank: string; remarks: string; aging: number; priority: 'High' | 'Medium' | 'Low'; }

const MOCK: PendingTxn[] = [
    { id: 'PND-40001', date: '2026-03-02', time: '09:00', eta: 'Same day', fromAcc: 'CR4892310', toName: 'Prime Vendors Ltd', toAcc: 'CR8291047', amount: 850000, type: 'RTGS', status: 'Pending', category: 'Vendor', ref: 'RTGS2603020900', bank: 'ICICI Bank', remarks: 'Q1 material order — awaiting manager approval', aging: 1, priority: 'High' },
    { id: 'PND-40002', date: '2026-03-02', time: '09:20', eta: '1–2 hrs', fromAcc: 'SA9201847', toName: 'March Payroll Bulk', toAcc: 'BULK001', amount: 520000, type: 'NEFT', status: 'Initiated', category: 'Salary', ref: 'NEFT2603020920', bank: 'SBI', remarks: 'March bulk payroll — batch queued', aging: 1, priority: 'High' },
    { id: 'PND-40003', date: '2026-03-02', time: '08:30', eta: '2–3 days', fromAcc: 'SB1023847', toName: 'Axis Housing Finance', toAcc: 'AHF0019283', amount: 35000, type: 'Cheque Clearance', status: 'Under Clearance', category: 'Loan EMI', ref: 'CHQ2603020830', bank: 'Axis Bank', remarks: 'Cheque #102983 — home loan EMI', aging: 1, priority: 'Medium' },
    { id: 'PND-40004', date: '2026-03-01', time: '22:45', eta: 'Next banking day', fromAcc: 'SB3847291', toName: 'MSEB Utility', toAcc: 'MSEB001', amount: 6250, type: 'Net Banking', status: 'Pending', category: 'Utility', ref: 'NB2603012245', bank: 'HDFC Bank', remarks: 'Electricity bill — late night initiated', aging: 2, priority: 'Low' },
    { id: 'PND-40005', date: '2026-03-01', time: '18:00', eta: 'Instant — On Hold', fromAcc: 'CR5920183', toName: 'Global Exports Co', toAcc: 'CR2938102', amount: 1200000, type: 'RTGS', status: 'On Hold', category: 'Vendor', ref: 'RTGS2603011800', bank: 'ICICI Bank', remarks: 'FEMA compliance check pending — Compliance team', aging: 2, priority: 'High' },
    { id: 'PND-40006', date: '2026-03-01', time: '15:30', eta: 'Tomorrow 5 Mar', fromAcc: 'SB2934810', toName: 'LIC Annual Premium', toAcc: 'LIC0012847', amount: 24000, type: 'Auto Debit', status: 'Scheduled', category: 'Investment', ref: 'NACH2603011530', bank: 'HDFC Bank', remarks: 'Auto debit scheduled — mandate active', aging: 2, priority: 'Low' },
    { id: 'PND-40007', date: '2026-03-01', time: '14:00', eta: '2–3 days', fromAcc: 'SB6310928', toName: 'Kotak Mahindra Bank', toAcc: 'SB9201028', amount: 18500, type: 'Cheque Clearance', status: 'Under Clearance', category: 'Transfer', ref: 'CHQ2603011400', bank: 'Kotak Bank', remarks: 'Inter-bank cheque transfer', aging: 2, priority: 'Medium' },
    { id: 'PND-40008', date: '2026-03-01', time: '12:00', eta: 'Next batch', fromAcc: 'CR4892310', toName: 'GST Advance', toAcc: 'GSTN001', amount: 92000, type: 'NEFT', status: 'Pending', category: 'Tax', ref: 'NEFT2603011200', bank: 'SBI', remarks: 'GST March payment — batch processing', aging: 2, priority: 'High' },
    { id: 'PND-40009', date: '2026-02-28', time: '17:00', eta: 'On Hold', fromAcc: 'SA9201847', toName: 'Overseas Vendor AB', toAcc: 'SWIFT001', amount: 650000, type: 'ACH', status: 'On Hold', category: 'Vendor', ref: 'ACH2602281700', bank: 'HDFC Bank', remarks: 'KYC re-verification required for foreign transfer', aging: 3, priority: 'High' },
    { id: 'PND-40010', date: '2026-02-28', time: '11:30', eta: '2–3 days', fromAcc: 'SB1023847', toName: 'PNB Housing Loan', toAcc: 'PNB0029182', amount: 42000, type: 'Cheque Clearance', status: 'Under Clearance', category: 'Loan EMI', ref: 'CHQ2602281130', bank: 'PNB', remarks: 'Cheque #201092 — housing EMI', aging: 3, priority: 'Medium' },
    { id: 'PND-40011', date: '2026-02-28', time: '09:00', eta: 'Scheduled 6 Mar', fromAcc: 'SB6310928', toName: 'HDFC SIP', toAcc: 'MF8291047', amount: 15000, type: 'Auto Debit', status: 'Scheduled', category: 'Investment', ref: 'NACH2602280900', bank: 'HDFC Bank', remarks: 'Monthly SIP — Flexi Cap Fund', aging: 3, priority: 'Low' },
    { id: 'PND-40012', date: '2026-02-27', time: '21:00', eta: 'Next banking day', fromAcc: 'SB3847291', toName: 'Office Rent', toAcc: 'CR9201847', amount: 75000, type: 'IMPS', status: 'Initiated', category: 'Rent', ref: 'IMPS2602272100', bank: 'Kotak Bank', remarks: 'March office rent — initiated after hours', aging: 4, priority: 'Medium' },
    { id: 'PND-40013', date: '2026-02-27', time: '16:00', eta: 'On Hold', fromAcc: 'CR5920183', toName: 'Advance Tax Q4', toAcc: 'TAX001', amount: 220000, type: 'Net Banking', status: 'On Hold', category: 'Tax', ref: 'NB2602271600', bank: 'SBI', remarks: 'CA review pending before tax payment', aging: 4, priority: 'High' },
    { id: 'PND-40014', date: '2026-02-26', time: '14:00', eta: '5–7 days', fromAcc: 'CR4892310', toName: 'Axis Vendor Payment', toAcc: 'CR3847102', amount: 180000, type: 'Cheque Clearance', status: 'Under Clearance', category: 'Vendor', ref: 'CHQ2602261400', bank: 'Axis Bank', remarks: 'Vendor cheque #019283', aging: 5, priority: 'Medium' },
];

const TCOL: Record<PTType, string> = { NEFT: '#6366f1', RTGS: '#8b5cf6', IMPS: '#06b6d4', UPI: '#14b8a6', 'Cheque Clearance': '#f59e0b', 'Auto Debit': '#64748b', ACH: '#f97316', 'Net Banking': '#0ea5e9' };
const TICN: Record<PTType, React.ReactNode> = { NEFT: <Landmark size={11} />, RTGS: <Building2 size={11} />, IMPS: <Zap size={11} />, UPI: <Smartphone size={11} />, 'Cheque Clearance': <FileText size={11} />, 'Auto Debit': <RefreshCw size={11} />, ACH: <CreditCard size={11} />, 'Net Banking': <Send size={11} /> };
const STCFG: Record<PTStatus, { badge: string; dot: string; icon: React.ReactNode }> = { 'Pending': { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-400 animate-pulse', icon: <Clock size={9} /> }, 'Initiated': { badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400', dot: 'bg-indigo-400 animate-pulse', icon: <Play size={9} /> }, 'Under Clearance': { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', dot: 'bg-sky-400 animate-pulse', icon: <Timer size={9} /> }, 'Scheduled': { badge: 'bg-teal-50 text-teal-700 dark:bg-teal-900/20 dark:text-teal-400', dot: 'bg-teal-400', icon: <ClockAlert size={9} /> }, 'On Hold': { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-400', icon: <Ban size={9} /> } };
const PRICFG: Record<string, { color: string; bg: string }> = { High: { color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20' }, Medium: { color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' }, Low: { color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' } };

const STATUS_DIST = [{ name: 'Pending', value: 4, color: '#f59e0b' }, { name: 'On Hold', value: 3, color: '#f43f5e' }, { name: 'Under Clearance', value: 4, color: '#0ea5e9' }, { name: 'Initiated', value: 2, color: '#6366f1' }, { name: 'Scheduled', value: 2, color: '#14b8a6' }];
const AGING = [{ bucket: 'Today (0–1d)', count: 4, amt: 1411250, color: '#10b981' }, { bucket: '1–2 days', count: 5, amt: 1370750, color: '#f59e0b' }, { bucket: '3–4 days', count: 3, amt: 1047000, color: '#f97316' }, { bucket: '5+ days', count: 2, amt: 450000, color: '#f43f5e' }];
const TREND = [{ day: '24 Feb', pending: 6, amt: 85 }, { day: '25 Feb', pending: 8, amt: 102 }, { day: '26 Feb', pending: 5, amt: 67 }, { day: '27 Feb', pending: 9, amt: 118 }, { day: '28 Feb', pending: 7, amt: 94 }, { day: '01 Mar', pending: 10, amt: 132 }, { day: '02 Mar', pending: 6, amt: 78 }];

const fade = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const Tip = ({ active, payload, label }: any) => !active || !payload?.length ? null : <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs"><p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>{payload.map((p: any) => <div key={p.dataKey} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">{p.value}</span></div>)}</div>;

const PAGE_SIZE = 8;
export default function PendingTransactions() {
    const [search, setSearch] = useState(''); const [typeF, setTypeF] = useState('All'); const [statusF, setStatusF] = useState('All'); const [priF, setPriF] = useState('All');
    const [sort, setSort] = useState({ col: 'date', dir: 'desc' as 'asc' | 'desc' });
    const [expandId, setExpandId] = useState<string | null>(null); const [page, setPage] = useState(1);
    const [actions, setActions] = useState<Record<string, string>>({});

    const handleAction = (id: string, action: string) => { setActions(a => ({ ...a, [id]: action })); };

    const kpis = useMemo(() => {
        const total = MOCK.length; const vol = MOCK.reduce((s, t) => s + t.amount, 0);
        const onHold = MOCK.filter(t => t.status === 'On Hold').length;
        const clearance = MOCK.filter(t => t.status === 'Under Clearance').length;
        const sched = MOCK.filter(t => t.status === 'Scheduled').length;
        const initd = MOCK.filter(t => t.status === 'Initiated').length;
        const highPri = MOCK.filter(t => t.priority === 'High').length;
        const aged = MOCK.filter(t => t.aging >= 3).length;
        const avgAging = Math.round(MOCK.reduce((s, t) => s + t.aging, 0) / total);
        return { total, vol, onHold, clearance, sched, initd, highPri, aged, avgAging };
    }, []);

    const filtered = useMemo(() => {
        let d = MOCK.filter(t => { const q = search.toLowerCase(); const mQ = !q || t.id.toLowerCase().includes(q) || t.toName.toLowerCase().includes(q) || t.fromAcc.toLowerCase().includes(q) || t.ref.toLowerCase().includes(q); return mQ && (typeF === 'All' || t.type === typeF) && (statusF === 'All' || t.status === statusF) && (priF === 'All' || t.priority === priF); });
        d.sort((a, b) => { if (sort.col === 'amount') return sort.dir === 'asc' ? a.amount - b.amount : b.amount - a.amount; if (sort.col === 'aging') return sort.dir === 'asc' ? a.aging - b.aging : b.aging - a.aging; const av = (a as any)[sort.col]; const bv = (b as any)[sort.col]; const as2 = typeof av === 'string' ? av.toLowerCase() : av; const bs2 = typeof bv === 'string' ? bv.toLowerCase() : bv; return sort.dir === 'asc' ? (as2 > bs2 ? 1 : -1) : (as2 < bs2 ? 1 : -1); });
        return d;
    }, [search, typeF, statusF, priF, sort]);

    const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const SH = ({ col, ch }: { col: string; ch: React.ReactNode }) => <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider cursor-pointer select-none whitespace-nowrap" onClick={() => setSort(s => ({ col, dir: s.col === col && s.dir === 'asc' ? 'desc' : 'asc' }))}><div className="flex items-center gap-1">{ch}{sort.col === col ? sort.dir === 'asc' ? <ChevronUp size={10} className="text-amber-500" /> : <ChevronDown size={10} className="text-amber-500" /> : <ChevronDown size={10} className="text-slate-300" />}</div></th>;

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div><p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5 font-medium">Transactions</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center"><Timer size={18} className="text-amber-600 dark:text-amber-400" /></div>
                        Pending Transactions
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Queued · On Hold · Under Clearance · Scheduled — Requires attention · 02 Mar 2026</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 shadow-sm transition-colors"><Download size={13} /> Export</button>
                    <button className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-amber-600 hover:bg-amber-700 text-white shadow-sm shadow-amber-200 dark:shadow-none transition-colors"><RefreshCw size={13} /> Refresh Queue</button>
                </div>
            </div>

            {/* Alert Banner */}
            <div {...fade(0.05)} className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-900/10 rounded-2xl border border-amber-200 dark:border-amber-800">
                <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center flex-shrink-0"><AlertTriangle size={16} className="text-amber-600" /></div>
                <div className="flex-1"><p className="text-sm font-bold text-amber-800 dark:text-amber-400">{kpis.onHold} transactions are currently On Hold — immediate action required</p><p className="text-xs text-amber-600 dark:text-amber-500 mt-0.5">{kpis.aged} transactions aging 3+ days · {kpis.highPri} high priority items in queue</p></div>
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors flex-shrink-0"><ShieldAlert size={11} /> Review Now</button>
            </div>

            {/* KPI Widgets */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { label: 'Total Pending', value: kpis.total, sub: 'All queued txns', icon: <Layers size={17} />, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', trend: 'Action needed', up: false },
                    { label: 'Total Value', value: fmt(kpis.vol), sub: 'Held amount', icon: <Banknote size={17} />, color: 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400', trend: '₹' + fmt(kpis.vol), up: false },
                    { label: 'On Hold', value: kpis.onHold, sub: 'Blocked — review', icon: <Ban size={17} />, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400', trend: 'Urgent', up: false },
                    { label: 'Under Clearance', value: kpis.clearance, sub: 'Cheque / batch', icon: <Timer size={17} />, color: 'bg-sky-50 text-sky-600 dark:bg-sky-900/20 dark:text-sky-400', trend: 'Processing', up: false },
                    { label: 'Initiated', value: kpis.initd, sub: 'In progress', icon: <Play size={17} />, color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400', trend: 'Monitor', up: false },
                    { label: 'Scheduled', value: kpis.sched, sub: 'Future dated', icon: <ClockAlert size={17} />, color: 'bg-teal-50 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400', trend: 'On track', up: true },
                    { label: 'High Priority', value: kpis.highPri, sub: 'Need quick action', icon: <AlertCircle size={17} />, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400', trend: 'Escalate', up: false },
                    { label: 'Avg Aging', value: `${kpis.avgAging}d`, sub: 'Days in queue', icon: <Clock size={17} />, color: 'bg-slate-50 text-slate-600 dark:bg-neutral-800 dark:text-slate-300', trend: 'Watch', up: false },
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
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Pending Volume Trend</p>
                    <p className="text-[11px] text-slate-400 mb-4">Daily pending count & value (₹L) — last 7 days</p>
                    <ResponsiveContainer width="100%" height={200}>
                        <AreaChart data={TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                            <defs>
                                <linearGradient id="gpp" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f59e0b" stopOpacity={0.25} /><stop offset="95%" stopColor="#f59e0b" stopOpacity={0} /></linearGradient>
                                <linearGradient id="gpa" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} /><stop offset="95%" stopColor="#6366f1" stopOpacity={0} /></linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} /><XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} /><Tooltip content={<Tip />} />
                            <Area isAnimationActive={false} type="monotone" dataKey="pending" name="Pending Count" stroke="#f59e0b" strokeWidth={2.5} fill="url(#gpp)" dot={{ fill: '#f59e0b', r: 3 }} />
                            <Area isAnimationActive={false} type="monotone" dataKey="amt" name="Value (₹L)" stroke="#6366f1" strokeWidth={2} fill="url(#gpa)" dot={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                    <div className="flex items-center gap-4 mt-2">{[['Pending Count', '#f59e0b'], ['Value (₹L)', '#6366f1']].map(([n, c]) => <div key={n} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: c }} /><span className="text-[10px] text-slate-500">{n}</span></div>)}</div>
                </div>
                <div {...fade(0.12)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">By Status</p>
                    <p className="text-[11px] text-slate-400 mb-3">Distribution</p>
                    <ResponsiveContainer width="100%" height={130}><PieChart><Pie isAnimationActive={false} data={STATUS_DIST} cx="50%" cy="50%" innerRadius={34} outerRadius={54} paddingAngle={3} dataKey="value">{STATUS_DIST.map((_, i) => <Cell key={i} fill={STATUS_DIST[i].color} />)}</Pie><Tooltip formatter={(v: any, _: any, p: any) => [`${v} transactions`, p.payload.name]} /></PieChart></ResponsiveContainer>
                    <div className="space-y-1.5 mt-2">{STATUS_DIST.map(d => <div key={d.name} className="flex items-center justify-between"><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ background: d.color }} /><span className="text-[10px] text-slate-500">{d.name}</span></div><span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">{d.value}</span></div>)}</div>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div {...fade(0.14)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Aging Buckets</p>
                    <p className="text-[11px] text-slate-400 mb-4">Pending transactions grouped by days in queue</p>
                    <div className="space-y-3">{AGING.map(a => <div key={a.bucket}><div className="flex items-center justify-between mb-1"><span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">{a.bucket}</span><div className="flex items-center gap-2"><span className="text-[10px] font-bold" style={{ color: a.color }}>{a.count} txns</span><span className="text-[10px] text-slate-400">{fmt(a.amt)}</span></div></div><div className="h-2 rounded-full bg-slate-100 dark:bg-neutral-800 overflow-hidden"><div style={{ width: `${(a.count / MOCK.length) * 100}%` }} className="h-full rounded-full" style={{ background: a.color }} /></div></div>)}</div>
                </div>
                <div {...fade(0.15)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">On-Hold Spotlight</p>
                    <p className="text-[11px] text-slate-400 mb-4">Transactions blocked — needs immediate attention</p>
                    <div className="space-y-3">{MOCK.filter(t => t.status === 'On Hold').map(t => <div key={t.id} className="flex items-start gap-3 p-3 bg-rose-50/60 dark:bg-rose-900/10 rounded-xl border border-rose-100 dark:border-rose-900/30">
                        <div className="w-8 h-8 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center flex-shrink-0"><Ban size={14} className="text-rose-600" /></div>
                        <div className="flex-1 min-w-0"><p className="text-xs font-bold text-slate-800 dark:text-white truncate">{t.toName}</p><p className="text-[10px] text-slate-500 truncate">{t.remarks}</p><div className="flex items-center gap-2 mt-1"><span className="text-[10px] font-black text-rose-600">{fmt(t.amount)}</span><span className="text-[10px] text-slate-400">·</span><span className="text-[10px] text-slate-400">{t.type}</span><span className="text-[10px] text-slate-400">·</span><span className="text-[10px] text-rose-500 font-bold">{t.aging}d</span></div></div>
                        <button onClick={() => { }} className="px-2 py-1 text-[9px] font-bold rounded-lg bg-rose-600 text-white hover:bg-rose-700 transition-colors flex-shrink-0">Review</button>
                    </div>)}</div>
                </div>
            </div>

            {/* Table */}
            <div {...fade(0.18)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="flex flex-col gap-3 p-4 border-b border-slate-50 dark:border-neutral-800">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                        <div className="relative flex-1 w-full sm:max-w-sm"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search ID, payee, account, ref…" className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30" /></div>
                        <span className="text-[10px] text-slate-400 ml-auto">{filtered.length} pending</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <Filter size={12} className="text-slate-400" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Status:</span>
                        {['All', 'Pending', 'Initiated', 'Under Clearance', 'Scheduled', 'On Hold'].map(s => <button key={s} onClick={() => { setStatusF(s); setPage(1); }} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all', statusF === s ? 'bg-amber-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>{s}</button>)}
                        <div className="w-px h-4 bg-slate-200 dark:bg-neutral-700 mx-1" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Priority:</span>
                        {['All', 'High', 'Medium', 'Low'].map(p => <button key={p} onClick={() => { setPriF(p); setPage(1); }} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all', priF === p ? 'bg-amber-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>{p}</button>)}
                        <div className="w-px h-4 bg-slate-200 dark:bg-neutral-700 mx-1" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Type:</span>
                        {['All', 'NEFT', 'RTGS', 'Cheque Clearance', 'Auto Debit', 'Net Banking'].map(t => <button key={t} onClick={() => { setTypeF(t); setPage(1); }} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all', typeF === t ? 'bg-amber-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>{t}</button>)}
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead><tr className="bg-slate-50/70 dark:bg-neutral-800/40"><th className="w-8" /><SH col="id" ch="Txn ID" /><SH col="date" ch="Initiated" /><th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Payee</th><SH col="type" ch="Type" /><SH col="amount" ch="Amount" /><SH col="aging" ch="Aging" /><th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Priority</th><SH col="status" ch="Status" /><th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Actions</th></tr></thead>
                        <tbody>
                            <AnimatePresence>{paginated.map((t, i) => {
                                const st = STCFG[t.status]; const exp = expandId === t.id; const tc = TCOL[t.type] || '#94a3b8'; const pc = PRICFG[t.priority]; const acted = actions[t.id]; return (
                                    <React.Fragment key={t.id}>
                                        <tr onClick={() => setExpandId(exp ? null : t.id)} className={cn('border-b border-slate-50 dark:border-neutral-800/60 cursor-pointer transition-colors', exp ? 'bg-amber-50/40 dark:bg-amber-900/5' : t.status === 'On Hold' ? 'bg-rose-50/30 dark:bg-rose-900/5 hover:bg-rose-50/50' : 'hover:bg-slate-50/60 dark:hover:bg-neutral-800/20')}>
                                            <td className="pl-4"><div className={cn('w-5 h-5 rounded-lg flex items-center justify-center transition-all', exp ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600' : 'text-slate-300')}>{exp ? <ChevronUp size={10} /> : <CR size={10} />}</div></td>
                                            <td className="px-4 py-3"><span className="text-[10px] font-bold font-mono text-amber-600 dark:text-amber-400 whitespace-nowrap">{t.id}</span><p className="text-[9px] text-slate-400 mt-0.5 font-mono">{t.fromAcc}</p></td>
                                            <td className="px-4 py-3"><p className="text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">{t.date}</p><p className="text-[10px] text-slate-400">{t.time}</p><p className="text-[9px] text-indigo-500 font-medium mt-0.5">ETA: {t.eta}</p></td>
                                            <td className="px-4 py-3 max-w-[160px]"><p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">{t.toName}</p><p className="text-[9px] text-slate-400">{t.bank}</p></td>
                                            <td className="px-4 py-3"><div className="flex items-center gap-1.5 text-[10px] font-bold whitespace-nowrap" style={{ color: tc }}>{TICN[t.type]}{t.type}</div></td>
                                            <td className="px-4 py-3"><p className="text-sm font-black text-slate-800 dark:text-white whitespace-nowrap">{fmt(t.amount)}</p></td>
                                            <td className="px-4 py-3"><div className={cn('inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold', t.aging >= 3 ? 'bg-rose-50 text-rose-600 dark:bg-rose-900/20' : 'bg-amber-50 text-amber-600 dark:bg-amber-900/20')}><Clock size={9} />{t.aging}d</div></td>
                                            <td className="px-4 py-3"><span className={cn('text-[10px] font-bold px-2 py-1 rounded-lg', pc.bg, pc.color)}>{t.priority}</span></td>
                                            <td className="px-4 py-3"><div className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[10px] font-bold', st.badge)}><div className={cn('w-1.5 h-1.5 rounded-full', st.dot)} />{t.status}</div></td>
                                            <td className="px-4 py-3" onClick={e => e.stopPropagation()}>
                                                {acted ? <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1"><CheckCircle2 size={10} />{acted}</span> :
                                                    <div className="flex items-center gap-1">
                                                        {t.status !== 'Scheduled' && <button onClick={() => handleAction(t.id, 'Approved')} className="px-2 py-1 text-[9px] font-bold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors">Approve</button>}
                                                        {(t.status === 'Pending' || t.status === 'On Hold') && <button onClick={() => handleAction(t.id, 'Cancelled')} className="px-2 py-1 text-[9px] font-bold rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors">Cancel</button>}
                                                        <button onClick={() => setExpandId(exp ? null : t.id)} className={cn('px-2 py-1 text-[9px] font-bold rounded-lg transition-colors', exp ? 'bg-amber-600 text-white' : 'bg-amber-50 text-amber-600 hover:bg-amber-100')}><Eye size={9} /></button>
                                                    </div>}
                                            </td>
                                        </tr>
                                        <tr className="border-b border-slate-50 dark:border-neutral-800/60"><td colSpan={10} className="p-0"><AnimatePresence>{exp && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden"><div className="px-5 py-4 bg-gradient-to-r from-amber-50/40 to-slate-50/40 dark:from-amber-900/5 dark:to-neutral-800/30 border-t border-slate-100 dark:border-neutral-800"><div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">{[{ label: 'Txn ID', value: t.id, mono: true }, { label: 'Reference', value: t.ref, mono: true }, { label: 'Initiated', value: `${t.date} ${t.time}` }, { label: 'Type', value: t.type }, { label: 'From Account', value: t.fromAcc, mono: true }, { label: 'To Account', value: t.toAcc, mono: true }, { label: 'Payee / Merchant', value: t.toName }, { label: 'Bank', value: t.bank }, { label: 'Amount', value: fmt(t.amount) }, { label: 'ETA', value: t.eta }, { label: 'Aging', value: `${t.aging} day(s)` }, { label: 'Remarks', value: t.remarks }].map(f => <div key={f.label}><p className="text-[9px] text-slate-400 uppercase tracking-wider font-bold mb-0.5">{f.label}</p><p className={cn('text-slate-800 dark:text-slate-200 truncate', (f as any).mono ? 'font-mono text-[10px]' : 'font-semibold')}>{f.value}</p></div>)}</div><div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-neutral-700">{!actions[t.id] && <><button onClick={() => { handleAction(t.id, 'Approved'); setExpandId(null); }} className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"><CheckCircle2 size={10} /> Approve</button>{(t.status === 'Pending' || t.status === 'On Hold') && <button onClick={() => { handleAction(t.id, 'Cancelled'); setExpandId(null); }} className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"><Ban size={10} /> Cancel</button>}<button onClick={() => { handleAction(t.id, 'On Hold'); setExpandId(null); }} className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-amber-50 text-amber-600 hover:bg-amber-100 transition-colors"><ShieldAlert size={10} /> Put On Hold</button></>}{t.status === 'On Hold' && !actions[t.id] && <span className="flex items-center gap-1 px-2.5 py-1.5 text-[10px] font-bold rounded-lg bg-rose-50 text-rose-600"><AlertCircle size={10} /> Awaiting compliance clearance</span>}<button onClick={() => setExpandId(null)} className="ml-auto flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold rounded-lg bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200 transition-colors"><ChevronUp size={10} /> Collapse</button></div></div></motion.div>}</AnimatePresence></td></tr>
                                    </React.Fragment>
                                );
                            })}</AnimatePresence>
                        </tbody>
                    </table>
                    {filtered.length === 0 && <div className="py-16 text-center"><Timer size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" /><p className="text-sm font-semibold text-slate-400">No pending transactions found</p></div>}
                </div>
                {pages > 1 && <div className="flex items-center justify-between px-4 py-3 border-t border-slate-50 dark:border-neutral-800"><p className="text-[11px] text-slate-400">Showing <strong>{Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)}</strong> of <strong>{filtered.length}</strong></p><div className="flex items-center gap-1.5"><button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 disabled:opacity-40 transition-all"><ChevronLeft size={13} /></button>{Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => <button key={p} onClick={() => setPage(p)} className={cn('w-7 h-7 rounded-lg text-[11px] font-bold transition-all', p === page ? 'bg-amber-600 text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-neutral-800')}>{p}</button>)}<button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 disabled:opacity-40 transition-all"><ChevronRight size={13} /></button></div></div>}
            </div>
        </div>
    );
}
