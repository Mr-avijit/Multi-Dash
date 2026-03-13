import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { RefreshCw, Search, Filter, Download, ChevronRight, ChevronDown, ChevronUp, Clock, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import RDOpeningWizard from './RDOpeningWizard';
import RDDetailView from './RDDetailView';

type RDStatus = 'Active' | 'Matured' | 'Defaulted' | 'Closed';
interface RD { id: string; rdNo: string; customer: string; customerId: string; monthlyAmt: number; rate: number; tenure: number; paidInstallments: number; overdueInstallments: number; startDate: string; maturityDate: string; maturityAmount: number; status: RDStatus; branch: string; }

const RD_DATA: RD[] = [
    { id: 'R001', rdNo: 'RD-2024-THN-0088', customer: 'Lakshmi Iyer', customerId: 'CUS-10256', monthlyAmt: 5000, rate: 6.5, tenure: 12, paidInstallments: 9, overdueInstallments: 0, startDate: 'Jan 2024', maturityDate: 'Jan 2025', maturityAmount: 61620, status: 'Active', branch: 'Thane' },
    { id: 'R002', rdNo: 'RD-2023-NRP-0188', customer: 'Rohit Gupta', customerId: 'CUS-20033', monthlyAmt: 2000, rate: 6.5, tenure: 12, paidInstallments: 12, overdueInstallments: 0, startDate: 'Jan 2023', maturityDate: 'Jan 2024', maturityAmount: 25800, status: 'Closed', branch: 'Nariman Point' },
    { id: 'R003', rdNo: 'RD-2024-AND-0311', customer: 'Rahul Mishra', customerId: 'CUS-10411', monthlyAmt: 10000, rate: 7.0, tenure: 24, paidInstallments: 6, overdueInstallments: 1, startDate: 'Aug 2024', maturityDate: 'Aug 2026', maturityAmount: 257400, status: 'Defaulted', branch: 'Andheri East' },
    { id: 'R004', rdNo: 'RD-2023-DAD-0099', customer: 'Priya Shah', customerId: 'CUS-10137', monthlyAmt: 3000, rate: 6.75, tenure: 36, paidInstallments: 24, overdueInstallments: 0, startDate: 'Jan 2023', maturityDate: 'Jan 2026', maturityAmount: 116100, status: 'Active', branch: 'Dadar' },
    { id: 'R005', rdNo: 'RD-2024-MUL-0401', customer: 'Sunita Verma', customerId: 'CUS-30199', monthlyAmt: 8000, rate: 7.0, tenure: 12, paidInstallments: 4, overdueInstallments: 0, startDate: 'Oct 2024', maturityDate: 'Oct 2025', maturityAmount: 99360, status: 'Active', branch: 'Mulund' },
    { id: 'R006', rdNo: 'RD-2024-POW-0512', customer: 'Amit Sharma', customerId: 'CUS-30244', monthlyAmt: 15000, rate: 7.25, tenure: 24, paidInstallments: 3, overdueInstallments: 2, startDate: 'Nov 2024', maturityDate: 'Nov 2026', maturityAmount: 390240, status: 'Defaulted', branch: 'Powai' },
];

const MONTHLY_COLL = [
    { month: 'Oct', collected: 48, expected: 51 }, { month: 'Nov', collected: 51, expected: 51 },
    { month: 'Dec', collected: 46, expected: 51 }, { month: 'Jan', collected: 53, expected: 53 },
    { month: 'Feb', collected: 52, expected: 53 }, { month: 'Mar', collected: 47, expected: 53 },
];
const STATUS_PIE = [
    { name: 'Active', value: RD_DATA.filter(r => r.status === 'Active').length, color: '#10b981' },
    { name: 'Matured', value: RD_DATA.filter(r => r.status === 'Matured').length, color: '#3b82f6' },
    { name: 'Defaulted', value: RD_DATA.filter(r => r.status === 'Defaulted').length, color: '#ef4444' },
    { name: 'Closed', value: RD_DATA.filter(r => r.status === 'Closed').length, color: '#94a3b8' },
];
const SC: Record<RDStatus, { badge: string; dot: string }> = {
    'Active': { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500' },
    'Matured': { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', dot: 'bg-blue-500' },
    'Defaulted': { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-500' },
    'Closed': { badge: 'bg-slate-100 text-slate-500 dark:bg-neutral-800', dot: 'bg-slate-400' },
};
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.25, 0.46, 0.45, 0.94] as any } });
const fmtL = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const T = ({ active, payload, label }: any) => !active || !payload?.length ? null : (<div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs"><p className="font-bold text-slate-700 dark:text-slate-200 mb-1">{label}</p>{payload.map((p: any) => <div key={p.name} className="flex items-center gap-1.5 mt-0.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color ?? p.fill }} /><span className="text-slate-400">{p.name}:</span><span className="font-bold">₹{p.value}K</span></div>)}</div>);

