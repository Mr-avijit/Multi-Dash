import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { Search, Download, Filter, ChevronDown, ChevronUp, Eye, CheckCircle2, AlertCircle, Clock, ChevronLeft, ChevronRight, RefreshCw, Smartphone, Landmark, CreditCard, Building2, Zap, ArrowUpRight, ArrowDownRight, Shield, ShieldCheck, ShieldAlert, Edit3, Save, X, Layers, Lock, Unlock, AlertTriangle, Settings } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type LChannel = 'UPI' | 'NEFT' | 'RTGS' | 'IMPS' | 'ATM' | 'Card' | 'Net Banking' | 'Auto Debit';
type LStatus = 'Active' | 'Suspended' | 'Modified' | 'Under Review';
interface TxnLimit { id: string; channel: LChannel; limitType: string; maxAllowed: number; currentUsed: number; resetDate: string; status: LStatus; accountType: string; rbiMandated: boolean; lastModified: string; modifiedBy: string; }

const LIMITS: TxnLimit[] = [
    { id: 'LMT-001', channel: 'UPI', limitType: 'Daily', maxAllowed: 100000, currentUsed: 23500, resetDate: '2026-03-03', status: 'Active', accountType: 'Savings', rbiMandated: true, lastModified: '2025-12-01', modifiedBy: 'System/RBI' },
    { id: 'LMT-002', channel: 'UPI', limitType: 'Per Transaction', maxAllowed: 100000, currentUsed: 0, resetDate: 'N/A', status: 'Active', accountType: 'Savings', rbiMandated: true, lastModified: '2025-12-01', modifiedBy: 'System/RBI' },
    { id: 'LMT-003', channel: 'NEFT', limitType: 'Daily', maxAllowed: 1000000, currentUsed: 425000, resetDate: '2026-03-03', status: 'Active', accountType: 'Current', rbiMandated: false, lastModified: '2026-01-15', modifiedBy: 'Branch Manager' },
    { id: 'LMT-004', channel: 'RTGS', limitType: 'Per Transaction', maxAllowed: 50000000, currentUsed: 0, resetDate: 'N/A', status: 'Active', accountType: 'Current', rbiMandated: true, lastModified: '2025-12-01', modifiedBy: 'System/RBI' },
    { id: 'LMT-005', channel: 'IMPS', limitType: 'Daily', maxAllowed: 500000, currentUsed: 180000, resetDate: '2026-03-03', status: 'Active', accountType: 'Savings', rbiMandated: true, lastModified: '2025-12-01', modifiedBy: 'System/RBI' },
    { id: 'LMT-006', channel: 'ATM', limitType: 'Daily', maxAllowed: 50000, currentUsed: 40000, resetDate: '2026-03-03', status: 'Active', accountType: 'Savings', rbiMandated: false, lastModified: '2026-02-01', modifiedBy: 'Customer Request' },
    { id: 'LMT-007', channel: 'ATM', limitType: 'Per Transaction', maxAllowed: 10000, currentUsed: 0, resetDate: 'N/A', status: 'Active', accountType: 'Savings', rbiMandated: false, lastModified: '2026-02-01', modifiedBy: 'Customer Request' },
    { id: 'LMT-008', channel: 'Card', limitType: 'Daily', maxAllowed: 200000, currentUsed: 85000, resetDate: '2026-03-03', status: 'Active', accountType: 'Current', rbiMandated: false, lastModified: '2026-01-20', modifiedBy: 'Branch Manager' },
    { id: 'LMT-009', channel: 'Net Banking', limitType: 'Daily', maxAllowed: 2000000, currentUsed: 750000, resetDate: '2026-03-03', status: 'Modified', accountType: 'Current', rbiMandated: false, lastModified: '2026-03-01', modifiedBy: 'Compliance Team' },
    { id: 'LMT-010', channel: 'Auto Debit', limitType: 'Monthly', maxAllowed: 100000, currentUsed: 32000, resetDate: '2026-04-01', status: 'Active', accountType: 'Savings', rbiMandated: false, lastModified: '2025-11-01', modifiedBy: 'Customer Request' },
    { id: 'LMT-011', channel: 'NEFT', limitType: 'Monthly', maxAllowed: 5000000, currentUsed: 1800000, resetDate: '2026-04-01', status: 'Active', accountType: 'Corporate', rbiMandated: false, lastModified: '2026-01-15', modifiedBy: 'Corporate Agreement' },
    { id: 'LMT-012', channel: 'UPI', limitType: 'Daily', maxAllowed: 200000, currentUsed: 45000, resetDate: '2026-03-03', status: 'Suspended', accountType: 'Corporate', rbiMandated: false, lastModified: '2026-03-02', modifiedBy: 'Fraud Team' },
];

