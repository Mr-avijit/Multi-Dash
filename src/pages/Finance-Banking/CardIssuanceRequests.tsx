import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { CreditCard, Clock, CheckCircle2, XCircle, AlertCircle, Download, Search, Filter, ChevronRight, FileText, Zap, Timer } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const fade = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d } });

const REQUESTS = [
    { id: 'CIR-2025-001', holder: 'Anita Sharma', accNo: 'SB7291048', type: 'Credit', network: 'VISA', reason: 'First-time issuance', submitted: '28 Feb 2025', status: 'Pending', priority: 'High' },
    { id: 'CIR-2025-002', holder: 'Manoj Pillai', accNo: 'SB4810291', type: 'Debit', network: 'RuPay', reason: 'Lost/Damaged replacement', submitted: '27 Feb 2025', status: 'Approved', priority: 'Normal' },
    { id: 'CIR-2025-003', holder: 'Rekha Gupta', accNo: 'SB1928374', type: 'Prepaid', network: 'MASTERCARD', reason: 'Gift card issuance', submitted: '26 Feb 2025', status: 'Processing', priority: 'Normal' },
    { id: 'CIR-2025-004', holder: 'Vikram Nair', accNo: 'SB5647382', type: 'Credit', network: 'MASTERCARD', reason: 'Upgrade from Classic to Gold', submitted: '25 Feb 2025', status: 'Approved', priority: 'Normal' },
    { id: 'CIR-2025-005', holder: 'Pooja Agarwal', accNo: 'SB3948271', type: 'Virtual', network: 'VISA', reason: 'International subscription', submitted: '24 Feb 2025', status: 'Rejected', priority: 'Low' },
    { id: 'CIR-2025-006', holder: 'Sanjay Kapoor', accNo: 'SB8372910', type: 'Debit', network: 'VISA', reason: 'Additional card request', submitted: '23 Feb 2025', status: 'Pending', priority: 'High' },
    { id: 'CIR-2025-007', holder: 'Lakshmi Reddy', accNo: 'NR1029384', type: 'Credit', network: 'VISA', reason: 'NRI premium card', submitted: '22 Feb 2025', status: 'Processing', priority: 'High' },
    { id: 'CIR-2025-008', holder: 'Dinesh Joshi', accNo: 'SB2847391', type: 'Debit', network: 'RuPay', reason: 'Contactless upgrade', submitted: '21 Feb 2025', status: 'Approved', priority: 'Normal' },
];
const WEEKLY = [{ w: 'Week 1', pending: 8, approved: 14, rejected: 2 }, { w: 'Week 2', pending: 12, approved: 18, rejected: 3 }, { w: 'Week 3', pending: 7, approved: 22, rejected: 1 }, { w: 'Week 4', pending: 15, approved: 20, rejected: 4 }];
const ST_CFG: { [k: string]: { badge: string, icon: any } } = {
    Pending: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', icon: <Clock size={11} /> },
    Approved: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', icon: <CheckCircle2 size={11} /> },
    Processing: { badge: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', icon: <Timer size={11} /> },
    Rejected: { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', icon: <XCircle size={11} /> },
};
const PR_CFG: { [k: string]: string } = { High: 'text-rose-600 bg-rose-50 dark:bg-rose-900/20 dark:text-rose-400', Normal: 'text-slate-500 bg-slate-100 dark:bg-neutral-800', Low: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400' };

export default function CardIssuanceRequests({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const filtered = REQUESTS.filter(r =>
        (statusFilter === 'All' || r.status === statusFilter) &&
        (search === '' || r.holder.toLowerCase().includes(search.toLowerCase()) || r.id.includes(search))
    );
    const counts = { Pending: REQUESTS.filter(r => r.status === 'Pending').length, Approved: REQUESTS.filter(r => r.status === 'Approved').length, Processing: REQUESTS.filter(r => r.status === 'Processing').length, Rejected: REQUESTS.filter(r => r.status === 'Rejected').length };

    return (
        <div className="space-y-6 pb-10">
            <div {...fade(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1"><div className="w-8 h-8 rounded-xl bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center"><FileText size={16} className="text-sky-600" /></div><h1 className="text-xl font-bold text-slate-800 dark:text-white">Card Issuance Requests</h1></div>
                    <p className="text-xs text-slate-400">Cards Management · {REQUESTS.length} total requests · {counts.Pending} pending approval</p>
                </div>
                <button className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-colors self-start"><Download size={13} />Export Report</button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {Object.entries(counts).map(([st, cnt], i) => (
                    <div key={st} {...fade(0.04 + i * 0.04)} className={cn('rounded-2xl border shadow-sm p-4 cursor-pointer transition-all hover:shadow-md', statusFilter === st ? 'ring-2 ring-indigo-500' : '', 'bg-white dark:bg-neutral-900/80 border-slate-100 dark:border-neutral-800')} onClick={() => setStatusFilter(statusFilter === st ? 'All' : st)}>
                        <div className="flex items-center gap-2 mb-2">{ST_CFG[st].icon}<span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">{st}</span></div>
                        <p className="text-2xl font-bold text-slate-800 dark:text-white">{cnt}</p>
                    </div>
                ))}
            </div>

            <div {...fade(0.12)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Weekly Request Trends</h3>
                <div className="h-[180px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={WEEKLY} margin={{ left: -15, right: 5, top: 5, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                            <XAxis dataKey="w" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
                            <Bar isAnimationActive={false} dataKey="pending" name="Pending" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={14} />
                            <Bar isAnimationActive={false} dataKey="approved" name="Approved" fill="#10b981" radius={[4, 4, 0, 0]} barSize={14} />
                            <Bar isAnimationActive={false} dataKey="rejected" name="Rejected" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={14} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div {...fade(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 pt-5 pb-4">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Requests ({filtered.length})</h3>
                    <div className="relative"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or ID…" className="pl-8 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-800 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition w-48" /></div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[700px]">
                        <thead className="border-y border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-800/30">
                            <tr>{['Request ID', 'Holder', 'Account', 'Card Type', 'Network', 'Reason', 'Submitted', 'Priority', 'Status', 'Action'].map(h => <th key={h} className="px-4 py-3 text-[10px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>)}</tr>
                        </thead>
                        <tbody>
                            {filtered.map((r, i) => (
                                <tr key={r.id} className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                                    <td className="px-4 py-3"><span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400">{r.id}</span></td>
                                    <td className="px-4 py-3"><span className="text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">{r.holder}</span></td>
                                    <td className="px-4 py-3"><span className="text-[10px] font-mono text-slate-500">{r.accNo}</span></td>
                                    <td className="px-4 py-3"><span className="text-xs text-slate-700 dark:text-slate-300">{r.type}</span></td>
                                    <td className="px-4 py-3"><span className="text-xs font-bold text-slate-600 dark:text-slate-400">{r.network}</span></td>
                                    <td className="px-4 py-3"><span className="text-xs text-slate-500 dark:text-slate-400 max-w-[140px] block truncate">{r.reason}</span></td>
                                    <td className="px-4 py-3"><span className="text-[10px] text-slate-400">{r.submitted}</span></td>
                                    <td className="px-4 py-3"><span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', PR_CFG[r.priority])}>{r.priority}</span></td>
                                    <td className="px-4 py-3"><span className={cn('inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-full', ST_CFG[r.status].badge)}>{ST_CFG[r.status].icon}{r.status}</span></td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-1">
                                            {r.status === 'Pending' && <><button className="text-[10px] font-semibold px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors">Approve</button><button className="text-[10px] font-semibold px-2 py-1 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors">Reject</button></>}
                                            {r.status !== 'Pending' && <button onClick={() => onNavigate?.('All Cards')} className="text-[10px] font-semibold px-2 py-1 rounded-lg bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 transition-colors">View</button>}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