export default function RecurringDeposits({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState(''); const [statusF, setStatusF] = useState<RDStatus | 'All'>('All');
    const [sort, setSort] = useState<keyof RD>('monthlyAmt'); const [dir, setDir] = useState<'asc' | 'desc'>('desc');
    const [page, setPage] = useState(1);
    const [showWizard, setShowWizard] = useState(false);
    const [selectedRD, setSelectedRD] = useState<RD | null>(null);
    const filtered = useMemo(() => {
        let d = [...RD_DATA];
        if (search) { const q = search.toLowerCase(); d = d.filter(r => r.customer.toLowerCase().includes(q) || r.rdNo.toLowerCase().includes(q)); }
        if (statusF !== 'All') d = d.filter(r => r.status === statusF);
        d.sort((a, b) => { const av = a[sort], bv = b[sort]; const c = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv)); return dir === 'asc' ? c : -c; });
        return d;
    }, [search, statusF, sort, dir]);
    const doSort = (k: keyof RD) => { if (sort === k) setDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSort(k); setDir('desc'); } setPage(1); };
    const SI = ({ k }: { k: keyof RD }) => sort === k ? (dir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />) : null;
    const totalMonthly = RD_DATA.filter(r => r.status === 'Active').reduce((s, r) => s + r.monthlyAmt, 0);
    const avgRate = (RD_DATA.reduce((s, r) => s + r.rate, 0) / RD_DATA.length).toFixed(2);
    const defaulted = RD_DATA.filter(r => r.status === 'Defaulted');
    return (
        <>
            {selectedRD ? (
                <RDDetailView rd={selectedRD} onBack={() => setSelectedRD(null)} />
            ) : showWizard ? (
                <RDOpeningWizard onClose={() => setShowWizard(false)} onSuccess={() => setShowWizard(false)} />
            ) : (
                <div className="space-y-6 pb-10">
                    <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                                <button onClick={() => onNavigate?.('All Investment Products')} className="hover:text-indigo-600 transition-colors">Investments</button>
                                <ChevronRight size={12} /><span className="text-slate-700 dark:text-slate-300 font-medium">Recurring Deposits (RD)</span>
                            </div>
                            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-700 flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none"><RefreshCw size={16} className="text-white" /></div>
                                Recurring Deposits (RD)
                            </h1>
                            <p className="text-xs text-slate-400 mt-1">{RD_DATA.filter(r => r.status === 'Active').length} active · ₹{(totalMonthly / 1000).toFixed(0)}K/month collection · avg {avgRate}% p.a. · {defaulted.length} defaulted</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => setShowWizard(true)} className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm">+ Open RD</button>
                            <button className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50"><Download size={13} /> Export</button>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {STATUS_PIE.map((s, i) => (
                            <div key={s.name} {...fd(i * 0.05)} className={cn('rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 p-4 flex items-center justify-between cursor-pointer hover:shadow-md transition-shadow', statusF === s.name && 'ring-2 ring-offset-1')} style={statusF === s.name ? { '--tw-ring-color': s.color } as any : {}} onClick={() => { setStatusF(statusF === s.name as any ? 'All' : s.name as RDStatus); setPage(1); }}>
                                <div><p className="text-2xl font-black" style={{ color: s.color }}>{s.value}</p><p className="text-[10px] text-slate-400 mt-0.5">{s.name}</p></div>
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div {...fd(0.12)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">Monthly Collection vs Expected (₹K)</h3>
                            <p className="text-[11px] text-slate-400 mb-3">6-month instalment collection tracking</p>
                            <div className="h-[180px]"><ResponsiveContainer width="100%" height="100%">
                                <BarChart data={MONTHLY_COLL} margin={{ top: 5, right: 5, left: -16, bottom: 0 }} barGap={4}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}K`} />
                                    <Tooltip content={<T />} />
                                    <Bar isAnimationActive={false} dataKey="expected" name="Expected" fill="#e2e8f0" radius={[4, 4, 0, 0]} barSize={18} />
                                    <Bar isAnimationActive={false} dataKey="collected" name="Collected" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={18} />
                                </BarChart>
                            </ResponsiveContainer></div>
                        </div>
                        <div {...fd(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-3">Defaulted RDs — Overdue Installments</h3>
                            <div className="space-y-4">
                                {defaulted.map((r, i) => (
                                    <div key={r.id} className="p-3.5 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30">
                                        <div className="flex justify-between mb-2">
                                            <div><p className="text-xs font-bold text-slate-800 dark:text-white">{r.customer}</p><p className="text-[10px] font-mono text-slate-400">{r.rdNo}</p></div>
                                            <div className="text-right"><p className="text-xs font-bold text-red-600">{r.overdueInstallments} overdue</p><p className="text-[10px] text-slate-400">₹{(r.monthlyAmt * r.overdueInstallments).toLocaleString('en-IN')} due</p></div>
                                        </div>
                                        <div className="h-2 bg-red-200 dark:bg-red-900/40 rounded-full overflow-hidden">
                                            <div className="h-full rounded-full bg-indigo-500" style={{ background: '#6366f1' }} />
                                        </div>
                                        <p className="text-[10px] text-slate-400 mt-1">{r.paidInstallments}/{r.tenure} paid</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-slate-100 dark:border-neutral-800">
                            <div><h2 className="text-sm font-semibold text-slate-800 dark:text-white">RD Register</h2><p className="text-xs text-slate-400 mt-0.5">{filtered.length} records</p></div>
                            <div className="flex gap-2">
                                <div className="relative"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Customer / RD No..." className="pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 w-44" />
                                </div>
                                {statusF !== 'All' && <button onClick={() => { setStatusF('All'); setPage(1); }} className="text-xs text-slate-500 hover:text-rose-600 px-2">✕ {statusF}</button>}
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[900px]">
                                <thead><tr className="border-b border-slate-100 dark:border-neutral-800">
                                    {[{ l: 'RD No.', k: 'rdNo' as keyof RD }, { l: 'Customer', k: 'customer' as keyof RD }, { l: 'Status', k: 'status' as keyof RD }, { l: 'Monthly', k: 'monthlyAmt' as keyof RD }, { l: 'Rate', k: 'rate' as keyof RD }, { l: 'Tenure (M)', k: 'tenure' as keyof RD }, { l: 'Paid', k: 'paidInstallments' as keyof RD }, { l: 'Overdue', k: 'overdueInstallments' as keyof RD }, { l: 'Maturity Amt', k: 'maturityAmount' as keyof RD }, { l: 'Start', k: 'startDate' as keyof RD }, { l: 'Maturity', k: 'maturityDate' as keyof RD }].map(h => (
                                        <th key={h.l} onClick={() => doSort(h.k)} className="text-[10px] font-medium text-slate-400 py-3 pl-5 pr-3 whitespace-nowrap cursor-pointer hover:text-slate-600 select-none">
                                            <span className="flex items-center gap-1">{h.l}<SI k={h.k} /></span>
                                        </th>
                                    ))}</tr>
                                </thead>
                                <tbody>{filtered.map((r, i) => {
                                    const s = SC[r.status]; return (
                                        <tr key={r.id} onClick={() => setSelectedRD(r)} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-colors cursor-pointer">
                                            <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{r.rdNo}</span></td>
                                            <td className="py-3.5 pl-5 pr-3"><p className="text-xs font-semibold text-slate-800 dark:text-white">{r.customer}</p><p className="text-[10px] text-slate-400">{r.branch}</p></td>
                                            <td className="py-3.5 pl-5 pr-3"><span className={cn('text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 w-fit', s.badge)}><span className={cn('w-1.5 h-1.5 rounded-full', s.dot)} />{r.status}</span></td>
                                            <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold text-slate-800 dark:text-white">₹{r.monthlyAmt.toLocaleString('en-IN')}</span></td>
                                            <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-black text-indigo-600">{r.rate}%</span></td>
                                            <td className="py-3.5 pl-5 pr-3"><span className="text-[11px] text-slate-600 dark:text-slate-400">{r.tenure}M</span></td>
                                            <td className="py-3.5 pl-5 pr-3">
                                                <span className="text-xs font-semibold text-emerald-600">{r.paidInstallments}</span>
                                                <div className="w-12 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full mt-1 overflow-hidden"><div className="h-full rounded-full bg-indigo-500" /></div>
                                            </td>
                                            <td className="py-3.5 pl-5 pr-3"><span className={cn('text-xs font-black', r.overdueInstallments > 0 ? 'text-red-600' : 'text-slate-400')}>{r.overdueInstallments > 0 ? r.overdueInstallments : '—'}</span></td>
                                            <td className="py-3.5 pl-5 pr-3"><span className="text-xs font-bold text-emerald-600">{fmtL(r.maturityAmount)}</span></td>
                                            <td className="py-3.5 pl-5 pr-3"><span className="text-[10px] text-slate-500 dark:text-slate-400">{r.startDate}</span></td>
                                            <td className="py-3.5 pl-5 pr-5"><span className="text-[10px] text-slate-500 dark:text-slate-400">{r.maturityDate}</span></td>
                                        </tr>
                                    );
                                })}</tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