const CHCOL: Record<LChannel, string> = { UPI: '#14b8a6', NEFT: '#6366f1', RTGS: '#8b5cf6', IMPS: '#06b6d4', ATM: '#f97316', Card: '#ec4899', 'Net Banking': '#0ea5e9', 'Auto Debit': '#64748b' };
const CHICN: Record<LChannel, React.ReactNode> = { UPI: <Smartphone size={11} />, NEFT: <Landmark size={11} />, RTGS: <Building2 size={11} />, IMPS: <Zap size={11} />, ATM: <CreditCard size={11} />, Card: <CreditCard size={11} />, 'Net Banking': <Landmark size={11} />, 'Auto Debit': <RefreshCw size={11} /> };
const STCFG: Record<LStatus, { badge: string; dot: string }> = { Active: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' }, Suspended: { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500' }, Modified: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-400' }, "Under Review": { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400', dot: 'bg-sky-400 animate-pulse' } };
const LIMIT_DATA = [{ name: 'UPI', limit: 100, used: 24 }, { name: 'NEFT', limit: 1000, used: 425 }, { name: 'IMPS', limit: 500, used: 180 }, { name: 'ATM', limit: 50, used: 40 }, { name: 'Card', limit: 200, used: 85 }, { name: 'Net Bnk', limit: 2000, used: 750 }];

const fade = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : n >= 1000 ? `₹${(n / 1000).toFixed(0)}K` : `₹${n.toLocaleString('en-IN')}`;
const pct = (u: number, m: number) => Math.min(Math.round((u / m) * 100), 100);

const PAGE_SIZE = 8;
export default function TransactionLimits() {
    const [search, setSearch] = useState(''); const [chanF, setChanF] = useState('All'); const [statF, setStatF] = useState('All');
    const [sort, setSort] = useState({ col: 'channel', dir: 'asc' as 'asc' | 'desc' });
    const [expandId, setExpandId] = useState<string | null>(null); const [page, setPage] = useState(1);
    const [editing, setEditing] = useState<string | null>(null); const [editVal, setEditVal] = useState('');

    const kpis = useMemo(() => ({
        total: LIMITS.length, active: LIMITS.filter(l => l.status === 'Active').length,
        susp: LIMITS.filter(l => l.status === 'Suspended').length, rbi: LIMITS.filter(l => l.rbiMandated).length,
        nearLimit: LIMITS.filter(l => pct(l.currentUsed, l.maxAllowed) >= 80).length,
    }), []);

    const filtered = useMemo(() => {
        let d = LIMITS.filter(l => { const q = search.toLowerCase(); const mQ = !q || l.id.toLowerCase().includes(q) || l.channel.toLowerCase().includes(q) || l.accountType.toLowerCase().includes(q); return mQ && (chanF === 'All' || l.channel === chanF) && (statF === 'All' || l.status === statF); });
        d.sort((a, b) => { if (sort.col === 'maxAllowed') return sort.dir === 'asc' ? a.maxAllowed - b.maxAllowed : b.maxAllowed - a.maxAllowed; const av = (a as any)[sort.col]; const bv = (b as any)[sort.col]; const as2 = typeof av === 'string' ? av.toLowerCase() : av; const bs2 = typeof bv === 'string' ? bv.toLowerCase() : bv; return sort.dir === 'asc' ? (as2 > bs2 ? 1 : -1) : (as2 < bs2 ? 1 : -1); }); return d;
    }, [search, chanF, statF, sort]);

    const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const SH = ({ col, ch }: { col: string; ch: React.ReactNode }) => <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider cursor-pointer select-none whitespace-nowrap" onClick={() => setSort(s => ({ col, dir: s.col === col && s.dir === 'asc' ? 'desc' : 'asc' }))}><div className="flex items-center gap-1">{ch}{sort.col === col ? sort.dir === 'asc' ? <ChevronUp size={10} className="text-violet-500" /> : <ChevronDown size={10} className="text-violet-500" /> : <ChevronDown size={10} className="text-slate-300" />}</div></th>;

    return (
        <div className="space-y-6 pb-10">
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div><p className="text-xs text-slate-400 mb-0.5 font-medium">Transactions</p>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center"><Shield size={18} className="text-violet-600 dark:text-violet-400" /></div>Transaction Limits</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Channel-wise daily · monthly · per-txn limits · RBI mandated caps · 02 Mar 2026</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 shadow-sm"><Download size={13} /> Export</button>
                    <button className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-violet-600 hover:bg-violet-700 text-white shadow-sm shadow-violet-200 dark:shadow-none"><Settings size={13} /> Manage Limits</button>
                </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {[{ label: 'Total Limits', value: kpis.total, icon: <Layers size={16} />, color: 'bg-violet-50 text-violet-600', up: true, trend: '+0%' },
                { label: 'Active', value: kpis.active, icon: <ShieldCheck size={16} />, color: 'bg-emerald-50 text-emerald-600', up: true, trend: 'Healthy' },
                { label: 'Suspended', value: kpis.susp, icon: <ShieldAlert size={16} />, color: 'bg-rose-50 text-rose-600', up: false, trend: 'Review' },
                { label: 'RBI Mandated', value: kpis.rbi, icon: <Shield size={16} />, color: 'bg-indigo-50 text-indigo-600', up: true, trend: 'Compliant' },
                { label: 'Near Limit ≥80%', value: kpis.nearLimit, icon: <AlertTriangle size={16} />, color: 'bg-amber-50 text-amber-600', up: false, trend: 'Monitor' },
                ].map((k, i) => (
                    <div key={k.label} {...fade(i * 0.05)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3"><div className={cn('w-8 h-8 rounded-xl flex items-center justify-center', k.color)}>{k.icon}</div><span className={cn('text-[10px] font-semibold', k.up ? 'text-emerald-500' : 'text-rose-400')}>{k.trend}</span></div>
                        <p className="text-xl font-black text-slate-900 dark:text-white">{k.value}</p>
                        <p className="text-[10px] font-semibold text-slate-400 mt-0.5">{k.label}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div {...fade(0.1)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Daily Usage vs Limit (₹K)</p>
                    <p className="text-[11px] text-slate-400 mb-4">Used vs max per channel today</p>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={LIMIT_DATA} margin={{ top: 4, right: 4, left: -18, bottom: 0 }} barSize={14} barGap={3}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}K`} />
                            <Tooltip formatter={(v: any, n: any) => [`₹${v}K`, n === 'limit' ? 'Limit' : 'Used']} />
                            <Bar isAnimationActive={false} dataKey="limit" name="limit" radius={[4, 4, 0, 0]} fill="#e2e8f0" />
                            <Bar isAnimationActive={false} dataKey="used" name="used" radius={[4, 4, 0, 0]} fill="#8b5cf6" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div {...fade(0.12)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">Channel Utilisation %</p>
                    <p className="text-[11px] text-slate-400 mb-4">Daily limit usage rate per channel</p>
                    <div className="space-y-3">
                        {LIMIT_DATA.map(d => { const p = Math.round((d.used / d.limit) * 100); const cc = CHCOL[d.name.replace(' Bnk', ' Banking') as LChannel] || '#6366f1'; const danger = p >= 80; const warn = p >= 60; return <div key={d.name}><div className="flex items-center justify-between mb-1"><span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">{d.name}</span><span className={cn('text-[11px] font-black', danger ? 'text-rose-600' : warn ? 'text-amber-600' : 'text-emerald-600')}>{p}%</span></div><div className="h-2 rounded-full bg-slate-100 dark:bg-neutral-800 overflow-hidden"><div style={{ width: `${p}%` }} className="h-full rounded-full" style={{ background: danger ? '#f43f5e' : warn ? '#f59e0b' : cc }} /></div></div>; })}
                    </div>
                </div>
            </div>

            <div {...fade(0.16)} className="bg-white dark:bg-neutral-900 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="flex flex-col gap-3 p-4 border-b border-slate-50 dark:border-neutral-800">
                    <div className="flex items-center gap-3">
                        <div className="relative flex-1 sm:max-w-sm"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search channel, account…" className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/30" /></div>
                        <span className="text-[10px] text-slate-400 ml-auto">{filtered.length} limits</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                        <Filter size={12} className="text-slate-400" />
                        <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Channel:</span>
                        {['All', 'UPI', 'NEFT', 'RTGS', 'IMPS', 'ATM', 'Card', 'Net Banking', 'Auto Debit'].map(c => <button key={c} onClick={() => { setChanF(c); setPage(1); }} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all', chanF === c ? 'bg-violet-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>{c}</button>)}
                        <div className="w-px h-4 bg-slate-200 dark:bg-neutral-700 mx-1" />
                        {['All', 'Active', 'Suspended', 'Modified', 'Under Review'].map(s => <button key={s} onClick={() => { setStatF(s); setPage(1); }} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all', statF === s ? 'bg-violet-600 text-white' : 'bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200')}>{s}</button>)}
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead><tr className="bg-slate-50/70 dark:bg-neutral-800/40"><th className="w-8" /><SH col="channel" ch="Channel" /><SH col="limitType" ch="Type" /><SH col="accountType" ch="Account" /><SH col="maxAllowed" ch="Max Limit" /><th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Utilisation</th><SH col="status" ch="Status" /><th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase">RBI</th><th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase">Actions</th></tr></thead>
                        <tbody>
                            <AnimatePresence>{paginated.map((l, i) => {
                                const st = STCFG[l.status]; const exp = expandId === l.id; const cc = CHCOL[l.channel]; const p = pct(l.currentUsed, l.maxAllowed); const danger = p >= 80; const warn = p >= 60; return (
                                    <React.Fragment key={l.id}>
                                        <tr onClick={() => setExpandId(exp ? null : l.id)} className={cn('border-b border-slate-50 dark:border-neutral-800/60 cursor-pointer transition-colors', exp ? 'bg-violet-50/40 dark:bg-violet-900/5' : 'hover:bg-slate-50/60 dark:hover:bg-neutral-800/20')}>
                                            <td className="pl-4"><div className={cn('w-5 h-5 rounded-lg flex items-center justify-center', exp ? 'bg-violet-100 text-violet-600' : 'text-slate-300')}>{exp ? <ChevronUp size={10} /> : <ChevronDown size={10} />}</div></td>
                                            <td className="px-4 py-3"><div className="flex items-center gap-2"><div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: `${cc}20`, color: cc }}>{CHICN[l.channel]}</div><div><p className="text-xs font-bold" style={{ color: cc }}>{l.channel}</p><p className="text-[9px] text-slate-400 font-mono">{l.id}</p></div></div></td>
                                            <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-neutral-800 text-[10px] font-bold text-slate-600 dark:text-slate-300">{l.limitType}</span></td>
                                            <td className="px-4 py-3"><span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{l.accountType}</span></td>
                                            <td className="px-4 py-3">{editing === l.id ? <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}><span className="text-slate-400 text-xs">₹</span><input type="number" value={editVal} onChange={e => setEditVal(e.target.value)} className="w-20 px-2 py-1 text-xs rounded-lg border border-violet-400 bg-white dark:bg-neutral-800 focus:outline-none" /><button onClick={() => setEditing(null)} className="p-1 rounded-lg bg-violet-600 text-white"><Save size={9} /></button><button onClick={() => setEditing(null)} className="p-1 rounded-lg bg-slate-100 text-slate-500"><X size={9} /></button></div> : <p className="text-sm font-black text-slate-800 dark:text-white">{fmt(l.maxAllowed)}</p>}</td>
                                            <td className="px-4 py-3 min-w-[140px]"><div className="flex items-center gap-2"><div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-neutral-800 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${p}%`, background: danger ? '#f43f5e' : warn ? '#f59e0b' : cc }} /></div><span className={cn('text-[10px] font-black w-8', danger ? 'text-rose-600' : warn ? 'text-amber-600' : 'text-emerald-600')}>{p}%</span></div><p className="text-[9px] text-slate-400 mt-0.5">{fmt(l.currentUsed)} / {fmt(l.maxAllowed)}</p></td>
                                            <td className="px-4 py-3"><div className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[10px] font-bold', st.badge)}><div className={cn('w-1.5 h-1.5 rounded-full', st.dot)} />{l.status}</div></td>
                                            <td className="px-4 py-3">{l.rbiMandated ? <span className="flex items-center gap-1 px-2 py-1 text-[9px] font-bold rounded-lg bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600"><Shield size={9} />RBI</span> : <span className="text-[9px] text-slate-400">Bank Policy</span>}</td>
                                            <td className="px-4 py-3" onClick={e => e.stopPropagation()}><div className="flex items-center gap-1">{!l.rbiMandated && <button onClick={() => { setEditing(l.id); setEditVal(String(l.maxAllowed)); }} className="px-2 py-1 text-[9px] font-bold rounded-lg bg-violet-50 text-violet-600 hover:bg-violet-100 flex items-center gap-0.5"><Edit3 size={8} />Edit</button>}{l.rbiMandated && <span className="px-2 py-1 text-[9px] font-bold rounded-lg bg-slate-50 text-slate-400 flex items-center gap-0.5"><Lock size={8} />Locked</span>}{l.status === 'Active' && !l.rbiMandated && <button className="px-2 py-1 text-[9px] font-bold rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100"><Lock size={8} /></button>}{l.status === 'Suspended' && <button className="px-2 py-1 text-[9px] font-bold rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100"><Unlock size={8} /></button>}</div></td>
                                        </tr>
                                        <tr className="border-b border-slate-50 dark:border-neutral-800/60"><td colSpan={9} className="p-0"><AnimatePresence>{exp && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden"><div className="px-5 py-4 bg-gradient-to-r from-violet-50/40 to-slate-50/40 dark:from-violet-900/5 dark:to-neutral-800/30 border-t border-slate-100 dark:border-neutral-800"><div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">{[{ label: 'Limit ID', value: l.id, mono: true }, { label: 'Channel', value: l.channel }, { label: 'Limit Type', value: l.limitType }, { label: 'Account Type', value: l.accountType }, { label: 'Max Allowed', value: fmt(l.maxAllowed) }, { label: 'Used Today', value: fmt(l.currentUsed) }, { label: 'Remaining', value: fmt(l.maxAllowed - l.currentUsed) }, { label: 'Resets On', value: l.resetDate }, { label: 'Status', value: l.status }, { label: 'RBI Mandated', value: l.rbiMandated ? 'Yes' : 'No' }, { label: 'Last Modified', value: l.lastModified }, { label: 'Modified By', value: l.modifiedBy }].map(f => <div key={f.label}><p className="text-[9px] text-slate-400 uppercase tracking-wider font-bold mb-0.5">{f.label}</p><p className={cn('text-slate-800 dark:text-slate-200', (f as any).mono ? 'font-mono text-[10px]' : 'font-semibold')}>{f.value}</p></div>)}</div><div className="mt-4 pt-3 border-t border-slate-100 dark:border-neutral-700 flex items-center gap-2">{l.rbiMandated && <span className="flex items-center gap-1 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-indigo-50 text-indigo-600"><Shield size={10} /> RBI mandated — cannot be modified</span>}{!l.rbiMandated && <button onClick={() => { setEditing(l.id); setEditVal(String(l.maxAllowed)); setExpandId(null); }} className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-violet-600 text-white hover:bg-violet-700"><Edit3 size={10} /> Modify Limit</button>}<button onClick={() => setExpandId(null)} className="ml-auto flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold rounded-lg bg-slate-100 dark:bg-neutral-800 text-slate-500 hover:bg-slate-200"><ChevronUp size={10} /> Collapse</button></div></div></motion.div>}</AnimatePresence></td></tr>
                                    </React.Fragment>
                                );
                            })}</AnimatePresence>
                        </tbody>
                    </table>
                    {filtered.length === 0 && <div className="py-16 text-center"><Shield size={32} className="mx-auto text-slate-200 mb-3" /><p className="text-sm font-semibold text-slate-400">No limits found</p></div>}
                </div>
                {pages > 1 && <div className="flex items-center justify-between px-4 py-3 border-t border-slate-50 dark:border-neutral-800"><p className="text-[11px] text-slate-400">Showing <strong>{Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)}</strong> of <strong>{filtered.length}</strong></p><div className="flex items-center gap-1.5"><button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 disabled:opacity-40"><ChevronLeft size={13} /></button>{Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => <button key={p} onClick={() => setPage(p)} className={cn('w-7 h-7 rounded-lg text-[11px] font-bold', p === page ? 'bg-violet-600 text-white' : 'text-slate-500 hover:bg-slate-100')}>{p}</button>)}<button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 dark:border-neutral-700 disabled:opacity-40"><ChevronRight size={13} /></button></div></div>}
            </div>
        </div>
    );
}
